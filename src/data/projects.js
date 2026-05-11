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
    title: "MadMeals",
    slug: "madmeals",
    shortDescription:
      "AI-assisted meal planning for UW–Madison dining halls based on your goals.",
    summaryLight:
      "MadMeals helps UW–Madison students turn real dining hall menus into personalized meal plans. Enter goals like high protein, vegetarian, low calorie, or quick meals, and get AI-powered recommendations based on what’s actually being served on campus today.",
    summaryDark:
      "Connects live menu data across halls (Rheta’s, Gordon’s, Carson’s, and more), applies nutritional constraints behind the scenes, and serves the app from Cloud Run so classmates can try it without setup.",
    fullDescription:
      "MadMeals helps UW–Madison students eat well on campus without spreadsheet energy. You share nutritional targets, dietary needs, or cravings in a prompt, choose quick goal chips when you want a shortcut, and the app builds a meal plan from what’s actually being served today. It’s built for the rhythm of dining halls—fast decisions between classes—not for cooking at home. Try the live app and see how it handles your goals against the menus you already walk past every day.",
    image: "/images/MadMeals.png",
    tags: ["UW–Madison", "Dining", "AI"],
    stack: [
      "Flask",
      "Quart",
      "Python 3.11+",
      "LangChain",
      "Gemini (LLM)",
      "Nutrislice API",
      "Docker",
      "Redis (optional)",
      "Gunicorn/Hypercorn",
    ],
    githubUrl: undefined,
    demoUrl: "https://madmeals-app-1032514960550.us-central1.run.app/",
    mode: "both",
    featured: true,
    year: 2025,
  },
  {
    title: "Madison Meal Spinner",
    slug: "mealspinner",
    shortDescription:
      "Decide where to eat at UW–Madison: filter by budget, distance, and cuisine, then spin for a random pick from a local dining catalog.",
    summaryLight:
      "A campus-area dining picker that helps students decide where to eat without overthinking. Users can filter restaurants by budget, distance, and cuisine, then let a spinner randomly choose from matching options. The app also supports saved history, favorite restaurants, full catalog browsing, and detailed restaurant pages.",
    summaryDark:
      "Filters constrain a static in-app catalog (budget, distance, cuisine), then a random selector chooses among matches—simple data flow with predictable inputs. History and favorites persist picks and preferences across sessions, while catalog and detail routes separate list browsing from per-venue deep dives. Built with React 19, React Router v7, and strict TypeScript so the surface stays maintainable as features grow.",
    fullDescription:
      "Madison Meal Spinner is a web app for UW–Madison students and anyone eating around campus who wants a faster answer to “where should we go?” On Home you set budget, distance, and optional cuisine filters. The app pulls matching dining options from a local catalog (no live API hunt in the moment), then a spinner randomly selects one so you can commit without endless debate.\n\nBeyond the spin, you can save picks to History, favorite restaurants you want to return to, browse the full catalog when you’re in explorer mode, and open detailed info for each spot when you need hours, vibe, or constraints at a glance. The stack is a modern React + Vite + TypeScript setup with Tailwind and React Bootstrap for layout and polish.",
    image: "/images/MealSpinner.png",
    tags: ["React", "Vite", "UI", "TypeScript"],
    stack: [
      "React 19",
      "React Router v7",
      "Vite 8",
      "TypeScript 5.9",
      "Tailwind CSS v4",
      "React Bootstrap",
      "Lucide React",
      "Vitest",
      "ESLint + Prettier",
    ],
    githubUrl: undefined,
    demoUrl: "https://cs571-s26.github.io/p91/",
    mode: "both",
    featured: true,
    year: 2025,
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
