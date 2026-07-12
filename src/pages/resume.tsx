import { Helmet } from '@dr.pogodin/react-helmet';
import { Download, MapPin, Mail, Github, Linkedin, ExternalLink, Calendar, Award, Code2, Briefcase, GraduationCap } from 'lucide-react';

const resumeData = {
  name: 'Satyam Singh',
  title: 'Software Developer · Open to Internships & Full-Time',
  location: 'Greater Noida, India',
  email: 'satyamsingh4921@gmail.com',
  github: 'github.com/satsbee09',
  linkedin: 'linkedin.com/in/satyam-singh-79680b278',
  summary:
    'B.Tech CSE student at G.L. Bajaj Institute of Technology & Management, passionate about building scalable web applications. Proficient in React, Node.js, and full-stack development. Actively seeking internship and full-time opportunities to contribute from day one.',

  experience: [
    {
      role: 'Self-Directed Projects & Open Source',
      company: 'Independent / GitHub',
      period: '2023 – Present',
      location: 'Remote',
      bullets: [
        'Built and shipped multiple full-stack web applications using React, Node.js, and MongoDB',
        'Contributed to open-source repositories — bug fixes, documentation, and feature additions',
        'Applied data structures and algorithms knowledge to solve real-world engineering problems',
        'Continuously learning through personal projects, online courses, and developer communities',
      ],
    },
  ],

  education: [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'G.L. Bajaj Institute of Technology & Management',
      period: '2023 – 2027',
      location: 'Greater Noida, India',
      details: 'Relevant coursework: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, Web Technologies',
    },
  ],

  skills: {
    Languages: ['JavaScript', 'TypeScript', 'Python', 'C++', 'SQL'],
    Frontend: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Next.js'],
    Backend: ['Node.js', 'Express.js', 'REST APIs'],
    Databases: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'],
    Tools: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'Linux'],
  },

  projects: [
    {
      name: 'GigShield AI',
      tech: 'JavaScript · Node.js · AI/ML',
      description: 'AI platform built at DEVTRAIL Hackathon to help gig workers understand contracts and know their rights.',
      link: 'github.com/satsbee09/GigShield-AI',
    },
    {
      name: 'ArticBlog',
      tech: 'JavaScript · Node.js · HTML · CSS',
      description: 'Full-featured blog platform with article creation, categories, and a clean reading experience.',
      link: 'github.com/satsbee09/ArticBlog',
    },
    {
      name: 'Movie Recommender System',
      tech: 'Python · pandas · scikit-learn',
      description: 'ML project recommending movies using content-based filtering and cosine similarity.',
      link: 'github.com/satsbee09/movie_recomneder-system',
    },
  ],

  achievements: [
    { icon: '🎓', text: 'B.Tech CSE — G.L. Bajaj Institute of Technology & Management (2023–2027)' },
    { icon: '🏆', text: 'Hackathon Participant — DEVTRAIL Hackathon (GigShield AI project)' },
    { icon: '💻', text: 'Active open-source contributor on GitHub (@satsbee09)' },
    { icon: '🚀', text: 'Built and deployed multiple full-stack & ML projects independently' },
  ],

  certifications: [] as { name: string; issuer: string; year: string }[],
};

