import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import TurtlebotCanvas from '../canvas/TurtlebotCanvas';
import Go2Canvas from '../canvas/Go2Canvas';
import QuadrotorCanvas from '../canvas/QuadrotorCanvas';
import NeuronCanvas from '../canvas/NeuronCanvas';
import FaceIrisCanvas from '../canvas/FaceIrisCanvas';
import ScrambleText from './ScrambleText';
import { ExternalLink, Github, ShieldCheck, Award, ArrowRight, Terminal, Cpu, Play, AlertTriangle, CheckCircle, Activity } from 'lucide-react';

export default function Projects() {
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [activeModalProject, setActiveModalProject] = useState(null);

  // Interactive state simulations per module
  const [llmCommand, setLlmCommand] = useState("Drive forward 2.0m and scan environment using LiDAR");
  const [isLlmExecuting, setIsLlmExecuting] = useState(false);
  
  const [quadrupedDegraded, setQuadrupedDegraded] = useState(false);
  const [rotorDegraded, setRotorDegraded] = useState(false);
  const [pulseFreq, setPulseFreq] = useState(40);
  const [gazeDirection, setGazeDirection] = useState('CENTER');

  const currentProject = projectsData[activeModuleIndex];

  const handleRunLlmCommand = (cmd) => {
    setLlmCommand(cmd);
    setIsLlmExecuting(true);
    setTimeout(() => setIsLlmExecuting(false), 1200);
  };

  return (
    <section id="projects" className="py-28 relative hud-grid-bg border-b border-cyan-glow/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-cyan-glow tracking-widest uppercase">
              <Activity className="w-4 h-4" />
              <span>02 // INTERACTIVE ROBOTICS SYSTEM EXPLORATION</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-mono font-bold text-white tracking-wide mt-2">
              ROBOTICS & AI SYSTEM MODULES
            </h2>
          </div>

          {/* Module Selector Navigation Tabs */}
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {projectsData.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setActiveModuleIndex(idx)}
                className={`px-3.5 py-2 rounded transition-all flex items-center gap-2 ${
                  activeModuleIndex === idx
                    ? 'bg-cyan-glow text-obsidian-950 font-bold shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                    : 'bg-obsidian-900 text-steel-400 border border-white/10 hover:text-white hover:border-cyan-glow/40'
                }`}
              >
                <span>MOD {p.num}</span>
                <span className="hidden sm:inline">({p.id.split('-')[0].toUpperCase()})</span>
              </button>
            ))}
          </div>
        </div>

        {/* ACTIVE SYSTEM MODULE INTERACTIVE DISPLAY */}
        <motion.div
          key={currentProject.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-xl bg-obsidian-900/90 border border-cyan-glow/30 p-6 sm:p-10 relative overflow-hidden shadow-2xl shadow-cyan-glow/5"
        >
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8 font-mono text-xs">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded bg-cyan-glow/10 border border-cyan-glow/40 text-cyan-glow font-bold">
                SYSTEM MODULE {currentProject.num} / 06
              </span>
              <span className="text-steel-400 uppercase tracking-wider">{currentProject.domain}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded bg-obsidian-950 border border-white/10 text-emerald-400 text-[11px] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{currentProject.status}</span>
              </span>
            </div>
          </div>

          {/* Module Main Grid: Left 3D/Simulator, Right Engineering Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* LEFT COLUMN: Interactive Engineering Simulator Viewer */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* MODULE 01: ARECASORT */}
              {currentProject.id === 'arecasort' && (
                <div className="space-y-4">
                  <div className="relative rounded-lg overflow-hidden border border-cyan-glow/30 aspect-video bg-obsidian-950">
                    <img
                      src={currentProject.images[0]}
                      alt="ArecaSort machine visual reference"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-obsidian-950/85 backdrop-blur px-3 py-1.5 rounded border border-amber-500/40 text-amber-400 font-mono text-xs flex items-center gap-2">
                      <Award className="w-4 h-4" />
                      <span>₹7 LAKH GENESIS EIR STARTUP FUNDING</span>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-obsidian-950/85 backdrop-blur px-3 py-1.5 rounded border border-emerald-500/40 text-emerald-400 font-mono text-xs flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4" />
                      <span>PATENT DRAFTED: HELICAL DISC SINGULATOR</span>
                    </div>
                  </div>

                  {/* Machine Vision Flow Telemetry */}
                  <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
                    <div className="p-2.5 rounded bg-obsidian-950 border border-white/10">
                      <div className="text-steel-500">SINGULATION</div>
                      <div className="text-cyan-glow font-bold">120 RPM HELICAL</div>
                    </div>
                    <div className="p-2.5 rounded bg-obsidian-950 border border-white/10">
                      <div className="text-steel-500">CAMERA REGION</div>
                      <div className="text-white font-bold">EDGE RGB + LIGHT</div>
                    </div>
                    <div className="p-2.5 rounded bg-obsidian-950 border border-white/10">
                      <div className="text-steel-500">PARTNER</div>
                      <div className="text-emerald-400 font-bold">AIRAT SYSTEMS</div>
                    </div>
                  </div>
                </div>
              )}

              {/* MODULE 02: LLM ROBOT CONTROL */}
              {currentProject.id === 'llm-robot-control' && (
                <div className="space-y-4">
                  <TurtlebotCanvas />

                  {/* Simulated Natural Language Command Terminal */}
                  <div className="p-4 rounded bg-obsidian-950 border border-cyan-glow/20 space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between text-steel-400 border-b border-white/5 pb-2">
                      <div className="flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-cyan-glow" />
                        <span>NASA JPL ROSA AGENT TERMINAL</span>
                      </div>
                      <span className="text-emerald-400">GROQ QWEN API ACTIVE</span>
                    </div>

                    <div className="space-y-2">
                      <div className="text-steel-300">
                        <span className="text-cyan-glow">USER &gt;</span> {llmCommand}
                      </div>

                      {isLlmExecuting ? (
                        <div className="text-amber-400 animate-pulse flex items-center gap-2">
                          <Activity className="w-3.5 h-3.5 animate-spin" />
                          <span>PARSING COMMAND → GENERATING ROS 2 ACTION TRAJECTORY...</span>
                        </div>
                      ) : (
                        <div className="text-emerald-400 flex items-center gap-2">
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>ROS 2 TOPIC `/cmd_vel` PUBLISHED: linear_x=0.4m/s, angular_z=0.0rad/s</span>
                        </div>
                      )}
                    </div>

                    {/* Quick Command Selector */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      <button
                        onClick={() => handleRunLlmCommand("Execute SLAM mapping and save map")}
                        className="px-2.5 py-1 rounded bg-obsidian-900 border border-white/10 text-steel-400 hover:text-cyan-glow text-[10px]"
                      >
                        [ RUN SLAM MAPPING ]
                      </button>
                      <button
                        onClick={() => handleRunLlmCommand("Navigate to Cafe Table waypoint")}
                        className="px-2.5 py-1 rounded bg-obsidian-900 border border-white/10 text-steel-400 hover:text-cyan-glow text-[10px]"
                      >
                        [ NAV TO WAYPOINT ]
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* MODULE 03: C. ELEGANS NEURAL SIM */}
              {currentProject.id === 'c-elegans-sim' && (
                <div className="space-y-4">
                  <NeuronCanvas />

                  {/* Neural Signal Propagation Controller */}
                  <div className="p-4 rounded bg-obsidian-950 border border-cyan-glow/20 space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between text-steel-400">
                      <span>SYNAPTIC SIGNAL PROPAGATION FREQUENCY</span>
                      <span className="text-cyan-glow font-bold">{pulseFreq} Hz</span>
                    </div>

                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={pulseFreq}
                      onChange={(e) => setPulseFreq(Number(e.target.value))}
                      className="w-full accent-cyan-glow cursor-pointer"
                    />

                    <div className="flex items-center justify-between text-[10px] text-steel-500">
                      <span>RVIZ2 TOPIC: `/elegans/neuron_ava/signal`</span>
                      <span>MODEL: AVA INTERNEURON (WITVLIET ET AL.)</span>
                    </div>
                  </div>
                </div>
              )}

              {/* MODULE 04: ACTUATOR-HEALTH QUADRUPED */}
              {currentProject.id === 'quadruped-health' && (
                <div className="space-y-4">
                  <Go2Canvas />

                  {/* Load Redistribution Diagnostic Toggle */}
                  <div className="p-4 rounded bg-obsidian-950 border border-cyan-glow/20 space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-steel-400">CHAMP GAIT CONTROLLER HEALTH DIAGNOSTIC</span>
                      <button
                        onClick={() => setQuadrupedDegraded(!quadrupedDegraded)}
                        className={`px-3 py-1 rounded border text-[11px] transition-colors ${
                          quadrupedDegraded
                            ? 'bg-amber-500/20 text-amber-400 border-amber-500/50'
                            : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50'
                        }`}
                      >
                        {quadrupedDegraded ? 'ACTUATOR FAILURE SIMULATED' : 'ALL ACTUATORS HEALTHY'}
                      </button>
                    </div>

                    <div className="p-3 rounded bg-obsidian-900 border border-white/5 space-y-1">
                      <div className="text-steel-300">
                        {quadrupedDegraded ? (
                          <span className="text-amber-400">
                            ⚠ FL Leg Actuator Overheat Detected → Footstep Load Shifted 60% to Rear Leg Actuators
                          </span>
                        ) : (
                          <span className="text-emerald-400">
                            ✓ Nominal Footstep Force Distribution: FL 25% | FR 25% | RL 25% | RR 25%
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-steel-500">CONF. PAPER ID 565 — 1ST AUTHOR SUBMISSION</div>
                    </div>
                  </div>
                </div>
              )}

              {/* MODULE 05: QUADROTOR STABILITY */}
              {currentProject.id === 'quadrotor-stability' && (
                <div className="space-y-4">
                  <QuadrotorCanvas />

                  {/* Single Rotor Thrust Degradation Diagnostic */}
                  <div className="p-4 rounded bg-obsidian-950 border border-cyan-glow/20 space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-steel-400">PX4 SITL ROTOR THRUST DEGRADATION DIAGNOSTIC</span>
                      <button
                        onClick={() => setRotorDegraded(!rotorDegraded)}
                        className={`px-3 py-1 rounded border text-[11px] transition-colors ${
                          rotorDegraded
                            ? 'bg-red-500/20 text-red-400 border-red-500/50'
                            : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50'
                        }`}
                      >
                        {rotorDegraded ? 'MOTOR #1 THRUST LOSS (40%)' : 'ROTOR THRUST NOMINAL (100%)'}
                      </button>
                    </div>

                    <div className="p-3 rounded bg-obsidian-900 border border-white/5">
                      {rotorDegraded ? (
                        <div className="text-red-400 text-[11px] space-y-1">
                          <div>⚠ Yaw Coupling Rate: +14.2 deg/s | Altitude Bias: -0.12m</div>
                          <div className="text-steel-400 text-[10px]">MAVSDK Telemetry Logged → Failure Mode Dataset Generated</div>
                        </div>
                      ) : (
                        <div className="text-emerald-400 text-[11px]">
                          ✓ Flight Stability Margin Nominal | MAVSDK Altitude Hold Active
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* MODULE 06: EYE GESTURE CONTROLLER */}
              {currentProject.id === 'eye-gesture-controller' && (
                <div className="space-y-4">
                  <FaceIrisCanvas />

                  {/* Interactive Gaze Vector Simulator */}
                  <div className="p-4 rounded bg-obsidian-950 border border-cyan-glow/20 space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between text-steel-400">
                      <span>MEDIAPIPE IRIS GAZE VECTOR ESTIMATION</span>
                      <span className="text-cyan-glow font-bold">GAZE: {gazeDirection}</span>
                    </div>

                    <div className="flex items-center justify-center gap-2">
                      {['LEFT (REWIND)', 'CENTER (STATIONARY)', 'RIGHT (FORWARD)', 'BLINK (PLAY/PAUSE)'].map((dir) => (
                        <button
                          key={dir}
                          onClick={() => setGazeDirection(dir.split(' ')[0])}
                          className={`px-3 py-1.5 rounded border text-[10px] transition-colors ${
                            gazeDirection === dir.split(' ')[0]
                              ? 'bg-cyan-glow text-obsidian-950 font-bold border-cyan-glow'
                              : 'bg-obsidian-900 text-steel-400 border-white/10 hover:text-white'
                          }`}
                        >
                          {dir}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* RIGHT COLUMN: Engineering Details & Deep Dive CTA */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="space-y-3">
                <h3 className="text-2xl font-mono font-bold text-white leading-tight">
                  {currentProject.title}
                </h3>
                <p className="text-steel-300 text-sm font-sans leading-relaxed">
                  {currentProject.shortDesc}
                </p>
              </div>

              {/* Engineering Challenge Brief */}
              <div className="p-4 rounded bg-obsidian-950/70 border border-white/10 space-y-2">
                <div className="font-mono text-xs text-cyan-glow uppercase tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-glow" />
                  <span>ENGINEERING CHALLENGE</span>
                </div>
                <p className="text-steel-300 font-sans text-xs leading-relaxed">
                  {currentProject.problem}
                </p>
              </div>

              {/* Technologies */}
              <div className="space-y-2">
                <div className="font-mono text-xs text-steel-400 uppercase">TECHNOLOGY STACK</div>
                <div className="flex flex-wrap gap-1.5">
                  {currentProject.tech.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded bg-obsidian-950 border border-white/10 font-mono text-xs text-steel-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => setActiveModalProject(currentProject)}
                  className="flex-1 py-3 px-4 rounded bg-cyan-glow text-obsidian-950 font-mono text-xs font-bold tracking-wider hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                >
                  <span>FULL SYSTEM SPECIFICATION</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {currentProject.github && (
                  <a
                    href={currentProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded bg-obsidian-950 border border-white/10 text-steel-300 hover:text-white hover:border-cyan-glow transition-colors flex items-center justify-center"
                    title="View GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>

            </div>

          </div>
        </motion.div>

      </div>

      {/* Modal Popup */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
