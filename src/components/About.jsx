import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { User, Sparkles } from 'lucide-react';
import { aboutContent, personalInfo } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

function AnimatedCounter({ value, prefix = '', suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {displayValue.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering Ideas Into Impactful Software"
          subtitle={`${personalInfo.degree} • ${personalInfo.college}`}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <TiltCard glowBorder className="h-full">
              <div className="glass-card rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        Who I Am
                      </h3>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {personalInfo.location}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                    {aboutContent.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-300">
                  <Sparkles className="h-4 w-4" />
                  <span>{personalInfo.tagline}</span>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Bento Counters Grid */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {aboutContent.counters.map((counter, idx) => (
              <TiltCard
                key={counter.label}
                glowBorder
                className={idx === 0 ? 'sm:col-span-2' : ''}
              >
                <div className="glass-card rounded-2xl p-6 h-full flex flex-col justify-center">
                  <div className="font-display text-3xl sm:text-4xl font-bold gradient-text mb-1.5">
                    <AnimatedCounter
                      value={counter.value}
                      prefix={counter.prefix}
                      suffix={counter.suffix}
                    />
                  </div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {counter.label}
                  </p>
                </div>
              </TiltCard>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
