import { Hero } from "@/components/Hero";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { AboutPreview } from "@/components/AboutPreview";
import { ContactSection } from "@/components/ContactSection";
import { SectionReveal } from "@/components/SectionReveal";
import { SectionHeader } from "@/components/SectionHeader";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
      <Hero />
      <FeaturedProjects />
      <SectionReveal className="py-16 sm:py-20">
        <SectionHeader
          title="What I am building, learning, and exploring"
          description="Short rhythms, steady craft, and room to wander into unfamiliar parts of the stack."
        />
        <ul className="grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "Building",
              body: "Small tools that feel kind in daily use—planners, notes, and gentle dashboards.",
            },
            {
              title: "Learning",
              body: "Reliable UI patterns, performance budgets, and how systems behave under real constraints.",
            },
            {
              title: "Exploring",
              body: "Maps, structured logs, and anything that rewards patience more than spectacle.",
            },
          ].map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-border bg-surface-elevated p-5 shadow-card"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-fg-muted leading-relaxed">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </SectionReveal>
      <AboutPreview />
      <div className="pb-8 pt-4">
        <ContactSection />
      </div>
    </div>
  );
}
