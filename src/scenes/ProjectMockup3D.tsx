"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { QualityMode } from "@/types/portfolio";
import { QUALITY_PRESETS } from "@/lib/webgl";

interface LaptopMeshProps {
  accentColor: string;
  motionEnabled: boolean;
  hovered: boolean;
}

function LaptopMesh({ accentColor, motionEnabled, hovered }: LaptopMeshProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const targetRotY = hovered
      ? Math.sin(t * 1.2) * 0.16
      : motionEnabled
      ? Math.sin(t * 0.55) * 0.22 - 0.18
      : -0.22;
    const targetRotX = hovered ? 0.14 : 0.2;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.06
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      0.06
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      <mesh position={[0, -0.48, 0.42]} rotation={[0.05, 0, 0]}>
        <boxGeometry args={[2.5, 0.08, 1.55]} />
        <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.25} />
      </mesh>

      <mesh position={[0, -0.43, 0.86]} rotation={[0.05, 0, 0]}>
        <boxGeometry args={[0.72, 0.01, 0.42]} />
        <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.35} />
      </mesh>

      <group position={[0, 0.26, -0.32]} rotation={[-0.22, 0, 0]}>
        <mesh>
          <boxGeometry args={[2.5, 1.55, 0.06]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[2.32, 1.38]} />
          <meshStandardMaterial
            color="#090d16"
            emissive={accentColor}
            emissiveIntensity={0.24}
            roughness={0.12}
            metalness={0.15}
          />
        </mesh>
        <mesh position={[0, 0.56, 0.04]}>
          <planeGeometry args={[2.1, 0.12]} />
          <meshBasicMaterial color={accentColor} transparent opacity={0.45} />
        </mesh>
        <mesh position={[-0.55, -0.05, 0.04]}>
          <planeGeometry args={[0.92, 0.82]} />
          <meshBasicMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0.55, -0.05, 0.04]}>
          <planeGeometry args={[0.92, 0.82]} />
          <meshBasicMaterial color="#1e293b" />
        </mesh>
      </group>
    </group>
  );
}

interface ProjectMockup3DProps {
  title: string;
  subtitle: string;
  index: string;
  accentColor: string;
  techStack: string[];
  quality: QualityMode;
  motionEnabled: boolean;
  webglSupported: boolean;
}

export function ProjectMockup3D({
  title,
  subtitle,
  index,
  accentColor,
  techStack,
  quality,
  motionEnabled,
  webglSupported,
}: ProjectMockup3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);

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
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative h-64 w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-[#07090f] sm:h-72"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${accentColor}33 0%, transparent 70%)`,
        }}
      />

      {canRender3D && preset ? (
        <Canvas
          dpr={preset.dpr}
          frameloop={inView && motionEnabled ? "always" : "demand"}
          camera={{ position: [0, 0.2, 4.1], fov: 40 }}
          gl={{ antialias: quality !== "lightweight", alpha: true }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[4, 5, 4]} intensity={1.5} color="#f8fafc" />
          <pointLight position={[-3, 1, 3]} intensity={1.2} color={accentColor} />
          <LaptopMesh
            accentColor={accentColor}
            motionEnabled={motionEnabled}
            hovered={hovered}
          />
        </Canvas>
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6">
          <div className="w-full max-w-sm rounded-xl border border-slate-700/70 bg-slate-950/90 p-4 shadow-2xl">
            <div className="mb-3 flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <span className="h-2 w-2 rounded-full bg-slate-600" />
              <span className="h-2 w-2 rounded-full bg-slate-600" />
              <span className="h-2 w-2 rounded-full bg-slate-600" />
              <span className="ml-2 font-mono text-[10px] text-slate-400">
                {title}
              </span>
            </div>
            <div className="space-y-2">
              <div
                className="h-2.5 w-2/3 rounded"
                style={{ backgroundColor: `${accentColor}66` }}
              />
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="h-14 rounded border border-slate-800 bg-slate-900/80" />
                <div className="h-14 rounded border border-slate-800 bg-slate-900/80" />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="pointer-events-none absolute left-4 top-3 flex items-center gap-2 font-mono text-xs text-slate-400">
        <span style={{ color: accentColor }}>PRJ/{index}</span>
        <span>·</span>
        <span>{subtitle}</span>
      </div>
      <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex flex-wrap gap-1.5">
        {techStack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-slate-800 bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
