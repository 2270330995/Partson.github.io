/**
 * @typedef {'light' | 'dark' | 'both'} ProjectMode
 */

/**
 * @typedef {Object} Project
 * @property {string} title
 * @property {string} slug
 * @property {string} shortDescription
 * @property {string} summaryLight
 * @property {string} summaryDark
 * @property {string} fullDescription
 * @property {string} image
 * @property {string[]} tags
 * @property {string[]} stack
 * @property {string} [githubUrl]
 * @property {string} [demoUrl]
 * @property {ProjectMode} mode
 * @property {boolean} featured
 * @property {number} year
 */

/** @type {Project[]} */
export const PROJECTS = [
  {
    title: "Study Flow",
    slug: "study-flow",
    shortDescription: "A calm planner for deep work sessions.",
    summaryLight:
      "Focused on clarity, gentle defaults, and a UI that stays out of the way so you can settle into work without friction.",
    summaryDark:
      "Explored client-side state for timers, persistence patterns, and how to keep long-running sessions reliable without a backend.",
    fullDescription:
      "Study Flow is a small planning surface for students who want structure without noise. The light experience centers on typography, spacing, and predictable flows. Under the hood it experiments with local persistence and composable UI primitives you can extend later.",
    image: "/images/study-flow.svg",
    tags: ["Product", "UI", "Productivity"],
    stack: ["Next.js", "React", "Tailwind CSS"],
    githubUrl: "https://github.com",
    demoUrl: "https://example.com",
    mode: "both",
    featured: true,
    year: 2025,
  },
  {
    title: "Campus Map Notes",
    slug: "campus-map-notes",
    shortDescription: "Friendly overlays for places you actually go.",
    summaryLight:
      "Designed around legibility, approachable map markers, and quick scanning so busy days feel a little more human.",
    summaryDark:
      "Implemented map layering, coordinate transforms, and lightweight caching to keep interactions smooth on mid-tier phones.",
    fullDescription:
      "A prototype that layers personal notes onto a familiar campus map. The daylight presentation prioritizes readability and calm hierarchy. The midnight view leans into how data is grouped, how markers resolve collisions, and where the rendering pipeline can stay lean.",
    image: "/images/campus-map.svg",
    tags: ["Maps", "Mobile-first"],
    stack: ["React", "MapLibre", "JavaScript"],
    githubUrl: "https://github.com",
    demoUrl: undefined,
    mode: "light",
    featured: true,
    year: 2024,
  },
  {
    title: "Telemetry Sandbox",
    slug: "telemetry-sandbox",
    shortDescription: "A tiny playground for structured logs.",
    summaryLight:
      "Kept the surface minimal: readable timelines and plain language so debugging feels less intimidating for newcomers.",
    summaryDark:
      "Stress-tested batching, schema evolution, and safe defaults when payloads grow—useful when you are learning systems work.",
    fullDescription:
      "Telemetry Sandbox is a learning project for capturing structured events in the browser and inspecting them locally. In Soft Studio it reads like a gentle debugging journal. In Midnight Lab it is a place to experiment with batching, backpressure, and how schemas drift over time.",
    image: "/images/telemetry.svg",
    tags: ["Systems", "DX"],
    stack: ["JavaScript", "Web APIs"],
    githubUrl: "https://github.com",
    demoUrl: "https://example.com",
    mode: "dark",
    featured: true,
    year: 2025,
  },
  {
    title: "Recipe Ledger",
    slug: "recipe-ledger",
    shortDescription: "Cooking notes with a dependable rhythm.",
    summaryLight:
      "Built for home cooks who want dependable steps, warm visuals, and a layout that reads well at arm’s length in the kitchen.",
    summaryDark:
      "Modeled ingredient scaling as pure functions and documented edge cases so the math stays predictable as servings change.",
    fullDescription:
      "Recipe Ledger captures the meals you return to. The interface favors large type, resilient spacing, and quiet hierarchy. Technically it focuses on deterministic scaling, accessible controls, and a component model that keeps each recipe self-contained.",
    image: "/images/recipe-ledger.svg",
    tags: ["Accessibility", "Content"],
    stack: ["React", "CSS"],
    githubUrl: undefined,
    demoUrl: undefined,
    mode: "both",
    featured: false,
    year: 2023,
  },
];

/**
 * @param {'light' | 'dark'} theme
 * @returns {Project[]}
 */
export function getProjectsForTheme(theme) {
  return PROJECTS.filter(
    (p) => p.mode === "both" || p.mode === theme,
  );
}

/**
 * @param {Project} project
 * @param {'light' | 'dark'} theme
 * @returns {string}
 */
export function getProjectSummary(project, theme) {
  if (theme === "dark") {
    return project.summaryDark || project.summaryLight;
  }
  return project.summaryLight || project.summaryDark;
}

/**
 * @param {'light' | 'dark'} theme
 * @returns {Project[]}
 */
export function getFeaturedProjectsForTheme(theme) {
  return getProjectsForTheme(theme).filter((p) => p.featured);
}

/**
 * @param {string} slug
 * @returns {Project | undefined}
 */
export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}
