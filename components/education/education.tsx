import { Container } from "@/components/ui/primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { education } from "@/data/achievements";

export function Education() {
  return (
    <section id="education" className="ledger-bg py-20 sm:py-28">
      <Container>
        <SectionHeading code="ENTRY / 07" title="Education" />

        <div className="mt-10 max-w-2xl rounded-md border border-line bg-paper-raised p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-xl font-medium text-ink">
              {education.degree}
            </h3>
            <span className="font-mono text-sm text-muted">
              {education.duration}
            </span>
          </div>
          <p className="mt-1 text-accent">{education.field}</p>
          <p className="mt-3 text-sm text-ink-soft">{education.institution}</p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-sm border border-line px-3 py-1.5 font-mono text-xs text-ink-soft">
            CGPA
            <span className="text-brass">{education.cgpa}</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
