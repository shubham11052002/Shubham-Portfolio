import { ArrowUpRight } from "lucide-react";
import { Container, Tag } from "@/components/ui/primitives";
import { GithubIcon } from "@/components/ui/brand-icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="ledger-bg py-20 sm:py-28">
      <Container>
        <SectionHeading
          code="ENTRY / 05"
          title="Projects"
          description="Self-directed builds used to go deeper on auth, data modeling and API design."
        />

        <div className="mt-14 space-y-8">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="grid gap-0 overflow-hidden rounded-md border border-line bg-paper-raised md:grid-cols-[0.9fr_1.1fr]"
            >
              <div
                className={`flex min-h-[220px] flex-col justify-between border-b border-line bg-accent-soft p-6 md:border-b-0 md:border-r ${
                  index % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-muted">
                    {project.type} · {project.duration}
                  </span>
                  <span className="font-mono text-xs text-brass">
                    PRJ.0{index + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-3xl font-medium text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{project.tagline}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </div>

              <div className="p-6">
                <p className="text-ink-soft">{project.description}</p>

                <div className="mt-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                    Key features
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-sm bg-paper px-2.5 py-1 text-xs text-ink-soft"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                    Highlights
                  </h4>
                  <ul className="mt-3 space-y-1.5">
                    {project.achievements.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2 text-sm text-ink-soft"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-line-strong px-4 py-2 font-mono text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <GithubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-accent px-4 py-2 font-mono text-sm text-paper transition-transform hover:-translate-y-0.5"
                    >
                      Live Demo
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-sm border border-dashed border-line-strong px-4 py-2 font-mono text-sm text-muted">
                      Not Deployed
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
