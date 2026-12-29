import { ProjectGallery } from "@/components/ProjectGallery";
import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Database,
  ExternalLink,
  Layers,
  Server,
  ShieldCheck,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { CaseStudyMockup } from "@/components/CaseStudyMockup";
import { GitHubIcon } from "@/components/SocialIcons";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioConfig.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioConfig.projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — ${project.subtitle} | ${portfolioConfig.personal.name}`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const projects = portfolioConfig.projects;
  const currentIndex = projects.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const otherProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="relative z-10 pb-24 pt-10 sm:pt-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400 transition-colors hover:text-sky-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>

        <header className="mt-8 space-y-5">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-slate-400">
            <span style={{ color: project.accentColor }}>
              Case Study {project.index}
            </span>
            <span>·</span>
            <span>{project.category}</span>
          </div>

          <h1 className="font-display text-section-title font-bold text-slate-50">
            {project.title}
          </h1>
          <p className="text-xl font-medium text-sky-400 sm:text-2xl">
            {project.subtitle}
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {project.overview}
          </p>

          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap gap-3 pt-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-slate-100 hover:border-sky-400/50"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-300"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          )}
        </header>

        <div className="mt-10">
          {project.screenshots.length ? <ProjectGallery shots={project.screenshots} /> : (
<CaseStudyMockup
            title={project.title}
            subtitle={project.subtitle}
            index={project.index}
            accentColor={project.accentColor}
            techStack={project.techStack}
          />
                )}
        </div>

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="glass-surface rounded-3xl p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-rose-400">
              Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.problem}
            </p>
          </div>
          <div className="glass-surface rounded-3xl p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
              Proposed Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.solution}
            </p>
          </div>
        </section>

        <section className="mt-12 space-y-6">
          <h2 className="font-display text-2xl font-bold text-slate-50">
            Technical Architecture
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass-surface rounded-2xl p-6">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-sky-400">
                <Layers className="h-4 w-4" />
                <span>Frontend</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {project.architecture.frontend}
              </p>
            </div>

            <div className="glass-surface rounded-2xl p-6">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-indigo-400">
                <Server className="h-4 w-4" />
                <span>Backend</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {project.architecture.backend}
              </p>
            </div>

            <div className="glass-surface rounded-2xl p-6 sm:col-span-2">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-violet-400">
                <Database className="h-4 w-4" />
                <span>Database Design & Storage</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {project.architecture.database}
              </p>
              {project.architecture.deployment && (
                <p className="mt-3 border-t border-slate-800/80 pt-3 text-sm text-slate-400">
                  <span className="font-semibold text-slate-200">
                    Deployment:{" "}
                  </span>
                  {project.architecture.deployment}
                </p>
              )}
            </div>
          </div>
        </section>

        {project.authWorkflow && project.authWorkflow.length > 0 && (
          <section className="mt-12 glass-surface rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-sky-400">
              <ShieldCheck className="h-4 w-4" />
              <span>Authentication Workflow</span>
            </div>
            <ol className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.authWorkflow.map((step, idx) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-sky-400/40 bg-sky-500/10 font-mono text-xs text-sky-300">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="glass-surface rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-slate-50">
              Key Functionality
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-surface rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-slate-50">
              My Contributions
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
              {project.contributions.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-wider text-slate-400">
            Technology Stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2 font-mono text-xs text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-16 border-t border-slate-800/80 pt-8">
          <Link
            href={`/projects/${otherProject.slug}`}
            className="glass-surface glass-surface-hover flex items-center justify-between rounded-2xl p-6"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Next Case Study
              </p>
              <p className="mt-1 font-display text-xl font-bold text-slate-100">
                {otherProject.title} — {otherProject.subtitle}
              </p>
            </div>
            <ArrowRight className="h-5 w-5 text-sky-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}
