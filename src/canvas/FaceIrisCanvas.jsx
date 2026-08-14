import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { setupMeshopt } from '../utils/meshopt';
import * as THREE from 'three';

const MODEL_URL = '/models/mediapipe-face-iris.glb';

useGLTF.preload(MODEL_URL, undefined, undefined, (loader) => {
  setupMeshopt(loader);
});

function FaceIrisModel() {
  const { scene } = useGLTF(MODEL_URL, undefined, undefined, (loader) => {
    setupMeshopt(loader);
  });
  
  const groupRef = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(time * 0.8) * 0.3;
      groupRef.current.rotation.x = Math.sin(time * 0.6) * 0.1;

      // Wireframe styling for MediaPipe 478-landmark face mesh
      scene.traverse((child) => {
        if (child.isMesh) {
          child.material = new THREE.MeshBasicMaterial({
            color: '#00F0FF',
            wireframe: true,
            transparent: true,
            opacity: 0.65
          });
        }
      });
    }
  });

  return (
    // Scale down by 0.015 to fix 15.5m model-space dimensions
    <group ref={groupRef} position={[0, 0, 0]} scale={0.015}>
      <primitive object={scene} position={[0, 0, -2.575]} />
    </group>
  );
}

export default function FaceIrisCanvas() {
  return (
    <div className="w-full h-48 sm:h-60 relative rounded bg-obsidian-950/60 overflow-hidden border border-cyan-glow/10">
      <Suspense fallback={
        <div className="w-full h-full flex items-center justify-center font-mono text-[10px] text-steel-500">
          LOADING FACE MESH...
        </div>
      }>
        <Canvas camera={{ position: [0, 0, 0.45], fov: 45 }}>
          <ambientLight intensity={1.0} />
          <FaceIrisModel />
        </Canvas>
      </Suspense>
      <div className="absolute bottom-1.5 left-2 font-mono text-[9px] text-cyan-glow/70 pointer-events-none uppercase">
        ● MEDIAPIPE 478-LANDMARK FACE & IRIS MESH
      </div>
    </div>
  );
}
