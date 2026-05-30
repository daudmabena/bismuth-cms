import Link from "next/link";
import { FOOTER } from "@/components/landing/content";
import { Wrap } from "@/components/landing/wrap";
import { BismuthLogo } from "@/components/marketing/bismuth-logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-12 sm:py-16">
      <Wrap>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label="Bismuth CMS home">
              <BismuthLogo
                wordmarkClassName="text-base font-semibold tracking-tight text-foreground"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A multi-tenant headless CMS for teams running many sites from one
              installation — clean architecture, fast APIs.
            </p>
          </div>

          {Object.entries(FOOTER).map(([title, links]) => (
            <div key={title}>
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {year} Bismuth CMS. All rights reserved.
          </p>
          <a
            href="#"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </div>
      </Wrap>
    </footer>
  );
}
