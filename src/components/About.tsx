import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section className="grid items-start gap-12 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-500 md:grid-cols-[1fr_18rem] lg:gap-20">
      <div>
        <h1 className="text-balance font-tech text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          Software engineer focused on{" "}
          <span className="text-highlight">test automation</span>
        </h1>

        <div className="mt-8 max-w-[62ch] space-y-5 text-lg leading-relaxed text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground">
          <p>
            I build test automation that teams trust:{" "}
            <strong>Playwright and Cypress</strong> suites in TypeScript,
            REST and GraphQL API tests, and CI pipelines that run them on every
            change.
          </p>

          <p>
            I also have a <strong>.NET and C#</strong> development background
            and work with process automation in UiPath and Power Automate, so I
            understand both how systems are built and how they fail.
          </p>

          <p>
            Currently a Software Developer at <strong>Safran</strong>, and open
            to SDET, QA Automation and Software Engineer roles, remote or with
            relocation. I speak Portuguese and English, and I&apos;m learning
            German.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href="/projects"
            className="rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground transition-colors hover:bg-highlight"
          >
            See my projects
          </Link>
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

      <Image
        src="/eu.jpg"
        alt="Estêvão Lélis"
        width={960}
        height={1280}
        sizes="(min-width: 768px) 288px, 224px"
        priority
        className="order-first aspect-square w-40 rounded-xl object-cover object-[50%_15%] md:order-none md:aspect-[4/5] md:w-full"
      />
    </section>
  );
}
