"use client";

import dynamic from "next/dynamic";
import { useExperience } from "@/hooks/useQualityMode";

const ProjectMockup3D = dynamic(
  () => import("@/scenes/ProjectMockup3D").then((mod) => mod.ProjectMockup3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-64 w-full animate-pulse rounded-2xl border border-slate-800/80 bg-[#07090f] sm:h-72" />
    ),
  }
);

interface CaseStudyMockupProps {
  title: string;
  subtitle: string;
  index: string;
  accentColor: string;
  techStack: string[];
}

export function CaseStudyMockup(props: CaseStudyMockupProps) {
  const { quality, motionEnabled, webglSupported } = useExperience();

  return (
    <ProjectMockup3D
      {...props}
      quality={quality}
      motionEnabled={motionEnabled}
      webglSupported={webglSupported}
    />
  );
}
