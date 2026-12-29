"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useLenisRef } from "@/animations/LenisProvider";
import Image from "next/image";
import { Download, Eye, FileText, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeader } from "@/components/SectionHeader";

export function ResumeSection() {
  const { personal, education, skills, projects } = portfolioConfig;
  const [previewOpen, setPreviewOpen] = useState(false);

  const hasResumeFile = Boolean(personal.resumePath);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenisRef = useLenisRef();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!previewOpen || !dialog) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const lenis = lenisRef?.current;
    lenis?.stop();
    root.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      root.style.overflow = previousOverflow;
      lenis?.start();
    };
  }, [previewOpen, lenisRef]);

  const modalContent = previewOpen && (
          <dialog
            ref={dialogRef}
            data-lenis-prevent=""
            onCancel={() => setPreviewOpen(false)}
            aria-labelledby="resume-modal-title"
            className="fixed inset-0 m-auto w-full max-w-none bg-transparent p-4 text-inherit backdrop:bg-black/85 backdrop:backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) setPreviewOpen(false);
            }}
          >
            <div className="relative mx-auto flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0b0e16] shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <FileText className="h-5 w-5 text-sky-400" />
                  <h3
                    id="resume-modal-title"
                    className="font-display text-lg font-semibold text-slate-100"
                  >
                    {personal.name} — Resume
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {hasResumeFile && personal.resumePath && (
                    <a
                      href={personal.resumePath}
                      download
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sky-400 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-300"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download PDF</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(false)}
                    aria-label="Close resume preview"
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-slate-50"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div tabIndex={0} className="min-h-0 overflow-y-auto overscroll-contain p-6 sm:p-8">
                {hasResumeFile && personal.resumePath ? (
                  <iframe
                    src={personal.resumePath}
                    title={`${personal.name} Resume PDF`}
                    className="h-[68dvh] w-full rounded-xl border border-slate-800 bg-white"
                  />
                ) : (
                  <div className="space-y-6 text-sm text-slate-300">
                    <div className="flex items-center gap-4 border-b border-slate-800 pb-5">
                      {personal.portraitPath && (
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-sky-400/40">
                          <Image
                            src={personal.portraitPath}
                            alt={personal.name}
                            fill
                            sizes="64px"
                            className="object-cover object-top"
                          />
                        </div>
                      )}
                      <div>
                        <h4 className="font-display text-2xl font-bold text-slate-50">
                          {personal.name}
                        </h4>
                        <p className="mt-1 text-sky-400">{personal.title}</p>
                        <p className="mt-1 text-xs text-slate-400">
                          {personal.location}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                        Education
                      </h5>
                      {education.map((edu) => (
                        <div key={edu.id} className="mt-2">
                          <p className="font-semibold text-slate-100">
                            {edu.degree} in {edu.field}
                          </p>
                          <p className="text-slate-400">
                            {edu.institution} · {edu.university} ({edu.status})
                          </p>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h5 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                        Featured Projects
                      </h5>
                      <ul className="mt-2 space-y-3">
                        {projects.map((p) => (
                          <li key={p.slug}>
                            <p className="font-semibold text-slate-100">
                              {p.title} — {p.subtitle}
                            </p>
                            <p className="text-slate-400">{p.summary}</p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                        Technical Skills
                      </h5>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {skills.map((cat) => (
                          <div key={cat.id}>
                            <span className="font-medium text-slate-200">
                              {cat.label}:{" "}
                            </span>
                            <span className="text-slate-400">
                              {cat.items.join(", ")}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </dialog>
  );

  return (
    <section id="resume" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="metallic-divider mb-16" />

        <div className="glass-surface rounded-3xl p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <SectionHeader
              eyebrow="03 / Curriculum Vitae"
              title="My résumé"
              description="View my education, projects and technical skills in one place."
            />

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400/50 hover:bg-slate-800"
              >
                <Eye className="h-4 w-4 text-sky-400" />
                <span>View Resume</span>
              </button>

              {hasResumeFile && personal.resumePath && (
                <a
                  href={personal.resumePath}
                  download
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                >
                  <Download className="h-4 w-4" />
                  <span>Download PDF</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {modalContent}
    </section>
  );
}
