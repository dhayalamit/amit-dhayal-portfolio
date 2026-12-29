"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import type { QualityMode } from "@/types/portfolio";
import { isWebGLAvailable } from "@/lib/webgl";

interface ExperienceContextValue {
  quality: QualityMode;
  motionEnabled: boolean;
  webglSupported: boolean;
  hasMounted: boolean;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);
const emptySubscribe = () => () => {};

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const hasMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [webglSupported, setWebglSupported] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setWebglSupported(isWebGLAvailable()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <ExperienceContext.Provider
      value={{
        quality: webglSupported ? "high" : "off",
        motionEnabled: true,
        webglSupported,
        hasMounted,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience must be used within an ExperienceProvider");
  }
  return ctx;
}
