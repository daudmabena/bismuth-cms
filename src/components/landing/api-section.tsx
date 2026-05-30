import { Check } from "lucide-react";
import {
  API_POINTS,
  API_REQUEST,
  API_RESPONSE,
} from "@/components/landing/content";
import { CodeBlock } from "@/components/landing/code-block";
import { FadeIn } from "@/components/landing/fade-in";
import { Wrap } from "@/components/landing/wrap";

export function ApiSection() {
  return (
    <section
      id="api"
      className="py-20 sm:py-24 lg:py-28"
      aria-labelledby="api-title"
    >
      <Wrap>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-widest text-primary">
                REST API
              </p>
              <h2
                id="api-title"
                className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                Multi-tenant URLs, predictable responses
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Every request carries the site slug in the path. Swap the segment
                to change tenant — isolation stays at the edge, not in your
                application logic.
              </p>

              <ul className="mt-8 space-y-3">
                {API_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-[var(--bismuth-teal)]"
                      strokeWidth={2}
                      aria-hidden
                    />
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div
                id="docs"
                className="mt-10 rounded-lg border border-dashed border-border bg-muted/30 p-4"
              >
                <p className="text-sm font-medium text-foreground">
                  Documentation
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Full API reference with authentication guides and examples
                  coming soon.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={80}>
            <div className="space-y-4">
              <CodeBlock code={API_REQUEST} />
              <CodeBlock
                title="200 OK · application/json"
                code={API_RESPONSE}
              />
            </div>
          </FadeIn>
        </div>
      </Wrap>
    </section>
  );
}
