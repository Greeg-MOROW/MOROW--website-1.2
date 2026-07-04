export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-pad pt-48 pb-20 md:pt-56 md:pb-28 bg-bg">
      <div className="mx-auto max-w-content">
        <p className="eyebrow mb-6">{eyebrow}</p>
        <h1 className="font-display font-medium text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] text-warm-white max-w-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 text-text-gray max-w-xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
