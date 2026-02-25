const variants = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/10 text-accent',
  danger: 'bg-danger/10 text-danger',
  success: 'bg-green-100 text-green-700',
  neutral: 'bg-neutral-100 text-neutral-600',
};

export default function Badge({ children, variant = 'primary', className = '' }) {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 rounded-full px-3 py-1
        text-xs font-semibold tracking-wide uppercase
        ${variants[variant]} ${className}
      `}
    >
      {children}
    </span>
  );
}
