import { Suspense } from "react";
import { connection } from "next/server";
import PageSection from "@/components/PageSection";
import { getGithubProjects } from "@/services/serviceGithub";
import ProjectCard from "./ProjectCard";

async function ProjectList() {
  // Load at request time: a GitHub outage must not break the build.
  await connection();
  const projects = await getGithubProjects();

  if (projects.length === 0) {
    return (
      <p className="text-lg text-muted-foreground">No projects to show yet.</p>
    );
  }

  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {projects.map((project) => (
        <li key={project.id}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}

export default function ProjectsSection() {
  return (
    <PageSection title="Projects">
      <Suspense
        fallback={
          <p role="status" className="text-lg text-muted-foreground">
            Loading projects…
          </p>
        }
      >
        <ProjectList />
      </Suspense>
    </PageSection>
  );
}
