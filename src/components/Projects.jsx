import React, { useState } from 'react';
import { projectsData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import TurtlebotCanvas from '../canvas/TurtlebotCanvas';
import Go2Canvas from '../canvas/Go2Canvas';
import QuadrotorCanvas from '../canvas/QuadrotorCanvas';
import NeuronCanvas from '../canvas/NeuronCanvas';
import FaceIrisCanvas from '../canvas/FaceIrisCanvas';
import { ExternalLink, Github, ShieldCheck, Award, ArrowUpRight, Cpu } from 'lucide-react';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', 'Robotics & Middleware', 'AI & Vision', 'Embedded & Mechanical'];

  const filteredProjects = projectsData.filter((p) => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Robotics & Middleware') {
      return p.category.includes('ROS 2') || p.category.includes('UAV') || p.category.includes('Legged');
    }
    if (selectedCategory === 'AI & Vision') {
      return p.category.includes('ML') || p.category.includes('Computer Vision') || p.category.includes('AI');
    }
    if (selectedCategory === 'Embedded & Mechanical') {
      return p.category.includes('Mechanical') || p.category.includes('Bio-Inspired');
    }
    return true;
  });

  const render3DCanvas = (projectId) => {
    switch (projectId) {
      case 'llm-robot-control':
        return <TurtlebotCanvas />;
      case 'quadruped-health':
        return <Go2Canvas />;
      case 'quadrotor-stability':
        return <QuadrotorCanvas />;
      case 'c-elegans-sim':
        return <NeuronCanvas />;
      case 'eye-gesture-controller':
        return <FaceIrisCanvas />;
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-24 relative hud-grid-bg border-b border-cyan-glow/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-mono text-xs text-cyan-glow tracking-widest uppercase">02 // FEATURED ENGINEERING PROJECTS</span>
            <h2 className="text-3xl sm:text-4xl font-mono font-bold text-white tracking-wide mt-2">
              ROBOTICS, AI & SYSTEM IMPLEMENTATIONS
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded transition-all ${
                  selectedCategory === cat
                    ? 'bg-cyan-glow text-obsidian-950 font-bold shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                    : 'bg-obsidian-900 text-steel-400 border border-white/10 hover:text-white hover:border-cyan-glow/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-lg bg-obsidian-900/90 border border-cyan-glow/20 hover:border-cyan-glow/60 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,240,255,0.1)] group"
            >
              <div className="space-y-4">
                
                {/* Header Tag */}
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-bold text-cyan-glow">PROJECT {project.num}</span>
                  <span className="px-2 py-0.5 rounded bg-obsidian-950 border border-white/10 text-steel-400 text-[10px]">
                    {project.status}
                  </span>
                </div>

                {/* 3D Visual Viewport or ArecaSort Imagery */}
                {project.id === 'arecasort' ? (
                  <div className="w-full h-48 sm:h-60 relative rounded overflow-hidden border border-cyan-glow/20 group-hover:border-cyan-glow/40 transition-colors">
                    <img
                      src={project.images[0]}
                      alt="ArecaSort machine visual reference"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 right-2 bg-obsidian-950/80 backdrop-blur px-2 py-1 rounded border border-amber-500/40 text-amber-400 font-mono text-[10px] flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      <span>₹7L GENESIS EIR</span>
                    </div>
                    <div className="absolute bottom-2 left-2 bg-obsidian-950/80 backdrop-blur px-2 py-1 rounded border border-emerald-500/40 text-emerald-400 font-mono text-[10px] flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      <span>PATENT DRAFTED</span>
                    </div>
                  </div>
                ) : (
                  render3DCanvas(project.id)
                )}

                {/* Title & Short Description */}
                <div className="space-y-2 pt-2">
                  <h3 className="text-lg font-mono font-bold text-white group-hover:text-cyan-glow transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-steel-300 text-xs font-sans leading-relaxed line-clamp-3">
                    {project.shortDesc}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-obsidian-950 border border-white/10 font-mono text-[10px] text-steel-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>

              </div>

              {/* Action Link & Expand Modal CTA */}
              <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-6">
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="font-mono text-xs text-cyan-glow hover:underline flex items-center gap-1"
                >
                  <span>ENGINEERING DEEP-DIVE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded bg-obsidian-950 border border-white/10 text-steel-400 hover:text-white hover:border-cyan-glow transition-colors"
                    title="View GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Modal Popup */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
