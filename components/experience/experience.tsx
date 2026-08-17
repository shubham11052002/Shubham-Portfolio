import { Container, Tag } from "@/components/ui/primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          code="ENTRY / 04"
          title="Experience"
          description="Professional work on production Payroll and HRMS software."
        />

        <div className="mt-14 space-y-16">
          {experience.map((job) => (
            <div key={job.company} className="ledger-rule pt-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-medium text-ink">
                    {job.position}
                  </h3>
                  <p className="mt-1 text-base text-accent">{job.company}</p>
                </div>
                <div className="font-mono text-sm text-muted">
                  {job.duration} · {job.location}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {job.techStack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {job.modules.map((module) => (
                  <div
                    key={module.name}
                    className="rounded-md border border-line bg-paper-raised p-5"
                  >
                    <h4 className="font-display text-lg font-medium text-ink">
                      {module.name}
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {module.points.map((point) => (
                        <li
                          key={point.slice(0, 28)}
                          className="flex gap-2 text-sm leading-relaxed text-ink-soft"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass"
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
