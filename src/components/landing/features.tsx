import {
  Boxes,
  FileImage,
  KeyRound,
  Layers,
  ListTree,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { FEATURES } from "@/components/landing/content";
import { FadeIn } from "@/components/landing/fade-in";
import { SectionHeading } from "@/components/landing/section-heading";
import { Wrap } from "@/components/landing/wrap";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const ICONS: LucideIcon[] = [
  Layers,
  ListTree,
  Boxes,
  FileImage,
  KeyRound,
  Zap,
];

export function Features() {
  return (
    <section
      id="features"
      className="py-20 sm:py-24 lg:py-28"
      aria-labelledby="features-title"
    >
      <Wrap>
        <FadeIn>
          <SectionHeading
            id="features-title"
            label="Features"
            title="Everything you need, nothing over-engineered"
            description="A focused toolkit for multi-site content management — clean data model, predictable APIs, and tenant isolation built in."
          />
        </FadeIn>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {FEATURES.map((item, i) => {
            const Icon = ICONS[i] ?? Layers;
            return (
              <li key={item.title}>
                <FadeIn delay={i * 50}>
                  <Card className="h-full transition-shadow hover:shadow-md">
                    <CardHeader>
                      <div className="mb-1 flex size-9 items-center justify-center rounded-lg border border-border bg-muted/50 text-primary">
                        <Icon className="size-4" strokeWidth={1.75} aria-hidden />
                      </div>
                      <CardTitle>{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm leading-relaxed">
                        {item.text}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </FadeIn>
              </li>
            );
          })}
        </ul>
      </Wrap>
    </section>
  );
}
