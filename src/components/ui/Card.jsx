export default function Card({ children, className = '', hover = true }) {
  return (
    <div
      className={`
        bg-white rounded-2xl shadow-card p-6
        ${hover ? 'transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
