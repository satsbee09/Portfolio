import { useState, useEffect } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, AnimatePresence } from 'motion/react';
import {
  Github,
  ExternalLink,
  Code2,
  Star,
  GitFork,
  Tag,
  Eye,
  EyeOff,
  Settings2,
  X,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { useGithubProjects } from '@/hooks/useGithubProjects';
import type { MergedProject } from '@/hooks/useGithubProjects';

const HIDDEN_KEY = 'portfolio_hidden_projects';

function getHidden(): Set<string> {
  try {
    const raw = localStorage.getItem(HIDDEN_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function saveHidden(hidden: Set<string>) {
  localStorage.setItem(HIDDEN_KEY, JSON.stringify([...hidden]));
}

const categories = ['All', 'Full Stack', 'Frontend', 'Backend'];

const statusColors: Record<string, string> = {
  Live: 'text-[#00ff88] border-[#00ff88]/40 bg-[#00ff88]/10',
  'In Progress': 'text-[#00e5ff] border-[#00e5ff]/40 bg-[#00e5ff]/10',
  Archived: 'text-[#8892a4] border-[#8892a4]/40 bg-[#8892a4]/10',
};

function ProjectCard({
  project,
  index,
  editMode,
  isHidden,
  onToggleHide,
}: {
  project: MergedProject;
  index: number;
  editMode: boolean;
  isHidden: boolean;
  onToggleHide: (title: string) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: 'easeOut' as const }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`group relative bg-[#0d0d1a] border rounded-xl overflow-hidden flex flex-col transition-all duration-300 ${
        isHidden
          ? 'border-[#ff4444]/30 opacity-40 grayscale'
          : 'border-[#1e2a3a]'
      }`}
      style={{
        boxShadow: !isHidden && hovered ? '0 0 30px rgba(0,255,136,0.12)' : 'none',
        borderColor: !isHidden && hovered ? 'rgba(0,255,136,0.35)' : undefined,
        transform: !isHidden && hovered ? 'translateY(-6px)' : 'translateY(0)',
      }}
    >
      {/* Edit mode overlay button */}
      {editMode && (
        <button
          onClick={() => onToggleHide(project.title)}
          className={`absolute top-3 left-3 z-20 flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg border transition-all duration-200 cursor-pointer ${
            isHidden
              ? 'bg-[#ff4444]/20 border-[#ff4444]/50 text-[#ff4444] hover:bg-[#ff4444]/30'
              : 'bg-[#00ff88]/15 border-[#00ff88]/40 text-[#00ff88] hover:bg-[#00ff88]/25'
          }`}
        >
          {isHidden ? <EyeOff size={13} /> : <Eye size={13} />}
          {isHidden ? 'Hidden' : 'Visible'}
        </button>
      )}

      {/* Featured / New badge */}
      {project.isNew && !editMode && (
        <div className="absolute top-4 right-4 z-10">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#00e5ff]/15 text-[#00e5ff] border border-[#00e5ff]/30 uppercase tracking-widest flex items-center gap-1">
            <Sparkles size={9} />
            New
          </span>
        </div>
      )}
      {project.featured && !project.isNew && !editMode && (
        <div className="absolute top-4 right-4 z-10">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30 uppercase tracking-widest">
            Featured
          </span>
        </div>
      )}

      {/* Top accent line */}
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-[#00ff88]/40 to-transparent transition-opacity duration-300"
        style={{ opacity: hovered && !isHidden ? 1 : 0 }}
      />

      <div className="p-6 flex flex-col flex-1">
        {/* Header */}
        <div className={`flex items-start justify-between mb-4 ${editMode ? 'mt-8' : ''}`}>
          <div className="w-10 h-10 rounded-lg bg-[#00ff88]/10 border border-[#00ff88]/20 flex items-center justify-center shrink-0">
            <Code2 size={18} className="text-[#00ff88]" />
          </div>
          <div className="flex items-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#8892a4] hover:text-[#00ff88] transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live Demo"
              className="text-[#8892a4] hover:text-[#00e5ff] transition-colors"
            >
              <ExternalLink size={18} />
            </a>
          </div>
        </div>

        {/* Title & status */}
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <h2 className="text-white font-bold text-lg group-hover:text-[#00ff88] transition-colors">
            {project.title}
          </h2>
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${statusColors[project.status]}`}>
            {project.status}
          </span>
        </div>

        {/* Description */}
        <p className="text-[#8892a4] text-sm leading-relaxed mb-4 flex-1">
          {hovered ? project.longDescription : project.description}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4 text-xs text-[#8892a4] font-mono">
          <span className="flex items-center gap-1">
            <Star size={12} className="text-[#febc2e]" />
            {project.stars}
          </span>
          <span className="flex items-center gap-1">
            <GitFork size={12} />
            {project.forks}
          </span>
          <span className="flex items-center gap-1">
            <Tag size={12} className="text-[#00e5ff]" />
            {project.category}
          </span>
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#1a1a2e] text-[#00e5ff] border border-[#1e2a3a]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [editMode, setEditMode] = useState(false);
  const [hidden, setHidden] = useState<Set<string>>(new Set());

  const { projects, newCount, loading, lastSynced } = useGithubProjects();

  // Load hidden state from localStorage on mount
  useEffect(() => {
    setHidden(getHidden());
  }, []);

  function toggleHide(title: string) {
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(title)) {
        next.delete(title);
      } else {
        next.add(title);
      }
      saveHidden(next);
      return next;
    });
  }

  const visibleProjects = editMode
    ? projects
    : projects.filter((p) => !hidden.has(p.title));

  const filtered =
    activeCategory === 'All'
      ? visibleProjects
      : visibleProjects.filter((p) => p.category === activeCategory);

  const site = 'https://satyamsingh.dev';

  // Format last synced time
  const syncedLabel = lastSynced
    ? new Date(lastSynced).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    : null;

  return (
    <>
      <Helmet>
        <title>Projects — Satyam Singh | Software Developer</title>
        <meta
          name="description"
          content="Explore Satyam Singh's software projects — full-stack web apps, APIs, and frontend tools built with React, Node.js, MongoDB, and more."
        />
        <link rel="canonical" href={`${site}/projects`} />
        <meta property="og:title" content="Projects — Satyam Singh" />
        <meta property="og:description" content="Full-stack web apps, APIs, and frontend tools by Satyam Singh." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${site}/projects`} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': `${site}/projects#webpage`,
          name: 'Projects — Satyam Singh',
          url: `${site}/projects`,
          isPartOf: { '@id': `${site}/#website` },
          about: { '@id': `${site}/#organization` },
        })}</script>
      </Helmet>

      <div className="bg-[#0a0a0f] text-white min-h-screen pt-28 pb-24">
        <div className="container mx-auto px-6">

          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-14"
          >
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-px w-8 bg-[#00ff88]" />
                  <span className="text-[#00ff88] font-mono text-sm tracking-widest uppercase">
                    My Work
                  </span>
                </div>
                <h1
                  className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-4"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Projects<span className="text-[#00ff88]">.</span>
                </h1>
                <p className="text-[#8892a4] text-base max-w-xl leading-relaxed">
                  A collection of things I&apos;ve built — from full-stack platforms to developer tools.
                  Each project is a problem I found interesting enough to solve.
                </p>

                {/* GitHub sync status */}
                <div className="flex items-center gap-2 mt-4 text-xs font-mono text-[#8892a4]">
                  <RefreshCw
                    size={12}
                    className={loading ? 'animate-spin text-[#00ff88]' : 'text-[#00ff88]'}
                  />
                  {loading ? (
                    <span className="text-[#00ff88]">Syncing with GitHub...</span>
                  ) : (
                    <span>
                      Auto-synced from GitHub
                      {syncedLabel && <span className="ml-1 text-[#8892a4]/60">· {syncedLabel}</span>}
                      {newCount > 0 && (
                        <span className="ml-2 text-[#00e5ff]">
                          · {newCount} new repo{newCount !== 1 ? 's' : ''} detected
                        </span>
                      )}
                    </span>
                  )}
                </div>
              </div>

              {/* Edit mode toggle */}
              <button
                onClick={() => setEditMode((v) => !v)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-mono transition-all duration-200 cursor-pointer self-start mt-2 ${
                  editMode
                    ? 'bg-[#00ff88] text-[#0a0a0f] border-[#00ff88] font-bold shadow-[0_0_20px_rgba(0,255,136,0.3)]'
                    : 'bg-transparent text-[#8892a4] border-[#1e2a3a] hover:border-[#00ff88]/40 hover:text-[#00ff88]'
                }`}
              >
                {editMode ? <X size={15} /> : <Settings2 size={15} />}
                {editMode ? 'Done Editing' : 'Manage Showcase'}
              </button>
            </div>

            {/* Edit mode banner */}
            <AnimatePresence>
              {editMode && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="mt-6 flex items-center gap-3 px-4 py-3 rounded-lg border border-[#00ff88]/30 bg-[#00ff88]/5 text-sm text-[#00ff88] font-mono"
                >
                  <Settings2 size={15} className="shrink-0" />
                  <span>
                    Edit mode active — click <strong>Visible / Hidden</strong> on any card to toggle its visibility.
                    {hidden.size > 0 && (
                      <span className="ml-2 text-[#ff4444]">
                        {hidden.size} project{hidden.size !== 1 ? 's' : ''} hidden.
                      </span>
                    )}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Category filter */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-2 mb-10"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-mono border transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#00ff88] text-[#0a0a0f] border-[#00ff88] font-bold shadow-[0_0_15px_rgba(0,255,136,0.3)]'
                    : 'bg-transparent text-[#8892a4] border-[#1e2a3a] hover:border-[#00ff88]/40 hover:text-[#00ff88]'
                }`}
              >
                {cat}
              </button>
            ))}
            <span className="ml-auto text-[#8892a4] text-sm font-mono self-center">
              {filtered.length} project{filtered.length !== 1 ? 's' : ''}
              {hidden.size > 0 && !editMode && (
                <span className="ml-2 text-[#8892a4]/60">({hidden.size} hidden)</span>
              )}
            </span>
          </motion.div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + String(editMode)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((project, i) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={i}
                  editMode={editMode}
                  isHidden={hidden.has(project.title)}
                  onToggleHide={toggleHide}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 text-center"
          >
            <p className="text-[#8892a4] text-sm font-mono mb-4">
              More on GitHub →
            </p>
            <a
              href="https://github.com/satsbee09"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#00ff88]/50 text-[#00ff88] font-semibold rounded-lg hover:bg-[#00ff88]/10 hover:border-[#00ff88] transition-all"
            >
              <Github size={18} />
              View All on GitHub
            </a>
          </motion.div>

        </div>
      </div>
    </>
  );
}

