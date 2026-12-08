import { motion } from 'framer-motion';
import { Trophy, Sparkles, Building2, Image as ImageIcon } from 'lucide-react';
import { achievements } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Achievements"
          title="Competition Awards &amp; Recognition"
          subtitle="Proven problem-solving, debugging, and project innovation in inter-collegiate technical competitions."
        />

        {/* Featured Achievement Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 p-[1.5px]"
        >
          <div className="glass-card rounded-[15px] px-6 py-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-400">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  2 Competition Awards &bull; ₹8,000 Combined Prize Money
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Won First &amp; Second Prizes at IGNITRRON&apos;26, KPR Institute of Technology
                </p>
              </div>
            </div>
            <span className="rounded-full bg-amber-500/15 border border-amber-400/40 px-4 py-1.5 text-sm font-mono font-bold text-amber-500 dark:text-amber-300">
              ₹8,000 Total Won
            </span>
          </div>
        </motion.div>

        {/* Award Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <TiltCard glowBorder className="h-full">
                <div className="glass-card rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between border border-amber-500/20">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400/20 to-orange-500/20 border border-amber-400/40 text-amber-400">
                          <Trophy className="h-6 w-6" />
                        </div>
                        <div>
                          <span className="text-xs font-mono uppercase tracking-wider text-amber-500 dark:text-amber-300">
                            {item.rank}
                          </span>
                          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                            {item.category}
                          </h3>
                        </div>
                      </div>
                      <span className="rounded-xl bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-sm font-mono font-bold text-emerald-600 dark:text-emerald-300">
                        {item.prize}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-4">
                      <span className="rounded-lg bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 font-mono text-indigo-600 dark:text-cyan-300">
                        {item.event}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="h-4 w-4 text-cyan-500" />
                        {item.institution}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>

                  {/* Certificate Image Placeholder */}
                  {item.certificateImage ? (
                    <img
                      src={item.certificateImage}
                      alt={`${item.rank} - ${item.category} certificate`}
                      loading="lazy"
                      className="w-full h-44 object-cover rounded-xl border border-slate-700/40"
                    />
                  ) : (
                    <div className="rounded-xl border border-dashed border-amber-500/30 bg-amber-500/5 p-4 flex items-center justify-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <ImageIcon className="h-4 w-4 text-amber-400" />
                      <span>Award Certificate Image Placeholder</span>
                    </div>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
