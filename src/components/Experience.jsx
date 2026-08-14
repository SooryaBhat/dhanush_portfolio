import React from 'react';
import { experienceData } from '../data/portfolioData';
import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative hud-grid-bg border-b border-cyan-glow/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <span className="font-mono text-xs text-cyan-glow tracking-widest uppercase">04 // EXPERIENCE & LEADERSHIP</span>
          <h2 className="text-3xl sm:text-4xl font-mono font-bold text-white tracking-wide mt-2">
            INDUSTRY COLLABORATION & ROBOTICS CLUB
          </h2>
        </div>

        {/* Timeline List */}
        <div className="relative border-l border-cyan-glow/30 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          {experienceData.map((exp, idx) => (
            <div key={idx} className="relative group">
              
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-obsidian-950 border-2 border-cyan-glow group-hover:scale-125 transition-transform" />

              <div className="p-6 sm:p-8 rounded-lg bg-obsidian-900/80 border border-cyan-glow/20 hover:border-cyan-glow/50 transition-all space-y-4 shadow-lg shadow-black/30">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div>
                    <h3 className="text-xl font-mono font-bold text-white group-hover:text-cyan-glow transition-colors">
                      {exp.role}
                    </h3>
                    <div className="text-cyan-glow font-mono text-sm font-semibold flex items-center gap-2 mt-0.5">
                      <Briefcase className="w-4 h-4 text-cyan-glow" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end font-mono text-xs text-steel-400 space-y-1">
                    <div className="flex items-center gap-1.5 text-steel-300">
                      <Calendar className="w-3.5 h-3.5 text-cyan-glow" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-steel-500" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-2 font-sans text-sm text-steel-300">
                  {exp.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-cyan-glow shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
