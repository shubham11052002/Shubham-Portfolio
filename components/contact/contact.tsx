import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { SectionHeading } from "@/components/ui/section-heading";
import { profile } from "@/data/profile";
import { ContactForm } from "@/components/contact/contact-form";

export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <Container>
        <SectionHeading code="ENTRY / 08" title="Let's build something together." />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
          <div className="space-y-6">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-start gap-3 text-ink-soft transition-colors hover:text-accent"
            >
              <Mail className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.5} />
              <span className="break-all">{profile.email}</span>
            </a>
            <a
              href={`tel:${profile.phone}`}
              className="flex items-start gap-3 text-ink-soft transition-colors hover:text-accent"
            >
              <Phone className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.5} />
              {profile.phone}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-ink-soft transition-colors hover:text-accent"
            >
              <svg
                className="mt-0.5 h-5 w-5 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.95v5.66H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
              </svg>
              {profile.linkedinLabel}
            </a>
            <div className="flex items-start gap-3 text-ink-soft">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.5} />
              {profile.location}
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
