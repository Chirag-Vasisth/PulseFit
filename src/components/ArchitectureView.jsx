import React from 'react';
import { XCircle, CheckCircle2, ShieldCheck, ArrowRight, RefreshCw, Cpu, Layers, HardDrive } from 'lucide-react';

export default function ArchitectureView() {
  return (
    <section id="architecture" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-mono text-xs font-semibold border border-cyan-500/20">
            <Layers className="w-3.5 h-3.5" />
            SYSTEMS THINKING ARCHITECTURE
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            How PulseRelay Prevents Mid-Run Pipeline Crashes
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Compare traditional scraper pipelines with PulseRelay’s state-preserving circuit breaker architecture.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Traditional Pipeline Card (Fails mid-run) */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-rose-200 dark:border-rose-900/40 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 px-3 py-1 bg-rose-500/10 text-rose-600 dark:text-rose-400 font-mono text-xs font-bold rounded-bl-xl border-l border-b border-rose-500/20">
              TRADITIONAL SCRAPER PIPELINE
            </div>

            <div className="flex items-center gap-2 mb-6">
              <XCircle className="w-6 h-6 text-rose-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Fragile Ingestion (Standard ETL)</h3>
            </div>

            {/* Step flow */}
            <div className="space-y-4 font-mono text-xs">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">1. Target API / Page Request</span>
                <span className="text-emerald-500">200 OK</span>
              </div>
              
              <div className="flex justify-center">
                <ArrowRight className="w-4 h-4 text-slate-400 rotate-90" />
              </div>

              <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 flex items-center justify-between font-bold">
                <span>2. Source Anti-Bot Blocks Mid-Stream</span>
                <span>403 FORBIDDEN</span>
              </div>

              <div className="flex justify-center">
                <ArrowRight className="w-4 h-4 text-rose-400 rotate-90" />
              </div>

              <div className="p-4 rounded-lg bg-rose-950/20 border border-rose-900/40 text-rose-300 space-y-2">
                <div className="font-bold flex items-center gap-1.5 text-rose-400">
                  <XCircle className="w-4 h-4" /> RESULT: Pipeline Crash & Data Loss
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                  The job terminates with an unhandled error exception. Ingestion must restart from byte offset #0, triggering repeated bans.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-rose-600 dark:text-rose-400 font-semibold font-mono">
              ⚠️ Rate of Data Loss under Anti-Bot Protection: 42%
            </div>
          </div>

          {/* PulseRelay Architecture Card (Recovers mid-run) */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-emerald-500/30 dark:border-emerald-500/30 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold rounded-bl-xl border-l border-b border-emerald-500/20">
              PULSERELAY ARCHITECTURE
            </div>

            <div className="flex items-center gap-2 mb-6">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Adaptive Failover Gateway</h3>
            </div>

            {/* Step flow */}
            <div className="space-y-4 font-mono text-xs">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">1. Target Ingestion Stream</span>
                <span className="text-emerald-500">200 OK</span>
              </div>
              
              <div className="flex justify-center">
                <ArrowRight className="w-4 h-4 text-slate-400 rotate-90" />
              </div>

              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 flex items-center justify-between font-bold">
                <span>2. Mid-Run 403 / CAPTCHA Blocked</span>
                <span>STATE FROZEN</span>
              </div>

              <div className="flex justify-center">
                <ArrowRight className="w-4 h-4 text-emerald-400 rotate-90" />
              </div>

              <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 space-y-2">
                <div className="font-bold flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" /> RESULT: Stream Recovered in &lt; 240ms
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                  Circuit breaker quarantines blocked proxy IP, rotates TLS JA3 signature, and resumes exact byte offset position without dropping a single payload packet.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-emerald-600 dark:text-emerald-400 font-semibold font-mono">
              ✅ Guaranteed Data Completeness: 100.00%
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
