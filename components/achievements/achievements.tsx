import { Container } from "@/components/ui/primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { achievements } from "@/data/achievements";

export function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-28">
      <Container>
        <SectionHeading code="ENTRY / 06" title="Awards & Achievements" />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {achievements.map((item) => (
            <div
              key={item.code}
              className="flex flex-col rounded-md border border-line bg-paper-raised p-6"
            >
              <span className="font-mono text-xs text-brass">
                {item.code}
              </span>
              <h3 className="mt-3 font-display text-lg font-medium text-ink">
                {item.title}
              </h3>
              <span className="mt-1 text-xs uppercase tracking-wider text-muted">
                {item.context}
              </span>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
