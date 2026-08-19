import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkoutPlanner from './components/WorkoutPlanner';
import FeaturesGrid from './components/FeaturesGrid';
import DecisionsModal from './components/DecisionsModal';
import KonamiEasterEgg from './components/KonamiEasterEgg';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('pulsefit_theme');
    if (saved !== null) {
      return saved === 'dark';
    }
    return true; // Default dark mode
  });

  const [decisionsOpen, setDecisionsOpen] = useState(false);
  const [easterEggOpen, setEasterEggOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('pulsefit_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('pulsefit_theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-orange-500/20 selection:text-orange-400">
      
      {/* Navigation */}
      <Navbar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        onOpenDecisions={() => setDecisionsOpen(true)}
        onOpenEasterEgg={() => setEasterEggOpen(true)} 
      />

      {/* Main Content */}
      <main>
        <Hero onOpenDecisions={() => setDecisionsOpen(true)} />
        <WorkoutPlanner />
        <FeaturesGrid />
      </main>

      {/* Footer */}
      <Footer 
        onOpenDecisions={() => setDecisionsOpen(true)}
        onOpenEasterEgg={() => setEasterEggOpen(true)}
      />

      {/* Modals */}
      <DecisionsModal 
        isOpen={decisionsOpen} 
        onClose={() => setDecisionsOpen(false)} 
      />

      <KonamiEasterEgg 
        isOpen={easterEggOpen} 
        setIsOpen={setEasterEggOpen}
        onOpenDecisions={() => setDecisionsOpen(true)}
      />

    </div>
  );
}
