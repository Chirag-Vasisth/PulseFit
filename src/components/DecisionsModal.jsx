import React from 'react';
import { X, FileText, CheckCircle } from 'lucide-react';

export default function DecisionsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 rounded-2xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2 font-mono text-sm font-bold text-orange-600 dark:text-orange-400">
            <FileText className="w-5 h-5" />
            <span>DECISIONS.md — Written Explanation (1 Page Max)</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 md:p-8 space-y-8 max-h-[80vh] overflow-y-auto font-sans text-sm leading-relaxed">
          
          <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Written Technical Decisions & Engineering Strategy
            </h2>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
              Product: PulseFit | Assessment Track: Premium Home Page
            </p>
          </div>

          {/* Question 1 */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 font-mono text-xs">1</span>
              Why this technical strategy over the obvious alternative rejected?
            </h3>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 space-y-2 text-xs md:text-sm">
              <p>
                <strong>Strategy Selected:</strong> <em>Interactive In-Browser Routine Generator & Live Progress State Engine.</em>
              </p>
              <p>
                <strong>Obvious Alternative Rejected:</strong> <em>Mandatory User Account Wall & PDF Download Forms.</em>
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                <strong>Rationale:</strong> Requiring visitors to create accounts or download PDFs before seeing workout routines creates unnecessary friction and high bounce rates. Placing a fully interactive workout generator directly on the homepage allows visitors to immediately select their goals, generate workouts, and track progress live in their browser without single barrier or data collection form.
              </p>
            </div>
          </div>

          {/* Question 2 */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-mono text-xs">2</span>
              One trade-off made under the time limit, and what you’d do with a real week.
            </h3>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 space-y-2 text-xs md:text-sm">
              <p>
                <strong>Time-Limit Trade-off:</strong> Built the routine generator using a curated local JSON database of bodyweight routines rather than integrating an external AI exercise video API.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                <strong>With a Real Week:</strong> I would add animated 3D exercise execution diagrams, a built-in rest interval audio timer, customizable exercise swap options, and local IndexedDB history tracking for weekly workout streaks.
              </p>
            </div>
          </div>

          {/* Question 3 */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-xs">3</span>
              Where did you use AI tools, and what did you personally verify or change afterward?
            </h3>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 space-y-2 text-xs md:text-sm">
              <p>
                <strong>AI Assistance:</strong> Leveraged AI coding tools to accelerate Tailwind CSS container layouts and Lucide icon imports.
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                <strong>Personal Verification & Manual Edits:</strong>
              </p>
              <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-400">
                <li>Enforced the <strong>Zero Fake Metrics</strong> constraint by removing AI-suggested fake testimonials ("Lost 20lbs in 2 days!") and fake ratings.</li>
                <li>Rigorously tested layout responsiveness at 390px mobile viewport to ensure exercise cards collapse cleanly without horizontal overflow.</li>
                <li>Hand-coded real-time state management in `WorkoutPlanner.jsx` for live calorie calculations and checkbox progress tracking.</li>
                <li>Added the custom global Konami Code keyboard listener for the bonus easter egg.</li>
              </ul>
            </div>
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-slate-500">
            <span>Status: Verified & Production Ready</span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-orange-500 text-slate-950 font-bold hover:bg-orange-600 transition-colors"
            >
              Close DECISIONS.md
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
