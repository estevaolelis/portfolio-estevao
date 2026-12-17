import { cacheLife } from "next/cache";
import {
  GITHUB_USERNAME,
  withOverrides,
  type Project,
} from "./featuredProjects";

const PINNED_QUERY = `
  query ($login: String!) {
    user(login: $login) {
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes {
          ... on Repository {
            name
            description
            url
            createdAt
            isPrivate
            primaryLanguage { name }
          }
        }
      }
    }
  }
`;

interface PinnedRepo {
  name: string;
  description: string | null;
  url: string;
  createdAt: string;
  isPrivate: boolean;
  primaryLanguage: { name: string } | null;
}

interface PinnedResponse {
  data?: { user: { pinnedItems: { nodes: PinnedRepo[] } } | null };
  errors?: { message: string }[];
}

/** Repositories pinned on the GitHub profile, in the same order. */
export async function getGithubProjects(): Promise<Project[]> {
  // Runs at request time, so the cache must be shared between server instances
  // to stay within GitHub's rate limit. Errors are never cached.
  "use cache: remote";
  cacheLife("hours");

  // Pinned repositories only exist in the GraphQL API, which requires a token.
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not set.");

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: PINNED_QUERY,
      variables: { login: GITHUB_USERNAME },
    }),
  });

  if (!response.ok) {
    throw new Error(`GitHub API ${response.status}: ${await response.text()}`);
  }

  const { data, errors }: PinnedResponse = await response.json();
  if (errors?.length || !data?.user) {
    throw new Error(
      `GitHub API: ${errors?.map((e) => e.message).join("; ") ?? "no user"}`,
    );
  }

  return (
    data.user.pinnedItems.nodes
      // The token may see private repositories; visitors must not.
      .filter((repo) => !repo.isPrivate)
      .map((repo) =>
        withOverrides({
          name: repo.name,
          description: repo.description,
          html_url: repo.url,
          language: repo.primaryLanguage?.name ?? null,
          created_at: repo.createdAt,
        }),
      )
  );
}
