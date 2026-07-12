import { useEffect, useRef, useState } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, useInView } from 'motion/react';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Download,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Layers,
  Calendar,
  Award,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';
import { featuredProjects } from '@/data/projects';

// ─── Typewriter Hook ───────────────────────────────────────────────────────────
function useTypewriter(words: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }

    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

// ─── Count-Up Hook ─────────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1500, trigger: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, trigger]);
  return count;
}

// ─── Dot Grid Background ───────────────────────────────────────────────────────
function DotGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle, #00ff88 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0f]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-transparent to-[#0a0a0f]" />
    </div>
  );
}

// ─── Terminal Window ───────────────────────────────────────────────────────────
function TerminalWindow() {
  const lines = [
    { prompt: '~$', cmd: 'whoami', out: 'satyam_singh' },
    { prompt: '~$', cmd: 'cat skills.txt', out: 'React · Node.js · Python · MongoDB' },
    { prompt: '~$', cmd: 'cat education.txt', out: 'B.Tech CSE · GL Bajaj · 2023–2027' },
    { prompt: '~$', cmd: 'ls projects/', out: 'GigShield-AI  ArticBlog  movie_recommender' },
    { prompt: '~$', cmd: 'echo $STATUS', out: 'Open to Internships & Full-Time 🚀' },
    { prompt: '~$', cmd: '_', out: '' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' as const }}
      className="relative w-full max-w-md"
    >
      {/* Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-[#00ff88]/20 to-[#00e5ff]/20 rounded-xl blur-lg" />
      <div className="relative bg-[#0d0d1a] border border-[#1e2a3a] rounded-xl overflow-hidden shadow-2xl">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[#111122] border-b border-[#1e2a3a]">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-xs text-[#8892a4] font-mono">satyam@portfolio:~</span>
        </div>
        {/* Lines */}
        <div className="p-5 font-mono text-sm space-y-2">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.25, duration: 0.3 }}
            >
              <div className="flex items-center gap-2">
                <span className="text-[#00ff88]">{line.prompt}</span>
                <span className="text-white">{line.cmd}</span>
                {line.cmd === '_' && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="inline-block w-2 h-4 bg-[#00ff88]"
                  />
                )}
              </div>
              {line.out && (
                <div className="text-[#8892a4] pl-4 mt-0.5">{line.out}</div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Skill Chip ────────────────────────────────────────────────────────────────
function SkillChip({ label, delay = 0 }: { label: string; delay?: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.3 }}
      whileHover={{ scale: 1.05, boxShadow: '0 0 16px rgba(0,255,136,0.4)' }}
      className="inline-flex items-center px-3 py-1.5 rounded border border-[#00ff88]/30 bg-[#00ff88]/5 text-[#00ff88] text-xs font-mono cursor-default hover:border-[#00ff88]/70 hover:bg-[#00ff88]/10 transition-all duration-200"
    >
      {label}
    </motion.span>
  );
}

// ─── Project Card ──────────────────────────────────────────────────────────────
interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  status: string;
  delay?: number;
  featured?: boolean;
}

