"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { getProjectSummary } from "@/data/projects";
import { softTransition } from "@/lib/motion";

/**
 * @param {import('@/data/projects').Project} project
 */
export function ProjectCard({ project }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const theme = mounted && resolvedTheme === "dark" ? "dark" : "light";
  const summary = getProjectSummary(project, theme);

  return (
    <motion.article
      layout
      whileHover={
        reduce
          ? undefined
          : { y: -4, boxShadow: "var(--shadow-hover)" }
      }
      transition={softTransition(0.35)}
      className="group h-full"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-card transition-colors hover:border-accent/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <div className="relative aspect-[16/10] w-full bg-accent-soft">
          <Image
            src={project.image}
            alt={`Preview image for ${project.title}`}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 33vw"
            unoptimized={project.image.endsWith(".svg")}
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-center justify-between gap-2 text-xs text-fg-muted">
            <span>{project.year}</span>
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-fg">
              {project.mode === "both" ? "Both moods" : `${project.mode} mood`}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-fg group-hover:text-accent">
            {project.title}
          </h3>
          <p className="text-sm text-fg-muted leading-relaxed">{summary}</p>
          <div className="mt-auto flex flex-wrap gap-2 pt-1">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border px-2 py-0.5 text-xs text-fg-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
