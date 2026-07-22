import React, { useState } from 'react';
import { ExternalLink, Github, Eye, X } from 'lucide-react';
import { Project } from '../types';

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: '1',
      title: 'Magic Window 3D Spatial Canvas',
      category: 'Web3 / 3D',
      description: 'An interactive 3D WebGL spatial canvas viewport with cursor head-tracking parallax, custom shader particles, and GSAP scroll choreography. Creates the illusion of looking through a glass window into depth.',
      tags: ['Three.js', 'WebGL', 'GSAP', 'React', 'Tailwind'],
      image: '/images/magic-window.jpg',
      liveUrl: 'file:///C:/Users/samee/.gemini/antigravity/scratch/kantar-3d-website/package.json',
      githubUrl: 'https://github.com/SIDDHUguts',
      featured: true,
      metrics: '3D Spatial Parallax'
    },
    {
      id: '2',
      title: 'Interactive Bioluminescent Flower',
      category: 'AI Applications',
      description: 'Generative interactive flower simulation created with TouchDesigner particle vectors and WebGL. Responds to cursor movement and real-time audio frequencies with organic pulsing light petals.',
      tags: ['TouchDesigner', 'GLSL Shaders', 'Generative Art', 'Particle Physics'],
      image: '/images/interactive-flower.jpg',
      githubUrl: 'https://github.com/SIDDHUguts',
      featured: true,
      metrics: 'Real-Time Generative'
    },
    {
      id: '3',
      title: 'X-Ray Spatial Scanner Visualizer',
      category: 'UI/UX Design',
      description: 'Real-time holographic depth scanner visualization built in TouchDesigner. Simulates X-ray depth layers with neon cyan wireframes, sensor grid UI nodes, and interactive optical framing.',
      tags: ['TouchDesigner', 'Spatial Sensors', 'Hologram Shader', 'GLSL'],
      image: '/images/xray-touchdesigner.jpg',
      githubUrl: 'https://github.com/SIDDHUguts',
      featured: true,
      metrics: 'TouchDesigner Sensor'
    },
    {
      id: '4',
      title: 'SAMANIAClabs Focus Suite & Web App',
      category: 'Full Stack',
      description: 'A premium iOS-inspired frosted glass Pomodoro focus web application featuring customizable timer modes, ambient particle canvas background, task manager, and audio soundscapes.',
      tags: ['HTML5/CSS3', 'PWA', 'Canvas API', 'JavaScript', 'Glassmorphism'],
      image: '/images/samaniaclabs.jpg',
      liveUrl: 'file:///C:/Users/samee/.gemini/antigravity/scratch/pomodoro-timer/index.html',
      githubUrl: 'https://github.com/SIDDHUguts',
      featured: true,
      metrics: 'PWA Web Suite'
    },
  ];

  const categories = ['All', 'Web3 / 3D', 'Full Stack', 'UI/UX Design', 'AI Applications'];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-14">
          <div className="glass-pill px-4 py-1.5 rounded-full text-xs font-mono tracking-widest text-blue-600 dark:text-aluro-cyan uppercase border border-blue-500/20">
            [ SIDDHU'S PROJECT SHOWCASE ]
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Featured <span className="text-gradient">Projects & Works</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
            Explore 3D spatial viewports, TouchDesigner generative art, X-ray scanner simulations, and SAMANIAClabs web apps.
          </p>

          {/* iOS Segmented Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-105'
                    : 'glass-panel text-slate-700 dark:text-slate-300 hover:text-blue-600 border border-white/80 dark:border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group glass-panel rounded-3xl overflow-hidden border border-white/80 dark:border-white/10 hover:border-blue-500/50 transition-all duration-500 shadow-lg flex flex-col justify-between ios-card-hover"
            >
              {/* Card Image Container */}
              <div className="relative h-64 w-full overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-70 group-hover:opacity-50 transition-opacity"></div>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span className="glass-pill px-3 py-1 rounded-full text-[10px] font-mono tracking-wider font-bold text-slate-900 dark:text-white uppercase border border-white/80">
                    {project.category}
                  </span>
                  <span className="glass-pill px-3 py-1 rounded-full text-[10px] font-mono font-extrabold text-blue-600 dark:text-aluro-cyan border border-blue-500/30">
                    {project.metrics}
                  </span>
                </div>

                {/* Hover Quick Action */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-950/40 backdrop-blur-sm">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="p-3 rounded-2xl bg-white text-slate-950 font-bold hover:scale-110 transition-transform flex items-center gap-2 text-xs shadow-xl"
                  >
                    <Eye className="w-4 h-4 text-blue-600" />
                    <span>View Project Details</span>
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-2xl bg-blue-600 text-white font-bold hover:scale-110 transition-transform shadow-xl"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-aluro-cyan transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-black/5 dark:border-white/10">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-slate-600 dark:text-slate-300 bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Project Modal Preview */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-300">
          <div className="glass-panel w-full max-w-3xl rounded-3xl overflow-hidden border border-white/80 shadow-2xl relative animate-in zoom-in-95 duration-300 bg-white dark:bg-slate-900">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full glass-pill text-slate-900 dark:text-white hover:bg-black/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-72 w-full">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-xs font-mono uppercase tracking-widest text-blue-400 font-bold">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {selectedProject.title}
                </h3>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-xl text-xs font-mono bg-blue-500/10 text-blue-600 dark:text-aluro-cyan border border-blue-500/20">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-black/5 dark:border-white/10">
                <span className="text-xs font-mono text-slate-500">Highlights: <strong className="text-slate-900 dark:text-white">{selectedProject.metrics}</strong></span>
                <div className="flex items-center gap-3">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl glass-panel text-xs font-bold flex items-center gap-2 text-slate-900 dark:text-white hover:bg-black/5"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
