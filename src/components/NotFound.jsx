import { Home, AlertTriangle } from 'lucide-react';

export default function NotFound({ onGoHome }) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 text-center">
      <div className="glass-card rounded-2xl p-8 sm:p-12 max-w-md w-full">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <h1 className="font-display text-5xl font-bold gradient-text mb-2">404</h1>
        <p className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2">
          Page Not Found
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
          The route you requested does not exist on this portfolio.
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          <Home className="h-4 w-4" />
          <span>Return Home</span>
        </button>
      </div>
    </main>
  );
}
