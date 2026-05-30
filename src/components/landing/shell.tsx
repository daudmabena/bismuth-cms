export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-dvh bg-background text-foreground">
      <div
        className="landing-grid-bg pointer-events-none fixed inset-0 z-0 opacity-60"
        aria-hidden
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
