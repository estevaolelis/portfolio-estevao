"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function NavBar() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    // A section is active while it crosses a thin band above mid-screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setActive((current) =>
            isIntersecting ? target.id : current === target.id ? null : current,
          );
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const { id } of links) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-20 bg-background/90 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between gap-x-6 px-6 py-4"
      >
        <a
          href="#top"
          aria-label="Estêvão Lélis, back to top"
          className="font-display text-2xl leading-none tracking-tight"
        >
          E<span className="italic text-highlight">L</span>
        </a>

        <div className="flex gap-4 text-sm sm:gap-8 sm:text-base">
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={cn(
                "border-b-2 border-transparent py-1 text-muted-foreground transition-colors hover:text-foreground",
                active === id && "border-highlight text-foreground",
              )}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
