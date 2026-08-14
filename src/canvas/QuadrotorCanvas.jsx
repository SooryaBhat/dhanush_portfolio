import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { setupMeshopt } from '../utils/meshopt';

const MODEL_URL = '/models/px4-x500.glb';

useGLTF.preload(MODEL_URL, undefined, undefined, (loader) => {
  setupMeshopt(loader);
});

function QuadrotorModel() {
  const { scene } = useGLTF(MODEL_URL, undefined, undefined, (loader) => {
    setupMeshopt(loader);
  });
  
  const groupRef = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Gentle floating hover & tilt
      groupRef.current.position.y = Math.sin(time * 1.5) * 0.04 - 0.05;
      groupRef.current.rotation.y += delta * 0.3;
      groupRef.current.rotation.x = Math.sin(time * 1.2) * 0.08;

      // Fast spinning rotors around local Z
      scene.traverse((child) => {
        if (child.name.includes('rotor')) {
          child.rotation.z += delta * 25.0;
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.05, 0]} scale={1.8}>
      <primitive object={scene} />
    </group>
  );
}

export default function QuadrotorCanvas() {
  return (
    <div className="w-full h-48 sm:h-60 relative rounded bg-obsidian-950/60 overflow-hidden border border-cyan-glow/10">
      <Suspense fallback={
        <div className="w-full h-full flex items-center justify-center font-mono text-[10px] text-steel-500">
          LOADING PX4 X500...
        </div>
      }>
        <Canvas camera={{ position: [0, 0.4, 1.4], fov: 45 }}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[3, 3, 2]} intensity={2.2} color="#00F0FF" />
          <directionalLight position={[-3, 1, -2]} intensity={1.5} color="#0072FF" />
          <QuadrotorModel />
        </Canvas>
      </Suspense>
      <div className="absolute bottom-1.5 left-2 font-mono text-[9px] text-cyan-glow/70 pointer-events-none uppercase">
        ● PX4 X500 / GAZEBO SITL FLIGHT MODEL
      </div>
    </div>
  );
}
