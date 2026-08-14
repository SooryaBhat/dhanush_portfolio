import React from 'react';
import { motion } from 'framer-motion';
import HeroArmCanvas from '../canvas/HeroArmCanvas';
import ScrambleText from './ScrambleText';
import { profileData } from '../data/portfolioData';
import { Download, ArrowRight, Github, Linkedin, Cpu, ShieldCheck, Award, FileText, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-28 pb-20 flex flex-col justify-center overflow-hidden hud-grid-bg border-b border-cyan-glow/10">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-cyan-glow/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-cyan-deep/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-12">
        
        {/* TOP CINEMATIC INITIALIZATION SEQUENCE */}
        <div className="space-y-6">
          
          {/* Eyebrow System Boot Banner */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded bg-obsidian-900/90 border border-cyan-glow/30 text-cyan-glow font-mono text-xs tracking-widest uppercase shadow-md shadow-cyan-glow/5"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-glow animate-ping" />
            <span>ROBOTICS SYSTEM INITIALIZED // VERIFIED PROFILE</span>
          </motion.div>

          {/* HUGE TYPOGRAPHY: DHANUSH KANNAN */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-2"
          >
            <h1 className="font-mono text-5xl sm:text-7xl xl:text-8xl font-extrabold tracking-tighter text-white uppercase leading-none">
              DHANUSH KANNAN<span className="text-cyan-glow">.</span>
            </h1>
            
            {/* Progressive Role Reveal */}
            <div className="flex flex-wrap items-center gap-3 font-mono text-xl sm:text-2xl xl:text-3xl text-cyan-glow font-semibold tracking-wide">
              <span>ROBOTICS & AUTOMATION ENGINEER</span>
              <span className="text-steel-600">//</span>
              <span className="text-steel-300 text-lg sm:text-xl font-normal">
                <ScrambleText text="ROS 2 • AI CONTROL • BIO-NEURAL SIM • QUADRUPED DYNAMICS" />
              </span>
            </div>
          </motion.div>

          {/* Subtitle Statement */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-steel-300 text-base sm:text-lg max-w-3xl font-sans leading-relaxed"
          >
            Building intelligent physical systems, ROS 2 middleware pipelines, computer vision classifiers, and fault-tolerant autonomous controllers backed by industrial collaboration and ₹7 Lakh startup funding.
          </motion.p>

        </div>

        {/* 3D MANIPULATOR & KINEMATIC DISPLAY GRID */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          
          {/* LEFT: 3D Manipulator Viewport */}
          <div className="lg:col-span-7 relative">
            
            {/* Telemetry Header */}
            <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none font-mono text-[10px] text-steel-400 bg-obsidian-950/80 p-2.5 rounded border border-cyan-glow/20 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 font-bold">KINEMATICS: READY</span>
              </div>
              <div className="hidden sm:block">ROBOT: <span className="text-cyan-glow">6-AXIS INDUSTRIAL MANIPULATOR</span></div>
              <div>SOLVER: <span className="text-white">MESHOPT GLTF 2.0</span></div>
            </div>

            {/* Interactive 3D Canvas Component */}
            <HeroArmCanvas />

          </div>

          {/* RIGHT: Actions, System Metrics & Verified Credentials */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#projects"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded bg-gradient-to-r from-cyan-deep to-cyan-accent text-obsidian-950 font-mono text-xs font-bold tracking-wider hover:opacity-90 transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)]"
              >
                <span>EXPLORE SYSTEM MODULES</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={profileData.cvPath}
                download="DHANUSH_CV.pdf"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded bg-obsidian-900 border border-cyan-glow/40 hover:border-cyan-glow text-cyan-glow font-mono text-xs font-bold tracking-wider transition-all hover:bg-cyan-glow/10"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD CV</span>
              </a>
            </div>

            {/* Direct Links */}
            <div className="flex items-center gap-6 py-3 border-y border-white/10 font-mono text-xs text-steel-400">
              <a href={profileData.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-cyan-glow transition-colors">
                <Github className="w-4 h-4 text-cyan-glow" />
                <span>GitHub</span>
              </a>
              <a href={profileData.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-cyan-glow transition-colors">
                <Linkedin className="w-4 h-4 text-cyan-glow" />
                <span>LinkedIn</span>
              </a>
              <span className="text-steel-600">|</span>
              <span className="text-steel-400">{profileData.location}</span>
            </div>

            {/* Verified Credentials Diagnostic Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded bg-obsidian-900/90 border border-cyan-glow/20 flex flex-col space-y-1">
                <span className="font-mono text-cyan-glow text-xl font-bold">₹7.0 Lakh</span>
                <span className="font-mono text-[10px] text-steel-400 uppercase tracking-wider">GENESIS EIR Grantee</span>
              </div>

              <div className="p-3.5 rounded bg-obsidian-900/90 border border-cyan-glow/20 flex flex-col space-y-1">
                <span className="font-mono text-cyan-glow text-xl font-bold">AIRAT Systems</span>
                <span className="font-mono text-[10px] text-steel-400 uppercase tracking-wider">Industry Collaborator</span>
              </div>

              <div className="p-3.5 rounded bg-obsidian-900/90 border border-cyan-glow/20 flex flex-col space-y-1">
                <span className="font-mono text-cyan-glow text-xl font-bold">1 Patent</span>
                <span className="font-mono text-[10px] text-steel-400 uppercase tracking-wider">Form 2 Specification</span>
              </div>

              <div className="p-3.5 rounded bg-obsidian-900/90 border border-cyan-glow/20 flex flex-col space-y-1">
                <span className="font-mono text-cyan-glow text-xl font-bold">5 Papers</span>
                <span className="font-mono text-[10px] text-steel-400 uppercase tracking-wider">Submitted / Presented</span>
              </div>
            </div>

          </div>

        </motion.div>

        {/* Scroll Indicator Prompt */}
        <div className="flex flex-col items-center justify-center pt-8 text-steel-500 font-mono text-[11px] space-y-1 animate-pulse">
          <span>SCROLL TO INITIALIZE SYSTEM MODULES</span>
          <ChevronDown className="w-4 h-4 text-cyan-glow" />
        </div>

      </div>
    </section>
  );
}
