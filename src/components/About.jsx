import React from 'react';
import { profileData } from '../data/portfolioData';
import { GraduationCap, Award, MapPin, CheckCircle2, Cpu, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative hud-grid-bg border-b border-cyan-glow/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-cyan-glow tracking-widest uppercase">01 // PROFILE & BACKGROUND</span>
          <div className="h-[1px] flex-grow bg-gradient-to-r from-cyan-glow/30 to-transparent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Dhanush's Profile Photo */}
          <div className="lg:col-span-5 relative group">
            
            {/* Technical HUD Frame */}
            <div className="relative rounded-lg overflow-hidden border border-cyan-glow/30 p-2 bg-obsidian-900 shadow-xl shadow-cyan-glow/5">
              
              {/* Corner HUD Markers */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-glow z-10" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-glow z-10" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-glow z-10" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-glow z-10" />

              {/* Actual Uploaded Photograph */}
              <img
                src={profileData.imagePath}
                alt="Dhanush Kannan S"
                className="w-full h-auto rounded object-cover filter contrast-[1.05] grayscale-[15%] group-hover:grayscale-0 transition-all duration-300"
              />

              {/* Overlay Metadata Tag */}
              <div className="absolute bottom-4 left-4 right-4 bg-obsidian-950/85 backdrop-blur-md p-3 rounded border border-cyan-glow/20 font-mono text-xs space-y-1">
                <div className="text-white font-bold flex items-center justify-between">
                  <span>DHANUSH KANNAN S</span>
                  <span className="text-emerald-400 text-[10px]">● VERIFIED</span>
                </div>
                <div className="text-steel-400 text-[11px]">B.E. ROBOTICS & AUTOMATION</div>
              </div>

            </div>

          </div>

          {/* RIGHT: Educational Details & Professional Profile */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-mono font-bold text-white tracking-wide">
                ENGINEERING AUTONOMOUS HARDWARE & AI MIDDLEWARE
              </h2>
              <p className="text-steel-300 font-sans text-base leading-relaxed">
                {profileData.bio}
              </p>
            </div>

            {/* Academic Information Card */}
            <div className="p-5 rounded bg-obsidian-900/80 border border-cyan-glow/20 space-y-4">
              <div className="flex items-center gap-3 font-mono text-sm text-cyan-glow font-bold border-b border-white/10 pb-3">
                <GraduationCap className="w-5 h-5 text-cyan-glow" />
                <span>ACADEMIC CREDENTIALS</span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="text-white font-semibold">{profileData.degree}</span>
                  <span className="text-cyan-glow">EXPECTED {profileData.expectedGraduation}</span>
                </div>
                <div className="text-steel-400 flex items-center gap-1.5 font-sans">
                  <MapPin className="w-3.5 h-3.5 text-steel-500" />
                  <span>{profileData.institution}</span>
                </div>
                <div className="pt-2 text-steel-400 border-t border-white/5 flex items-center justify-between">
                  <span>Pre-University Education (PCMB - 2022)</span>
                  <span className="text-steel-500">Govt. PU College, Bannur</span>
                </div>
              </div>
            </div>

            {/* Verified Coursework Matrix */}
            <div className="space-y-3">
              <h3 className="font-mono text-xs text-steel-400 uppercase tracking-wider">RELEVANT ENGINEERING COURSEWORK</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs">
                {[
                  'Robot Kinematics & Dynamics',
                  'Mechanics of Materials',
                  'Industrial Automation',
                  'Microcontrollers & PLC',
                  'Hydraulic & Pneumatic Systems',
                  'Machine Drawing & GD&T',
                  'Theory of Machines',
                  'CNC & 3D Printing',
                  'Material Science & Mfg.'
                ].map((course) => (
                  <div key={course} className="p-2 rounded bg-obsidian-950 border border-white/10 text-steel-300 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-glow shrink-0" />
                    <span className="truncate">{course}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
