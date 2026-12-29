"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { QualityMode } from "@/types/portfolio";
import { QUALITY_PRESETS } from "@/lib/webgl";

interface NeuralFieldProps {
  quality: Exclude<QualityMode, "off">;
  motionEnabled: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function NeuralField({
  quality,
  motionEnabled,
  pointerRef,
  scrollProgressRef,
}: NeuralFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const preset = QUALITY_PRESETS[quality];

  const { particlePositions, particleColors, linePositions } = useMemo(() => {
    const count = preset.particleCount;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cBlue = new THREE.Color("#ff95cb");
    const cViolet = new THREE.Color("#bd92ff");
    const cSilver = new THREE.Color("#cbd5e1");

    const nodes: THREE.Vector3[] = [];

    for (let i = 0; i < count; i++) {
      const x = (seededRandom(i * 3 + 1) - 0.5) * 18;
      const y = (seededRandom(i * 3 + 2) - 0.5) * 12;
      const z = (seededRandom(i * 3 + 3) - 0.5) * 10 - 2;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      if (i < preset.connectionCount) {
        nodes.push(new THREE.Vector3(x, y, z));
      }

      const pick = i % 3;
      const col = pick === 0 ? cBlue : pick === 1 ? cViolet : cSilver;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const segments: number[] = [];
    const maxDist = 4.2;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < maxDist) {
          segments.push(
            nodes[i].x,
            nodes[i].y,
            nodes[i].z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z
          );
        }
      }
    }

    return {
      particlePositions: positions,
      particleColors: colors,
      linePositions: new Float32Array(segments),
    };
  }, [preset.particleCount, preset.connectionCount]);

  useFrame((_, delta) => {
    if (!pointsRef.current || !motionEnabled) return;
    const clampedDelta = Math.min(delta, 0.05);
    const scroll = scrollProgressRef.current;

    pointsRef.current.rotation.y += clampedDelta * 0.025;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      pointerRef.current.y * 0.08 + scroll * 0.35,
      0.03
    );
    pointsRef.current.position.y = -scroll * 1.4;

    if (linesRef.current) {
      linesRef.current.rotation.y = pointsRef.current.rotation.y;
      linesRef.current.rotation.x = pointsRef.current.rotation.x;
      linesRef.current.position.y = pointsRef.current.position.y;
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[particleColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          vertexColors
          transparent
          opacity={0.72}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {linePositions.length > 0 && (
        <lineSegments ref={linesRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            color="#ff95cb"
            transparent
            opacity={0.12}
            depthWrite={false}
          />
        </lineSegments>
      )}
    </group>
  );
}
