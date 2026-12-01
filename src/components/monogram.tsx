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

export function HeroGarland({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 36"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M18 24c28-14 48-16 72-6 22-12 46-14 72 2 18-10 38-10 60 6"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M46 20c6-8 8-8 12 0-6 2-8 4-12 0Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M118 14c6-8 8-8 12 0-6 2-8 4-12 0Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M186 18c6-8 8-8 12 0-6 2-8 4-12 0Z"
        fill="currentColor"
        opacity="0.85"
      />
      <circle cx="78" cy="22" r="2.2" fill="#7a2433" />
      <circle cx="150" cy="18" r="2.2" fill="#7a2433" />
      <circle cx="204" cy="24" r="2.2" fill="#7a2433" />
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
