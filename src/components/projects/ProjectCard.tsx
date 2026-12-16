import type { GithubRepo } from "@/services/serviceGithub"

export default function ProjectCard({ project }: { project: GithubRepo }) {
  const year = new Date(project.created_at).getFullYear()

  return (
    <a
      href={project.html_url}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col rounded-xl border bg-card p-6 transition-colors hover:border-highlight"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="min-w-0 break-words font-tech text-xl font-semibold">
          {project.name}
        </h2>
        <span
          aria-hidden="true"
          className="text-muted-foreground transition group-hover:text-highlight motion-safe:group-hover:translate-x-1"
        >
          →
        </span>
      </div>

      <p className="mt-3 leading-relaxed text-muted-foreground">
        {project.description ?? "Sem descrição"}
      </p>

      <div className="mt-auto flex justify-between gap-4 pt-6 text-sm">
        <span>{project.language}</span>
        <span className="text-muted-foreground">{year}</span>
      </div>
    </a>
  )
}
