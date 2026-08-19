import React, { useState } from 'react';
import { Copy, Check, Download, Palette, Code, Sliders, Sparkles, Layout, Terminal } from 'lucide-react';

const GRADIENT_THEMES = [
  { id: 'synthwave', name: 'Synthwave', bg: 'from-indigo-600 via-purple-600 to-pink-500' },
  { id: 'cyberpunk', name: 'Cyberpunk', bg: 'from-cyan-500 via-blue-600 to-fuchsia-600' },
  { id: 'aurora', name: 'Nordic Aurora', bg: 'from-emerald-500 via-teal-600 to-cyan-600' },
  { id: 'sunset', name: 'Sunset Flare', bg: 'from-amber-500 via-rose-500 to-purple-600' },
  { id: 'monochrome', name: 'Monochrome', bg: 'from-slate-700 via-slate-800 to-slate-900' },
  { id: 'emerald', name: 'Emerald Wave', bg: 'from-emerald-600 to-teal-800' }
];

const DEFAULT_CODES = {
  javascript: `// ✨ SnapCode Studio Example
async function fetchUserProfile(userId) {
  const response = await fetch(\`/api/v1/users/\${userId}\`);
  if (!response.ok) {
    throw new Error('Failed to load user state');
  }
  return response.json();
}`,
  python: `# ✨ SnapCode Python Example
def calculate_metrics(data_stream: list[float]) -> dict:
    valid_samples = [x for x in data_stream if x > 0]
    return {
        "mean": sum(valid_samples) / len(valid_samples),
        "status": "OPERATIONAL"
    }`,
  typescript: `interface UserSession {
  id: string;
  role: 'admin' | 'developer';
  active: boolean;
}

const session: UserSession = {
  id: "usr_9982",
  role: "developer",
  active: true
};`,
  rust: `fn main() {
    let message = "SnapCode Studio";
    println!("Hello, {}!", message);
}`
};

export default function InteractiveEditor() {
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(DEFAULT_CODES.javascript);
  const [selectedTheme, setSelectedTheme] = useState(GRADIENT_THEMES[0]);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [windowStyle, setWindowStyle] = useState('mac'); // 'mac' | 'win' | 'none'
  const [paddingSize, setPaddingSize] = useState('p-8'); // 'p-4' | 'p-8' | 'p-12'
  const [copied, setCopied] = useState(false);
  const [filename, setFilename] = useState('app.js');

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setCode(DEFAULT_CODES[lang] || `// ${lang} snippet\nconsole.log("Hello World");`);
    setFilename(lang === 'python' ? 'main.py' : lang === 'rust' ? 'main.rs' : 'app.js');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="editor" className="py-12 md:py-20 bg-slate-100/70 dark:bg-slate-900/60 border-y border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            LIVE INTERACTIVE SHOWCASE
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Design Your Code Card Live
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Type code in the editor below, pick a gradient theme, and customize controls in real-time.
          </p>
        </div>

        {/* Studio Controls Bar */}
        <div className="mb-6 p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 shadow-md flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          
          {/* Theme Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1 font-bold">
              <Palette className="w-3.5 h-3.5 text-indigo-500" /> Theme:
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {GRADIENT_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setSelectedTheme(theme)}
                  className={`px-2.5 py-1 rounded-md transition-all font-sans text-xs font-medium border ${
                    selectedTheme.id === theme.id 
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-transparent shadow-sm' 
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {theme.name}
                </button>
              ))}
            </div>
          </div>

          {/* Language Selector & Options */}
          <div className="flex flex-wrap items-center gap-4">
            
            <div className="flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5 text-indigo-500" />
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-800 focus:outline-none text-xs font-mono"
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="typescript">TypeScript</option>
                <option value="rust">Rust</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowLineNumbers(!showLineNumbers)}
                className={`px-2.5 py-1 rounded-md border transition-all ${
                  showLineNumbers 
                    ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30 font-bold' 
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-500 border-slate-200 dark:border-slate-800'
                }`}
              >
                Line Numbers
              </button>

              <button
                onClick={() => setWindowStyle(prev => prev === 'mac' ? 'win' : prev === 'win' ? 'none' : 'mac')}
                className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 capitalize"
              >
                Header: {windowStyle}
              </button>
            </div>

          </div>

        </div>

        {/* The Live Interactive Code Card */}
        <div className={`rounded-3xl bg-gradient-to-tr ${selectedTheme.bg} ${paddingSize} shadow-2xl transition-all duration-300 relative group`}>
          
          <div className="rounded-2xl bg-slate-950/95 border border-slate-800/80 shadow-2xl overflow-hidden backdrop-blur-md">
            
            {/* Code Card Header */}
            <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
              
              {/* Window Controls */}
              <div className="flex items-center space-x-2">
                {windowStyle === 'mac' && (
                  <>
                    <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
                  </>
                )}
                {windowStyle === 'win' && (
                  <div className="flex items-center space-x-1 font-mono text-[10px] text-slate-500">
                    <span>—</span>
                    <span>▢</span>
                    <span>✕</span>
                  </div>
                )}
                <span className="ml-2 font-mono text-xs text-slate-400 font-medium">{filename}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 uppercase font-semibold">
                  {language}
                </span>

                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-[11px] font-semibold transition-all shadow-sm"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
              </div>

            </div>

            {/* Editable Code Box */}
            <div className="p-4 md:p-6 font-mono text-xs sm:text-sm text-slate-200 leading-relaxed overflow-x-auto flex items-start gap-4">
              
              {/* Line Numbers */}
              {showLineNumbers && (
                <div className="select-none text-slate-600 text-right pr-2 border-r border-slate-800 space-y-1 font-mono">
                  {code.split('\n').map((_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>
              )}

              {/* Code Textarea */}
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                rows={Math.max(6, code.split('\n').length)}
                spellCheck="false"
                className="w-full bg-transparent text-slate-100 focus:outline-none resize-none font-mono selection:bg-indigo-500/30 leading-relaxed"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
