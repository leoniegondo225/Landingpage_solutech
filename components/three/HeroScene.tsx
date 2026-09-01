"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Environment } from "@react-three/drei";
import type { Mesh } from "three";

function DistortedBlob({
  position,
  scale,
  color,
  speed,
  distort,
}: {
  position: [number, number, number];
  scale: number;
  color: string;
  speed: number;
  distort: number;
}) {
  const mesh = useRef<Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.08;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.12;
  });

  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.4}>
      <mesh ref={mesh} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color={color}
          distort={distort}
          speed={1.4}
          roughness={0.15}
          metalness={0.6}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  );
}

function TorusRing({
  position,
  scale,
  color,
}: {
  position: [number, number, number];
  scale: number;
  color: string;
}) {
  const mesh = useRef<Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.15;
    mesh.current.rotation.z = state.clock.elapsedTime * 0.1;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.3} floatIntensity={1.1}>
      <mesh ref={mesh} position={position} scale={scale}>
        <torusGeometry args={[1, 0.32, 32, 100]} />
        <meshStandardMaterial
          color={color}
          roughness={0.25}
          metalness={0.75}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1.4} color="#93c5fd" />
      <pointLight position={[-10, -5, -10]} intensity={0.8} color="#0053db" />

      <DistortedBlob position={[3.6, 1.4, -2]} scale={1.15} color="#3b82f6" speed={1.3} distort={0.4} />
      <DistortedBlob position={[-3.4, -1.6, -3]} scale={0.9} color="#60a5fa" speed={1.8} distort={0.5} />
      <TorusRing position={[2.2, -2.4, -2.5]} scale={0.7} color="#93c5fd" />
      <DistortedBlob position={[4.2, -2.2, -4]} scale={0.5} color="#bfdbfe" speed={2.2} distort={0.3} />

      <Sparkles count={60} scale={9} size={2} speed={0.3} color="#bfdbfe" opacity={0.6} />
      <Environment preset="city" />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 7], fov: 45 }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
