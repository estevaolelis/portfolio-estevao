import { cacheLife } from "next/cache";
import {
  selectFeatured,
  type GithubRepo,
  type Project,
} from "./featuredProjects";

const USERNAME = "estevaolelis";

export async function getGithubProjects(): Promise<Project[]> {
  // Runs at request time, so the cache must be shared between server instances
  // to stay within GitHub's rate limit. Errors are never cached.
  "use cache: remote";
  cacheLife("hours");

  const token = process.env.GITHUB_TOKEN;

  const fetchRepos = (authToken?: string) =>
    fetch(
      `https://api.github.com/users/${USERNAME}/repos?sort=updated&direction=desc&per_page=100`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
      },
    );

  let response = await fetchRepos(token);

  // Expired or revoked token: the repositories are public, so retry without it.
  if (response.status === 401 && token) {
    console.warn("GITHUB_TOKEN is invalid or expired; retrying without it.");
    response = await fetchRepos();
  }

  if (!response.ok) {
    throw new Error(`GitHub API ${response.status}: ${await response.text()}`);
  }

  const repos: GithubRepo[] = await response.json();

  return selectFeatured(repos);
}
