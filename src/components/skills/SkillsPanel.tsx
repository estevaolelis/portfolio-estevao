import type { IconType } from "react-icons";
import { cn } from "@/lib/utils";

export type Skill = {
  name: string;
  logo: IconType;
  description: string;
};

export default function SkillsPanel({
  title,
  items,
  className,
}: {
  title: string;
  items: Skill[];
  className?: string;
}) {
  return (
    <section
      className={cn("@container rounded-3xl bg-card p-7 md:p-10", className)}
    >
      <h3 className="font-display text-4xl tracking-tight md:text-5xl">
        {title}
      </h3>
      <ul className="mt-10 grid gap-x-8 gap-y-9 @md:grid-cols-2 @4xl:grid-cols-5">
        {items.map(({ name, logo: Logo, description }) => (
          <li key={name} className="group">
            <Logo
              aria-hidden="true"
              className="size-8 transition-transform duration-300 motion-safe:group-hover:-translate-y-1.5"
            />
            <h4 className="mt-4 text-lg font-medium">{name}</h4>
            <p className="mt-1 leading-relaxed opacity-85">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
