import { Helmet } from '@dr.pogodin/react-helmet';
import { useState } from 'react';
import { Mail, MapPin, Github, Linkedin, Send, CheckCircle, Clock, Zap } from 'lucide-react';

const socials = [
  {
    label: 'GitHub',
    handle: '@satsbee09',
    href: 'https://github.com/satsbee09',
    icon: Github,
    color: '#ffffff',
  },
  {
    label: 'LinkedIn',
    handle: 'Satyam Singh',
    href: 'https://www.linkedin.com/in/satyam-singh-79680b278/',
    icon: Linkedin,
    color: '#0a66c2',
  },
  {
    label: 'Email',
    handle: 'satyamsingh4921@gmail.com',
    href: 'mailto:satyamsingh4921@gmail.com',
    icon: Mail,
    color: '#00ff88',
  },
];

type FormState = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactPage() {
  const site = 'https://satyamsingh.dev';
  const canonicalUrl = `${site}/contact`;

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<FormState>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate submission — wire to a real endpoint or email skill later
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('sent');
  };

  return (
    <>
      <Helmet>
        <title>Contact — Satyam Singh | Full Stack Developer</title>
        <meta name="description" content="Get in touch with Satyam Singh — open to freelance projects, full-time roles, and collaboration opportunities." />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Contact — Satyam Singh" />
        <meta property="og:description" content="Open to freelance, full-time, and collaboration opportunities." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta name="twitter:card" content="summary" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          '@id': `${canonicalUrl}#webpage`,
          name: 'Contact — Satyam Singh',
          url: canonicalUrl,
          isPartOf: { '@id': `${site}/#website` },
          about: { '@id': `${site}/#organization` },
        })}</script>
      </Helmet>

      <main className="min-h-screen bg-[#0a0a0f] pt-24 pb-20">
        <div className="container mx-auto px-6 max-w-6xl">

          {/* Page heading */}
          <div className="mb-14">
            <p className="text-[#00ff88] font-mono text-sm mb-2">
              <span className="opacity-60">~/</span>contact
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Let's Work Together
            </h1>
            <p className="text-[#8892a4] text-lg max-w-xl">
              Have a project in mind, a role to fill, or just want to say hi? My inbox is always open.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-10">

            {/* ── Left column ── */}
            <div className="lg:col-span-2 space-y-8">

              {/* Availability badge */}
              <div className="flex items-center gap-3 px-5 py-4 bg-[#00ff88]/10 border border-[#00ff88]/25 rounded-xl">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff88] opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00ff88]" />
                </span>
                <div>
                  <p className="text-[#00ff88] font-semibold text-sm">Available for work</p>
                  <p className="text-[#8892a4] text-xs">Open to freelance & full-time roles</p>
                </div>
              </div>

              {/* Quick info */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-[#8892a4] text-sm">
                  <MapPin size={16} className="text-[#00ff88] shrink-0" />
                  India · Remote-friendly
                </div>
                <div className="flex items-center gap-3 text-[#8892a4] text-sm">
                  <Clock size={16} className="text-[#00ff88] shrink-0" />
                  IST (UTC+5:30) · Usually replies within 24 h
                </div>
                <div className="flex items-center gap-3 text-[#8892a4] text-sm">
                  <Zap size={16} className="text-[#00ff88] shrink-0" />
                  Preferred: React · Node.js · TypeScript projects
                </div>
              </div>

              {/* Social links */}
              <div>
                <h2 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Find me on</h2>
                <div className="space-y-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-3 bg-[#0d1117] border border-[#1e2a3a] rounded-xl hover:border-[#00ff88]/40 transition-colors group"
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}
                      >
                        <s.icon size={16} style={{ color: s.color }} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-medium group-hover:text-[#00ff88] transition-colors">{s.label}</p>
                        <p className="text-[#8892a4] text-xs truncate">{s.handle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Right column: form ── */}
            <div className="lg:col-span-3">
              <div className="bg-[#0d1117] border border-[#1e2a3a] rounded-2xl p-8">
                {status === 'sent' ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#00ff88]/10 flex items-center justify-center mb-6">
                      <CheckCircle size={32} className="text-[#00ff88]" />
                    </div>
                    <h2 className="text-white text-2xl font-bold mb-2">Message sent!</h2>
                    <p className="text-[#8892a4] mb-8">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                    <button
                      onClick={() => { setStatus('idle'); setForm({ name: '', email: '', subject: '', message: '' }); }}
                      className="px-6 py-2.5 text-sm font-semibold text-[#0a0a0f] bg-[#00ff88] rounded-lg hover:bg-[#00e5ff] transition-colors"
                    >
                      Send another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <h2 className="text-white font-bold text-xl mb-6">Send a message</h2>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-[#8892a4] text-xs font-semibold uppercase tracking-wider mb-2">
                          Name <span className="text-[#00ff88]">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Satyam Singh"
                          className="w-full px-4 py-3 bg-[#111827] border border-[#1e2a3a] rounded-lg text-white placeholder-[#4a5568] text-sm focus:outline-none focus:border-[#00ff88]/60 focus:ring-1 focus:ring-[#00ff88]/30 transition-colors"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-[#8892a4] text-xs font-semibold uppercase tracking-wider mb-2">
                          Email <span className="text-[#00ff88]">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className="w-full px-4 py-3 bg-[#111827] border border-[#1e2a3a] rounded-lg text-white placeholder-[#4a5568] text-sm focus:outline-none focus:border-[#00ff88]/60 focus:ring-1 focus:ring-[#00ff88]/30 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-[#8892a4] text-xs font-semibold uppercase tracking-wider mb-2">
                        Subject <span className="text-[#00ff88]">*</span>
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#111827] border border-[#1e2a3a] rounded-lg text-white text-sm focus:outline-none focus:border-[#00ff88]/60 focus:ring-1 focus:ring-[#00ff88]/30 transition-colors appearance-none"
                      >
                        <option value="" disabled>Select a topic…</option>
                        <option value="freelance">Freelance project</option>
                        <option value="fulltime">Full-time opportunity</option>
                        <option value="collaboration">Open-source collaboration</option>
                        <option value="consulting">Technical consulting</option>
                        <option value="other">Just saying hi</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-[#8892a4] text-xs font-semibold uppercase tracking-wider mb-2">
                        Message <span className="text-[#00ff88]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project, timeline, and budget…"
                        className="w-full px-4 py-3 bg-[#111827] border border-[#1e2a3a] rounded-lg text-white placeholder-[#4a5568] text-sm focus:outline-none focus:border-[#00ff88]/60 focus:ring-1 focus:ring-[#00ff88]/30 transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-[#00ff88] text-[#0a0a0f] font-bold rounded-lg hover:bg-[#00e5ff] transition-colors shadow-[0_0_20px_rgba(0,255,136,0.25)] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'sending' ? (
                        <>
                          <span className="w-4 h-4 border-2 border-[#0a0a0f]/40 border-t-[#0a0a0f] rounded-full animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Message
                        </>
                      )}
                    </button>

                    <p className="text-[#4a5568] text-xs text-center">
                      No spam, ever. I'll only use your email to reply.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
