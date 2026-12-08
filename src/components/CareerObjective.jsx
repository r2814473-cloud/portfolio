import { motion } from 'framer-motion';
import { Target } from 'lucide-react';
import { careerObjective } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

export default function CareerObjective() {
  return (
    <section id="objective" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          eyebrow="Career Objective"
          title="Vision &amp; Long-Term Focus"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <TiltCard glowBorder>
            <div className="glass-card rounded-2xl p-6 sm:p-10 text-center">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400">
                <Target className="h-6 w-6" />
              </div>

              <div className="space-y-4 text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
                {careerObjective.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
