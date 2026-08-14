import React from 'react';
import { skillsData } from '../data/portfolioData';
import { Cpu, Terminal, Layers, CircuitBoard, Wrench, Award } from 'lucide-react';

export default function Skills() {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Robotics & Simulation':
        return <Cpu className="w-5 h-5 text-cyan-glow" />;
      case 'AI & Computer Vision':
        return <Terminal className="w-5 h-5 text-cyan-glow" />;
      case 'Programming & Systems':
        return <Layers className="w-5 h-5 text-cyan-glow" />;
      case 'Hardware & Embedded':
        return <CircuitBoard className="w-5 h-5 text-cyan-glow" />;
      case 'CAD & Manufacturing':
        return <Wrench className="w-5 h-5 text-cyan-glow" />;
      default:
        return <Award className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative hud-grid-bg border-b border-cyan-glow/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <span className="font-mono text-xs text-cyan-glow tracking-widest uppercase">05 // TECHNICAL CAPABILITIES</span>
          <h2 className="text-3xl sm:text-4xl font-mono font-bold text-white tracking-wide mt-2">
            ROBOTICS STACK & HARDWARE-SOFTWARE MATRIX
          </h2>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((group) => (
            <div
              key={group.category}
              className="p-6 rounded-lg bg-obsidian-900/80 border border-cyan-glow/20 hover:border-cyan-glow/50 transition-all space-y-4 shadow-md"
            >
              <div className="flex items-center gap-3 border-b border-white/10 pb-3 font-mono text-sm font-bold text-white">
                {getCategoryIcon(group.category)}
                <span>{group.category}</span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded bg-obsidian-950 border border-white/10 hover:border-cyan-glow/40 font-mono text-xs text-steel-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
