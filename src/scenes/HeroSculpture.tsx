"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { QualityMode } from "@/types/portfolio";
import { QUALITY_PRESETS } from "@/lib/webgl";

interface HeroSculptureProps {
  quality: Exclude<QualityMode, "off">;
  motionEnabled: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

/**
 * Original interactive metallic AI neural-core sculpture.
 * Adapts geometry detail, position, and scale across desktop and mobile viewports.
 */
export function HeroSculpture({
  quality,
  motionEnabled,
  pointerRef,
  scrollProgressRef,
}: HeroSculptureProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  const { viewport, size } = useThree();
  const preset = QUALITY_PRESETS[quality];
  const isCompact = size.width < 768;

  const coreGeometry = useMemo(() => {
    const detail = preset.geometryDetail >= 3 ? 2 : preset.geometryDetail === 2 ? 1 : 0;
    return new THREE.IcosahedronGeometry(1.15, detail);
  }, [preset.geometryDetail]);

  const cageGeometry = useMemo(() => {
    return new THREE.IcosahedronGeometry(1.52, 1);
  }, []);

  const ringSegments = preset.geometryDetail >= 2 ? 96 : 48;

  const satellitePositions = useMemo(() => {
    const count = quality === "high" ? 8 : quality === "balanced" ? 6 : 4;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const radius = 2.15 + (i % 2) * 0.32;
      return {
        position: [
          Math.cos(angle) * radius,
          Math.sin(angle * 2) * 0.45,
          Math.sin(angle) * radius,
        ] as [number, number, number],
        accent: i % 2 === 0 ? "#ff739a" : "#b886ff",
      };
    });
  }, [quality]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const scroll = scrollProgressRef.current;
    const clampedDelta = Math.min(delta, 0.05);

    const targetX = isCompact ? 0 : Math.min(viewport.width * 0.25, 320 * viewport.width / size.width) - scroll * 1.6;
    const targetY = isCompact ? 1.32 - scroll * 0.8 : 0.1 - scroll * 0.65;
    const targetZ = -scroll * 2.2;
    const baseScale = isCompact ? Math.min(0.43, viewport.width * 0.17) : Math.min(0.88, viewport.width * 0.087, 115 * viewport.width / size.width);

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      targetX,
      0.06
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      0.06
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetZ,
      0.06
    );
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, baseScale, 0.08)
    );

    if (!motionEnabled) return;

    const elapsed = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      px * 0.42 + scroll * Math.PI * 1.1,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -py * 0.28 + scroll * 0.4,
      0.05
    );

    if (coreRef.current) {
      coreRef.current.rotation.y += clampedDelta * 0.22;
      coreRef.current.rotation.z += clampedDelta * 0.1;
      const pulse = 1 + Math.sin(elapsed * 1.4) * 0.025;
      coreRef.current.rotation.y = elapsed * 0.14;
      coreRef.current.scale.setScalar(pulse);
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= clampedDelta * 0.15;
      cageRef.current.rotation.x += clampedDelta * 0.08;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += clampedDelta * 0.28;
      ring1Ref.current.rotation.x = 0.72 + Math.sin(elapsed * 0.5) * 0.08;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= clampedDelta * 0.2;
      ring2Ref.current.rotation.y = 0.65 + Math.cos(elapsed * 0.45) * 0.08;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += clampedDelta * 0.16;
    }
  });

  return (
    <group ref={groupRef} position={[isCompact ? 0 : 2.1, isCompact ? 1.05 : 0.1, 0]}>
      <mesh ref={coreRef} geometry={coreGeometry}>
        {preset.enableReflections ? (
          <shaderMaterial
            vertexShader={`
              varying vec3 sphere;
              varying vec3 viewNormal;
              void main() {
                sphere = normalize(position);
                viewNormal = normalMatrix * normal;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
              }
            `}
            fragmentShader={`
              varying vec3 sphere;
              varying vec3 viewNormal;
              void main() {
                vec3 p = normalize(sphere);
                vec3 n = normalize(viewNormal);
                float wave = sin(4.*p.x + 2.*p.z + sin(p.y*5.));
                float band = 8.*p.y + 3.*wave + sin(p.z*6. + wave);
                float flow = .5 + .5*sin(band + .6*sin(3.*band + 4.*p.x));
                vec3 ink = mix(vec3(.075,.018,.27),vec3(.45,.15,1.), flow);
                float heat = smoothstep(-.55,.85,p.x + .55*wave - p.y*.6);
                ink = mix(ink, mix(vec3(.92,.09,.48),vec3(1.,.69,.3),flow), heat);
                float light = max(0.,dot(n, normalize(vec3(-.6,.7,.6))));
                float edge = pow(1.-abs(n.z), 2.);
                vec3 color = ink*(.52+.6*light) + edge*vec3(.85,.58,1.);
                color += vec3(1.,.77,.58)*.42*pow(light, 14.);
                gl_FragColor = vec4(color,1.);
              }
            `}
          />
        ) : (
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.82}
            roughness={0.24}
            emissive="#1d4ed8"
            emissiveIntensity={0.22}
          />
        )}
      </mesh>

      <mesh ref={cageRef} geometry={cageGeometry}>
        <meshBasicMaterial color="#ff739a" wireframe transparent opacity={0.11} />
      </mesh>

      <mesh ref={ring1Ref} rotation={[0.72, 0.2, 0]}>
        <torusGeometry args={[1.95, 0.018, 12, ringSegments]} />
        <meshStandardMaterial
          color="#ff739a"
          emissive="#ff739a"
          emissiveIntensity={0.9}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-0.55, 0.65, 0.4]}>
        <torusGeometry args={[2.32, 0.014, 12, ringSegments]} />
        <meshStandardMaterial
          color="#b886ff"
          emissive="#b886ff"
          emissiveIntensity={0.85}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>

      {quality !== "lightweight" && (
        <mesh ref={ring3Ref} rotation={[1.2, -0.35, 0]}>
          <torusGeometry args={[2.68, 0.008, 8, ringSegments]} />
          <meshBasicMaterial color="#ffd489" transparent opacity={0.35} />
        </mesh>
      )}

      {satellitePositions.map((sat, idx) => (
        <mesh key={idx} position={sat.position}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color={sat.accent} />
        </mesh>
      ))}
    </group>
  );
}
