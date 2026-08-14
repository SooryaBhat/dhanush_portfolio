import React, { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment } from '@react-three/drei';
import { setupMeshopt } from '../utils/meshopt';
import { Loader2 } from 'lucide-react';

const ROBOT_ARM_URL = '/models/robotic-arm.glb';

// Preload GLB with MeshoptDecoder registered
useGLTF.preload(ROBOT_ARM_URL, undefined, undefined, (loader) => {
  setupMeshopt(loader);
});

function RobotArmModel({ mouse }) {
  const { scene } = useGLTF(ROBOT_ARM_URL, undefined, undefined, (loader) => {
    setupMeshopt(loader);
  });
  
  const armGroupRef = useRef();

  useFrame((state, delta) => {
    if (armGroupRef.current) {
      // Gentle idle rotation
      armGroupRef.current.rotation.y += delta * 0.15;

      // Smooth mouse target parallax tilt
      const targetX = mouse.current.y * 0.15;
      const targetZ = mouse.current.x * 0.15;
      
      armGroupRef.current.rotation.x += (targetX - armGroupRef.current.rotation.x) * 0.05;
      armGroupRef.current.rotation.z += (targetZ - armGroupRef.current.rotation.z) * 0.05;
    }
  });

  return (
    <group ref={armGroupRef} position={[0, -0.2, 0]} scale={1.85}>
      {/* Offset mesh bounding center to scene origin */}
      <primitive object={scene} position={[0.06, -0.76, -0.42]} />
    </group>
  );
}

function CanvasFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-cyan-glow font-mono text-xs gap-3">
      <Loader2 className="w-8 h-8 animate-spin text-cyan-glow" />
      <span className="tracking-widest uppercase text-[11px] text-steel-400">LOADING KINEMATIC MODEL...</span>
    </div>
  );
}

export default function HeroArmCanvas() {
  const mouse = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    mouse.current.x = (e.clientX / innerWidth) * 2 - 1;
    mouse.current.y = -(e.clientY / innerHeight) * 2 + 1;
  };

  return (
    <div 
      className="w-full h-[450px] sm:h-[550px] lg:h-[650px] relative hud-crosshair"
      onMouseMove={handleMouseMove}
    >
      <Suspense fallback={<CanvasFallback />}>
        <Canvas
          camera={{ position: [0, 0.4, 3.2], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          {/* Ambient light for subtle shadow fills */}
          <ambientLight intensity={0.8} />
          
          {/* Key Light: Electric Cyan */}
          <directionalLight position={[-3, 4, 3]} intensity={2.5} color="#00F0FF" />
          
          {/* Rim Light: Precision Navy/Blue */}
          <directionalLight position={[4, 2, -2]} intensity={2.0} color="#0072FF" />
          
          {/* Fill Light: Soft Warm Neutral */}
          <directionalLight position={[0, -3, 2]} intensity={0.6} color="#E2E8F0" />
          
          <RobotArmModel mouse={mouse} />
        </Canvas>
      </Suspense>

      {/* Decorative Grid Floor Shader Effect overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-obsidian-950 via-transparent to-transparent opacity-80" />
    </div>
  );
}
