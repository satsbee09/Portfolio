import { useEffect, useState } from 'react';
import { projects as localProjects } from '@/data/projects';
import type { Project } from '@/data/projects';
import type { GithubRepo } from '@/server/api/github-repos/GET';

export interface MergedProject extends Project {
  isNew?: boolean; // true = discovered from GitHub, not in local config
}

// Map a GitHub repo name to a local project title (for merging live stats)
const REPO_NAME_MAP: Record<string, string> = {
  'GigShield-AI': 'GigShield AI',
  ArticBlog: 'ArticBlog',
  'Backend-project': 'Backend Project',
  HOTELMAANGEMT_SYSTEM: 'Hotel Management System',
  'movie_recomneder-system': 'Movie Recommender System',
  'DSA--Leetcode': 'DSA — LeetCode',
  Backendall: 'Backendall',
  'AR-VR_WlidLIfeProject': 'AR/VR Wildlife Project',
  'satsbee09.github.io': 'GitHub Portfolio Site',
  'Smart-Traffic-management-System': 'Smart Traffic Management System',
  crewlyx: 'Crewlyx',
};

// Guess category from topics / language
function guessCategory(repo: GithubRepo): Project['category'] {
  const topics = repo.topics.map((t) => t.toLowerCase());
  if (topics.includes('fullstack') || topics.includes('full-stack')) return 'Full Stack';
  if (topics.includes('backend') || topics.includes('api') || topics.includes('server')) return 'Backend';
  if (topics.includes('frontend') || topics.includes('ui') || topics.includes('react')) return 'Frontend';
  const lang = (repo.language || '').toLowerCase();
  if (['python', 'c++', 'java', 'go', 'rust'].includes(lang)) return 'Backend';
  if (['html', 'css'].includes(lang)) return 'Frontend';
  return 'Full Stack';
}

function repoToProject(repo: GithubRepo): MergedProject {
  return {
    title: repo.name.replace(/-/g, ' ').replace(/_/g, ' '),
    description: repo.description || `${repo.name} — open source project on GitHub.`,
    longDescription: repo.description || `${repo.name} — open source project on GitHub.`,
    tech: [
      ...(repo.language ? [repo.language] : []),
      ...repo.topics.slice(0, 4),
    ],
    category: guessCategory(repo),
    github: repo.html_url,
    demo: repo.homepage || repo.html_url,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    status: 'In Progress',
    featured: false,
    isNew: true,
  };
}

interface UseGithubProjectsResult {
  projects: MergedProject[];
  newCount: number;
  loading: boolean;
  error: string | null;
  lastSynced: string | null;
}

export function useGithubProjects(): UseGithubProjectsResult {
  const [githubRepos, setGithubRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastSynced, setLastSynced] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetch('/api/github-repos')
      .then((r) => r.json())
      .then((data: { repos: GithubRepo[]; fetchedAt: string }) => {
        if (cancelled) return;
        setGithubRepos(data.repos || []);
        setLastSynced(data.fetchedAt || null);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(String(err));
        setLoading(false);
      });

    return () => { cancelled = true; };
  }, []);

  // Merge: update stars/forks on known projects, append new ones
  const knownTitles = new Set(localProjects.map((p) => p.title));
  const mappedTitles = new Set(Object.values(REPO_NAME_MAP));

  const updatedLocal: MergedProject[] = localProjects.map((p) => {
    // Find matching GitHub repo
    const repoName = Object.entries(REPO_NAME_MAP).find(([, title]) => title === p.title)?.[0];
    const repo = repoName ? githubRepos.find((r) => r.name === repoName) : undefined;
    if (!repo) return { ...p };
    return {
      ...p,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      status: repo.archived ? 'Archived' : p.status,
    };
  });

  // Find repos not in local config at all
  const newRepos = githubRepos.filter(
    (r) =>
      !mappedTitles.has(REPO_NAME_MAP[r.name] || '') &&
      !knownTitles.has(r.name) &&
      !r.fork
  );

  const newProjects: MergedProject[] = newRepos.map(repoToProject);
  const newCount = newProjects.length;

  return {
    projects: [...updatedLocal, ...newProjects],
    newCount,
    loading,
    error,
    lastSynced,
  };
}
