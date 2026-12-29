"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, BookOpen, MapPin } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { useExperience } from "@/hooks/useQualityMode";
import { SectionHeader } from "@/components/SectionHeader";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function EducationSection() {
  const { education } = portfolioConfig;
  const { motionEnabled } = useExperience();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!motionEnabled || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".edu-card", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="metallic-divider mb-16" />

        <SectionHeader
          eyebrow="04 / Academic Foundation"
          title="Computer Science & Artificial Intelligence."
          description="Combining formal computer science theory with practical full-stack software engineering."
        />

        <div className="relative mt-12 pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-sky-400 via-indigo-400/60 to-transparent sm:left-3.5"
          />

          <div className="space-y-8">
            {education.map((item) => (
              <article
                key={item.id}
                className="edu-card glass-surface relative rounded-3xl p-6 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-sky-400 bg-[#050608] sm:-left-[34px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-400">
                      <GraduationCap className="h-4 w-4" />
                      <span>{item.status}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-slate-50 sm:text-2xl">
                      {item.degree} — {item.field}
                    </h3>
                    <p className="mt-1 text-base font-medium text-slate-200">
                      {item.institution}
                    </p>
                    <p className="text-sm text-slate-400">{item.university}</p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 font-mono text-xs text-slate-300">
                    <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                    <span>{item.location}</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 border-t border-slate-800/80 pt-5">
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                    <BookOpen className="h-3.5 w-3.5 text-sky-400" />
                    <span>Relevant Coursework & Focus Areas</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-lg border border-slate-800 bg-slate-950/75 px-3 py-1.5 font-mono text-xs text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
