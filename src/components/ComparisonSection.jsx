import React from 'react';
import { XCircle, CheckCircle2, Layers, ArrowRight } from 'lucide-react';

export default function ComparisonSection() {
  return (
    <section id="comparison" className="py-16 md:py-24 bg-slate-100/60 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold border border-indigo-500/20">
            <Layers className="w-3.5 h-3.5" />
            QUALITY COMPARISON
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Why Screenshots Don't Cut It
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            See the visual difference between standard IDE screen captures and presentation-ready SnapCode cards.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Traditional Screenshot Card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-rose-200 dark:border-rose-900/40 shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-2 mb-6">
              <XCircle className="w-6 h-6 text-rose-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Standard Screen Capture</h3>
            </div>

            {/* Blurry Mock Visual */}
            <div className="p-4 rounded-xl bg-slate-200 dark:bg-slate-900 text-slate-400 font-mono text-xs space-y-2 opacity-60 filter blur-[0.6px] border border-slate-300 dark:border-slate-800 select-none">
              <div>const x = 10; // IDE window borders visible</div>
              <div>// Desktop background clutter</div>
              <div>// Blurry pixelated fonts at high DPI</div>
            </div>

            <ul className="mt-6 space-y-2 text-xs font-mono text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-semibold">
                <span>✕</span> Blurry text on high-resolution Retina displays
              </li>
              <li className="flex items-center gap-2">
                <span>✕</span> Cluttered IDE tabs and scrollbars shown
              </li>
              <li className="flex items-center gap-2">
                <span>✕</span> Unprofessional visual presentation
              </li>
            </ul>
          </div>

          {/* SnapCode Studio Card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-indigo-500/30 dark:border-indigo-500/30 shadow-lg relative overflow-hidden">
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle2 className="w-6 h-6 text-indigo-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">SnapCode Card</h3>
            </div>

            {/* Sharp Styled Card Visual */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 shadow-md">
              <div className="p-3 rounded-lg bg-slate-950 text-slate-100 font-mono text-xs space-y-1">
                <span className="text-indigo-400 font-bold">const</span> snap = <span className="text-emerald-400 font-bold">true</span>;
                <div className="text-slate-400">// Crisp vector math & styled gradients</div>
              </div>
            </div>

            <ul className="mt-6 space-y-2 text-xs font-mono text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold">
                <span>✓</span> Vector-sharp 4K resolution at any scale
              </li>
              <li className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold">
                <span>✓</span> Styled gradient backdrops with macOS/Win controls
              </li>
              <li className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold">
                <span>✓</span> 100% Client-side privacy & instant copy
              </li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
