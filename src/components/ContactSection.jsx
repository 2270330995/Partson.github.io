import { SectionReveal } from "./SectionReveal";

const email = "mailto:hello@partsonyang.com";
const github = "https://github.com/partsonyang";

export function ContactSection({ headingId = "contact-heading" }) {
  return (
    <SectionReveal>
      <section
        id="contact"
        aria-labelledby={headingId}
        className="scroll-mt-24 rounded-2xl border border-border bg-surface p-8 shadow-card sm:p-10"
      >
        <h2
          id={headingId}
          className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl"
        >
          Contact
        </h2>
        <p className="mt-3 max-w-2xl text-fg-muted leading-relaxed">
          If a project resonated or you want to collaborate on something
          thoughtful, send a note. I read every message and reply when I can.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={email}
            className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Email me
          </a>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-fg transition hover:-translate-y-0.5 hover:border-accent/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            GitHub
          </a>
        </div>
      </section>
    </SectionReveal>
  );
}
