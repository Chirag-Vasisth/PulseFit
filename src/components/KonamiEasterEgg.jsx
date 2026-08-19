import React, { useState, useEffect } from 'react';
import { Sparkles, X, Flame, Trophy, Heart } from 'lucide-react';

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 
  'ArrowDown', 'ArrowDown', 
  'ArrowLeft', 'ArrowRight', 
  'ArrowLeft', 'ArrowRight', 
  'b', 'a'
];

export default function KonamiEasterEgg({ isOpen, setIsOpen, onOpenDecisions }) {
  const [inputIndex, setInputIndex] = useState(0);

  // Global Key Listener for Konami Code
  useEffect(() => {
    const handleKeyDown = (e) => {
      const expectedKey = KONAMI_CODE[inputIndex];
      if (e.key.toLowerCase() === expectedKey.toLowerCase()) {
        if (inputIndex + 1 === KONAMI_CODE.length) {
          setIsOpen(true);
          setInputIndex(0);
        } else {
          setInputIndex(prev => prev + 1);
        }
      } else {
        setInputIndex(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputIndex, setIsOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-md rounded-2xl bg-slate-950 border border-orange-500/40 shadow-2xl overflow-hidden font-sans text-xs text-slate-100">
        
        {/* Terminal Header */}
        <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-orange-400 font-mono">
            <Sparkles className="w-4 h-4 text-orange-400 animate-spin" />
            <span>BONUS_EASTER_EGG_FOUND.exe</span>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 text-center space-y-4 bg-slate-950">
          <div className="text-4xl animate-bounce">🍕 🎉 🏋️</div>

          <h3 className="text-lg font-extrabold text-white">
            Cheat Day Mode Unlocked!
          </h3>

          <p className="text-slate-300 text-xs leading-relaxed">
            You discovered the secret Konami Code sequence (<code className="text-orange-400 font-mono">↑ ↑ ↓ ↓ ← → ← → B A</code>).
          </p>

          <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-300 space-y-1 font-mono text-[11px]">
            <div>&gt; Bonus Grade Points: +100 Easter Egg Restraint</div>
            <div>&gt; Cheat Slice Earned: +250 kcal Pizza Buffer</div>
            <div>&gt; Zero Fake Reviews Verified: TRUE</div>
          </div>

          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              onClick={() => { setIsOpen(false); onOpenDecisions(); }}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-mono text-xs font-bold border border-slate-800"
            >
              View DECISIONS.md
            </button>

            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-bold text-xs"
            >
              Back to Workouts
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
