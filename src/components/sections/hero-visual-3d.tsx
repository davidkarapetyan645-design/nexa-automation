"use client";

import { Float, Line, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group, Mesh } from "three";

const nodePositions: [number, number, number][] = [
  [1.8, 0.1, 0.2],
  [1.3, 1.2, -0.4],
  [0.2, 1.7, 0.5],
  [-1.2, 1.25, -0.3],
  [-1.85, -0.2, 0.4],
  [-1.1, -1.35, -0.45],
  [0.3, -1.8, 0.35],
  [1.35, -1.15, -0.2],
];

const connectionPairs: [number, number][] = [
  [0, 2],
  [0, 7],
  [1, 3],
  [1, 7],
  [2, 4],
  [2, 5],
  [3, 4],
  [3, 6],
  [4, 6],
  [5, 7],
  [0, 3],
  [1, 6],
];

function DataCore() {
  const groupRef = useRef<Group>(null);
  const shellRef = useRef<Mesh>(null);
  const ringARef = useRef<Mesh>(null);
  const ringBRef = useRef<Mesh>(null);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = elapsed * 0.18;
      groupRef.current.rotation.x = Math.sin(elapsed * 0.28) * 0.12;
    }

    if (shellRef.current) {
      const scale = 1 + Math.sin(elapsed * 1.5) * 0.03;
      shellRef.current.scale.set(scale, scale, scale);
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = elapsed * 0.48;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.x = -elapsed * 0.36;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.8} floatIntensity={0.9} rotationIntensity={0.4}>
        <mesh ref={shellRef}>
          <icosahedronGeometry args={[1.15, 2]} />
          <meshStandardMaterial
            color="#67b6ff"
            emissive="#2563ff"
            emissiveIntensity={0.45}
            opacity={0.2}
            transparent
            wireframe
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[0.72, 56, 56]} />
          <meshPhysicalMaterial
            color="#0c132a"
            emissive="#30e5ff"
            emissiveIntensity={0.7}
            metalness={0.18}
            roughness={0.06}
            transmission={0.92}
            thickness={1.8}
            transparent
            opacity={0.94}
          />
        </mesh>

        <mesh ref={ringARef} rotation={[Math.PI / 2.15, 0.22, 0.4]}>
          <torusGeometry args={[1.56, 0.025, 18, 180]} />
          <meshStandardMaterial
            color="#30e5ff"
            emissive="#30e5ff"
            emissiveIntensity={1.4}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[0.4, 0.8, Math.PI / 2]}>
          <torusGeometry args={[1.98, 0.024, 18, 180]} />
          <meshStandardMaterial
            color="#9b6bff"
            emissive="#9b6bff"
            emissiveIntensity={1.35}
          />
        </mesh>

        {connectionPairs.map(([startIndex, endIndex], index) => (
          <Line
            key={`${startIndex}-${endIndex}-${index}`}
            points={[nodePositions[startIndex], nodePositions[endIndex]]}
            color={index % 2 === 0 ? "#67b6ff" : "#30e5ff"}
            transparent
            opacity={0.26}
            lineWidth={1}
          />
        ))}

        {nodePositions.map((position, index) => (
          <mesh key={`${position[0]}-${position[1]}-${index}`} position={position}>
            <sphereGeometry args={[0.085, 24, 24]} />
            <meshStandardMaterial
              color={index % 3 === 0 ? "#9b6bff" : "#9be5ff"}
              emissive={index % 2 === 0 ? "#30e5ff" : "#2563ff"}
              emissiveIntensity={1.3}
            />
          </mesh>
        ))}

        <Sparkles
          count={34}
          scale={[4.4, 4.4, 4.4]}
          size={2.6}
          speed={0.3}
          color="#c7e6ff"
          opacity={0.7}
        />
      </Float>
    </group>
  );
}

export default function HeroVisual3D() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(48,229,255,0.12),transparent_38%),linear-gradient(180deg,rgba(15,24,48,0.9),rgba(8,12,25,0.72))] shadow-[0_30px_90px_rgba(2,6,23,0.42)]">
      <div className="hero-mesh absolute inset-0 opacity-60" />
      <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,rgba(103,182,255,0.24),transparent_68%)] blur-2xl" />
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 3, 4]} intensity={1.35} color="#d9f5ff" />
        <pointLight position={[-2, -1, 3]} intensity={2.2} color="#2563ff" />
        <pointLight position={[2, 1, 2]} intensity={1.8} color="#9b6bff" />
        <DataCore />
      </Canvas>
    </div>
  );
}
