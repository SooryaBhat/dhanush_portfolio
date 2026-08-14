import React from 'react';
import { profileData } from '../data/portfolioData';
import { Mail, Github, Linkedin, Download, MapPin, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative hud-grid-bg border-b border-cyan-glow/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="rounded-2xl bg-gradient-to-r from-obsidian-900 via-obsidian-850 to-obsidian-900 border border-cyan-glow/30 p-8 sm:p-12 relative overflow-hidden shadow-2xl shadow-cyan-glow/5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-glow/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-6 relative z-10">
            <span className="font-mono text-xs text-cyan-glow tracking-widest uppercase">06 // GET IN TOUCH</span>
            
            <h2 className="text-3xl sm:text-5xl font-mono font-bold text-white tracking-tight leading-tight">
              BUILD SOMETHING THAT MOVES.
            </h2>

            <p className="text-steel-300 font-sans text-base sm:text-lg leading-relaxed">
              Seeking robotics engineering roles, autonomous systems research, and industrial automation collaborations. Let's discuss how we can build intelligent physical hardware and control pipelines.
            </p>

            {/* Contact Action Grid */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-cyan-glow text-obsidian-950 font-mono text-xs font-bold tracking-wider hover:opacity-90 transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)]"
              >
                <Mail className="w-4 h-4" />
                <span>SEND EMAIL</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={profileData.cvPath}
                download="DHANUSH_CV.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-obsidian-950 border border-cyan-glow/40 hover:border-cyan-glow text-cyan-glow font-mono text-xs font-bold tracking-wider transition-all hover:bg-cyan-glow/10"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD RESUME</span>
              </a>
            </div>

            {/* Direct Channels */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 font-mono text-xs text-steel-300">
              <a
                href={`mailto:${profileData.email}`}
                className="p-3 rounded bg-obsidian-950/70 border border-white/5 hover:border-cyan-glow/40 flex items-center gap-3 transition-colors"
              >
                <Mail className="w-4 h-4 text-cyan-glow shrink-0" />
                <span className="truncate">{profileData.email}</span>
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded bg-obsidian-950/70 border border-white/5 hover:border-cyan-glow/40 flex items-center gap-3 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-cyan-glow shrink-0" />
                <span className="truncate">linkedin.com/in/dhanushkannans</span>
              </a>

              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded bg-obsidian-950/70 border border-white/5 hover:border-cyan-glow/40 flex items-center gap-3 transition-colors"
              >
                <Github className="w-4 h-4 text-cyan-glow shrink-0" />
                <span className="truncate">github.com/DHANUSHKANNANS</span>
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
