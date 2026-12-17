import ScrollText from "./ScrollText";

export default function About() {
  return (
    <section
      id="about"
      aria-label="About"
      className="mx-auto max-w-7xl px-6 py-24 md:py-36"
    >
      <ScrollText
        className="max-w-[24ch] font-display text-4xl leading-[1.15] tracking-tight sm:text-5xl lg:text-7xl"
        text="I build test automation that teams trust: Playwright and Cypress suites in TypeScript, API tests, and CI pipelines that run them on every change."
      />

      <div className="mt-16 grid gap-x-16 gap-y-8 text-lg leading-relaxed text-muted-foreground md:grid-cols-2 lg:ml-[33%] [&_strong]:font-medium [&_strong]:text-foreground">
        <p>
          I also have a <strong>.NET and C#</strong> development background and
          work with process automation in UiPath and Power Automate, so I
          understand both how systems are built and how they fail.
        </p>
        <p>
          Currently a Software Developer at <strong>Safran</strong>, and open to
          SDET, QA Automation and Software Engineer roles, remote or with
          relocation. I speak Portuguese and English, and I&apos;m learning
          German.
        </p>
      </div>
    </section>
  );
}
