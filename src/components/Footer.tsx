const socials = [
  { href: "https://github.com/estevaolelis", label: "GitHub" },
  { href: "https://www.linkedin.com/in/estevaolelis", label: "LinkedIn" },
  {
    href: "https://www.instagram.com/estevaolelis?igsh=MXNlcG5ma2xuYzl0aw%3D%3D&utm_source=qr",
    label: "Instagram",
  },
];

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-8 text-muted-foreground">
        <p>© 2026 Estêvão Lélis</p>
        <div className="flex gap-6">
          {socials.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
