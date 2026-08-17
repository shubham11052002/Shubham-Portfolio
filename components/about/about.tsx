import { Container } from "@/components/ui/primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
          <SectionHeading code="ENTRY / 02" title="About" />
          <div className="space-y-5">
            {profile.about.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="text-base leading-relaxed text-ink-soft sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
