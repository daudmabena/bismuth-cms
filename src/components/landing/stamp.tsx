import { cn } from "@/lib/utils";

export function Stamp({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={cn("wabi-stamp", className)}>{children}</span>;
}
