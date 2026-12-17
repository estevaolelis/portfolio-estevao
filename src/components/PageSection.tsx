export default function PageSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-500">
      <h1 className="mb-12 font-tech text-4xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h1>
      {children}
    </section>
  );
}
