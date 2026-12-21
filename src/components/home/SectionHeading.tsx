export default function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-8 text-center">
      <h2 className="text-3xl font-bold text-primary">{title}</h2>
      <p className="mt-2 text-ink/70">{subtitle}</p>
    </div>
  );
}