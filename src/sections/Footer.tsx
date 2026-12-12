import { FiGithub, FiLinkedin, FiMail, FiCode } from 'react-icons/fi';

const footerLinks = [
  { icon: FiLinkedin, href: 'https://linkedin.com/in/muhammad-ali-2989b92a8', label: 'LinkedIn' },
  { icon: FiGithub, href: 'https://github.com/Ali7-cell', label: 'GitHub' },
  { icon: FiCode, href: 'https://leetcode.com/u/ale_7/', label: 'LeetCode' },
  { icon: FiMail, href: 'mailto:aliliaqat22731279@gmail.com', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border-color)] bg-[var(--bg-surface)]/80 backdrop-blur-md py-10 px-5 sm:px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="text-[var(--text-primary)] font-bold text-[16px]">
            Muhammad <span className="text-[var(--accent-primary)]">Ali</span>
          </p>
          <p className="text-[var(--text-secondary)] text-[13px] mt-1">
            AI Engineer · Startup Founder (KiDoTales &amp; CalmSteps) · Full-Stack Developer
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {footerLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={item.label}
              title={item.label}
              className="w-11 h-11 rounded-[12px] clay-pill flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <item.icon size={17} />
            </a>
          ))}
        </div>

        <p className="text-[var(--text-muted)] text-[13px] text-center md:text-right">
          © {new Date().getFullYear()} Muhammad Ali. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
