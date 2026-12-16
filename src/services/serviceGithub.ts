import { cacheLife } from "next/cache";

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

export async function getGithubProjects(): Promise<GithubRepo[]> {
  "use cache";
  cacheLife("hours");

  const username = "estevaolelis";
  const token = process.env.GITHUB_TOKEN;

  const fetchRepos = (authToken?: string) =>
    fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&direction=desc&per_page=100`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
      },
    );

  let response = await fetchRepos(token);

  // Token expirado ou revogado: os repositórios são públicos, então tenta sem ele.
  if (response.status === 401 && token) {
    console.warn("GITHUB_TOKEN inválido ou expirado; buscando sem autenticação.");
    response = await fetchRepos();
  }

  if (!response.ok) {
    throw new Error(`GitHub API ${response.status}: ${await response.text()}`);
  }

  const data: GithubRepo[] = await response.json();

  return data.filter((repo) => !repo.fork && repo.description).slice(0, 6);
}
