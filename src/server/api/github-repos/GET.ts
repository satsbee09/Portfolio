import type { Request, Response } from 'express';

const GITHUB_USERNAME = 'satsbee09';
const EXTRA_REPOS = [
  { owner: 'Shiv0-6', repo: 'Smart-Traffic-management-System' },
  { owner: 'praytyushpande', repo: 'crewlyx' },
];

// Simple in-memory cache — refreshes every 5 minutes
let cache: { data: GithubRepo[]; ts: number } | null = null; // reset on each deploy
const CACHE_TTL = 5 * 60 * 1000;

export interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
  fork: boolean;
  archived: boolean;
  visibility: string;
}

async function fetchRepo(owner: string, repo: string): Promise<GithubRepo | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: { 'User-Agent': 'portfolio-app', Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return null;
    return res.json() as Promise<GithubRepo>;
  } catch {
    return null;
  }
}

async function fetchAllRepos(): Promise<GithubRepo[]> {
  // Fetch own public repos (up to 100)
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=public&per_page=100&sort=updated`,
    { headers: { 'User-Agent': 'portfolio-app', Accept: 'application/vnd.github+json' } }
  );

  let ownRepos: GithubRepo[] = [];
  if (res.ok) {
    ownRepos = (await res.json()) as GithubRepo[];
  }

  // Fetch extra repos (from other orgs/users)
  const extras = await Promise.all(EXTRA_REPOS.map((r) => fetchRepo(r.owner, r.repo)));
  const validExtras = extras.filter(Boolean) as GithubRepo[];

  // Merge — deduplicate by full_name
  const seen = new Set(ownRepos.map((r) => r.full_name));
  const merged = [...ownRepos];
  for (const extra of validExtras) {
    if (!seen.has(extra.full_name)) merged.push(extra);
  }

  // Filter out forks and archived repos
  return merged.filter((r) => !r.archived);
}

export default async function handler(_req: Request, res: Response) {
  try {
    const now = Date.now();
    if (cache && now - cache.ts < CACHE_TTL) {
      return res.json({ repos: cache.data, cached: true, fetchedAt: new Date(cache.ts).toISOString() });
    }

    const repos = await fetchAllRepos();
    cache = { data: repos, ts: now };

    return res.json({ repos, cached: false, fetchedAt: new Date(now).toISOString() });
  } catch (err) {
    console.error('github-repos error', err);
    return res.status(500).json({ error: 'Failed to fetch GitHub repos' });
  }
}
