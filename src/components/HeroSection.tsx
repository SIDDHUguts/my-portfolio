import React from 'react';
import { ArrowRight, Github, Sparkles, Code2, Cpu, Sparkle, Eye } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          
          {/* iOS Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-pill border border-blue-500/20 text-xs font-semibold tracking-wide text-slate-800 dark:text-slate-200 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span>FOUNDER @ SAMANIAClabs • CREATIVE TECHNOLOGIST & STUDENT</span>
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
            Vajrala Siddhu <br />
            <span className="text-gradient">Full Stack Developer</span> & <br className="hidden sm:inline" />
            TouchDesigner Creator
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl font-normal leading-relaxed">
            I craft 3D spatial canvas viewports ("Magic Windows"), generative interactive art in TouchDesigner, and modern web applications under <strong className="text-slate-900 dark:text-white">SAMANIAClabs</strong>.
          </p>

          {/* Call to Action Buttons - iOS Style */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-4">
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-base shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group"
            >
              <span>Explore Interactive Work</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </a>

            <a
              href="https://github.com/SIDDHUguts"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-panel text-slate-800 dark:text-slate-100 font-bold text-base hover:bg-white/80 dark:hover:bg-white/10 border border-white/80 dark:border-white/10 transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2.5"
            >
              <Github className="w-5 h-5 text-blue-600 dark:text-aluro-cyan" />
              <span>@SIDDHUguts on GitHub</span>
            </a>
          </div>

          {/* Floating Tech Stack Badges */}
          <div className="pt-10 w-full">
            <p className="text-xs uppercase tracking-widest font-mono text-slate-400 dark:text-slate-500 mb-4">
              SPECIALIZATIONS & STACK
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {[
                { name: 'TouchDesigner & GLSL', icon: Cpu, color: 'text-blue-600 dark:text-cyan-400' },
                { name: 'Magic Window 3D', icon: Eye, color: 'text-indigo-600 dark:text-purple-400' },
                { name: 'Full Stack React & Node', icon: Code2, color: 'text-purple-600 dark:text-blue-400' },
                { name: 'Interactive Visuals', icon: Sparkle, color: 'text-pink-600 dark:text-pink-400' },
              ].map((tech) => (
                <div
                  key={tech.name}
                  className="glass-panel px-4 py-2 rounded-2xl flex items-center gap-2 text-xs font-semibold border border-white/80 dark:border-white/10 hover:border-blue-500/40 transition-colors shadow-sm"
                >
                  <tech.icon className={`w-4 h-4 ${tech.color}`} />
                  <span className="text-slate-800 dark:text-slate-200">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Metrics Bar - iOS Widget style */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-12 w-full max-w-3xl border-t border-black/5 dark:border-white/10">
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-4xl font-extrabold text-gradient">1 Year</span>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">Focused Experience</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl sm:text-4xl font-extrabold text-gradient">4+</span>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">Key Core Projects</span>
            </div>
            <div className="col-span-2 md:col-span-1 flex flex-col items-center">
              <span className="text-3xl sm:text-4xl font-extrabold text-gradient">SAMANIAClabs</span>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">Creative Studio</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
