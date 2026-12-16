interface ExperienceItemProps {
  role: string;
  period: string;
  company: string;
  highlights?: string[];
}

export default function ExperienceItem({
  role,
  period,
  company,
  highlights = [],
}: ExperienceItemProps) {
  const current = period.includes("current");

  return (
    <li className="grid gap-x-10 gap-y-2 border-t py-8 md:grid-cols-[11rem_1fr]">
      <p className={current ? "text-highlight" : "text-muted-foreground"}>
        {period}
      </p>

      <div>
        <h3 className="font-tech text-xl font-semibold">{role}</h3>
        <p className="mt-1">{company}</p>
        {highlights.length > 0 && (
          <ul className="mt-4 max-w-[68ch] list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-border">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
