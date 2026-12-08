import { motion } from 'framer-motion';
import { Compass, Sparkles } from 'lucide-react';
import { learningRoadmap } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

export default function Learning() {
  return (
    <section id="learning" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Currently Learning"
          title="Continuous Growth Roadmap"
          subtitle="Exploring modern software engineering, AI/ML, containerization, and scalable backend architecture."
        />

        <div className="relative">
          {/* Connecting Roadmap Line (Desktop) */}
          <div
            className="hidden lg:block absolute top-1/2 left-6 right-6 h-0.5 -translate-y-1/2 bg-gradient-to-r from-cyan-500/20 via-indigo-500/40 to-purple-500/20"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {learningRoadmap.map((node, idx) => (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <TiltCard glowBorder className="h-full">
                  <div className="glass-card rounded-2xl p-5 h-full flex flex-col justify-between relative">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-xs font-mono font-bold text-cyan-600 dark:text-cyan-300">
                        0{idx + 1}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-0.5 text-[11px] font-mono text-indigo-600 dark:text-indigo-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                        {node.status}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-1">
                        <Compass className="h-3 w-3 text-purple-400" />
                        {node.category}
                      </span>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {node.topic}
                      </h3>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center gap-1.5 text-[11px] font-mono text-cyan-600 dark:text-cyan-300/80">
                      <Sparkles className="h-3 w-3" />
                      <span>Active Roadmap Node</span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
