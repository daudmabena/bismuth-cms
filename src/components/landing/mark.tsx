export function Mark({ className = "size-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M7 10.5 16 5.2l8.5 5.3v11.1L16 26.8 7 21.6v-11.1Z"
        stroke="var(--wabi-sage)"
        strokeWidth="1.2"
        strokeLinejoin="round"
        fill="var(--wabi-surface)"
        strokeOpacity="0.9"
      />
      <path
        d="M16 5.5v10.8M16 16.3 24.5 10.8M16 16.3 7.5 10.8M16 16.3v10"
        stroke="var(--wabi-ink-muted)"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
    </svg>
  );
}
