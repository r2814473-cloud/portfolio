import { ArrowUp, Mail, Code2 } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { navLinks, personalInfo } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-[#050915]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-slate-200/70 dark:border-slate-800">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-500 to-purple-600 p-[1.5px]">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white dark:bg-[#060b18]">
                <span className="font-display text-lg font-bold gradient-text">
                  {personalInfo.initials}
                </span>
              </div>
            </div>
            <div>
              <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                {personalInfo.name}
              </p>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {personalInfo.tagline}
              </p>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 hover:text-cyan-500 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-cyan-400 transition-colors"
            >
              <FaGithub className="h-4 w-4" />
            </a>
            {personalInfo.social.linkedin && (
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-cyan-400 transition-colors"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
            )}
            {personalInfo.social.leetcode && (
              <a
                href={personalInfo.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="flex h-9 w-9 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-cyan-400 transition-colors"
              >
                <Code2 className="h-4 w-4" />
              </a>
            )}
            <a
              href={personalInfo.social.email ? `mailto:${personalInfo.social.email}` : '#contact'}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-300 hover:text-cyan-400 transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/15 border border-cyan-500/30 px-3 py-2 text-xs font-mono font-medium text-cyan-600 dark:text-cyan-300 hover:bg-cyan-500/25 transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 text-center">
          <p>&copy; {year} {personalInfo.name}. All rights reserved.</p>
          <p className="font-medium text-slate-700 dark:text-slate-300">
            Designed &amp; Developed by R. Saran
          </p>
          <p>Built with React and a passion for technology.</p>
        </div>
      </div>
    </footer>
  );
}
