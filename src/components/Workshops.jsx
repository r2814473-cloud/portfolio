import { motion } from 'framer-motion';
import { Wrench, Users, Image as ImageIcon } from 'lucide-react';
import { workshopsSection } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

export function WorkshopCard({ workshop, index }) {
  return (
    <TiltCard glowBorder className="h-full">
      <article className="glass-card rounded-2xl overflow-hidden flex flex-col h-full">
        {/* Workshop Image Gallery Placeholder */}
        <div className="h-44 bg-gradient-to-br from-slate-900 via-[#0e1a38] to-purple-950 p-4 flex items-center justify-center border-b border-slate-200/20 dark:border-slate-800">
          {workshop.images?.length > 0 ? (
            <img
              src={workshop.images[0]}
              alt={workshop.title}
              loading="lazy"
              className="h-full w-full object-cover rounded-xl"
            />
          ) : (
            <div className="w-full h-full rounded-xl border border-dashed border-purple-400/30 bg-purple-500/5 flex flex-col items-center justify-center text-center p-4">
              <ImageIcon className="h-7 w-7 text-purple-300 mb-2" />
              <span className="text-xs font-mono text-purple-200/80">
                Workshop Gallery Placeholder #{index + 1}
              </span>
            </div>
          )}
        </div>

        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/15 border border-purple-500/30 px-3 py-1 text-xs font-mono font-medium text-purple-600 dark:text-purple-300">
                <Users className="h-3.5 w-3.5" />
                {workshop.organizer}
              </span>
              <span className="text-xs font-mono text-slate-400">0{index + 1}</span>
            </div>

            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
              {workshop.title}
            </h3>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {workshop.summary}
            </p>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export default function Workshops() {
  return (
    <section id="workshops" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Workshops"
          title={`${workshopsSection.count} Hands-On Technical Workshops`}
          subtitle={workshopsSection.description}
        />

        <div className="mb-8 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-xl glass-card px-4 py-2 text-xs font-mono text-cyan-600 dark:text-cyan-300">
            <Wrench className="h-4 w-4" />
            <span>Conducted by {workshopsSection.organizer}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {workshopsSection.workshops.map((workshop, idx) => (
            <motion.div
              key={workshop.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <WorkshopCard workshop={workshop} index={idx} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