function ProjectCard({ title, description, tech, github, demo, status, delay = 0, featured = false }: ProjectCardProps) {
  const isLive = status === 'Live';
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4, ease: 'easeOut' as const }}
      whileHover={{ y: -6, boxShadow: featured ? '0 0 50px rgba(0,255,136,0.2)' : '0 0 30px rgba(0,255,136,0.12)' }}
      className={`group relative bg-[#0d0d1a] border rounded-xl p-6 hover:border-[#00ff88]/40 transition-all duration-300 flex flex-col h-full ${
        featured ? 'border-[#00ff88]/30' : 'border-[#1e2a3a]'
      }`}
    >
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-xl pointer-events-none">
        <div className="absolute top-0 right-0 w-px h-8 bg-gradient-to-b from-[#00ff88]/60 to-transparent" />
        <div className="absolute top-0 right-0 h-px w-8 bg-gradient-to-l from-[#00ff88]/60 to-transparent" />
      </div>

      {/* Header row */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#00ff88]/10 border border-[#00ff88]/20 flex items-center justify-center shrink-0">
            <Code2 size={18} className="text-[#00ff88]" />
          </div>
          {/* Status badge */}
          <span className={`text-xs font-mono px-2 py-0.5 rounded-full border ${
            isLive
              ? 'text-[#00ff88] border-[#00ff88]/40 bg-[#00ff88]/10'
              : 'text-[#00e5ff] border-[#00e5ff]/40 bg-[#00e5ff]/10'
          }`}>
            {isLive ? '● Live' : '◌ In Progress'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8892a4] hover:text-[#00ff88] transition-colors"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8892a4] hover:text-[#00e5ff] transition-colors"
            aria-label="Live Demo"
          >
            <ExternalLink size={16} />
          </a>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-white font-bold text-lg mb-2 group-hover:text-[#00ff88] transition-colors leading-snug">
        {title}
      </h3>

      {/* Description */}
      <p className="text-[#8892a4] text-sm leading-relaxed mb-5 flex-1">{description}</p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2 mt-auto">
        {tech.map((t) => (
          <span
            key={t}
            className="text-xs font-mono px-2 py-0.5 rounded bg-[#0a0a0f] border border-[#1e2a3a] text-[#8892a4] group-hover:border-[#00ff88]/20 group-hover:text-[#00ff88]/80 transition-colors"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
// ─── Timeline Item ─────────────────────────────────────────────────────────────
function TimelineItem({
  icon: Icon,
  title,
  subtitle,
  period,
  description,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4, ease: 'easeOut' as const }}
      className="relative pl-8 pb-10 last:pb-0"
    >
      {/* Neon line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#00ff88]/60 via-[#00ff88]/20 to-transparent" />
      {/* Dot */}
      <div className="absolute left-[-5px] top-1 w-[11px] h-[11px] rounded-full bg-[#00ff88] shadow-[0_0_10px_rgba(0,255,136,0.8)]" />

      <div className="bg-[#0d0d1a] border border-[#1e2a3a] rounded-xl p-5 hover:border-[#00ff88]/30 transition-colors">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#00ff88]/10 border border-[#00ff88]/20 flex items-center justify-center shrink-0">
              <Icon size={15} className="text-[#00ff88]" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">{title}</h3>
              <p className="text-[#00ff88] text-xs font-mono">{subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[#8892a4] text-xs font-mono shrink-0">
            <Calendar size={11} />
            {period}
          </div>
        </div>
        <p className="text-[#8892a4] text-sm leading-relaxed pl-11">{description}</p>
      </div>
    </motion.div>
  );
}

// ─── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({ value, label, trigger }: { value: number; label: string; trigger: boolean }) {
  const count = useCountUp(value, 1200, trigger);
  return (
    <div className="text-center">
      <div className="text-4xl font-bold text-[#00ff88] font-mono mb-1">
        {count}+
      </div>
      <div className="text-[#8892a4] text-sm">{label}</div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  const role = useTypewriter(
    ['Software Developer', 'Web Developer', 'React Enthusiast', 'Open to Internships & Full-Time'],
    75,
    2000
  );

  const aboutRef = useRef<HTMLDivElement>(null);
  const aboutInView = useInView(aboutRef, { once: true });

  const skillGroups = [
    {
      label: 'Languages',
      icon: Code2,
      skills: ['JavaScript', 'TypeScript', 'Python', 'HTML5', 'CSS3', 'C++'],
    },
    {
      label: 'Frameworks & Libraries',
      icon: Layers,
      skills: ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'Next.js', 'REST APIs'],
    },
    {
      label: 'Tools & Platforms',
      icon: Cpu,
      skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'Linux'],
    },
    {
      label: 'Databases',
      icon: Database,
      skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'],
    },
  ];

  const projects = featuredProjects;

  const timeline = [
    {
      icon: GraduationCap,
      title: 'B.Tech — Computer Science & Engineering',
      subtitle: 'G.L. Bajaj Institute of Technology & Management · Greater Noida',
      period: '2023 – 2027',
      description:
        'Pursuing a full-time B.Tech in CSE with focus on web technologies, data structures, and software engineering principles.',
    },
    {
      icon: Code2,
      title: 'Open Source Contributor',
      subtitle: 'GitHub · Various Projects',
      period: '2023 – Present',
      description:
        'Actively contributing to open-source repositories, fixing bugs, and improving documentation for community projects.',
    },
    {
      icon: Award,
      title: 'Personal Projects',
      subtitle: 'Self-Directed Learning',
      period: '2023 – Present',
      description:
        'Built multiple full-stack web applications independently, applying classroom concepts to real-world problems and shipping production-ready code.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Satyam Singh — Software Developer | Portfolio</title>
        <meta
          name="description"
          content="Satyam Singh is a B.Tech CSE student and software developer seeking internships. Skilled in React, Node.js, Python, and full-stack web development."
        />
        <meta property="og:title" content="Satyam Singh — Software Developer Portfolio" />
        <meta
          property="og:description"
          content="Campus placement-ready portfolio of Satyam Singh — web developer, problem solver, open to internships."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://satyamsingh.dev/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Satyam Singh — Software Developer Portfolio" />
        <meta name="twitter:description" content="Campus placement-ready portfolio of Satyam Singh — web developer, problem solver, open to internships." />
      </Helmet>

      <div className="bg-[#0a0a0f] text-white overflow-x-hidden">

        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section className="relative min-h-screen flex items-center pt-20">
          <DotGrid />

          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center gap-2 mb-6"
                >
                  <div className="h-px w-8 bg-[#00ff88]" />
                  <span className="text-[#00ff88] font-mono text-sm tracking-widest uppercase">
                    Available for Internships & Full-Time
                  </span>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="font-mono text-[#8892a4] text-base mb-2"
                >
                  Hi, I'm
                </motion.p>

                <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold leading-none tracking-tight mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                  <motion.span
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="block"
                  >
                    Satyam
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.25 }}
                    className="block"
                  >
                    <span className="text-[#00ff88]">Singh</span>
                    <span className="text-[#00e5ff]">.</span>
                  </motion.span>
                </h1>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-2 mb-8 h-8"
                >
                  <span className="text-[#8892a4] font-mono text-lg">&gt;</span>
                  <span className="text-[#00e5ff] font-mono text-lg font-medium">
                    {role}
                  </span>
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block w-0.5 h-5 bg-[#00e5ff]"
                  />
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-[#8892a4] text-base leading-relaxed max-w-md mb-10"
                >
                  B.Tech CSE student passionate about building scalable web applications.
                  I turn complex problems into clean, efficient code — and I'm hungry for
                  my first big opportunity.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-wrap gap-4"
                >
                  <button
                    onClick={() => {
                      window.location.href = '/projects';
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-[#00ff88] text-[#0a0a0f] font-bold rounded-lg hover:bg-[#00e5ff] transition-colors shadow-[0_0_20px_rgba(0,255,136,0.3)] hover:shadow-[0_0_25px_rgba(0,229,255,0.4)]"
                  >
                    View My Work
                    <ArrowRight size={16} />
                  </button>
                  <a
                    href="/resume.pdf"
                    download
                    className="flex items-center gap-2 px-6 py-3 border border-[#00ff88]/50 text-[#00ff88] font-semibold rounded-lg hover:bg-[#00ff88]/10 hover:border-[#00ff88] transition-all"
                  >
                    <Download size={16} />
                    Download Resume
                  </a>
                </motion.div>
              </div>

              {/* Right — Terminal */}
              <div className="flex justify-center lg:justify-end">
                <TerminalWindow />
              </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
              <span className="text-[#8892a4] text-xs font-mono">scroll</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ChevronDown size={18} className="text-[#00ff88]" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Neon divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#00ff88]/30 to-transparent" />

        {/* ── ABOUT ────────────────────────────────────────────────────────── */}
        <section id="about" className="py-24 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-12"
            >
              <span className="text-[#00ff88] font-mono text-sm">01.</span>
              <h2 className="text-3xl font-bold text-white">About Me</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#1e2a3a] to-transparent ml-4" />
            </motion.div>

            <div ref={aboutRef} className="grid md:grid-cols-2 gap-12 items-center">
              {/* Bio */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-[#8892a4] text-base leading-relaxed mb-4">
                  I'm a{' '}
                  <span className="text-white font-semibold">Computer Science student</span> with
                  a relentless drive to build things that matter. I don't just write code — I
                  engineer solutions that are clean, scalable, and built to last.
                </p>
                <p className="text-[#8892a4] text-base leading-relaxed mb-4">
                  From full-stack web apps to open-source contributions, I've spent the last
                  2+ years sharpening my skills across the entire development stack. I'm
                  actively seeking{' '}
                  <span className="text-[#00ff88] font-semibold">internship opportunities</span>{' '}
                  where I can contribute from day one.
                </p>
                <p className="text-[#8892a4] text-base leading-relaxed">
                  When I'm not coding, I'm reading about system design, contributing to
                  open source, or competing in hackathons.
                </p>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="grid grid-cols-3 gap-6"
              >
                {[
                  { value: 5, label: 'Projects Built' },
                  { value: 2, label: 'Years Coding' },
                  { value: 10, label: 'Technologies' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-[#0d0d1a] border border-[#1e2a3a] rounded-xl p-6 text-center hover:border-[#00ff88]/30 transition-colors"
                  >
                    <StatCard value={stat.value} label={stat.label} trigger={aboutInView} />
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        <div className="h-px bg-gradient-to-r from-transparent via-[#1e2a3a] to-transparent" />

        {/* ── SKILLS ───────────────────────────────────────────────────────── */}
        <section id="skills" className="py-24 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-12"
            >
              <span className="text-[#00ff88] font-mono text-sm">02.</span>
              <h2 className="text-3xl font-bold text-white">Skills</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#1e2a3a] to-transparent ml-4" />
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {skillGroups.map((group, gi) => (
                <motion.div
                  key={group.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: gi * 0.1, duration: 0.4 }}
                  className="bg-[#0d0d1a] border border-[#1e2a3a] rounded-xl p-6 hover:border-[#00ff88]/20 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-[#00ff88]/10 border border-[#00ff88]/20 flex items-center justify-center">
                      <group.icon size={15} className="text-[#00ff88]" />
                    </div>
                    <h3 className="text-white font-semibold text-sm">{group.label}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill, si) => (
                      <SkillChip key={skill} label={skill} delay={gi * 0.05 + si * 0.04} />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <div className="h-px bg-gradient-to-r from-transparent via-[#1e2a3a] to-transparent" />

        {/* ── PROJECTS ─────────────────────────────────────────────────────── */}
        <section id="projects" className="py-24 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="text-[#00ff88] font-mono text-sm">03.</span>
              <h2 className="text-3xl font-bold text-white">Projects</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#1e2a3a] to-transparent ml-4" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[#8892a4] text-sm mb-10"
            >
              A selection of things I&apos;ve built. See all on the{' '}
              <a href="/projects" className="text-[#00ff88] hover:underline">projects page</a>.
            </motion.p>

            {/* Top featured card — full width */}
            {projects[0] && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-6"
              >
                <ProjectCard {...projects[0]} status={projects[0].status} featured delay={0} />
              </motion.div>
            )}

            {/* Remaining cards — 3 col grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.slice(1).map((project, i) => (
                <ProjectCard key={project.title} {...project} status={project.status} delay={i * 0.08} />
              ))}
            </div>

            {/* View all link */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-10 flex justify-center"
            >
              <a
                href="/projects"
                className="inline-flex items-center gap-2 text-[#00ff88] font-mono text-sm border border-[#00ff88]/40 px-6 py-3 rounded-lg hover:bg-[#00ff88]/10 hover:border-[#00ff88] transition-all duration-200"
              >
                View All Projects
                <ArrowRight size={16} />
              </a>
            </motion.div>
          </div>
        </section>

        <div className="h-px bg-gradient-to-r from-transparent via-[#1e2a3a] to-transparent" />

        {/* ── EXPERIENCE / EDUCATION ───────────────────────────────────────── */}
        <section id="experience" className="py-24 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-12"
            >
              <span className="text-[#00ff88] font-mono text-sm">04.</span>
              <h2 className="text-3xl font-bold text-white">Experience & Education</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#1e2a3a] to-transparent ml-4" />
            </motion.div>

            <div className="max-w-2xl">
              {timeline.map((item, i) => (
                <TimelineItem key={item.title} {...item} delay={i * 0.15} />
              ))}
            </div>
          </div>
        </section>

        <div className="h-px bg-gradient-to-r from-transparent via-[#1e2a3a] to-transparent" />

        {/* ── CONTACT ──────────────────────────────────────────────────────── */}
        <section id="contact" className="py-24 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-12"
            >
              <span className="text-[#00ff88] font-mono text-sm">05.</span>
              <h2 className="text-3xl font-bold text-white">Get In Touch</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#1e2a3a] to-transparent ml-4" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative max-w-2xl"
            >
              {/* Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#00ff88]/10 to-[#00e5ff]/10 rounded-2xl blur-xl" />
              <div className="relative bg-[#0d0d1a] border border-[#1e2a3a] rounded-2xl p-10 hover:border-[#00ff88]/30 transition-colors">
                <p className="text-[#8892a4] text-base leading-relaxed mb-8">
                  I&apos;m actively looking for{' '}
                  <span className="text-[#00ff88] font-semibold">internship & full-time opportunities</span>{' '}
                  in software development. Whether you have a role, a project, or just want to
                  connect — my inbox is always open.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <a
                    href="mailto:satyamsingh4921@gmail.com"
                    className="flex items-center gap-3 px-5 py-3 bg-[#00ff88] text-[#0a0a0f] font-bold rounded-lg hover:bg-[#00e5ff] transition-colors shadow-[0_0_20px_rgba(0,255,136,0.25)]"
                  >
                    <Mail size={18} />
                    satyamsingh4921@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-4">
                  {[
                    { icon: Github, href: 'https://github.com/satsbee09', label: 'GitHub' },
                    { icon: Linkedin, href: 'https://www.linkedin.com/in/satyam-singh-79680b278/', label: 'LinkedIn' },
                  ].map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex items-center gap-2 text-[#8892a4] hover:text-[#00ff88] transition-colors text-sm font-mono group"
                    >
                      <Icon size={18} className="group-hover:scale-110 transition-transform" />
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

      </div>
    </>
  );
}
