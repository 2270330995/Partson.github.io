import { SectionReveal } from "@/components/SectionReveal";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = {
  title: "Notes",
  description: "Writing and experiments—MDX-powered notes coming soon.",
};

export default function NotesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
      <SectionReveal>
        <SectionHeader
          title="Notes"
          description="A quieter corner for longer thoughts, small tutorials, and things I want to remember."
        />
        <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-fg-muted shadow-card sm:p-10">
          <p className="leading-relaxed">
            MDX is not wired up yet—this page is a gentle placeholder. When it
            lands, you will find file-based posts with readable typography and the
            same soft motion as the rest of the site.
          </p>
          <p className="mt-4 text-sm text-fg-muted/90">
            Tip: add future posts under <code className="rounded bg-accent-soft px-1.5 py-0.5 text-fg">content/notes</code> when you integrate MDX.
          </p>
        </div>
      </SectionReveal>
    </div>
  );
}
