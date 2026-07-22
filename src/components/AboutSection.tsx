import React, { useState } from 'react';
import { Box, Code, Palette, Zap, CheckCircle2, Terminal, Flame } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'creative' | 'frontend' | 'fullstack' | 'design'>('creative');

  const skillsData = {
    creative: [
      { name: 'TouchDesigner Generative Visuals', level: 92 },
      { name: 'WebGL & Three.js 3D Viewports', level: 90 },
      { name: 'Magic Window Parallax Shaders', level: 95 },
      { name: 'GLSL Particle Physics', level: 88 },
    ],
    frontend: [
      { name: 'React 18 & TypeScript', level: 94 },
      { name: 'Vite & Tailwind CSS', level: 96 },
      { name: 'HTML5 / CSS3 / Glassmorphism', level: 98 },
      { name: 'Webflow CMS Architecture', level: 90 },
    ],
    fullstack: [
      { name: 'Node.js & Express APIs', level: 88 },
      { name: 'RESTful Services & JSON Data', level: 90 },
      { name: 'Git & GitHub Workflow (@SIDDHUguts)', level: 92 },
      { name: 'Progressive Web Apps (PWA)', level: 92 },
    ],
    design: [
      { name: 'Spatial UI Layouts', level: 92 },
      { name: 'Figma Prototyping', level: 90 },
      { name: 'Micro-animations & Audio Sync', level: 94 },
      { name: 'Responsive Geometry', level: 96 },
    ],
  };

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="glass-pill px-4 py-1.5 rounded-full text-xs font-mono tracking-widest text-blue-600 dark:text-aluro-cyan uppercase border border-blue-500/20">
            [ ABOUT SIDDHU ]
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Full Stack Developer & <span className="text-gradient">TouchDesigner Artist</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
            Driven by curiosity, I combine software engineering with real-time generative art to build unique digital experiences.
          </p>
        </div>

        {/* 2-Column iOS Widget Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Bio & SAMANIAClabs Mission */}
          <div className="lg:col-span-6 space-y-6">
            <div className="glass-panel p-8 rounded-3xl space-y-6 relative overflow-hidden border border-white/80 dark:border-white/10 shadow-lg">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-aluro-cyan">
                  <Terminal className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Vajrala Siddhu</h3>
                  <p className="text-xs text-slate-500 font-mono">Student & Developer • Founder SAMANIAClabs</p>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                I am a student developer with 1 year of hands-on experience building web apps and real-time interactive art. My work ranges from full-stack React applications to spatial 3D "Magic Window" viewports, generative TouchDesigner flowers, and depth scanning visualizers.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                {[
                  'TouchDesigner Visuals',
                  'Magic Window Viewports',
                  'Full Stack React & Node',
                  'SAMANIAClabs Suite',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-aluro-cyan shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* SAMANIAClabs Banner */}
            <div className="glass-panel p-6 rounded-3xl border border-white/80 dark:border-white/10 flex items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-4">
                <Flame className="w-8 h-8 text-blue-600 dark:text-aluro-cyan shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">SAMANIAClabs Innovation Hub</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Experimental Lab for 3D UI, Web Apps & Audio-Visual Systems</p>
                </div>
              </div>
              <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-aluro-cyan font-bold border border-blue-500/20">
                Active
              </span>
            </div>
          </div>

          {/* Right Column: iOS Segmented Skill Matrix */}
          <div className="lg:col-span-6 glass-panel p-8 rounded-3xl border border-white/80 dark:border-white/10 shadow-lg space-y-6">
            <h3 className="text-xl font-bold flex items-center justify-between text-slate-900 dark:text-white">
              <span>Skill Matrix</span>
              <span className="text-xs font-mono text-slate-500 uppercase">1 Year Exp</span>
            </h3>

            {/* iOS Segmented Control Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-black/5 dark:bg-white/10 border border-black/5 dark:border-white/10">
              {[
                { key: 'creative', label: 'TouchDesigner', icon: Box },
                { key: 'frontend', label: 'Frontend', icon: Code },
                { key: 'fullstack', label: 'Full Stack', icon: Zap },
                { key: 'design', label: 'Spatial UI', icon: Palette },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                    activeTab === tab.key
                      ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-white shadow-sm scale-[1.02]'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <tab.icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Skill Bars */}
            <div className="space-y-4 pt-2">
              {skillsData[activeTab].map((skill) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-800 dark:text-slate-200">{skill.name}</span>
                    <span className="font-mono text-blue-600 dark:text-aluro-cyan">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 transition-all duration-700 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
