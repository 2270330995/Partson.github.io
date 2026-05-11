"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const label = isDark ? "Midnight Lab" : "Daylight Studio";

  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-fg shadow-card transition hover:border-accent/40 hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-pressed={isDark}
      aria-label={`Theme: ${label}. Click to switch.`}
    >
      <span
        className="size-2 rounded-full bg-accent/80 transition"
        aria-hidden
      />
      <span className="text-fg-muted">{label}</span>
    </button>
  );
}
