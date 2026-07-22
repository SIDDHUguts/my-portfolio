import React, { useState } from 'react';
import { Mail, Send, Copy, Check, Github, Sparkles, Globe, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'TouchDesigner Generative Art',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('siddhuvajrala1@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="glass-pill px-4 py-1.5 rounded-full text-xs font-mono tracking-widest text-blue-600 dark:text-aluro-cyan uppercase border border-blue-500/20">
            [ CONTACT SIDDHU ]
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Let's Connect & <span className="text-gradient">Collaborate</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
            Have a project idea, want to build interactive TouchDesigner visuals, or collaborate under SAMANIAClabs? Reach out anytime!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-8 rounded-3xl border border-white/80 dark:border-white/10 shadow-lg space-y-8">
              
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-aluro-cyan font-bold">Direct Channels</span>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">Get in Touch</h3>
              </div>

              {/* Copyable Email Pill */}
              <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-aluro-cyan flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <span className="text-[10px] text-slate-400 font-mono uppercase block">Direct Email</span>
                    <span className="font-bold text-sm text-slate-900 dark:text-slate-100">siddhuvajrala1@gmail.com</span>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-2 rounded-xl glass-pill text-xs font-bold flex items-center gap-1.5 hover:bg-blue-500/10 hover:text-blue-600 transition-all shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub Link Pill */}
              <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center shrink-0">
                    <Github className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <span className="text-[10px] text-slate-400 font-mono uppercase block">GitHub Profile</span>
                    <span className="font-bold text-sm text-slate-900 dark:text-slate-100">github.com/SIDDHUguts</span>
                  </div>
                </div>

                <a
                  href="https://github.com/SIDDHUguts"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl glass-pill text-xs font-bold hover:bg-indigo-500/10 hover:text-indigo-600 transition-all shrink-0"
                >
                  Visit
                </a>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <Globe className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Founder @ SAMANIAClabs</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <MessageSquare className="w-4 h-4 text-purple-600 shrink-0" />
                  <span>Open for projects & collaborations</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-white/80 dark:border-white/10 shadow-lg">
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 mx-auto flex items-center justify-center border border-emerald-500/30">
                  <Sparkles className="w-8 h-8 animate-bounce" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Message Sent to Siddhu!</h3>
                <p className="text-slate-600 dark:text-slate-300 max-w-md mx-auto text-sm">
                  Thanks for reaching out! I will respond to your email at siddhuvajrala1@gmail.com soon.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl glass-pill text-xs font-bold text-blue-600"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-600 dark:text-slate-300 uppercase tracking-wider block">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:border-blue-600 focus:outline-none text-sm transition-colors text-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-600 dark:text-slate-300 uppercase tracking-wider block">Your Email</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:border-blue-600 focus:outline-none text-sm transition-colors text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-600 dark:text-slate-300 uppercase tracking-wider block">Project Topic</label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-black/10 dark:border-white/10 focus:border-blue-600 focus:outline-none text-sm transition-colors text-slate-900 dark:text-white"
                  >
                    <option value="TouchDesigner Generative Art">TouchDesigner Generative Art</option>
                    <option value="Magic Window 3D Canvas">Magic Window 3D Canvas</option>
                    <option value="Full Stack React Web App">Full Stack React Web App</option>
                    <option value="SAMANIAClabs Collaboration">SAMANIAClabs Collaboration</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-600 dark:text-slate-300 uppercase tracking-wider block">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Hi Siddhu, I'd like to work together on..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 focus:border-blue-600 focus:outline-none text-sm transition-colors resize-none text-slate-900 dark:text-white"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-base shadow-lg shadow-blue-500/25 hover:scale-[1.01] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span>Send Message to Siddhu</span>
                  <Send className="w-4 h-4" />
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
