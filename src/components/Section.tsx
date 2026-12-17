export default function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto max-w-7xl scroll-mt-16 px-6 py-20 md:py-28"
    >
      <h2
        id={`${id}-title`}
        className="mb-12 font-display text-6xl leading-none tracking-[-0.03em] md:mb-16 md:text-8xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
