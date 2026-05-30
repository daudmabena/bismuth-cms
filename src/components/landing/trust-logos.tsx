import { LOGOS } from "@/components/landing/content";
import { Wrap } from "@/components/landing/wrap";

export function TrustLogos() {
  return (
    <section
      className="border-y border-border bg-muted/30 py-10 sm:py-12"
      aria-label="Trusted by"
    >
      <Wrap>
        <p className="text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Trusted by teams building at scale
        </p>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:gap-x-14">
          {LOGOS.map((name) => (
            <li
              key={name}
              className="text-sm font-medium tracking-wide text-muted-foreground/70 transition-colors hover:text-muted-foreground"
            >
              {name}
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
