type BismuthLogoProps = {
  className?: string;
  showWordmark?: boolean;
  wordmarkClassName?: string;
};

export function BismuthLogo({
  className = "",
  showWordmark = true,
  wordmarkClassName = "text-lg font-semibold tracking-tight text-foreground",
}: BismuthLogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 w-9 shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bismuth-facet-a" x1="4" y1="4" x2="36" y2="36">
            <stop stopColor="#6366f1" />
            <stop offset="0.5" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#2dd4bf" />
          </linearGradient>
          <linearGradient id="bismuth-facet-b" x1="36" y1="4" x2="4" y2="36">
            <stop stopColor="#1e3a8a" />
            <stop offset="1" stopColor="#334155" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="10"
          fill="url(#bismuth-facet-b)"
        />
        <path
          d="M12 10h10.5c4.4 0 7.5 2.6 7.5 6.8 0 3.1-1.7 5.2-4.4 6.1 3.4.9 5.4 3.4 5.4 7.1 0 4.8-3.5 8-9.2 8H12V10zm6.2 10.8h3.8c2.1 0 3.3-1 3.3-2.8 0-1.8-1.2-2.7-3.3-2.7h-3.8v5.5zm0 10.9h4.5c2.5 0 3.9-1.1 3.9-3.2 0-2.1-1.4-3.1-3.9-3.1h-4.5v6.3z"
          fill="white"
          fillOpacity="0.95"
        />
        <path
          d="M28 8l8 8-8 8V8z"
          fill="url(#bismuth-facet-a)"
          fillOpacity="0.85"
        />
        <path d="M30 12l4 4-4 4v-8z" fill="white" fillOpacity="0.35" />
      </svg>
      {showWordmark && (
        <span className={wordmarkClassName}>Bismuth CMS</span>
      )}
    </div>
  );
}
