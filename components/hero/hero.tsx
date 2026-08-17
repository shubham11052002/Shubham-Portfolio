import { ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="ledger-bg pointer-events-none absolute inset-0 opacity-70" />
      <Container className="relative py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <div>
            <div className="entry-code flex items-center gap-3">
              <span className="text-brass">LEDGER — 001</span>
              <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
              <span>Full-Stack Developer</span>
            </div>

            <h1 className="mt-6 font-display text-5xl font-medium leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
              Shubham
              <br />
              Sharma
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
              {profile.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 font-mono text-sm text-paper transition-transform hover:-translate-y-0.5"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-sm border border-line-strong px-5 py-3 font-mono text-sm text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Download Resume
              </a>
            </div>

            <div className="mt-10 flex items-center gap-5 text-muted">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="transition-colors hover:text-accent"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="transition-colors hover:text-accent"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send email"
                className="transition-colors hover:text-accent"
              >
                <Mail className="h-5 w-5" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Signature element: a payroll-ledger styled stack card */}
          <div className="relative">
            <div className="rounded-md border border-line bg-paper-raised shadow-[0_1px_0_var(--line-strong)]">
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <span className="entry-code">stack.log</span>
                <span className="entry-code text-brass">v2025.10</span>
              </div>
              <dl className="divide-y divide-line">
                {[
                  ["Frontend", "React · Next.js · TypeScript"],
                  ["Backend", "Node.js · Express · MongoDB"],
                  ["Domain", "Payroll & HRMS systems"],
                  ["Focus", "REST APIs · Auth · Responsive UI"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                      {label}
                    </dt>
                    <dd className="text-sm text-ink-soft">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-line px-5 py-4">
                <p className="text-sm text-muted">
                  Currently building the Payroll Tax and Reports modules at{" "}
                  <span className="text-ink-soft">TekAnthem</span>.
                </p>
              </div>
            </div>
            <div
              className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-md border border-line-strong"
              aria-hidden="true"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
