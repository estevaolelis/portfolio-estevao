const socials = [
  { href: "https://www.linkedin.com/in/estevaolelis", label: "LinkedIn" },
  { href: "https://github.com/estevaolelis", label: "GitHub" },
  {
    href: "https://www.instagram.com/estevaolelis?igsh=MXNlcG5ma2xuYzl0aw%3D%3D&utm_source=qr",
    label: "Instagram",
  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="mt-16 scroll-mt-16 bg-primary text-primary-foreground"
    >
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20 md:pt-28">
        <h2 className="font-display text-6xl leading-none tracking-[-0.03em] md:text-8xl">
          Let&apos;s talk
        </h2>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed">
          I&apos;m open to SDET, QA Automation and Software Engineer roles,
          remote or with relocation.
        </p>

        <ul className="mt-14 border-b border-current/20">
          {socials.map(({ href, label }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border-t border-current/20 py-5 text-2xl font-medium md:text-3xl"
              >
                <span className="transition-transform duration-300 motion-safe:group-hover:translate-x-3">
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                >
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-14">© 2026 Estêvão Lélis</p>
      </div>
    </footer>
  );
}
