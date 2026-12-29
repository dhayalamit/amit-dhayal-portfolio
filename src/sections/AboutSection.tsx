import { portfolioConfig } from "@/config/portfolio";

export function AboutSection() {
  const { education, skills } = portfolioConfig;

  return (
    <section id="about" aria-labelledby="about-title" className="relative z-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="metallic-divider" />
        <div className="grid gap-9 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 id="about-title" className="font-display text-section-title font-bold">About</h2>
            <p className="mt-5 max-w-xl leading-7 text-stone-300">
              I’m Amit Dhayal, a full-stack developer and computer science student
              based in Pune. I enjoy figuring out how things work, from the way a
              page responds to a click to how the server handles the request.
              I’m also exploring machine learning with Python.
            </p>
            <div id="education" className="mt-8 border-l-2 border-sky-400 pl-5">
              <h3 className="font-display text-xl font-semibold">Education</h3>
              {education.map((course) => (
                <div key={course.id} className="mt-2 space-y-1 text-sm leading-6 text-stone-300">
                  <p className="font-medium text-white">B.Tech in {course.field}</p>
                  <p>{course.institution} · {course.university}</p>
                  <p className="text-sky-300">{course.status}</p>
                </div>
              ))}
            </div>
          </div>
          <div id="skills" className="lg:pt-2">
            <h3 className="font-display text-2xl font-semibold">Skills</h3>
            <dl className="mt-3 divide-y divide-white/10">
              {skills.map(({ id, shortLabel, items }) => (
                <div key={id} className="grid gap-1 py-3 text-sm leading-6 sm:grid-cols-[7rem_1fr] sm:gap-4">
                  <dt className="font-semibold text-sky-300">{shortLabel}</dt>
                  <dd className="text-stone-300">{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
