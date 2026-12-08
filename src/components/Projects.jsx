import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderGit2,
  ExternalLink,
  Eye,
  X,
  CheckCircle2,
  Layers,
  Image as ImageIcon,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

export function ProjectCard({ project, onSelect }) {
  return (
    <TiltCard glowBorder className="h-full">
      <article className="glass-card rounded-2xl overflow-hidden flex flex-col lg:flex-row h-full">
        {/* Visual / Screenshot Placeholder */}
        <div className="lg:w-5/12 relative bg-gradient-to-br from-slate-900 via-[#0b1633] to-indigo-950 p-6 flex flex-col justify-between min-h-[260px] border-b lg:border-b-0 lg:border-r border-slate-200/20 dark:border-slate-800">
          {project.screenshots?.length > 0 ? (
            <img
              src={project.screenshots[0]}
              alt={`${project.title} preview`}
              loading="lazy"
              className="w-full h-56 object-cover rounded-xl"
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center rounded-xl border border-dashed border-cyan-500/30 bg-cyan-500/5 p-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-400 mb-3">
                <Layers className="h-7 w-7" />
              </div>
              <p className="font-display text-sm font-semibold text-white">
                {project.title}
              </p>
              <p className="mt-1 text-xs font-mono text-cyan-300/80 flex items-center gap-1">
                <ImageIcon className="h-3.5 w-3.5" />
                Screenshot Placeholder
              </p>
            </div>
          )}

          {project.featured && (
            <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/30 px-3 py-1 text-[11px] font-mono font-semibold text-cyan-300">
              <FolderGit2 className="h-3.5 w-3.5" />
              Featured Full-Stack Project
            </span>
          )}
        </div>

        {/* Project Details */}
        <div className="lg:w-7/12 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-3">
              {project.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
              {project.shortDescription}
            </p>

            {/* Key Highlights */}
            <div className="mb-5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                Core Capabilities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {project.features.slice(0, 6).map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-cyan-500 shrink-0" />
                    <span className="truncate">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1 text-xs font-mono font-medium text-indigo-700 dark:text-cyan-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200/70 dark:border-slate-800">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-cyan-500/20 hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Eye className="h-4 w-4" />
              <span>View Project Details</span>
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-cyan-400/60 transition-colors"
              >
                <FaGithub className="h-4 w-4" />
                <span>GitHub Repository</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20 transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Projects"
          title="Featured Engineering Work"
          subtitle="Real-world full-stack software built with clean architecture, relational databases, and RESTful APIs."
        />

        <div className="space-y-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <ProjectCard project={project} onSelect={setSelectedProject} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-2xl border border-cyan-500/30 bg-white dark:bg-[#080f20]"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-cyan-500">
                    Project Overview
                  </span>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project modal"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {selectedProject.fullDescription}
              </p>

              {/* Screenshots Gallery or Placeholder */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Screenshots
                </h4>
                {selectedProject.screenshots?.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProject.screenshots.map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt={`${selectedProject.title} screenshot ${i + 1}`}
                        loading="lazy"
                        className="rounded-xl border border-slate-700/50 object-cover w-full h-44"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-cyan-500/30 bg-cyan-500/5 p-6 text-center text-xs font-mono text-slate-500 dark:text-slate-400">
                    Add project screenshots in <code className="text-cyan-400">public/images/</code> and reference them in <code className="text-cyan-400">src/data/portfolioData.js</code>.
                  </div>
                )}
              </div>

              {/* All Features */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Implemented Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProject.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 px-3.5 py-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 text-cyan-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-mono text-cyan-700 dark:text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(selectedProject.githubUrl || selectedProject.liveUrl) && (
                <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
                    >
                      <FaGithub className="h-4 w-4" />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
