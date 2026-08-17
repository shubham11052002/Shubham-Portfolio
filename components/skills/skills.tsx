import { Container, Tag } from "@/components/ui/primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillCategories } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="ledger-bg py-20 sm:py-28">
      <Container>
        <SectionHeading
          code="ENTRY / 03"
          title="Skills"
          description="Grouped by where they're used — from interface to API to workflow."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {skillCategories.map((category) => (
            <div
              key={category.code}
              className="rounded-md border border-line bg-paper-raised p-6"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl font-medium text-ink">
                  {category.label}
                </h3>
                <span className="font-mono text-xs text-brass">
                  {category.code}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">{category.note}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Tag key={skill}>{skill}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
