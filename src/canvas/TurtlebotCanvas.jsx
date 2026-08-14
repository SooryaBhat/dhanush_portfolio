import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { setupMeshopt } from '../utils/meshopt';

const MODEL_URL = '/models/turtlebot3-burger.glb';

useGLTF.preload(MODEL_URL, undefined, undefined, (loader) => {
  setupMeshopt(loader);
});

function TurtlebotModel() {
  const { scene } = useGLTF(MODEL_URL, undefined, undefined, (loader) => {
    setupMeshopt(loader);
  });
  
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
      
      // Animate wheels and LDS if nodes exist
      scene.traverse((child) => {
        if (child.name.includes('wheel_left') || child.name.includes('wheel_right')) {
          child.rotation.y += delta * 3.0;
        }
        if (child.name.includes('lds')) {
          child.rotation.z += delta * 5.0;
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.15, 0]} scale={2.8}>
      <primitive object={scene} />
      
      {/* Decorative LiDAR scan ring */}
      <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.25, 0.27, 32]} />
        <meshBasicMaterial color="#00F0FF" opacity={0.4} transparent side={2} />
      </mesh>
    </group>
  );
}

export default function TurtlebotCanvas() {
  return (
    <div className="w-full h-48 sm:h-60 relative rounded bg-obsidian-950/60 overflow-hidden border border-cyan-glow/10">
      <Suspense fallback={
        <div className="w-full h-full flex items-center justify-center font-mono text-[10px] text-steel-500">
          LOADING TURTLEBOT3...
        </div>
      }>
        <Canvas camera={{ position: [0, 0.4, 1.2], fov: 45 }}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[2, 3, 2]} intensity={2.0} color="#00F0FF" />
          <directionalLight position={[-2, 1, -2]} intensity={1.2} color="#0072FF" />
          <TurtlebotModel />
        </Canvas>
      </Suspense>
      <div className="absolute bottom-1.5 left-2 font-mono text-[9px] text-cyan-glow/70 pointer-events-none uppercase">
        ● ROS 2 / GAZEBO BURGER MODEL
      </div>
    </div>
  );
}
