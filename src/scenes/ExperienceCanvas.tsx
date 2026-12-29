"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useExperience } from "@/hooks/useQualityMode";
import { QUALITY_PRESETS } from "@/lib/webgl";
import { HeroSculpture } from "@/scenes/HeroSculpture";
import { NeuralField } from "@/scenes/NeuralField";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function AtmosphericFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="atmospheric-grid absolute inset-0 opacity-70" />
      <div
        className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-25 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(129,140,248,0.2) 50%, transparent 75%)",
        }}
      />
      <div
        className="absolute bottom-[-15%] left-[-10%] h-[480px] w-[480px] rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(129,140,248,0.35) 0%, rgba(56,189,248,0.12) 55%, transparent 75%)",
        }}
      />
    </div>
  );
}

export function ExperienceCanvas() {
  const { quality, motionEnabled, webglSupported, hasMounted } =
    useExperience();
  const [contextLost, setContextLost] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handleVisibility = () => {
      setTabHidden(document.hidden);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    handleScroll();

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  if (!hasMounted || !webglSupported || quality === "off" || contextLost) {
    return <AtmosphericFallback />;
  }

  const preset = QUALITY_PRESETS[quality];
  const frameloop = tabHidden || !motionEnabled ? "demand" : preset.frameloop;

  return (
    <WebGLErrorBoundary fallback={<AtmosphericFallback />}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <Canvas
          dpr={preset.dpr}
          frameloop={frameloop}
          camera={{ position: [0, 0, 6.8], fov: 46, near: 0.1, far: 40 }}
          gl={{
            antialias: quality !== "lightweight",
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            const dom = gl.domElement;
            const onLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            const onRestored = () => {
              setContextLost(false);
            };
            dom.addEventListener("webglcontextlost", onLost, false);
            dom.addEventListener("webglcontextrestored", onRestored, false);
          }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[5, 6, 5]} intensity={1.6} color="#e0f2fe" />
          {preset.enableSecondaryLights && (
            <>
              <pointLight position={[-4, -3, 3]} intensity={1.2} color="#818cf8" />
              <pointLight position={[4, 2, -2]} intensity={0.9} color="#38bdf8" />
            </>
          )}

          <HeroSculpture
            quality={quality}
            motionEnabled={motionEnabled}
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
          />
          <NeuralField
            quality={quality}
            motionEnabled={motionEnabled}
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
