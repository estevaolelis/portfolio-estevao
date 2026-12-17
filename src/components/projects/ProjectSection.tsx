import { Suspense } from "react";
import { connection } from "next/server";
import Section from "@/components/Section";
import { fallbackProjects } from "@/services/featuredProjects";
import { getGithubProjects } from "@/services/serviceGithub";
import ProjectRow from "./ProjectRow";

async function loadProjects() {
  try {
    return await getGithubProjects();
  } catch (error) {
    // The whole portfolio is one page, so a GitHub outage must not take it down.
    console.error("Failed to load projects:", error);
    return fallbackProjects();
  }
}

async function ProjectList() {
  // Load at request time: a GitHub outage must not break the build.
  await connection();
  const projects = await loadProjects();

  if (projects.length === 0) {
    return (
      <p className="text-lg text-muted-foreground">No projects to show yet.</p>
    );
  }

  return (
    <ul className="border-b">
      {projects.map((project) => (
        <li key={project.name}>
          <ProjectRow project={project} />
        </li>
      ))}
    </ul>
  );
}

export default function ProjectsSection() {
  return (
    <Section id="projects" title="Projects">
      <Suspense
        fallback={
          <p
            role="status"
            className="min-h-[48rem] text-lg text-muted-foreground"
          >
            Loading projects…
          </p>
        }
      >
        <ProjectList />
      </Suspense>
    </Section>
  );
}
