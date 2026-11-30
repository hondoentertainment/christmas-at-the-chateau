export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle
        cx="32"
        cy="32"
        r="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <circle
        cx="32"
        cy="32"
        r="18.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.4"
      />
      <path
        fill="currentColor"
        d="M32 16.2 34.2 25l9.1.3-7.2 5.5 2.5 8.8L32 34.6l-6.6 5 2.5-8.8-7.2-5.5 9.1-.3z"
      />
    </svg>
  );
}

export function DiamondRule() {
  return (
    <div className="flex items-center gap-3 text-gold" aria-hidden="true">
      <span className="h-px flex-1 bg-current opacity-45" />
      <span className="size-1.5 rotate-45 bg-current" />
      <span className="h-px flex-1 bg-current opacity-45" />
    </div>
  );
}
