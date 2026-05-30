import { STEPS } from "@/components/landing/content";
import { FadeIn } from "@/components/landing/fade-in";
import { SectionHeading } from "@/components/landing/section-heading";
import { Wrap } from "@/components/landing/wrap";

export function Process() {
  return (
    <section
      id="how-it-works"
      className="border-t border-border bg-muted/20 py-20 sm:py-24 lg:py-28"
      aria-labelledby="process-title"
    >
      <Wrap>
        <FadeIn>
          <SectionHeading
            id="process-title"
            label="How it works"
            title="From site to API in three steps"
            description="Model your content, publish from the admin, and consume JSON from any stack — no custom infrastructure required."
          />
        </FadeIn>

        <ol className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, i) => (
            <li key={step.step}>
              <FadeIn delay={i * 60}>
                <article className="relative h-full rounded-xl border border-border bg-card p-6 shadow-sm">
                  <span
                    className="inline-flex size-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-semibold text-primary"
                    aria-hidden
                  >
                    {step.step}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </article>
              </FadeIn>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}
