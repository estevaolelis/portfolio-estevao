export const GITHUB_USERNAME = "estevaolelis";

export interface Project {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  created_at: string | null;
}

/** Shown when the pinned repositories cannot be loaded from GitHub. */
const FALLBACK_PROJECTS = [
  { name: "Argentum-API", language: "C#" },
  { name: "sdet-playwright-saucedemo", language: "TypeScript" },
  { name: "etl_IGDB", language: "Python" },
  { name: "snake-game", language: "Python" },
  { name: "portfolio-estevao", language: "TypeScript" },
  { name: "git-na-unha", language: "Rust" },
];

/**
 * Optional texts for the site, by repository name. A pinned repository that is
 * not listed here shows its own GitHub description and language.
 */
const OVERRIDES: Record<string, { description: string; language?: string }> = {
  "sdet-playwright-saucedemo": {
    description:
      "End-to-end test suite in Playwright and TypeScript, with Page Objects, custom fixtures, sharded CI and published reports.",
  },
  "portfolio-estevao": {
    description: "This site, built with Next.js, TypeScript and Tailwind CSS.",
  },
  "Argentum-API": {
    description: "API built to study C#, .NET and PostgreSQL.",
  },
  etl_IGDB: {
    description: "ETL pipeline in Python for game data from the IGDB API.",
  },
  "snake-game": {
    description:
      "Classic snake game in Python and pygame, built in college to practice object-oriented programming.",
  },
  "git-na-unha": {
    description: "Parts of Git reimplemented in Rust, to learn how it works.",
    // GitHub reports Shell because of the helper scripts.
    language: "Rust",
  },
};

export function withOverrides(project: Project): Project {
  return { ...project, ...OVERRIDES[project.name] };
}

export function fallbackProjects(): Project[] {
  return FALLBACK_PROJECTS.map(({ name, language }) =>
    withOverrides({
      name,
      language,
      description: null,
      html_url: `https://github.com/${GITHUB_USERNAME}/${name}`,
      created_at: null,
    }),
  );
}
