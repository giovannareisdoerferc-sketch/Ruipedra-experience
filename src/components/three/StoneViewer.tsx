"use client";

import { Suspense } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls, useProgress, useTexture } from "@react-three/drei";
import * as THREE from "three";

/**
 * Prototype stone block. The texture is the company's published
 * photograph of the material (not a scan) — mapped on every face, with
 * the same image driving a subtle bump so grazing light reveals grain.
 */
function Block({ url }: { url: string }) {
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);
  // Configure once the image is decoded (drei calls this after load).
  const texture = useTexture(url, (t) => {
    const tex = Array.isArray(t) ? t[0] : t;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    tex.needsUpdate = true;
    invalidate();
  });

  return (
    <group position={[0, 0.02, 0]}>
      {/* Main block */}
      <mesh castShadow receiveShadow position={[0, 0.62, 0]}>
        <boxGeometry args={[2.2, 1.2, 1.1]} />
        <meshStandardMaterial map={texture} bumpMap={texture} bumpScale={2.2} roughness={0.82} metalness={0} />
      </mesh>
      {/* Thin slab leaning against it — reads as "cut from the block" */}
      <mesh castShadow receiveShadow position={[1.72, 0.76, -0.3]} rotation={[0, -0.35, -0.1]}>
        <boxGeometry args={[0.06, 1.55, 1.05]} />
        <meshStandardMaterial map={texture} bumpMap={texture} bumpScale={1.4} roughness={0.55} metalness={0} />
      </mesh>
    </group>
  );
}

/** DOM loading label (kept outside the canvas — no portals inside R3F Suspense). */
function LoadingOverlay({ label }: { label: string }) {
  const active = useProgress((s) => s.active);
  if (!active) return null;
  return (
    <p className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-[0.7rem] tracking-[0.18em] text-ivory/70 uppercase">
      {label}
    </p>
  );
}

export default function StoneViewer({ textureUrl, loadingLabel }: { textureUrl: string; loadingLabel: string }) {
  return (
    <div className="absolute inset-0">
    <Canvas
      frameloop="demand"
      shadows={{ type: THREE.PCFShadowMap }}
      dpr={[1, 1.75]}
      camera={{ position: [3.6, 2.1, 4.6], fov: 30, near: 0.1, far: 50 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      aria-label="3D"
    >
      <color attach="background" args={["#121110"]} />
      <hemisphereLight args={["#f4f0e8", "#1d1c1a", 0.45]} />
      {/* Raking key light: low and from the side to reveal surface texture */}
      <directionalLight
        position={[5, 2.2, 1.5]}
        intensity={3.2}
        color="#fff4e3"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-4, 3, -3]} intensity={0.55} color="#c9d4e0" />
      <Suspense fallback={null}>
        <Block url={textureUrl} />
      </Suspense>
      <ContactShadows position={[0, 0, 0]} opacity={0.65} scale={9} blur={2.4} far={2} frames={1} />
      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={3.4}
        maxDistance={8}
        minPolarAngle={0.35}
        maxPolarAngle={Math.PI / 2.08}
        target={[0.2, 0.6, 0]}
      />
    </Canvas>
    <LoadingOverlay label={loadingLabel} />
    </div>
  );
}
