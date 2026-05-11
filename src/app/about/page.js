import { SectionReveal } from "@/components/SectionReveal";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata = {
  title: "About",
  description: "Background, values, and how I like to work.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
      <SectionHeader
        title="About"
        description="I am Partson—a CS student who cares about calm interfaces and dependable systems."
      />
      <div className="space-y-8">
        <SectionReveal>
          <h2 className="text-xl font-semibold text-fg">How I work</h2>
          <p className="mt-3 text-fg-muted leading-relaxed">
            I start with words and sketches before pixels. I want people to feel
            oriented quickly, with enough depth to grow into if they stay awhile.
            I prefer iterative releases over big reveals, and I like leaving room
            for the next person to improve what I started.
          </p>
        </SectionReveal>
        <SectionReveal>
          <h2 className="text-xl font-semibold text-fg">What draws me in</h2>
          <p className="mt-3 text-fg-muted leading-relaxed">
            Thoughtful typography, predictable interaction, and tools that respect
            attention. On the technical side I enjoy clarity in state management,
            performance that shows up in real devices, and designs that survive
            contact with messy reality.
          </p>
        </SectionReveal>
        <SectionReveal>
          <h2 className="text-xl font-semibold text-fg">Outside the editor</h2>
          <p className="mt-3 text-fg-muted leading-relaxed">
            I recharge with long walks, good coffee, and side projects small
            enough to finish. If you are building something humane and a little
            ambitious, I would love to hear about it.
          </p>
        </SectionReveal>
      </div>
    </div>
  );
}
