import React, { useState } from 'react';
import { Dumbbell, Sun, Moon, Flame, FileText, Menu, X, Zap } from 'lucide-react';

export default function Navbar({ darkMode, setDarkMode, onOpenDecisions, onOpenEasterEgg }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 glass-panel transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <div className="flex items-center space-x-3">
            <div 
              onClick={onOpenEasterEgg}
              title="Click for Easter Egg secret!"
              className="cursor-pointer flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-500 text-slate-950 font-bold shadow-md shadow-orange-500/20 hover:scale-105 transition-transform"
            >
              <Dumbbell className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                PulseFit <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">v1.0</span>
              </span>
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 hidden sm:inline">Simple Workout Planner</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <a href="#planner" className="text-slate-600 hover:text-orange-600 dark:text-slate-300 dark:hover:text-orange-400 transition-colors">
              Workout Planner
            </a>
            <a href="#features" className="text-slate-600 hover:text-orange-600 dark:text-slate-300 dark:hover:text-orange-400 transition-colors">
              Fitness Principles
            </a>
            <button
              onClick={onOpenDecisions}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 hover:bg-orange-500/20 transition-all font-mono text-xs font-semibold"
            >
              <FileText className="w-3.5 h-3.5" />
              DECISIONS.md
            </button>
          </div>

          {/* Theme & CTA */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-800"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            <a
              href="#planner"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-orange-500 hover:bg-orange-600 text-slate-950 font-bold shadow-sm transition-all"
            >
              <Flame className="w-3.5 h-3.5 fill-slate-950" />
              Generate Routine
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 pt-2 pb-4 space-y-3 text-sm">
          <a
            href="#planner"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md hover:bg-slate-200 dark:hover:bg-slate-900 font-medium text-slate-700 dark:text-slate-200"
          >
            Workout Planner
          </a>
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md hover:bg-slate-200 dark:hover:bg-slate-900 font-medium text-slate-700 dark:text-slate-200"
          >
            Fitness Principles
          </a>
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenDecisions(); }}
            className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-md bg-orange-500/10 text-orange-600 dark:text-orange-400 font-mono text-xs font-semibold"
          >
            <FileText className="w-4 h-4" />
            View DECISIONS.md
          </button>
        </div>
      )}
    </nav>
  );
}
