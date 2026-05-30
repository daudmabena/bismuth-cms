import Link from "next/link";
import { Footer } from "@/components/landing/footer";
import { Header } from "@/components/landing/header";
import { Shell } from "@/components/landing/shell";
import { Wrap } from "@/components/landing/wrap";
import { Button } from "@/components/ui/button";

export function MarketingNotFoundPage() {
  return (
    <Shell>
      <Header />
      <main
        id="main-content"
        className="flex min-h-[calc(100dvh-8rem)] flex-col items-center justify-center py-16 text-center"
      >
        <Wrap>
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            404
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            This page could not be found.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            The page you requested does not exist or may have been moved.
          </p>
          <div className="mt-8">
            <Button asChild>
              <Link href="/">Back to home</Link>
            </Button>
          </div>
        </Wrap>
      </main>
      <Footer />
    </Shell>
  );
}
