import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { educationTimeline } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

export default function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Education"
          title="Academic Journey"
          subtitle="Building a strong foundation in Computer Science, Artificial Intelligence, and Machine Learning."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Animated Line */}
          <div
            className="absolute left-3 sm:left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-cyan-400 via-indigo-500 to-purple-500 opacity-50"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {educationTimeline.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="relative"
              >
                {/* Timeline Node */}
                <div
                  className="absolute -left-[22px] sm:-left-[30px] top-6 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-indigo-600 text-white shadow-lg shadow-cyan-500/30 ring-4 ring-slate-50 dark:ring-[#040711]"
                  aria-hidden="true"
                >
                  <GraduationCap className="h-4 w-4" />
                </div>

                <TiltCard glowBorder>
                  <div className="glass-card rounded-2xl p-6 sm:p-8 ml-3">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                          {item.institution}
                        </h3>
                        <p className="text-sm sm:text-base font-medium text-indigo-600 dark:text-cyan-300 mt-1">
                          {item.degree}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-300">
                        <Award className="h-3.5 w-3.5" />
                        {item.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-4">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-cyan-500" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-purple-400" />
                        {item.location}
                      </span>
                    </div>

                    {item.highlights?.length > 0 && (
                      <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                        {item.highlights.map((hl, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    )}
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
