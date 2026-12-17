interface ExperienceItemProps {
  role: string;
  period: string;
  company: string;
  highlights: string[];
}

export default function ExperienceItem({
  role,
  period,
  company,
  highlights,
}: ExperienceItemProps) {
  const current = period.includes("current");

  return (
    <li className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.3fr]">
      {/* Stays beside its own highlights while they scroll past. */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className={current ? "text-highlight" : "text-muted-foreground"}>
          {period}
        </p>
        <h3 className="mt-2 max-w-[16ch] font-display text-4xl leading-[1.1] tracking-tight md:text-5xl">
          {role}
        </h3>
        <p className="mt-4">{company}</p>
      </div>

      <ul className="max-w-[62ch] space-y-4 leading-relaxed text-muted-foreground lg:pt-8">
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </li>
  );
}
