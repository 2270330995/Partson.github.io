import { SectionHeader } from "@/components/SectionHeader";
import { ProjectsGrid } from "@/components/ProjectsGrid";

export const metadata = {
  title: "Projects",
  description: "Selected work across product, interface, and systems explorations.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
      <SectionHeader
        title="Projects"
        description="Each entry shifts a little with the theme: daylight favors the human story, midnight favors the structure underneath."
      />
      <ProjectsGrid />
    </div>
  );
}
