"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { SkillCategory, QualityMode } from "@/types/portfolio";
import { QUALITY_PRESETS } from "@/lib/webgl";

interface OrbitMeshProps {
  category: SkillCategory;
  motionEnabled: boolean;
}

function OrbitScene({ category, motionEnabled }: OrbitMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const nodes = useMemo(() => {
    const total = category.items.length;
    return category.items.map((item, idx) => {
      const angle = (idx / total) * Math.PI * 2;
      const radius = 1.65 + (idx % 2) * 0.28;
      return {
        name: item,
        position: [
          Math.cos(angle) * radius,
          Math.sin(angle * 1.5) * 0.45,
          Math.sin(angle) * radius,
        ] as [number, number, number],
      };
    });
  }, [category]);

  useFrame((_, delta) => {
    if (!motionEnabled || !groupRef.current) return;
    const clamped = Math.min(delta, 0.05);
    groupRef.current.rotation.y += clamped * 0.35;
    if (ringRef.current) {
      ringRef.current.rotation.z -= clamped * 0.22;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <octahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.85}
          roughness={0.18}
          emissive={category.accentColor}
          emissiveIntensity={0.45}
        />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.65, 0.02, 12, 64]} />
        <meshBasicMaterial color={category.accentColor} transparent opacity={0.55} />
      </mesh>

      <mesh rotation={[-Math.PI / 4, -0.3, 0]}>
        <torusGeometry args={[1.95, 0.012, 8, 64]} />
        <meshBasicMaterial color="#94a3b8" transparent opacity={0.25} />
      </mesh>

      {nodes.map((node) => (
        <mesh key={node.name} position={node.position}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial
            color={category.accentColor}
            emissive={category.accentColor}
            emissiveIntensity={0.7}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

interface SkillsOrbit3DProps {
  category: SkillCategory;
  quality: QualityMode;
  motionEnabled: boolean;
  webglSupported: boolean;
}

export function SkillsOrbit3D({
  category,
  quality,
  motionEnabled,
  webglSupported,
}: SkillsOrbit3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const canRender3D = webglSupported && quality !== "off";
  const preset = canRender3D ? QUALITY_PRESETS[quality] : null;

  return (
    <div
      ref={containerRef}
      className="relative h-64 w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-[#080a10]/80 sm:h-72 lg:h-80"
    >
      {canRender3D && preset ? (
        <Canvas
          dpr={preset.dpr}
          frameloop={inView && motionEnabled ? "always" : "demand"}
          camera={{ position: [0, 0.3, 4.6], fov: 44 }}
          gl={{ antialias: quality !== "lightweight", alpha: true }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 4, 4]} intensity={1.5} color="#f8fafc" />
          <pointLight position={[-3, -2, 2]} intensity={1.1} color={category.accentColor} />
          <OrbitScene category={category} motionEnabled={motionEnabled} />
        </Canvas>
      ) : (
        <div
          aria-hidden="true"
          className="atmospheric-grid relative flex h-full w-full items-center justify-center"
        >
          <div
            className="flex h-36 w-36 items-center justify-center rounded-full border border-dashed"
            style={{ borderColor: category.accentColor }}
          >
            <div
              className="flex h-20 w-20 items-center justify-center rounded-full border bg-slate-950/90 text-xs font-mono font-semibold tracking-wider text-slate-200"
              style={{
                borderColor: category.accentColor,
                boxShadow: `0 0 32px -8px ${category.accentColor}`,
              }}
            >
              {category.shortLabel}
            </div>
          </div>
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-xs font-mono text-slate-400">
        <span className="flex items-center gap-2">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: category.accentColor }}
          />
          {category.label}
        </span>
        <span>{category.items.length} technologies</span>
      </div>
    </div>
  );
}
