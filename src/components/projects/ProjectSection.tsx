import { getGithubProjects } from "@/services/serviceGithub"
import PageSection from "@/components/PageSection"
import ProjectCard from "./ProjectCard"

export default async function ProjectsSection() {
  const projects = await getGithubProjects()

  return (
    <PageSection title="Projects">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </PageSection>
  )
}
