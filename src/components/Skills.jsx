import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiC,
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiHtml5,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiDocker,
  SiLinux,
  SiPostman,
  SiXampp,
  SiNginx,
} from 'react-icons/si';
import { FaJava, FaCss3Alt } from 'react-icons/fa';
import {
  Code2,
  Database,
  Cpu,
  Brain,
  GitBranch,
  Lightbulb,
  Webhook,
  Boxes,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

const iconMap = {
  c: { Icon: SiC, color: 'text-sky-400' },
  cpp: { Icon: SiCplusplus, color: 'text-blue-500' },
  java: { Icon: FaJava, color: 'text-orange-400' },
  python: { Icon: SiPython, color: 'text-amber-400' },
  javascript: { Icon: SiJavascript, color: 'text-yellow-400' },
  html5: { Icon: SiHtml5, color: 'text-orange-500' },
  css3: { Icon: FaCss3Alt, color: 'text-blue-400' },
  react: { Icon: SiReact, color: 'text-cyan-400' },
  nodejs: { Icon: SiNodedotjs, color: 'text-emerald-500' },
  express: { Icon: SiExpress, color: 'text-slate-300' },
  springboot: { Icon: SiSpringboot, color: 'text-emerald-400' },
  api: { Icon: Webhook, color: 'text-indigo-400' },
  mysql: { Icon: SiMysql, color: 'text-sky-500' },
  mongodb: { Icon: SiMongodb, color: 'text-green-500' },
  git: { Icon: SiGit, color: 'text-orange-500' },
  github: { Icon: SiGithub, color: 'text-slate-200' },
  docker: { Icon: SiDocker, color: 'text-sky-400' },
  linux: { Icon: SiLinux, color: 'text-amber-300' },
  postman: { Icon: SiPostman, color: 'text-orange-400' },
  vscode: { Icon: Code2, color: 'text-blue-400' },
  xampp: { Icon: SiXampp, color: 'text-orange-400' },
  nginx: { Icon: SiNginx, color: 'text-emerald-400' },
  dsa: { Icon: GitBranch, color: 'text-cyan-400' },
  oop: { Icon: Boxes, color: 'text-indigo-400' },
  dbms: { Icon: Database, color: 'text-sky-400' },
  ai: { Icon: Brain, color: 'text-purple-400' },
  ml: { Icon: Cpu, color: 'text-pink-400' },
  problem: { Icon: Lightbulb, color: 'text-amber-400' },
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0].id);

  const currentCategory =
    skillCategories.find((cat) => cat.id === activeTab) || skillCategories[0];

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Technologies &amp; Engineering Foundations"
          subtitle="Categorized toolkit distinguishing technologies I am familiar with from areas I am actively learning."
        />

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8 text-xs font-mono">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-600 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Familiar / Hands-on
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-cyan-600 dark:text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            Currently Learning
          </span>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Skill Categories"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {skillCategories.map((category) => {
            const isActive = category.id === activeTab;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(category.id)}
                className={`relative rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'text-white shadow-md shadow-cyan-500/20'
                    : 'glass-card text-slate-600 dark:text-slate-300 hover:border-cyan-400/50'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 -z-10"
                  />
                )}
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Skill Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {currentCategory.skills.map((skill) => {
              const entry = iconMap[skill.iconKey] || {
                Icon: Code2,
                color: 'text-cyan-400',
              };
              const IconComponent = entry.Icon;
              const isLearning = skill.status === 'learning';

              return (
                <TiltCard key={skill.name} glowBorder>
                  <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4 h-full">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 ${entry.color}`}
                      >
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
                          {skill.name}
                        </h3>
                        <span
                          className={`mt-1 inline-flex items-center gap-1.5 text-[11px] font-mono ${
                            isLearning
                              ? 'text-cyan-600 dark:text-cyan-300'
                              : 'text-emerald-600 dark:text-emerald-300'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isLearning ? 'bg-cyan-400' : 'bg-emerald-400'
                            }`}
                          />
                          {isLearning ? 'Currently Learning' : 'Familiar'}
                        </span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
