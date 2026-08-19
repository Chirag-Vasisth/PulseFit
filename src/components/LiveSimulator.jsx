import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, AlertTriangle, ShieldAlert, CheckCircle, RefreshCw, Terminal, Cpu, Database, Server, Zap, RotateCcw } from 'lucide-react';

export default function LiveSimulator() {
  const [streamState, setStreamState] = useState('streaming'); // 'streaming' | 'blocked' | 'recovering' | 'recovered'
  const [recordsCount, setRecordsCount] = useState(14820);
  const [activeProxy, setActiveProxy] = useState('US-East-Node-04');
  const [proxyHealth, setProxyHealth] = useState({
    'US-East-Node-04': 'healthy',
    'EU-Central-Node-09': 'healthy',
    'AP-East-Node-02': 'healthy',
    'Rotated-TLS-Mesh': 'standby'
  });
  const [recoveryTime, setRecoveryTime] = useState(null);
  const [activeBlockType, setActiveBlockType] = useState(null);

  const [logs, setLogs] = useState([
    { id: 1, type: 'INFO', time: '14:20:01', msg: 'Connected to source stream target: https://api.datasource.org/v2/events' },
    { id: 2, type: 'INFO', time: '14:20:02', msg: 'Ingestion cursor established at offset #14800. Stream speed ~120 rec/sec.' },
    { id: 3, type: 'SUCCESS', time: '14:20:03', msg: 'Stream packet batch #14820 ingested cleanly into storage sink.' }
  ]);

  const logEndRef = useRef(null);

  // Auto scroll logs
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Continuous stream simulator when in 'streaming' or 'recovered' state
  useEffect(() => {
    if (streamState === 'streaming' || streamState === 'recovered') {
      const interval = setInterval(() => {
        setRecordsCount(prev => prev + Math.floor(Math.random() * 5) + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [streamState]);

  // Add log helper
  const addLog = (type, msg) => {
    const timeStr = new Date().toLocaleTimeString('en-US', { hour12: false });
    setLogs(prev => [...prev.slice(-30), { id: Date.now() + Math.random(), type, time: timeStr, msg }]);
  };

  // Trigger mid-run simulation
  const handleTriggerBlock = (blockType) => {
    if (streamState === 'recovering') return;

    setActiveBlockType(blockType);
    setStreamState('blocked');
    setRecoveryTime(null);

    if (blockType === '403') {
      addLog('WARN', '⚠️ TARGET ANTI-BOT DETECTED: HTTP 403 Forbidden received mid-stream on node [US-East-Node-04]');
      addLog('BLOCK', '❌ Source IP 192.0.2.45 blocked mid-run. Cloudflare Turnstile JavaScript challenge issued.');
      setProxyHealth(prev => ({ ...prev, 'US-East-Node-04': 'banned' }));
    } else if (blockType === '429') {
      addLog('WARN', '⚠️ RATE LIMIT EXCEEDED: HTTP 429 Too Many Requests on node [US-East-Node-04]');
      addLog('BLOCK', '❌ Retry-After header: 60s. IP rate-bucket exhausted mid-run.');
      setProxyHealth(prev => ({ ...prev, 'US-East-Node-04': 'rate_limited' }));
    } else if (blockType === 'schema') {
      addLog('WARN', '⚠️ DOM SCHEMA SHIFT: Unexpected JSON payload signature at record #14,890');
      addLog('BLOCK', '❌ Key "product_price" missing in target payload. Fallback selector required.');
    }

    // Auto trigger failover recovery after 1.2s
    setTimeout(() => {
      executeFailover(blockType);
    }, 1200);
  };

  const executeFailover = (blockType) => {
    setStreamState('recovering');
    addLog('INFO', `[PulseRelay Engine] Triggering Circuit Breaker for offset #${recordsCount}.`);
    addLog('INFO', '[State Engine] Stream position frozen. 0 bytes lost. Initializing proxy rotation...');

    setTimeout(() => {
      const startTime = performance.now();

      if (blockType === '403') {
        setActiveProxy('Rotated-TLS-Mesh (EU-Central)');
        setProxyHealth(prev => ({ ...prev, 'Rotated-TLS-Mesh': 'healthy' }));
        addLog('RECOVERY', '[TLS Switch] Rotated JA3 fingerprint -> Chrome 122 / HTTP2 Frames.');
        addLog('RECOVERY', '[Proxy Switch] Switched ingestion route to [Rotated-TLS-Mesh].');
      } else if (blockType === '429') {
        setActiveProxy('EU-Central-Node-09');
        addLog('RECOVERY', '[Load Balancer] Splitting ingestion workers across 3 low-frequency IP nodes.');
      } else if (blockType === 'schema') {
        addLog('RECOVERY', '[Schema Parser] Invoked deterministic AST fallback selector. Restored record parsing.');
      }

      const elapsed = Math.floor(140 + Math.random() * 80);
      setRecoveryTime(elapsed);
      setStreamState('recovered');
      addLog('SUCCESS', `✅ STREAM RECOVERED IN ${elapsed}ms. Ingestion resumed at offset #${recordsCount}. 0 dropped packets.`);
    }, 1000);
  };

  const handleReset = () => {
    setStreamState('streaming');
    setActiveProxy('US-East-Node-04');
    setProxyHealth({
      'US-East-Node-04': 'healthy',
      'EU-Central-Node-09': 'healthy',
      'AP-East-Node-02': 'healthy',
      'Rotated-TLS-Mesh': 'standby'
    });
    setRecoveryTime(null);
    setActiveBlockType(null);
    addLog('INFO', 'Pipeline state manually reset to default continuous ingestion stream.');
  };

  return (
    <section id="simulator" className="py-16 md:py-24 bg-slate-100/70 dark:bg-slate-900/60 border-y border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-semibold border border-emerald-500/20">
            <Cpu className="w-3.5 h-3.5" />
            INTERACTIVE PRODUCT SHOWCASE
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Test Mid-Run Block Recovery Live
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Don't take our word for it. Click any anti-bot failure below to trigger a simulated block mid-stream and watch PulseRelay's circuit breaker recover state live in real time.
          </p>
        </div>

        {/* Simulator Container */}
        <div className="rounded-2xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl overflow-hidden">
          
          {/* Top Control Bar */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            
            {/* Stream Status Indicator */}
            <div className="flex items-center gap-3">
              {streamState === 'streaming' && (
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-mono font-semibold">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  STREAMING ACTIVE
                </span>
              )}

              {streamState === 'blocked' && (
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 text-xs font-mono font-semibold">
                  <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping"></span>
                  MID-RUN BLOCK DETECTED
                </span>
              )}

              {streamState === 'recovering' && (
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-xs font-mono font-semibold">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-500" />
                  REROUTING TLS & PROXY...
                </span>
              )}

              {streamState === 'recovered' && (
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-mono font-semibold">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  STREAM RECOVERED ({recoveryTime}ms)
                </span>
              )}

              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 hidden sm:inline">
                Active Node: <strong className="text-slate-900 dark:text-slate-200">{activeProxy}</strong>
              </span>
            </div>

            {/* Metrics Counters */}
            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                <Database className="w-3.5 h-3.5 text-emerald-500" />
                <span>Records Ingested:</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{recordsCount.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hidden md:flex">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Payload Drop:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">0.00%</span>
              </div>
            </div>

          </div>

          {/* Action Triggers Grid */}
          <div className="p-4 bg-slate-100/50 dark:bg-slate-900/40 border-b border-slate-200 dark:border-slate-800">
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 font-mono">
              Simulate Mid-Stream Failures:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              
              <button
                disabled={streamState === 'recovering'}
                onClick={() => handleTriggerBlock('403')}
                className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/30 text-xs font-semibold font-mono transition-all disabled:opacity-50"
              >
                <ShieldAlert className="w-4 h-4 text-rose-500" />
                Simulate Cloudflare 403
              </button>

              <button
                disabled={streamState === 'recovering'}
                onClick={() => handleTriggerBlock('429')}
                className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30 text-xs font-semibold font-mono transition-all disabled:opacity-50"
              >
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Simulate 429 Rate Limit
              </button>

              <button
                disabled={streamState === 'recovering'}
                onClick={() => handleTriggerBlock('schema')}
                className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 text-xs font-semibold font-mono transition-all disabled:opacity-50"
              >
                <RotateCcw className="w-4 h-4 text-cyan-500" />
                Simulate DOM Schema Shift
              </button>

              <button
                onClick={handleReset}
                className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 text-xs font-semibold font-mono transition-all"
              >
                <RefreshCw className="w-4 h-4 text-slate-500" />
                Reset Stream State
              </button>

            </div>
          </div>

          {/* Split Pane: Left Console Log | Right Proxy Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
            
            {/* Real-time Console Log (2 Cols) */}
            <div className="lg:col-span-2 p-4 bg-slate-950 font-mono text-xs text-slate-300 h-80 overflow-y-auto space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  REAL-TIME PIPELINE DIAGNOSTIC LOG
                </span>
                <span>Auto-scroll: ON</span>
              </div>

              {logs.map((log) => (
                <div key={log.id} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-slate-500 shrink-0">[{log.time}]</span>
                  
                  {log.type === 'INFO' && <span className="text-sky-400 font-bold shrink-0">[INFO]</span>}
                  {log.type === 'WARN' && <span className="text-amber-400 font-bold shrink-0">[WARN]</span>}
                  {log.type === 'BLOCK' && <span className="text-rose-400 font-bold shrink-0">[BLOCKED]</span>}
                  {log.type === 'RECOVERY' && <span className="text-emerald-400 font-bold shrink-0">[RECOVERING]</span>}
                  {log.type === 'SUCCESS' && <span className="text-emerald-300 font-bold shrink-0">[SUCCESS]</span>}

                  <span className={
                    log.type === 'BLOCK' ? 'text-rose-300' :
                    log.type === 'SUCCESS' ? 'text-emerald-200 font-semibold' :
                    log.type === 'RECOVERY' ? 'text-cyan-300' : 'text-slate-300'
                  }>
                    {log.msg}
                  </span>
                </div>
              ))}

              <div ref={logEndRef} />
            </div>

            {/* Right Side: Proxy Mesh Health Monitor (1 Col) */}
            <div className="p-4 bg-slate-50 dark:bg-slate-900/50 space-y-4">
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono flex items-center justify-between">
                <span>Proxy Mesh Node Health</span>
                <Server className="w-3.5 h-3.5 text-slate-400" />
              </div>

              <div className="space-y-2.5 text-xs font-mono">
                {Object.entries(proxyHealth).map(([nodeName, status]) => (
                  <div key={nodeName} className="p-2.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${
                        status === 'healthy' ? 'bg-emerald-500' :
                        status === 'banned' ? 'bg-rose-500 animate-pulse' :
                        status === 'rate_limited' ? 'bg-amber-500' : 'bg-slate-500'
                      }`}></span>
                      <span className="font-medium text-slate-800 dark:text-slate-200 truncate max-w-[140px]">{nodeName}</span>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                      status === 'healthy' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                      status === 'banned' ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400' :
                      status === 'rate_limited' ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400' : 'bg-slate-500/10 text-slate-400'
                    }`}>
                      {status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Recovery Mechanism Brief */}
              <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                <div className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-mono">
                  <Zap className="w-3.5 h-3.5" /> Failover Protocol:
                </div>
                <p className="text-[11px] leading-relaxed">
                  When a proxy node is banned, state is frozen at byte cursor offset. Gateway seamlessly re-issues request through a clean TLS fingerprint node.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
