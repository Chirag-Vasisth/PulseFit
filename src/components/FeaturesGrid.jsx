import React from 'react';
import { Dumbbell, ShieldCheck, Flame, Zap, Check, HeartPulse, Scale, Trophy } from 'lucide-react';

export default function FeaturesGrid() {
  const features = [
    {
      icon: Dumbbell,
      title: "100% Bodyweight Friendly",
      badge: "Zero Equipment",
      description: "No expensive gym memberships or bulky weights needed. Every workout is engineered around proven bodyweight calisthenics.",
      specs: ["No Equipment Required", "Train at Home or Park", "Scalable Exercise Formats"]
    },
    {
      icon: Flame,
      title: "Calorie Burn Accuracy",
      badge: "Science-Backed",
      description: "Estimated calorie metrics are calculated using standard METs (Metabolic Equivalent of Task) formula based on exercise intensity.",
      specs: ["METs Intensity Formula", "Real-Time Progress Bars", "Goal-Driven Rep Target"]
    },
    {
      icon: HeartPulse,
      title: "Progressive Overload Guide",
      badge: "Injury Prevention",
      description: "Step-by-step form cues ensure correct posture and safe rep progression without placing stress on joints.",
      specs: ["Form Technique Cues", "Rest Interval Guidance", "Controlled Movement Tempo"]
    },
    {
      icon: ShieldCheck,
      title: "Zero Account Spam",
      badge: "100% Free",
      description: "No mandatory sign-ups, no hidden subscription fees, and no spam emails. Open the app, generate your plan, and start working out.",
      specs: ["Zero Sign-up Forms", "100% Free Access", "Instant Local Execution"]
    }
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 font-mono text-xs font-semibold border border-orange-500/20">
            <Trophy className="w-3.5 h-3.5" />
            FITNESS PRINCIPLES & HONEST SPECS
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Built For Simple, Consistent Training
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            No marketing fluff or fake reviews. Four honest fitness pillars designed for real daily results.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center border border-orange-500/20 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-xs font-mono font-semibold border border-slate-200 dark:border-slate-800">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Specs list */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-900 space-y-2">
                  {item.specs.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400">
                      <Check className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
