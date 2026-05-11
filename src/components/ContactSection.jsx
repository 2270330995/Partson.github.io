"use client";

import { useState } from "react";
import { SectionReveal } from "./SectionReveal";

const EMAIL = "gyang238@wisc.edu";
const GITHUB_URL = "https://github.com/2270330995";
const LINKEDIN_URL = "https://www.linkedin.com/in/ypartson";

export function ContactSection({ headingId = "contact-heading" }) {
  const [showEmail, setShowEmail] = useState(false);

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
          <button
            type="button"
            onClick={() => setShowEmail((v) => !v)}
            aria-expanded={showEmail}
            aria-controls="contact-email"
            className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            email
          </button>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-fg transition hover:-translate-y-0.5 hover:border-accent/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Github
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-fg transition hover:-translate-y-0.5 hover:border-accent/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            linkdin
          </a>
        </div>

        {showEmail ? (
          <p
            id="contact-email"
            className="mt-4 text-sm text-fg-muted leading-relaxed"
          >
            {EMAIL}
          </p>
        ) : null}
      </section>
    </SectionReveal>
  );
}
