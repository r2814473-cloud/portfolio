import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  ChevronDown,
  MapPin,
  Sparkles,
  Code2,
} from 'lucide-react';
import {
  SiReact,
  SiPython,
  SiSpringboot,
  SiDocker,
  SiMysql,
} from 'react-icons/si';
import { FaGithub, FaLinkedin, FaJava } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import { useTypewriter } from '../hooks/useTypewriter';

export default function Hero() {
  const typedRole = useTypewriter(personalInfo.typingRoles, 65, 35, 1600);

  const socialItems = [
    {
      name: 'GitHub',
      href: personalInfo.social.github,
      icon: FaGithub,
      configured: Boolean(personalInfo.social.github),
    },
    {
      name: 'LinkedIn',
      href: personalInfo.social.linkedin || '#contact',
      icon: FaLinkedin,
      configured: Boolean(personalInfo.social.linkedin),
    },
    {
      name: 'LeetCode',
      href: personalInfo.social.leetcode || '#contact',
      icon: Code2,
      configured: Boolean(personalInfo.social.leetcode),
    },
    {
      name: 'Email',
      href: personalInfo.social.email
        ? `mailto:${personalInfo.social.email}`
        : '#contact',
      icon: Mail,
      configured: Boolean(personalInfo.social.email),
    },
  ];

  const floatingIcons = [
    { Icon: SiReact, label: 'React', pos: 'top-2 left-2', color: 'text-cyan-400', delay: 0 },
    { Icon: SiPython, label: 'Python', pos: 'top-6 -right-3', color: 'text-amber-400', delay: 0.7 },
    { Icon: FaJava, label: 'Java', pos: 'bottom-12 -left-4', color: 'text-orange-400', delay: 1.3 },
    { Icon: SiSpringboot, label: 'Spring Boot', pos: 'bottom-2 right-4', color: 'text-emerald-400', delay: 1.9 },
    { Icon: SiDocker, label: 'Docker', pos: 'top-1/2 -right-6', color: 'text-sky-400', delay: 2.4 },
    { Icon: SiMysql, label: 'MySQL', pos: '-top-4 left-1/2', color: 'text-indigo-400', delay: 1.0 },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-mono font-medium text-cyan-700 dark:text-cyan-300 mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{personalInfo.tagline}</span>
          </div>

          <p className="text-lg sm:text-xl font-medium text-slate-600 dark:text-slate-300 mb-2">
            Hello, I&apos;m
          </p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          {/* Animated Typing Role */}
          <div className="min-h-[2.5rem] flex items-center justify-center lg:justify-start mb-5">
            <span className="font-mono text-lg sm:text-2xl font-semibold text-indigo-600 dark:text-cyan-300">
              {typedRole}
            </span>
            <span
              className="ml-1 inline-block h-6 w-0.5 bg-cyan-400 animate-pulse"
              aria-hidden="true"
            />
          </div>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-6">
            {personalInfo.heroDescription}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-8">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 px-3 py-1.5">
              <MapPin className="h-3.5 w-3.5 text-cyan-500" />
              {personalInfo.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 px-3 py-1.5">
              {personalInfo.college} ({personalInfo.academicPeriod})
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-8">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={personalInfo.resumeUrl}
              download="R_Saran_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 px-5 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-cyan-400/60 hover:text-cyan-600 dark:hover:text-cyan-300 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-5 py-3.5 text-sm font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center lg:justify-start gap-3">
            {socialItems.map((item) => {
              const SocialIcon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.configured && item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.configured && item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  title={item.configured ? item.name : `${item.name} (configure link in Contact / portfolioData.js)`}
                  aria-label={item.name}
                  className="flex h-11 w-11 items-center justify-center rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:border-cyan-400/60 hover:text-cyan-500 hover:-translate-y-1 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <SocialIcon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Right Profile Visual & Floating Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative flex h-72 w-72 sm:h-84 sm:w-84 items-center justify-center">
            {/* Animated Circular Gradient Border */}
            <div
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-500 p-[3px] animate-spin-slow shadow-[0_0_50px_rgba(56,189,248,0.28)]"
              aria-hidden="true"
            >
              <div className="h-full w-full rounded-full bg-slate-50 dark:bg-[#040711]" />
            </div>

            {/* Profile Image or Placeholder */}
            <div className="relative z-10 h-[calc(100%-16px)] w-[calc(100%-16px)] rounded-full overflow-hidden glass-card flex flex-col items-center justify-center text-center p-6">
              {personalInfo.profileImage ? (
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="h-full w-full object-cover rounded-full"
                />
              ) : (
                <>
                  <div className="mb-3 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-purple-500/20 border border-cyan-400/30">
                    <span className="font-display text-4xl font-bold gradient-text">
                      {personalInfo.initials}
                    </span>
                  </div>
                  <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {personalInfo.name}
                  </p>
                  <p className="text-xs font-mono text-cyan-600 dark:text-cyan-300 mt-1">
                    {personalInfo.role}
                  </p>
                  <span className="mt-3 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-0.5 text-[11px] font-mono text-emerald-600 dark:text-emerald-300">
                    B.E. CSE (AI &amp; ML) • 2025–2029
                  </span>
                </>
              )}
            </div>

            {/* Floating Technology Icons */}
            {floatingIcons.map((item) => {
              const FloatIcon = item.Icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: [0, -8, 0] }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.3 + item.delay * 0.1 },
                    y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: item.delay },
                  }}
                  title={item.label}
                  className={`absolute ${item.pos} z-20 flex h-11 w-11 items-center justify-center rounded-xl glass-card shadow-lg ${item.color}`}
                >
                  <FloatIcon className="h-5 w-5" />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Scroll-Down Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 0.8 },
          y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-cyan-400 transition-colors"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
