import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#040711] text-slate-100"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-[#0a1226] border border-cyan-500/30 shadow-[0_0_40px_rgba(56,189,248,0.25)]"
            >
              <span className="font-display text-3xl font-bold gradient-text">RS</span>
              <span className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 opacity-30 blur-md -z-10 animate-pulse" />
            </motion.div>

            <div className="w-48 h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                className="h-full w-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 rounded-full"
              />
            </div>

            <p className="font-mono text-xs tracking-[0.2em] uppercase text-cyan-400/80">
              Initializing Portfolio...
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
