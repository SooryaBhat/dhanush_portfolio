import React from 'react';
import { researchData, patentData } from '../data/portfolioData';
import { FileText, ShieldCheck, Award, BookOpen, ExternalLink, CheckCircle2 } from 'lucide-react';

export default function Research() {
  return (
    <section id="research" className="py-24 relative hud-grid-bg border-b border-cyan-glow/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div>
          <span className="font-mono text-xs text-cyan-glow tracking-widest uppercase">03 // INTELLECTUAL PROPERTY & PUBLICATIONS</span>
          <h2 className="text-3xl sm:text-4xl font-mono font-bold text-white tracking-wide mt-2">
            RESEARCH PAPERS & PATENT FILINGS
          </h2>
        </div>

        {/* PATENT SPOTLIGHT CARD */}
        <div className="rounded-lg bg-gradient-to-r from-obsidian-900 via-obsidian-850 to-obsidian-900 border border-emerald-500/40 p-6 sm:p-8 relative overflow-hidden shadow-xl shadow-emerald-500/5">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 font-mono text-xs font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>PATENT FILING IN PROGRESS</span>
                </span>
                <span className="font-mono text-xs text-steel-400">COMPLETE SPECIFICATION DRAFTED</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-mono font-bold text-white leading-snug">
                "{patentData.title}"
              </h3>

              <p className="text-steel-300 font-sans text-sm leading-relaxed">
                Form 2 complete specification drafted for the Indian Patent Office as part of the ongoing ArecaSort project, supported by ₹7 Lakh GENESIS EIR funding and industrial partnership with AIRAT Systems LLP.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 font-mono text-xs text-steel-300">
                {patentData.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Patent Key Metric Badge */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
              <div className="p-6 rounded bg-obsidian-950/80 border border-emerald-500/30 text-center space-y-2 w-full max-w-xs">
                <Award className="w-8 h-8 text-emerald-400 mx-auto" />
                <div className="font-mono text-2xl font-bold text-white">FORM 2 DRAFTED</div>
                <div className="font-mono text-[11px] text-steel-400 uppercase tracking-wider">ArecaSort Patent Filing</div>
              </div>
            </div>
          </div>
        </div>

        {/* RESEARCH SUBMISSIONS GRID */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-xl font-mono font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-glow" />
              <span>RESEARCH PAPER SUBMISSIONS & PRESENTATIONS (5)</span>
            </h3>
            <span className="font-mono text-xs text-steel-400">VERIFIED FROM CV</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {researchData.map((paper) => (
              <div
                key={paper.id}
                className="p-6 rounded-lg bg-obsidian-900/80 border border-cyan-glow/20 hover:border-cyan-glow/50 transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="px-2.5 py-1 rounded bg-cyan-glow/10 border border-cyan-glow/30 text-cyan-glow font-bold">
                      {paper.role}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-obsidian-950 border border-white/10 text-steel-400 text-[10px]">
                      {paper.status} {paper.venue ? `(${paper.venue})` : ''} {paper.paperId ? `[${paper.paperId}]` : ''}
                    </span>
                  </div>

                  <h4 className="text-base font-mono font-bold text-white leading-snug">
                    "{paper.title}"
                  </h4>

                  <p className="text-steel-300 font-sans text-xs leading-relaxed">
                    {paper.abstract}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 font-mono text-[11px] text-steel-400 flex items-center justify-between">
                  <span>DOMAIN: {paper.domain}</span>
                  <FileText className="w-4 h-4 text-cyan-glow" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
