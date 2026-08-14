import React from 'react';
import HeroArmCanvas from '../canvas/HeroArmCanvas';
import { profileData } from '../data/portfolioData';
import { Download, ArrowRight, Github, Linkedin, ShieldCheck, Award, FileText, Cpu } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden hud-grid-bg border-b border-cyan-glow/10">
      {/* Glow Backdrops */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-glow/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-deep/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: Hero Copy & Actions */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-obsidian-900 border border-cyan-glow/30 text-cyan-glow font-mono text-xs tracking-wider">
              <span className="w-2 h-2 rounded-full bg-cyan-glow animate-pulse" />
              <span>ROBOTICS & AUTOMATION ENGINEERING</span>
            </div>

            {/* Headline */}
            <h1 className="font-mono text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-none">
              ROBOTICS. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-glow to-cyan-accent">
                AUTOMATION.
              </span> <br />
              INTELLIGENT SYSTEMS.
            </h1>

            {/* Subtitle */}
            <p className="text-steel-300 text-base sm:text-lg max-w-xl font-sans leading-relaxed">
              Robotics & Automation Engineering student building intelligent systems across robotics, AI, computer vision and autonomous systems.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-gradient-to-r from-cyan-deep to-cyan-accent text-obsidian-950 font-mono text-xs font-bold tracking-wider hover:opacity-90 transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)]"
              >
                <span>EXPLORE PROJECTS</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={profileData.cvPath}
                download="DHANUSH_CV.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-obsidian-900 border border-cyan-glow/40 hover:border-cyan-glow text-cyan-glow font-mono text-xs font-bold tracking-wider transition-all hover:bg-cyan-glow/10"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD CV</span>
              </a>
            </div>

            {/* Social Links & Location */}
            <div className="flex items-center gap-6 pt-4 border-t border-white/5 text-steel-400 font-mono text-xs">
              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-cyan-glow transition-colors"
              >
                <Github className="w-4 h-4 text-cyan-glow" />
                <span>GitHub</span>
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-cyan-glow transition-colors"
              >
                <Linkedin className="w-4 h-4 text-cyan-glow" />
                <span>LinkedIn</span>
              </a>
              <span className="text-steel-600">|</span>
              <span className="text-steel-400">{profileData.location}</span>
            </div>

            {/* Verified Highlight Badges Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              <div className="p-3 rounded bg-obsidian-900/80 border border-cyan-glow/20 flex flex-col">
                <span className="font-mono text-cyan-glow text-lg font-bold">₹7L Grant</span>
                <span className="font-mono text-[10px] text-steel-400 uppercase">GENESIS EIR Funding</span>
              </div>
              <div className="p-3 rounded bg-obsidian-900/80 border border-cyan-glow/20 flex flex-col">
                <span className="font-mono text-cyan-glow text-lg font-bold">AIRAT Systems</span>
                <span className="font-mono text-[10px] text-steel-400 uppercase">Industry Partner</span>
              </div>
              <div className="p-3 rounded bg-obsidian-900/80 border border-cyan-glow/20 flex flex-col">
                <span className="font-mono text-cyan-glow text-lg font-bold">1 Patent</span>
                <span className="font-mono text-[10px] text-steel-400 uppercase">Form 2 Drafted</span>
              </div>
              <div className="p-3 rounded bg-obsidian-900/80 border border-cyan-glow/20 flex flex-col">
                <span className="font-mono text-cyan-glow text-lg font-bold">5 Papers</span>
                <span className="font-mono text-[10px] text-steel-400 uppercase">Submitted / Presented</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: 3D Manipulator & Technical Overlays */}
          <div className="lg:col-span-6 relative">
            
            {/* Top HUD Telemetry Header */}
            <div className="absolute top-2 left-2 right-2 z-20 flex items-center justify-between pointer-events-none font-mono text-[10px] text-steel-400 bg-obsidian-950/70 p-2.5 rounded border border-cyan-glow/20 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-emerald-400 font-bold">SYSTEM STATUS: ● ONLINE</span>
              </div>
              <div>ROBOT CLASS: <span className="text-cyan-glow">6-DOF MANIPULATOR</span></div>
              <div>CONTROL: <span className="text-white">AUTONOMOUS</span></div>
            </div>

            {/* Interactive 3D Canvas */}
            <HeroArmCanvas />

            {/* Bottom HUD Frame Footer */}
            <div className="absolute bottom-2 left-2 right-2 z-20 flex items-center justify-between pointer-events-none font-mono text-[10px] text-steel-500 bg-obsidian-950/70 p-2 rounded border border-white/5 backdrop-blur-sm">
              <span>MODEL: 6-AXIS INDUSTRIAL ROBOTIC ARM</span>
              <span>RENDER: WEBGL PBR SHADER</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
