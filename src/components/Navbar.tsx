import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import type { ThemeMode } from '../App';

interface NavbarProps {
  currentPage?: 'home' | 'case-study' | 'startup';
  onNavigate?: (page: 'home' | 'case-study' | 'startup') => void;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
}

const navLinks = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Startup', href: '#startup', id: 'startup' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Journey', href: '#case-study', id: 'case-study' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({
  currentPage = 'home',
  onNavigate,
  theme = 'light',
  onToggleTheme,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      if (currentPage !== 'home') return;

      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    linkId: string,
    href: string
  ) => {
    e.preventDefault();

    if (linkId === 'startup') {
      if (onNavigate) onNavigate('startup');
      else window.location.hash = '#startup';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setMobileOpen(false);
      return;
    }

    if (linkId === 'case-study') {
      if (onNavigate) onNavigate('case-study');
      else window.location.hash = '#case-study';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setMobileOpen(false);
      return;
    }

    if (currentPage !== 'home') {
      if (onNavigate) onNavigate('home');
      else window.location.hash = '';
      setTimeout(() => {
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 60);
    } else {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (currentPage !== 'home') {
      if (onNavigate) onNavigate('home');
      else window.location.hash = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[var(--bg-surface)]/90 backdrop-blur-md border-b border-[var(--border-color)] shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <nav
          className="max-w-[1200px] mx-auto px-5 sm:px-6 h-16 flex items-center justify-between"
          aria-label="Primary navigation"
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={handleLogoClick}
            className="flex items-center gap-2.5 min-h-[44px] group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] text-white font-bold text-xs flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              MA
            </div>
            <span className="text-[16px] font-bold text-[var(--text-primary)] tracking-tight">
              Muhammad <span className="text-[var(--accent-primary)]">Ali</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.id === 'startup'
                  ? currentPage === 'startup'
                  : link.id === 'case-study'
                  ? currentPage === 'case-study'
                  : currentPage === 'home' && activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.id, link.href)}
                  className={`px-3.5 py-2 rounded-[12px] text-[15px] font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            {/* Theme Toggle */}
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                className="ml-2 w-10 h-10 rounded-[12px] clay-pill flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
              >
                {theme === 'light' ? <FiMoon size={17} /> : <FiSun size={17} />}
              </button>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                className="w-11 h-11 rounded-[12px] clay-pill flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
              >
                {theme === 'light' ? <FiMoon size={18} /> : <FiSun size={18} />}
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-11 h-11 rounded-[12px] clay-pill flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <FiX size={21} /> : <FiMenu size={21} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden bg-slate-900/30 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Slide-Down Drawer */}
      <div
        className={`fixed top-16 left-0 right-0 z-50 md:hidden bg-[var(--bg-surface)]/98 backdrop-blur-md border-b border-[var(--border-color)] shadow-xl transition-all duration-250 ease-out ${
          mobileOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <div className="px-5 py-4 flex flex-col gap-1.5">
          {navLinks.map((link) => {
            const isActive =
              link.id === 'case-study'
                ? currentPage === 'case-study'
                : currentPage === 'home' && activeSection === link.id;

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id, link.href)}
                className={`flex items-center justify-between px-4 min-h-[44px] rounded-[12px] text-[15px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--accent-primary)]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)]" />
                )}
              </a>
            );
          })}

          <div className="mt-3 pt-3 border-t border-[var(--border-color)] grid grid-cols-2 gap-3">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact', '#contact')}
              className="btn-primary text-center"
            >
              Contact Me
            </a>
            <a
              href="/assets/images/muhammad_ali_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="btn-secondary text-center"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
