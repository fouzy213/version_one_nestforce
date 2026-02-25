export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  const alignClass = {
    center: 'text-center items-center',
    left: 'text-left items-start',
  }[align];

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      {eyebrow && (
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display font-bold text-3xl md:text-4xl leading-tight
          ${light ? 'text-white' : 'text-neutral-900'}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg max-w-2xl leading-relaxed
            ${light ? 'text-neutral-100/80' : 'text-neutral-600'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
