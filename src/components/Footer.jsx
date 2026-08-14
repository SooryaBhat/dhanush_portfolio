import React, { useState } from 'react';
import { assetAttributions } from '../data/portfolioData';
import { ChevronDown, ChevronUp, Cpu, ExternalLink } from 'lucide-react';

export default function Footer() {
  const [attributionsOpen, setAttributionsOpen] = useState(false);

  return (
    <footer className="bg-obsidian-950 border-t border-white/10 py-12 text-steel-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-cyan-glow" />
            <span className="text-white font-bold tracking-wider">
              DHANUSH KANNAN // ROBOTICS & AUTOMATION ENGINEER
            </span>
          </div>

          <div>
            <span>Built with React 18, Vite, Three.js, R3F, Meshopt & Tailwind CSS</span>
          </div>
        </div>

        {/* Expandable Asset Attribution Credits Toggle */}
        <div className="border-t border-white/5 pt-4">
          <button
            onClick={() => setAttributionsOpen(!attributionsOpen)}
            className="flex items-center gap-2 text-steel-400 hover:text-cyan-glow transition-colors focus:outline-none"
          >
            <span>3D MODEL & MEDIA ASSET ATTRIBUTIONS (OPEN SOURCE CREDITS)</span>
            {attributionsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {attributionsOpen && (
            <div className="mt-4 p-4 rounded bg-obsidian-900 border border-white/10 space-y-2 text-[11px]">
              <p className="text-steel-300 pb-2 border-b border-white/5">
                Every 3D model and photograph in this portfolio is attributed per its open-source license:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {assetAttributions.map((item, idx) => (
                  <div key={idx} className="p-2 rounded bg-obsidian-950 border border-white/5 space-y-0.5">
                    <div className="text-white font-semibold flex items-center justify-between">
                      <span>{item.asset}</span>
                      <span className="text-cyan-glow text-[10px]">{item.license}</span>
                    </div>
                    <div className="text-steel-400 text-[10px] flex items-center justify-between">
                      <span>By {item.author}</span>
                      <a href={item.source} target="_blank" rel="noreferrer" className="text-steel-500 hover:text-cyan-glow flex items-center gap-1">
                        <span>Source</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Copyright */}
        <div className="text-center sm:text-left text-[11px] text-steel-500 pt-2">
          © {new Date().getFullYear()} Dhanush Kannan S. All rights reserved. Sahyadri College of Engineering and Management.
        </div>

      </div>
    </footer>
  );
}
