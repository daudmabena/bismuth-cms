import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ADMIN } from "@/components/landing/content";
import { FadeIn } from "@/components/landing/fade-in";
import { Wrap } from "@/components/landing/wrap";
import { Button } from "@/components/ui/button";

export function Closing() {
  return (
    <section
      id="pricing"
      className="py-20 sm:py-24"
      aria-labelledby="closing-title"
    >
      <Wrap>
        <FadeIn>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card px-6 py-14 text-center shadow-sm sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-[var(--bismuth-teal)]/5"
              aria-hidden
            />
            <div className="relative">
              <h2
                id="closing-title"
                className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                Ready to run your next site on Bismuth?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-pretty text-muted-foreground">
                Create a tenant, define your content types, and start fetching
                from the API in minutes. No plugins, no bloat.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button size="lg" asChild>
                  <Link href={ADMIN}>
                    Get started free
                    <ArrowRight className="size-4 opacity-80" aria-hidden />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#api">Explore the API</a>
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </Wrap>
    </section>
  );
}
