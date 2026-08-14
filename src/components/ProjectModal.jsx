import React, { useEffect } from 'react';
import { X, ExternalLink, Github, ShieldCheck, Award, FileText, Cpu, CheckCircle } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian-950/85 backdrop-blur-md overflow-y-auto">
      {/* Modal Container */}
      <div className="relative w-full max-w-3xl rounded-lg bg-obsidian-900 border border-cyan-glow/30 p-6 sm:p-8 shadow-2xl shadow-cyan-glow/10 max-h-[90vh] overflow-y-auto hud-grid-bg">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/10 pb-4 mb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-cyan-glow px-2 py-0.5 rounded bg-cyan-glow/10 border border-cyan-glow/30">
                PROJECT {project.num}
              </span>
              <span className="font-mono text-xs text-steel-400 uppercase">{project.domain}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-mono font-bold text-white tracking-wide mt-1">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded bg-obsidian-950 border border-white/10 text-steel-400 hover:text-white hover:border-cyan-glow transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="space-y-6 text-sm text-steel-300">
          
          {/* Status & Funding Badges */}
          <div className="flex flex-wrap gap-3">
            <div className="px-3 py-1.5 rounded bg-obsidian-950 border border-cyan-glow/20 flex items-center gap-2 font-mono text-xs text-cyan-glow">
              <Cpu className="w-4 h-4 text-cyan-glow" />
              <span>STATUS: {project.status}</span>
            </div>
            
            {project.funding && (
              <div className="px-3 py-1.5 rounded bg-obsidian-950 border border-amber-500/30 flex items-center gap-2 font-mono text-xs text-amber-400">
                <Award className="w-4 h-4 text-amber-400" />
                <span>{project.funding}</span>
              </div>
            )}

            {project.patentTitle && (
              <div className="px-3 py-1.5 rounded bg-obsidian-950 border border-emerald-500/30 flex items-center gap-2 font-mono text-xs text-emerald-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>PATENT: {project.patentStatus}</span>
              </div>
            )}

            {project.researchPaper && (
              <div className="px-3 py-1.5 rounded bg-obsidian-950 border border-blue-500/30 flex items-center gap-2 font-mono text-xs text-blue-400">
                <FileText className="w-4 h-4 text-blue-400" />
                <span>RESEARCH: {project.researchPaper}</span>
              </div>
            )}
          </div>

          {/* Problem Statement */}
          <div className="space-y-2">
            <h4 className="font-mono text-xs text-cyan-glow uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-glow" />
              THE ENGINEERING CHALLENGE
            </h4>
            <p className="leading-relaxed bg-obsidian-950/60 p-4 rounded border border-white/5 font-sans">
              {project.problem}
            </p>
          </div>

          {/* Technical Approach */}
          <div className="space-y-2">
            <h4 className="font-mono text-xs text-cyan-glow uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-glow" />
              TECHNICAL ARCHITECTURE & APPROACH
            </h4>
            <p className="leading-relaxed bg-obsidian-950/60 p-4 rounded border border-white/5 font-sans">
              {project.approach}
            </p>
          </div>

          {/* Technologies Used */}
          <div className="space-y-2">
            <h4 className="font-mono text-xs text-steel-400 uppercase tracking-wider">TECHNOLOGY STACK</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded bg-obsidian-950 border border-white/10 font-mono text-xs text-steel-300">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* ArecaSort Image Gallery if applicable */}
          {project.images && project.images.length > 0 && (
            <div className="space-y-2 pt-2">
              <h4 className="font-mono text-xs text-steel-400 uppercase tracking-wider">PROJECT VISUAL REFERENCE GALLERY</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.images.map((img, idx) => (
                  <div key={idx} className="relative rounded overflow-hidden border border-white/10 aspect-video group">
                    <img src={img} alt={`Arecanut reference sample ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    <div className="absolute bottom-1 right-1 font-mono text-[9px] bg-obsidian-950/80 px-1.5 py-0.5 rounded text-steel-400">
                      REF #{idx + 1}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-white/10 pt-6 mt-8">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-cyan-glow/10 border border-cyan-glow text-cyan-glow font-mono text-xs tracking-wider hover:bg-cyan-glow/20 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>VIEW REPOSITORY ON GITHUB</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="font-mono text-xs text-steel-500 italic">
              Repository confidential / proprietary industrial project
            </span>
          )}

          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded bg-obsidian-950 border border-white/10 text-steel-300 hover:text-white font-mono text-xs"
          >
            CLOSE
          </button>
        </div>

      </div>
    </div>
  );
}
