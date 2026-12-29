import type { QualityMode } from "@/types/portfolio";

/**
 * Checks whether WebGL / WebGL2 is supported in the current browser context.
 */
export function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

/**
 * Recommends an initial 3D quality tier based on device memory, CPU cores,
 * viewport size, and user reduced-motion preferences.
 */
export function detectRecommendedQuality(): QualityMode {
  if (typeof window === "undefined") return "balanced";

  const prefersReduced = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  )?.matches;
  if (prefersReduced) return "off";

  if (!isWebGLAvailable()) return "off";

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };

  if (nav.connection?.saveData) return "lightweight";

  const cores = nav.hardwareConcurrency || 4;
  const memory = nav.deviceMemory || 4;
  const isSmallViewport = window.innerWidth < 768;

  if (memory <= 2 || cores <= 2) {
    return "lightweight";
  }

  if (isSmallViewport || memory <= 4 || cores <= 4) {
    return "balanced";
  }

  return "high";
}

export interface QualityPreset {
  dpr: [number, number];
  particleCount: number;
  connectionCount: number;
  geometryDetail: number;
  enableReflections: boolean;
  enableSecondaryLights: boolean;
  frameloop: "always" | "demand";
}

export const QUALITY_PRESETS: Record<
  Exclude<QualityMode, "off">,
  QualityPreset
> = {
  high: {
    dpr: [1, 2],
    particleCount: 220,
    connectionCount: 48,
    geometryDetail: 3,
    enableReflections: true,
    enableSecondaryLights: true,
    frameloop: "always",
  },
  balanced: {
    dpr: [1, 1.5],
    particleCount: 110,
    connectionCount: 24,
    geometryDetail: 2,
    enableReflections: false,
    enableSecondaryLights: true,
    frameloop: "always",
  },
  lightweight: {
    dpr: [1, 1],
    particleCount: 48,
    connectionCount: 0,
    geometryDetail: 1,
    enableReflections: false,
    enableSecondaryLights: false,
    frameloop: "always",
  },
};

