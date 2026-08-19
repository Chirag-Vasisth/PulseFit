import React from 'react';
import { Cpu, Lock, Network, FileCode, Check, Shield } from 'lucide-react';

export default function ResilienceFeatures() {
  const features = [
    {
      icon: Cpu,
      title: "Stream Cursor State Preservation",
      badge: "Zero Re-runs",
      description: "Standard scrapers restart from scratch when banned, causing infinite block loops. PulseRelay checkpoints byte offsets every 100ms. On failover, execution resumes from the exact last successful record.",
      specs: ["100ms WAL Checkpoints", "Byte-range resume headers", "Zero payload duplicate ingestion"]
    },
    {
      icon: Lock,
      title: "TLS JA3 Fingerprint Rotation",
      badge: "Anti-Fingerprint",
      description: "Modern anti-bot solutions evaluate TLS extension orders and HTTP/2 settings frames. PulseRelay dynamically mutates TLS client fingerprints to match real Chrome, Safari, and Firefox signatures.",
      specs: ["Dynamic JA3 Hash Mutation", "HTTP/2 Frame Pseudo-headers", "Header Order Matching"]
    },
    {
      icon: Network,
      title: "Multi-Region Proxy Circuit Breaker",
      badge: "Auto Quarantine",
      description: "When an IP node returns a 403 or 429 status, PulseRelay’s active circuit breaker quarantines the node for 15 minutes, routing subsequent packets to healthy nodes without stalling the pipeline.",
      specs: ["Automated 15-min Quarantine", "Latency-aware Proxy Mesh", "IP Pool Health Telemetry"]
    },
    {
      icon: FileCode,
      title: "Deterministic AST Schema Fallbacks",
      badge: "Schema Resilient",
      description: "Target websites often change CSS classes or JSON keys mid-stream to disrupt scrapers. PulseRelay utilizes fallback AST paths and fuzzy key matching to gracefully handle structural layout shifts.",
      specs: ["Fuzzy Key Match Engine", "Multiple Selector Tree", "Schema Change Alert Hooks"]
    }
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-slate-100/60 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-semibold border border-emerald-500/20">
            <Shield className="w-3.5 h-3.5" />
            ENGINEERING SPECIFICATIONS
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Built For High-Scale Ingestion Resilience
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            No marketing fluff. Just four fundamental technical pillars engineered to defeat target anti-bot blocks mid-run.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-xs font-mono font-semibold border border-slate-200 dark:border-slate-800">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Technical checklist */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-900 space-y-2">
                  {item.specs.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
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
