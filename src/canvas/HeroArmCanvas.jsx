import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls } from '@react-three/drei';
import { setupMeshopt } from '../utils/meshopt';
import { Loader2, Eye, Box, RotateCcw } from 'lucide-react';
import * as THREE from 'three';

const ROBOT_ARM_URL = '/models/robotic-arm.glb';

useGLTF.preload(ROBOT_ARM_URL, undefined, undefined, (loader) => {
  setupMeshopt(loader);
});

function RobotArmModel({ mouse, wireframe }) {
  const { scene } = useGLTF(ROBOT_ARM_URL, undefined, undefined, (loader) => {
    setupMeshopt(loader);
  });
  
  const armGroupRef = useRef();

  useFrame((state, delta) => {
    if (armGroupRef.current) {
      // Gentle idle rotation
      armGroupRef.current.rotation.y += delta * 0.12;

      // Mouse parallax tilt
      const targetX = mouse.current.y * 0.12;
      const targetZ = mouse.current.x * 0.12;
      
      armGroupRef.current.rotation.x += (targetX - armGroupRef.current.rotation.x) * 0.04;
      armGroupRef.current.rotation.z += (targetZ - armGroupRef.current.rotation.z) * 0.04;

      // Apply wireframe toggle if active
      scene.traverse((child) => {
        if (child.isMesh && child.material) {
          child.material.wireframe = wireframe;
        }
      });
    }
  });

  return (
    <group ref={armGroupRef} position={[0, -0.25, 0]} scale={1.85}>
      {/* Offset mesh bounding center to scene origin */}
      <primitive object={scene} position={[0.06, -0.76, -0.42]} />
    </group>
  );
}

function CanvasFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-cyan-glow font-mono text-xs gap-3">
      <Loader2 className="w-8 h-8 animate-spin text-cyan-glow" />
      <span className="tracking-widest uppercase text-[11px] text-steel-400">INITIALIZING 6-DOF KINEMATIC SOLVER...</span>
    </div>
  );
}

export default function HeroArmCanvas() {
  const mouse = useRef({ x: 0, y: 0 });
  const [wireframe, setWireframe] = useState(false);
  const controlsRef = useRef();

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    mouse.current.x = (e.clientX / innerWidth) * 2 - 1;
    mouse.current.y = -(e.clientY / innerHeight) * 2 + 1;
  };

  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  return (
    <div 
      className="w-full h-[480px] sm:h-[580px] lg:h-[680px] relative hud-crosshair group rounded-xl bg-obsidian-950/40 border border-cyan-glow/20 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Top Interactive Toolbar */}
      <div className="absolute top-3 right-3 z-30 flex items-center gap-2 font-mono text-[10px]">
        <button
          onClick={() => setWireframe(!wireframe)}
          className={`px-3 py-1.5 rounded border transition-all flex items-center gap-1.5 ${
            wireframe
              ? 'bg-cyan-glow text-obsidian-950 border-cyan-glow font-bold shadow-[0_0_15px_rgba(0,240,255,0.4)]'
              : 'bg-obsidian-900/90 text-cyan-glow border-cyan-glow/30 hover:border-cyan-glow'
          }`}
        >
          <Box className="w-3.5 h-3.5" />
          <span>{wireframe ? 'MESH: WIREFRAME' : 'MESH: PBR SHADED'}</span>
        </button>

        <button
          onClick={handleResetCamera}
          className="p-1.5 rounded bg-obsidian-900/90 text-steel-400 border border-white/10 hover:text-white hover:border-cyan-glow transition-colors"
          title="Reset Orbit Camera"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <Suspense fallback={<CanvasFallback />}>
        <Canvas
          camera={{ position: [0, 0.4, 3.2], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.8} />
          <directionalLight position={[-3, 4, 3]} intensity={2.5} color="#00F0FF" />
          <directionalLight position={[4, 2, -2]} intensity={2.0} color="#0072FF" />
          <directionalLight position={[0, -3, 2]} intensity={0.6} color="#E2E8F0" />
          
          <RobotArmModel mouse={mouse} wireframe={wireframe} />
          <OrbitControls ref={controlsRef} enableZoom={true} minDistance={1.8} maxDistance={5.0} enablePan={false} maxPolarAngle={Math.PI / 1.8} />
        </Canvas>
      </Suspense>

      {/* Subtle Overlay Instruction */}
      <div className="absolute bottom-3 right-3 pointer-events-none font-mono text-[9px] text-steel-500 bg-obsidian-950/80 px-2.5 py-1 rounded border border-white/5">
        DRAG TO ORBIT / SCROLL TO ZOOM
      </div>

      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-obsidian-950 via-transparent to-transparent opacity-80" />
    </div>
  );
}
