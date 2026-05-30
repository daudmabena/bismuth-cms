import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ADMIN, HERO_SAMPLE, HERO_TRUST } from "@/components/landing/content";
import { CodeBlock } from "@/components/landing/code-block";
import { FadeIn } from "@/components/landing/fade-in";
import { Wrap } from "@/components/landing/wrap";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
      aria-labelledby="hero-title"
    >
      <div className="bismuth-glow pointer-events-none absolute inset-x-0 top-0 h-96" aria-hidden />

      <Wrap>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn mount>
            <p className="mb-4 inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
              Multi-tenant headless CMS
            </p>

            <h1
              id="hero-title"
              className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              The headless CMS for teams running many sites
            </h1>

            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
              Run multiple sites from one installation — each with isolated
              users, content types, and media. Clean architecture, simple data
              model, fast API responses.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <Link href={ADMIN}>
                  Start building
                  <ArrowRight className="size-4 opacity-80" aria-hidden />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#api">View API docs</a>
              </Button>
            </div>

            <ul
              className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground"
              aria-label="Product highlights"
            >
              {HERO_TRUST.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    className="size-1.5 rounded-full bg-primary"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn mount delay={120}>
            <div className="relative">
              <div
                className="pointer-events-none absolute -inset-4 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-[var(--bismuth-teal)]/10 blur-2xl"
                aria-hidden
              />
              <CodeBlock
                method="GET"
                path="/api/v1/{site}/{content-type}/{slug}"
                code={HERO_SAMPLE}
              />
            </div>
          </FadeIn>
        </div>
      </Wrap>
    </section>
  );
}
