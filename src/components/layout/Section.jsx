export default function Section({ children, id, bg = 'white', className = '' }) {
  const bgClass = {
    white: 'bg-white',
    muted: 'bg-neutral-100',
    dark: 'bg-primary',
    gradient: 'bg-gradient-to-br from-primary to-primary-light',
  }[bg];

  return (
    <section id={id} className={`section-padding ${bgClass} ${className}`}>
      <div className="section-container">{children}</div>
    </section>
  );
}
