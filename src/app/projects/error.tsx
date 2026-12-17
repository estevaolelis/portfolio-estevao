"use client";

import PageSection from "@/components/PageSection";

export default function ProjectsError({ retry }: { retry: () => void }) {
  return (
    <PageSection title="Projects">
      <div role="alert" className="max-w-[62ch]">
        <p className="text-lg leading-relaxed text-muted-foreground">
          I could not load my projects from GitHub right now.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <button
            type="button"
            onClick={() => retry()}
            className="cursor-pointer rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground transition-colors hover:bg-highlight"
          >
            Try again
          </button>
          <a
            href="https://github.com/estevaolelis?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="font-medium underline decoration-highlight decoration-2 underline-offset-8 transition-colors hover:text-highlight"
          >
            See them on GitHub
          </a>
        </div>
      </div>
    </PageSection>
  );
}