export default function ResumePage() {
  const site = 'https://satyamsingh.dev';
  const canonicalUrl = `${site}/resume`;

  return (
    <>
      <Helmet>
        <title>Resume — Satyam Singh | Full Stack Developer</title>
        <meta
          name="description"
          content="Resume of Satyam Singh — Full Stack Developer with experience in React, Node.js, TypeScript, and cloud technologies."
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Resume — Satyam Singh" />
        <meta property="og:description" content="Full Stack Developer · React · Node.js · TypeScript" />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content={canonicalUrl} />
        <meta name="twitter:card" content="summary" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          '@id': `${canonicalUrl}#webpage`,
          name: 'Resume — Satyam Singh',
          url: canonicalUrl,
          isPartOf: { '@id': `${site}/#website` },
          about: { '@id': `${site}/#organization` },
        })}</script>
      </Helmet>

      <main className="min-h-screen bg-[#0a0a0f] pt-24 pb-20">
        {/* Page Header */}
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
            <div>
              <p className="text-[#00ff88] font-mono text-sm mb-2">
                <span className="opacity-60">~/</span>resume
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                Curriculum Vitae
              </h1>
            </div>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#00ff88] text-[#0a0a0f] font-semibold rounded-lg hover:bg-[#00e5ff] transition-colors duration-200 shadow-[0_0_20px_rgba(0,255,136,0.3)] self-start sm:self-auto"
            >
              <Download size={18} />
              Download PDF
            </a>
          </div>

          {/* Resume Card */}
          <div className="bg-[#0d1117] border border-[#1e2a3a] rounded-2xl overflow-hidden shadow-2xl">

            {/* ── Header ── */}
            <div className="relative bg-gradient-to-br from-[#0d1117] to-[#111827] border-b border-[#1e2a3a] px-8 py-10 overflow-hidden">
              {/* Glow blobs */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#00ff88]/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#00f6ff]/5 rounded-full blur-3xl pointer-events-none" />

              <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div>
                  <h2 className="text-4xl md:text-5xl font-black text-white mb-1">
                    {resumeData.name}
                  </h2>
                  <p className="text-xl text-[#00ff88] font-mono font-semibold mb-4">
                    {resumeData.title}
                  </p>
                  <p className="text-[#8892a4] max-w-xl leading-relaxed">
                    {resumeData.summary}
                  </p>
                </div>

                <div className="flex flex-col gap-2 text-sm text-[#8892a4] shrink-0">
                  <a href={`mailto:${resumeData.email}`} className="flex items-center gap-2 hover:text-[#00ff88] transition-colors">
                    <Mail size={14} className="text-[#00ff88]" />
                    {resumeData.email}
                  </a>
                  <span className="flex items-center gap-2">
                    <MapPin size={14} className="text-[#00ff88]" />
                    {resumeData.location}
                  </span>
                  <a href={`https://${resumeData.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#00ff88] transition-colors">
                    <Github size={14} className="text-[#00ff88]" />
                    {resumeData.github}
                  </a>
                  <a href={`https://www.${resumeData.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#00ff88] transition-colors">
                    <Linkedin size={14} className="text-[#00ff88]" />
                    {resumeData.linkedin}
                  </a>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-12">

              {/* ── Experience ── */}
              <section>
                <SectionHeading icon={<Briefcase size={18} />} title="Experience" />
                <div className="space-y-8 mt-6">
                  {resumeData.experience.map((job, i) => (
                    <div key={i} className="relative pl-6 border-l border-[#1e2a3a]">
                      <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#00ff88] shadow-[0_0_8px_rgba(0,255,136,0.6)]" />
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                        <div>
                          <h3 className="text-white font-bold text-lg">{job.role}</h3>
                          <p className="text-[#00ff88] font-mono text-sm">{job.company}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="flex items-center gap-1.5 text-[#8892a4] text-sm justify-end">
                            <Calendar size={12} />
                            {job.period}
                          </div>
                          <div className="flex items-center gap-1.5 text-[#8892a4] text-xs justify-end mt-0.5">
                            <MapPin size={11} />
                            {job.location}
                          </div>
                        </div>
                      </div>
                      <ul className="space-y-2">
                        {job.bullets.map((b, j) => (
                          <li key={j} className="flex items-start gap-2 text-[#8892a4] text-sm leading-relaxed">
                            <span className="text-[#00ff88] mt-1.5 shrink-0">▸</span>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Education ── */}
              <section>
                <SectionHeading icon={<GraduationCap size={18} />} title="Education" />
                <div className="space-y-6 mt-6">
                  {resumeData.education.map((edu, i) => (
                    <div key={i} className="relative pl-6 border-l border-[#1e2a3a]">
                      <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#00f6ff] shadow-[0_0_8px_rgba(0,246,255,0.6)]" />
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
                        <div>
                          <h3 className="text-white font-bold text-lg">{edu.degree}</h3>
                          <p className="text-[#00f6ff] font-mono text-sm">{edu.institution}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="flex items-center gap-1.5 text-[#8892a4] text-sm justify-end">
                            <Calendar size={12} />
                            {edu.period}
                          </div>
                          <div className="flex items-center gap-1.5 text-[#8892a4] text-xs justify-end mt-0.5">
                            <MapPin size={11} />
                            {edu.location}
                          </div>
                        </div>
                      </div>
                      <p className="text-[#8892a4] text-sm">{edu.details}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Skills ── */}
              <section>
                <SectionHeading icon={<Code2 size={18} />} title="Technical Skills" />
                <div className="mt-6 space-y-4">
                  {Object.entries(resumeData.skills).map(([category, items]) => (
                    <div key={category} className="flex flex-col sm:flex-row sm:items-start gap-3">
                      <span className="text-[#8892a4] text-sm font-mono w-24 shrink-0 pt-0.5">{category}</span>
                      <div className="flex flex-wrap gap-2">
                        {items.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 text-xs font-semibold text-[#00ff88] bg-[#00ff88]/10 border border-[#00ff88]/20 rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Projects ── */}
              <section>
                <SectionHeading icon={<ExternalLink size={18} />} title="Featured Projects" />
                <div className="mt-6 grid sm:grid-cols-3 gap-4">
                  {resumeData.projects.map((project, i) => (
                    <div
                      key={i}
                      className="p-4 bg-[#111827] border border-[#1e2a3a] rounded-xl hover:border-[#00ff88]/40 transition-colors group"
                    >
                      <h3 className="text-white font-bold mb-1 group-hover:text-[#00ff88] transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-[#00ff88] font-mono text-xs mb-2 opacity-70">{project.tech}</p>
                      <p className="text-[#8892a4] text-xs leading-relaxed">{project.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Achievements & Certifications ── */}
              <div className="grid md:grid-cols-2 gap-8">
                <section>
                  <SectionHeading icon={<Award size={18} />} title="Achievements" />
                  <ul className="mt-6 space-y-3">
                    {resumeData.achievements.map((a, i) => (
                      <li key={i} className="flex items-start gap-3 text-[#8892a4] text-sm">
                        <span className="text-base shrink-0">{a.icon}</span>
                        {a.text}
                      </li>
                    ))}
                  </ul>
                </section>

                {resumeData.certifications.length > 0 && (
                  <section>
                    <SectionHeading icon={<Award size={18} />} title="Certifications" />
                    <ul className="mt-6 space-y-4">
                      {resumeData.certifications.map((cert, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#00ff88] mt-2 shrink-0" />
                          <div>
                            <p className="text-white text-sm font-semibold">{cert.name}</p>
                            <p className="text-[#8892a4] text-xs">{cert.issuer} · {cert.year}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>

            </div>

            {/* Footer strip */}
            <div className="border-t border-[#1e2a3a] px-8 py-4 flex items-center justify-between">
              <p className="text-[#8892a4] text-xs font-mono">
                Last updated: June 2026
              </p>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-1.5 text-xs text-[#00ff88] hover:text-[#00e5ff] transition-colors font-mono"
              >
                <Download size={12} />
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

function SectionHeading({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#00ff88]/10 text-[#00ff88]">
        {icon}
      </div>
      <h2 className="text-white font-bold text-xl">{title}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-[#1e2a3a] to-transparent" />
    </div>
  );
}
