import Link from "next/link";
import { SectionReveal } from "./SectionReveal";

export function AboutPreview() {
  return (
    <SectionReveal className="py-16 sm:py-20">
      <section className="rounded-2xl border border-border bg-surface p-8 shadow-card sm:p-10">
        <h2 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          A little about me
        </h2>
        <p className="mt-4 max-w-2xl text-fg-muted leading-relaxed">
          I like small teams, honest interfaces, and problems where the human
          story matters as much as the technical one. Most days you will find me
          sketching flows, writing careful UI, or untangling a system until it
          feels obvious in hindsight.
        </p>
        <Link
          href="/about"
          className="mt-6 inline-flex text-sm font-medium text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Read more on the About page
        </Link>
      </section>
    </SectionReveal>
  );
}
