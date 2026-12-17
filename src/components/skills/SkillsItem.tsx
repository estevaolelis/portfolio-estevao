import { IconType } from "react-icons";

interface SkillItemProps {
  language: string;
  logo: IconType;
  description: string;
}

export default function SkillItem({
  language,
  logo: Logo,
  description,
}: SkillItemProps) {
  return (
    <li className="flex gap-4">
      <Logo aria-hidden="true" className="mt-0.5 size-6 shrink-0" />
      <div>
        <h3 className="font-medium">{language}</h3>
        <p className="mt-1 leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </li>
  );
}
