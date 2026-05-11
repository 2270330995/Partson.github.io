"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { getProjectSummary } from "@/data/projects";

/** @param {{ summaryLight: string; summaryDark: string }} project */
export function ProjectSummary({ project }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const theme = mounted && resolvedTheme === "dark" ? "dark" : "light";
  const text = getProjectSummary(project, theme);

  return (
    <p className="text-lg text-fg-muted leading-relaxed sm:text-xl">{text}</p>
  );
}
