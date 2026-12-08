import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Maximize2,
  X,
  ExternalLink,
  Clock,
  CheckCircle2,
  Image as ImageIcon,
} from 'lucide-react';
import { certifications } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

export default function Certifications() {
  const [previewCert, setPreviewCert] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Certifications"
          title="Verified Learning &amp; Credentials"
          subtitle="Continuous upskilling across Python programming, entrepreneurship, and design thinking."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <TiltCard glowBorder className="h-full">
                <article className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between h-full">
                  {/* Certificate Image / Placeholder */}
                  <div className="relative h-48 bg-gradient-to-br from-slate-900 via-[#0d1730] to-indigo-950 p-4 flex items-center justify-center border-b border-slate-200/20 dark:border-slate-800">
                    {cert.image ? (
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="h-full w-full object-cover rounded-xl"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center rounded-xl border border-dashed border-cyan-500/30 bg-cyan-500/5 w-full h-full p-4">
                        <Award className="h-8 w-8 text-cyan-400 mb-2" />
                        <span className="text-xs font-mono text-cyan-200/80">
                          Certificate Image Placeholder
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setIsFullscreen(false);
                        setPreviewCert(cert);
                      }}
                      aria-label={`Preview ${cert.title}`}
                      className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg bg-slate-900/85 backdrop-blur-md border border-cyan-400/30 px-2.5 py-1.5 text-xs font-mono text-cyan-300 hover:bg-cyan-500 hover:text-white transition-colors"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Preview</span>
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
                        {cert.title}
                      </h3>

                      <p className="text-xs font-mono text-indigo-600 dark:text-cyan-300 mb-3">
                        {cert.provider}
                      </p>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        {cert.focus}
                      </p>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-slate-200/70 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        {cert.duration && (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 px-2.5 py-1 text-slate-700 dark:text-slate-300">
                            <Clock className="h-3.5 w-3.5 text-cyan-500" />
                            {cert.duration}
                          </span>
                        )}
                        {cert.score && (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-emerald-600 dark:text-emerald-300 font-semibold">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Score: {cert.score}
                          </span>
                        )}
                      </div>

                      {cert.verificationUrl ? (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-600 dark:text-cyan-300 hover:underline"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Verify Credential</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 dark:text-slate-500">
                          <ExternalLink className="h-3 w-3" />
                          <span>Verification link placeholder</span>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Preview & Fullscreen Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`glass-card rounded-2xl p-6 shadow-2xl border border-cyan-500/30 bg-white dark:bg-[#080f20] transition-all ${
                isFullscreen ? 'w-full h-full max-w-none max-h-none flex flex-col' : 'w-full max-w-2xl'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-xl font-bold text-slate-900 dark:text-white"
                  >
                    {previewCert.title}
                  </h3>
                  <p className="text-xs font-mono text-cyan-500 mt-0.5">
                    {previewCert.provider}
                    {previewCert.score ? ` • Score: ${previewCert.score}` : ''}
                    {previewCert.duration ? ` • ${previewCert.duration}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsFullscreen((prev) => !prev)}
                    aria-label="Toggle fullscreen preview"
                    className="flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3 text-xs font-mono text-slate-700 dark:text-slate-200 hover:border-cyan-400"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close certificate preview"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-cyan-400"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 flex items-center justify-center rounded-xl bg-slate-900/90 border border-slate-800 p-4 min-h-[280px] overflow-auto">
                {previewCert.image ? (
                  <img
                    src={previewCert.image}
                    alt={previewCert.title}
                    className="max-h-[75vh] w-auto rounded-lg object-contain"
                  />
                ) : (
                  <div className="text-center py-12 px-6">
                    <ImageIcon className="h-12 w-12 text-cyan-400 mx-auto mb-3 opacity-80" />
                    <p className="font-display text-base font-semibold text-white mb-1">
                      Certificate Image Not Yet Uploaded
                    </p>
                    <p className="text-xs font-mono text-slate-400 max-w-md mx-auto">
                      Add the certificate scan to <code className="text-cyan-300">public/certificates/</code> and update <code className="text-cyan-300">src/data/portfolioData.js</code> to display it here.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
