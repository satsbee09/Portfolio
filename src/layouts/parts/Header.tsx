import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Terminal } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#about', label: 'About', anchor: true },
    { href: '#skills', label: 'Skills', anchor: true },
    { href: '#projects', label: 'Projects', anchor: true },
    { href: '/blog', label: 'Blog', anchor: false },
    { href: '/resume', label: 'Resume', anchor: false },
    { href: '/contact', label: 'Contact', anchor: false },
  ];

  const handleNavClick = (href: string, anchor: boolean) => {
    setIsMobileMenuOpen(false);
    if (anchor) {
      if (window.location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(href);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0a0f]/95 backdrop-blur-md border-b border-[#00ff88]/20 shadow-[0_0_30px_rgba(0,255,136,0.05)]'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img
              src="/assets/uploads/airo-logo-shimmer-horizontal.svg"
              alt="SS Logo"
              className="h-10 w-auto object-contain shrink-0"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
                if (fallback) fallback.classList.remove('hidden');
              }}
            />
            <div className="hidden flex items-center gap-2">
              <div className="w-8 h-8 rounded border border-[#00ff88] flex items-center justify-center">
                <Terminal size={14} className="text-[#00ff88]" />
              </div>
              <span className="font-bold text-white text-lg tracking-tight">
                SS<span className="text-[#00ff88]">.</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href, item.anchor)}
                className="text-sm font-medium text-[#8892a4] hover:text-[#00ff88] transition-colors duration-200 relative group cursor-pointer"
              >
                <span className="text-[#00ff88] font-mono text-xs mr-1 opacity-60">./</span>
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#00ff88] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
            <button
              onClick={() => handleNavClick('/contact', false)}
              className="px-4 py-2 text-sm font-semibold text-[#0a0a0f] bg-[#00ff88] rounded hover:bg-[#00e5ff] transition-colors duration-200 shadow-[0_0_15px_rgba(0,255,136,0.3)] cursor-pointer"
            >
              Hire Me
            </button>
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[#8892a4] hover:text-[#00ff88] transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-[#1e2a3a] py-4 bg-[#0a0a0f]/98">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href, item.anchor)}
                  className="text-sm font-medium text-[#8892a4] hover:text-[#00ff88] transition-colors py-3 px-2 text-left cursor-pointer"
                >
                  <span className="text-[#00ff88] font-mono text-xs mr-2">./</span>
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick('/contact', false)}
                className="mt-3 px-4 py-2 text-sm font-semibold text-[#0a0a0f] bg-[#00ff88] rounded w-full cursor-pointer"
              >
                Hire Me
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
