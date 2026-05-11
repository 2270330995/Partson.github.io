import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { ProjectSummary } from "@/components/ProjectSummary";
import { SectionReveal } from "@/components/SectionReveal";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project" };
  }
  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
      <Link
        href="/projects"
        className="text-sm font-medium text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        ← All projects
      </Link>
      <header className="mt-8">
        <p className="text-sm text-fg-muted">{project.year}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 text-fg-muted">{project.shortDescription}</p>
        <div className="mt-6">
          <ProjectSummary project={project} />
        </div>
      </header>

      <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-accent-soft shadow-card">
        <Image
          src={project.image}
          alt={`Cover image for ${project.title}`}
          fill
          className="object-cover object-center"
          priority
          unoptimized={project.image.endsWith(".svg")}
        />
      </div>

      <SectionReveal className="mt-10">
        <h2 className="text-lg font-semibold text-fg">Overview</h2>
        <p className="mt-3 whitespace-pre-line text-fg-muted leading-relaxed">
          {project.fullDescription}
        </p>
      </SectionReveal>

      <SectionReveal className="mt-10">
        <h2 className="text-lg font-semibold text-fg">Stack</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border bg-surface px-3 py-1 text-sm text-fg-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </SectionReveal>

      <SectionReveal className="mt-10">
        <h2 className="text-lg font-semibold text-fg">Tags</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-border px-2 py-1 text-sm text-fg-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      </SectionReveal>

      <SectionReveal className="mt-12 flex flex-wrap gap-3">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            View on GitHub
          </a>
        ) : null}
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full border border-border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-fg transition hover:-translate-y-0.5 hover:border-accent/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Live demo
          </a>
        ) : null}
      </SectionReveal>
    </article>
  );
}
