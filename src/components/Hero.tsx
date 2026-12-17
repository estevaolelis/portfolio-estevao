export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-7xl flex-col justify-center gap-14 px-6 py-12 lg:gap-12 lg:py-8"
    >
      {/* Sized by height too, so short screens still fit the whole hero. */}
      <h1 className="font-display text-[26vw] leading-[0.9] tracking-[-0.035em] lg:text-[min(20vw,30svh,19rem)]">
        <span className="block motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-left-12 motion-safe:duration-1000">
          Estêvão
        </span>{" "}
        <span className="block text-right italic motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-12 motion-safe:duration-1000">
          Lélis
        </span>
      </h1>

      <div className="flex flex-col gap-9 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-1000 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-[26ch] text-2xl leading-snug text-balance sm:text-3xl">
          Software engineer focused on{" "}
          <span className="text-highlight">test automation</span>
        </p>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href="#projects"
            className="rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground transition-colors hover:bg-highlight"
          >
            See my projects
          </a>
          <a
            href="https://www.linkedin.com/in/estevaolelis"
            target="_blank"
            rel="noreferrer"
            className="font-medium underline decoration-highlight decoration-2 underline-offset-8 transition-colors hover:text-highlight"
          >
            Find me on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
