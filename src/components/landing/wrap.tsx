import { cn } from "@/lib/utils";

export function Wrap({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full min-w-0 max-w-landing px-6 md:px-8 xl:px-12",
        "2xl:max-w-landing-2xl 3xl:max-w-landing-3xl",
        className
      )}
    >
      {children}
    </div>
  );
}
