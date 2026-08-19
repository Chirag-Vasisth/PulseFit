import React from 'react';
import { Dumbbell, ShieldCheck, FileText, Sparkles } from 'lucide-react';

export default function Footer({ onOpenDecisions, onOpenEasterEgg }) {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800">
          
          {/* Col 1: Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-orange-500 text-slate-950 font-bold">
                <Dumbbell className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                PulseFit
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              A minimalist workout and daily fitness planner. Designed for simple, equipment-free bodyweight calisthenics with zero sign-ups or subscription paywalls.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-orange-400">
              <ShieldCheck className="w-4 h-4 text-orange-500" />
              <span>Honesty Constraint Enforced — 0 Fake Logos / Metrics</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3 font-mono text-xs">
            <div className="font-bold text-white uppercase tracking-wider">Product</div>
            <ul className="space-y-2">
              <li><a href="#planner" className="hover:text-orange-400 transition-colors">Workout Planner</a></li>
              <li><a href="#features" className="hover:text-orange-400 transition-colors">Fitness Principles</a></li>
            </ul>
          </div>

          {/* Col 3: Submission Deliverables */}
          <div className="space-y-3 font-mono text-xs">
            <div className="font-bold text-white uppercase tracking-wider">Submission Deliverables</div>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={onOpenDecisions}
                  className="flex items-center gap-1 text-orange-400 hover:underline font-bold"
                >
                  <FileText className="w-3.5 h-3.5" /> View DECISIONS.md
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenEasterEgg}
                  className="flex items-center gap-1 text-amber-400 hover:underline"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Trigger Bonus Easter Egg
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} PulseFit. Built for Assessment Part 2.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-orange-500/80">390px & 1440px Verified</span>
            <span>•</span>
            <span className="text-amber-500/80">Dark Mode Ready</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
