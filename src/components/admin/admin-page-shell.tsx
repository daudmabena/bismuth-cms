import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AdminPageShellProps = {
  children: ReactNode;
  fullBleed?: boolean;
};

export function AdminPageShell({
  children,
  fullBleed = false,
}: AdminPageShellProps) {
  return (
    <div
      className={cn(
        fullBleed
          ? "min-h-0"
          : "mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
      )}
    >
      {children}
    </div>
  );
}
