import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { setupMeshopt } from '../utils/meshopt';
import * as THREE from 'three';

const MODEL_URL = '/models/c-elegans-neuron.glb';

useGLTF.preload(MODEL_URL, undefined, undefined, (loader) => {
  setupMeshopt(loader);
});

function NeuronModel() {
  const { scene } = useGLTF(MODEL_URL, undefined, undefined, (loader) => {
    setupMeshopt(loader);
  });
  
  const groupRef = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.35;
      groupRef.current.rotation.x = Math.sin(time * 0.8) * 0.15;

      // Pulsing material glow effect
      scene.traverse((child) => {
        if (child.isMesh && child.material) {
          child.material.emissive = new THREE.Color('#00F0FF');
          child.material.emissiveIntensity = 0.25 + Math.sin(time * 3.0) * 0.2;
          child.material.roughness = 0.2;
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={1.7}>
      <primitive object={scene} />
    </group>
  );
}

export default function NeuronCanvas() {
  return (
    <div className="w-full h-48 sm:h-60 relative rounded bg-obsidian-950/60 overflow-hidden border border-cyan-glow/10">
      <Suspense fallback={
        <div className="w-full h-full flex items-center justify-center font-mono text-[10px] text-steel-500">
          LOADING NEURAL RECONSTRUCTION...
        </div>
      }>
        <Canvas camera={{ position: [0, 0.2, 1.4], fov: 45 }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[2, 3, 2]} intensity={2.5} color="#00F0FF" />
          <directionalLight position={[-2, -1, -2]} intensity={1.5} color="#0072FF" />
          <NeuronModel />
        </Canvas>
      </Suspense>
      <div className="absolute bottom-1.5 left-2 font-mono text-[9px] text-cyan-glow/70 pointer-events-none uppercase">
        ● AVA INTERNEURON / C. ELEGANS CONNECTOME
      </div>
    </div>
  );
}
