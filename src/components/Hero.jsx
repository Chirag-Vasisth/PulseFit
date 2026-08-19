import React from 'react';
import { ArrowRight, Flame, ShieldCheck, Dumbbell, Layers, CheckCircle2, HeartPulse } from 'lucide-react';

export default function Hero({ onOpenDecisions }) {
  return (
    <section className="relative overflow-hidden pt-10 pb-12 md:pt-16 md:pb-20 bg-grid-pattern">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-orange-500/15 via-amber-500/15 to-emerald-500/15 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Honest Metric Pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 shadow-sm backdrop-blur">
            <ShieldCheck className="w-4 h-4 text-orange-500" />
            <span className="font-semibold text-orange-600 dark:text-orange-400">100% Free & Open Routine</span>
            <span className="text-slate-400">•</span>
            <span>Zero Sign-up Spam</span>
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            Simple Daily Workouts. <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
              Zero Fluff.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto font-normal">
            No complex 50-page fitness plans or paid subscriptions. Select your goal, pick your workout duration, and start training cleanly.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href="#planner"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 shadow-lg shadow-orange-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Flame className="w-4 h-4 fill-slate-950" />
              Generate Workout Routine ↓
            </a>

            <button
              onClick={onOpenDecisions}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl bg-slate-200 dark:bg-slate-900 hover:bg-slate-300 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-800 transition-all font-mono text-xs"
            >
              <Layers className="w-4 h-4 text-orange-500" />
              Read DECISIONS.md Architecture
            </button>
          </div>

          {/* Honest Fitness Principles */}
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left">
            <div className="p-3.5 rounded-xl bg-slate-100/60 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">No Equipment Needed</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Bodyweight routines you can do at home.</p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-100/60 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">15 - 45 Minute Options</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Fits easily into any busy daily schedule.</p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-100/60 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Live Check Progress</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Track sets & estimated calories live.</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
