import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { setupMeshopt } from '../utils/meshopt';

const MODEL_URL = '/models/unitree-go2.glb';

useGLTF.preload(MODEL_URL, undefined, undefined, (loader) => {
  setupMeshopt(loader);
});

function Go2Model() {
  const { scene } = useGLTF(MODEL_URL, undefined, undefined, (loader) => {
    setupMeshopt(loader);
  });
  
  const groupRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(time * 0.4) * 0.4;

      // Subtle gait joint movement simulation
      scene.traverse((child) => {
        if (child.name.includes('thigh')) {
          child.rotation.y = Math.sin(time * 2.5 + (child.name.includes('FL') ? 0 : Math.PI)) * 0.15;
        }
        if (child.name.includes('calf')) {
          child.rotation.y = -Math.abs(Math.sin(time * 2.5)) * 0.2;
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]} scale={1.6}>
      <primitive object={scene} />
    </group>
  );
}

export default function Go2Canvas() {
  return (
    <div className="w-full h-48 sm:h-60 relative rounded bg-obsidian-950/60 overflow-hidden border border-cyan-glow/10">
      <Suspense fallback={
        <div className="w-full h-full flex items-center justify-center font-mono text-[10px] text-steel-500">
          LOADING UNITREE GO2...
        </div>
      }>
        <Canvas camera={{ position: [0, 0.4, 1.4], fov: 45 }}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[3, 3, 2]} intensity={2.2} color="#00F0FF" />
          <directionalLight position={[-3, 1, -2]} intensity={1.5} color="#0072FF" />
          <Go2Model />
        </Canvas>
      </Suspense>
      <div className="absolute bottom-1.5 left-2 font-mono text-[9px] text-cyan-glow/70 pointer-events-none uppercase">
        ● UNITREE GO2 / CHAMP KINEMATIC GAIT
      </div>
    </div>
  );
}
