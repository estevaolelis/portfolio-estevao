export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  topics: string[];
  fork: boolean;
  language: string | null;
  created_at: string;
}

export interface FeaturedProject {
  name: string;
  description: string;
}

export type Project = Pick<
  GithubRepo,
  "id" | "name" | "html_url" | "language" | "created_at"
> & { description: string };

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    name: "sdet-playwright-saucedemo",
    description:
      "End-to-end test suite in Playwright and TypeScript, with Page Objects, custom fixtures, sharded CI and published reports.",
  },
  {
    name: "portfolio-estevao",
    description: "This site, built with Next.js, TypeScript and Tailwind CSS.",
  },
  {
    name: "automation-basic",
    description: "End-to-end automation with Playwright.",
  },
  {
    name: "Argentum-API",
    description: "API built to study C#, .NET and PostgreSQL.",
  },
  {
    name: "web-financeiro",
    description: "Finance app built to study Next.js with a .NET back end.",
  },
  {
    name: "agape-website",
    description:
      "Website for the Ágape organization, built with Faculdade Vanguarda.",
  },
];

export function selectFeatured(repos: GithubRepo[]): Project[] {
  const byName = new Map(repos.map((repo) => [repo.name.toLowerCase(), repo]));

  return FEATURED_PROJECTS.flatMap(({ name, description }) => {
    const repo = byName.get(name.toLowerCase());
    if (!repo) return [];

    const { id, html_url, language, created_at } = repo;
    return [
      { id, name: repo.name, description, html_url, language, created_at },
    ];
  });
}
