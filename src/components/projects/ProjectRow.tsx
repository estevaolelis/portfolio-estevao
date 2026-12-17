import type { Project } from "@/services/featuredProjects";

export default function ProjectRow({ project }: { project: Project }) {
  return (
    <a
      href={project.html_url}
      target="_blank"
      rel="noreferrer"
      className="group relative isolate grid gap-x-10 gap-y-3 border-t py-7 transition-colors duration-300 hover:text-background focus-visible:text-background md:grid-cols-[1.1fr_1fr_8rem] md:items-baseline md:py-9"
    >
      {/* Colour rises from the bottom edge and bleeds past the text column. */}
      <span
        aria-hidden="true"
        className="absolute -inset-x-6 -inset-y-px -z-10 origin-bottom scale-y-0 bg-highlight transition-transform duration-300 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none xl:rounded-xl"
      />
      <h3 className="min-w-0 font-tech text-2xl font-medium tracking-tight break-words transition-transform duration-300 motion-safe:group-hover:translate-x-2 md:text-3xl">
        {project.name}
      </h3>
      <p className="max-w-[52ch] leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-background group-focus-visible:text-background">
        {project.description}
      </p>
      <p className="flex gap-4 text-sm md:flex-col md:items-end md:gap-1">
        <span>{project.language}</span>
        {project.created_at && (
          <span className="text-muted-foreground transition-colors duration-300 group-hover:text-background group-focus-visible:text-background">
            {new Date(project.created_at).getUTCFullYear()}
          </span>
        )}
      </p>
    </a>
  );
}
