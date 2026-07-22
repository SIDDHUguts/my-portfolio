import React, { useState, useEffect } from 'react';
import { Sun, Moon, Sparkles, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDark, onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About Siddhu', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'py-3' : 'py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between px-5 py-3 rounded-full transition-all duration-300 ${
          scrolled 
            ? 'glass-panel shadow-lg border-white/80 dark:border-white/10' 
            : 'glass-pill'
        }`}>
          
          {/* Brand Logo: SAMANIAClabs / Siddhu */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center text-white font-extrabold text-xl shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
              S
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight flex items-center gap-1.5 text-slate-900 dark:text-white">
                SAMANIAClabs
                <span className="inline-block w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              </span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 dark:text-slate-400">
                Vajrala Siddhu
              </span>
            </div>
          </a>

          {/* Desktop iOS Floating Dock Links */}
          <nav className="hidden md:flex items-center gap-1 bg-black/5 dark:bg-white/10 px-3 py-1.5 rounded-full border border-black/5 dark:border-white/10 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-aluro-cyan transition-colors rounded-full hover:bg-white/80 dark:hover:bg-white/10 shadow-none hover:shadow-sm"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Actions & Theme Toggle */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onToggleTheme}
              aria-label="Toggle Theme"
              className="p-2.5 rounded-full glass-pill hover:bg-black/5 dark:hover:bg-white/10 transition-all text-slate-700 dark:text-slate-200 hover:scale-105 active:scale-95 border border-black/5 dark:border-white/10"
            >
              {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
            </button>

            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm shadow-md hover:shadow-blue-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-95"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-full glass-pill text-slate-700 dark:text-slate-200"
            >
              {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full glass-pill text-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel mx-4 mt-2 p-6 rounded-3xl border border-white/80 dark:border-white/10 space-y-4 shadow-2xl animate-in slide-in-from-top-5">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-2xl text-base font-semibold text-slate-800 dark:text-slate-200 hover:bg-blue-500/10 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 text-center py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold"
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
