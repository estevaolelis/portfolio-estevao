import SkillItem from "./SkillsItem";
import type { IconType } from "react-icons";

export type Skill = {
  name: string;
  logo: IconType;
  description: string;
};

export default function SkillsGroup({
  title,
  items,
}: {
  title: string;
  items: Skill[];
}) {
  return (
    <section className="grid gap-x-10 gap-y-6 border-t py-8 md:grid-cols-[11rem_1fr]">
      <h2 className="font-tech text-xl font-semibold">{title}</h2>

      <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {items.map((s) => (
          <SkillItem
            key={s.name}
            language={s.name}
            logo={s.logo}
            description={s.description}
          />
        ))}
      </ul>
    </section>
  );
}
