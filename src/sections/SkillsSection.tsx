"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { portfolioConfig } from "@/config/portfolio";
import { useExperience } from "@/hooks/useQualityMode";
import { SectionHeader } from "@/components/SectionHeader";
import { cn } from "@/lib/cn";

const SkillsOrbit3D = dynamic(
  () => import("@/scenes/SkillsOrbit3D").then((mod) => mod.SkillsOrbit3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-64 w-full animate-pulse rounded-2xl border border-slate-800/80 bg-[#080a10]/80 sm:h-72 lg:h-80" />
    ),
  }
);

export function SkillsSection() {
  const { skills } = portfolioConfig;
  const { quality, motionEnabled, webglSupported } = useExperience();
  const [selectedId, setSelectedId] = useState(skills[0].id);

  const activeCategory =
    skills.find((cat) => cat.id === selectedId) ?? skills[0];

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="metallic-divider mb-16" />

        <SectionHeader
          eyebrow="02 / Technical Ecosystem"
          title="My toolkit"
          description="Choose a category to explore the tools I use."
        />

        <div
          role="tablist"
          aria-label="Technical Skill Categories"
          className="mt-10 flex flex-wrap gap-2"
        >
          {skills.map((category) => {
            const isSelected = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${category.id}`}
                id={`tab-${category.id}`}
                onClick={() => setSelectedId(category.id)}
                className={cn(
                  "min-h-[44px] rounded-xl border px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all sm:text-sm",
                  isSelected
                    ? "border-sky-400/60 bg-sky-500/15 text-sky-300 shadow-[0_0_24px_-8px_rgba(56,189,248,0.5)]"
                    : "border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                )}
              >
                {category.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SkillsOrbit3D
              category={activeCategory}
              quality={quality}
              motionEnabled={motionEnabled}
              webglSupported={webglSupported}
            />
          </div>

          <div
            role="tabpanel"
            id={`panel-${activeCategory.id}`}
            aria-labelledby={`tab-${activeCategory.id}`}
            className="glass-surface rounded-3xl p-6 sm:p-8 lg:col-span-6"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: activeCategory.accentColor }}
                aria-hidden="true"
              />
              <h3 className="font-display text-2xl font-bold text-slate-50">
                {activeCategory.label}
              </h3>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              {activeCategory.description}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5">
              {activeCategory.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-xl border border-slate-700/80 bg-slate-900/85 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-sky-400/50"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((category) => (
            <div
              key={category.id}
              className={cn(
                "glass-surface rounded-2xl p-5 transition-colors",
                category.id === activeCategory.id
                  ? "border-sky-400/40"
                  : "border-slate-800/80"
              )}
            >
              <div className="mb-3 flex items-center justify-between">
                <h4 className="font-display text-sm font-semibold text-slate-200">
                  {category.label}
                </h4>
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: category.accentColor }}
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
