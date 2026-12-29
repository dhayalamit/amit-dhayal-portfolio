import { ArrowUpRight } from "lucide-react";
import { ProjectGallery } from "@/components/ProjectGallery";
import { portfolioConfig } from "@/config/portfolio";

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative z-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="metallic-divider" />
        <h2 id="projects-title" className="font-display text-section-title font-bold">Projects</h2>
        <div className="mt-8 divide-y divide-white/15">
          {portfolioConfig.projects.map((project) => (
            <article key={project.slug} className="grid items-center gap-6 py-8 first:pt-0 last:pb-0 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
                <p className="mt-3 max-w-xl leading-7 text-stone-300">{project.summary}</p>
                {project.slug !== "ai-interview-platform" && (
                  <p className="mt-3 text-sm leading-6 text-stone-400">{project.techStack.join(" · ")}</p>
                )}
                {(project.liveUrl || project.githubUrl) && (
                  <div className="mt-3 flex gap-6 text-sm font-semibold text-sky-300">
                    {[
                      { label: "Live demo", href: project.liveUrl },
                      { label: "GitHub", href: project.githubUrl },
                    ].map(({ label, href }) => href && (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1 hover:text-white hover:underline">
                        {label} <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
              {project.screenshots.length > 0 && <ProjectGallery shots={project.screenshots} />}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
