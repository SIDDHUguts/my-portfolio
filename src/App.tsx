import React, { useState, useEffect } from 'react';
import { Canvas3D } from './components/Canvas3D';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('aluro-theme');
    if (saved) return saved === 'dark';
    return false; // Default to sleek Light iOS theme
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
      localStorage.setItem('aluro-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      localStorage.setItem('aluro-theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  return (
    <div className="relative min-h-screen transition-colors duration-500 bg-grid-pattern">
      {/* 3D Background Viewport */}
      <Canvas3D isDark={isDark} />

      {/* Main Content Overlay */}
      <div className="relative z-10">
        <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ExperienceSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
