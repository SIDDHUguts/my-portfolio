import React from 'react';
import { Briefcase, MapPin, ChevronRight } from 'lucide-react';
import { Experience } from '../types';

export const ExperienceSection: React.FC = () => {
  const experiences: Experience[] = [
    {
      period: '2025 — Present (1 Year)',
      role: 'Full Stack & Creative Technologist',
      company: 'SAMANIAClabs Studio',
      location: 'Remote / India',
      description: 'Building interactive 3D WebGL spatial viewports, TouchDesigner generative art installations, and full-stack web applications.',
      achievements: [
        'Engineered the Magic Window 3D spatial viewport featuring real-time perspective depth parallax.',
        'Created generative bioluminescent TouchDesigner particle flower simulations.',
        'Built holographic X-Ray spatial scanner visualizers using TouchDesigner & GLSL shaders.',
        'Designed SAMANIAClabs focus timer web suite with iOS-inspired glassmorphism.'
      ],
      tech: ['TouchDesigner', 'React', 'TypeScript', 'Three.js', 'WebGL', 'Tailwind']
    }
  ];

  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="glass-pill px-4 py-1.5 rounded-full text-xs font-mono tracking-widest text-blue-600 dark:text-aluro-cyan uppercase border border-blue-500/20">
            [ JOURNEY & LAB ]
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            1 Year Experience & <span className="text-gradient">SAMANIAClabs Milestones</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
            Rapidly building, experimenting, and mastering creative technology and web development.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          <h3 className="text-2xl font-extrabold flex items-center gap-3 justify-center text-slate-900 dark:text-white">
            <Briefcase className="w-6 h-6 text-blue-600 dark:text-aluro-cyan" />
            <span>Development Timeline</span>
          </h3>

          <div className="relative pl-6 border-l-2 border-slate-300 dark:border-slate-800 space-y-10">
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-slate-900 border-2 border-blue-600 dark:border-aluro-cyan group-hover:scale-125 transition-transform duration-300"></div>

                <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/80 dark:border-white/10 shadow-lg space-y-4 hover:border-blue-500/40 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-aluro-cyan border border-blue-500/20">
                      {exp.period}
                    </span>
                    <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">{exp.role}</h4>
                    <p className="text-sm font-semibold text-blue-600 dark:text-aluro-blue">{exp.company}</p>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {exp.description}
                  </p>

                  <ul className="space-y-1.5 pt-2">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-blue-600 dark:text-aluro-cyan shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {exp.tech.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-slate-700 dark:text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
