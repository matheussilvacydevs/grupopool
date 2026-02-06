"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

/* ================== PLANETA ================== */
function EarthMesh() {
  const texture = useTexture("/textures/earth.jpg");

  return (
    <mesh rotation={[0, Math.PI, 0]}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  );
}

/* ================== ATMOSFERA ================== */
function Atmosphere() {
  return (
    <mesh>
      <sphereGeometry args={[1.55, 64, 64]} />
      <meshBasicMaterial
        color="#60a5fa"
        transparent
        opacity={0.15}
        side={THREE.BackSide}
      />
    </mesh>
  );
}

/* ================== PIN + PULSO ================== */
function LocationPin() {
  const lat = -3.119;   // Manaus
  const lon = -60.021;

  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const radius = 1.52;

  const position = new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
     radius * Math.cos(phi),
     radius * Math.sin(phi) * Math.sin(theta)
  );

  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (pulseRef.current) {
      const scale = 1 + Math.sin(t * 2) * 0.3;
      pulseRef.current.scale.set(scale, scale, scale);
      pulseRef.current.material.opacity = 0.6 - Math.sin(t * 2) * 0.2;
    }
  });

  return (
    <group position={position}>
      {/* PIN CENTRAL */}
      <mesh>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial
          color="#ef4444"
          emissive="#ef4444"
          emissiveIntensity={2}
        />
      </mesh>

      {/* ONDA / EXPANSÃO */}
      <mesh ref={pulseRef}>
        <ringGeometry args={[0.08, 0.14, 32]} />
        <meshBasicMaterial
          color="#ef4444"
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/* ================== COMPONENTE FINAL ================== */
export function Earth() {
  return (
    <div className="w-full h-[420px]">
      <Canvas camera={{ position: [0, 0, 4] }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.3} />

        <Suspense fallback={null}>
          <EarthMesh />
          <Atmosphere />
          <LocationPin />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.4}
        />
      </Canvas>
    </div>
  );
}
