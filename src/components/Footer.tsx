import React from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-black/5 dark:border-white/10 py-12 bg-white/40 dark:bg-black/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Brand info */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
              S
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">SAMANIAClabs — Vajrala Siddhu</span>
              <span className="text-[11px] text-slate-500 font-mono">© 2026 Vajrala Siddhu. All rights reserved.</span>
            </div>
          </div>

          {/* Center tagline */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
            <span>Powered by TouchDesigner, React & Three.js</span>
            <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-aluro-cyan" />
          </div>

          {/* Right Back to Top */}
          <button
            onClick={scrollToTop}
            className="group px-4 py-2 rounded-full glass-panel hover:border-blue-500/40 text-xs font-semibold flex items-center gap-2 text-slate-700 dark:text-slate-200 transition-all hover:-translate-y-1 shadow-sm"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4 text-blue-600 dark:text-aluro-cyan group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>
      </div>
    </footer>
  );
};
