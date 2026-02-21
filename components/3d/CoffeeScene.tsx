"use client";

import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Environment } from "@react-three/drei";
import * as THREE from "three";

const CREAM_FOAM = "#f5ebe0";
const CARAMEL_BEAN = "#4a3728";

function Cup() {
  const meshRef = useRef<THREE.Mesh>(null);
  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.35}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <cylinderGeometry args={[0.5, 0.45, 1.2, 32, 1, true]} />
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={0.14}
          chromaticAberration={0.015}
          anisotropy={0.08}
          distortion={0.08}
          distortionScale={0.15}
          temporalDistortion={0.04}
          iridescence={0.12}
          iridescenceIOR={1}
          iridescenceThicknessRange={[0, 1200]}
          color={CREAM_FOAM}
          envMapIntensity={0.75}
        />
      </mesh>
    </Float>
  );
}

function Bean({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={2.2} rotationIntensity={0.35} floatIntensity={0.25}>
      <mesh position={position} castShadow>
        <sphereGeometry args={[0.07, 14, 14]} />
        <meshStandardMaterial
          color={CARAMEL_BEAN}
          roughness={0.85}
          metalness={0.05}
        />
      </mesh>
    </Float>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 4]} intensity={1.1} castShadow />
      <pointLight position={[-3, 2, 2]} intensity={0.4} color={CREAM_FOAM} />
      <Environment preset="apartment" />
      <Cup />
      {[
        [0.85, 0.35, 0.25],
        [-0.65, -0.2, 0.5],
        [0.35, -0.55, -0.4],
        [-0.45, 0.45, -0.35],
        [0.5, 0.1, 0.6],
        [-0.3, -0.4, 0.3],
      ].map((p, i) => (
        <Bean key={i} position={p as [number, number, number]} />
      ))}
    </>
  );
}

export function CoffeeScene() {
  return (
    <div className="absolute right-[8%] top-1/2 h-[min(48vh,300px)] w-[min(48vw,300px)] -translate-y-1/2 overflow-hidden rounded-3xl border border-[var(--cream)]/10 bg-[var(--espresso-soft)]/25 shadow-2xl backdrop-blur-sm">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
}
