import { Github, Linkedin, Twitter, Terminal } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socials = [
    { icon: Github, href: 'https://github.com/satyamsingh', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/satyamsingh', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com/satyamsingh', label: 'Twitter' },
  ];

  return (
    <footer className="relative bg-[#0d0d1a] border-t border-[#1e2a3a]">
      {/* Neon top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00ff88]/40 to-transparent" />

      <div className="container mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded border border-[#00ff88]/50 flex items-center justify-center">
              <Terminal size={14} className="text-[#00ff88]" />
            </div>
            <div>
              <p className="font-bold text-white text-sm">Satyam Singh</p>
              <p className="text-[#8892a4] text-xs font-mono">Software Developer</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded border border-[#1e2a3a] flex items-center justify-center text-[#8892a4] hover:text-[#00ff88] hover:border-[#00ff88]/50 hover:shadow-[0_0_12px_rgba(0,255,136,0.2)] transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-[#8892a4] text-xs font-mono">
            <span className="text-[#00ff88]">©</span> {currentYear} Satyam Singh. Built with passion.
          </p>
        </div>
      </div>
    </footer>
  );
}
