import type { ReactNode } from "react";

type SidebarSectionProps = {
  children: ReactNode;
  className?: string;
};

export function SidebarSection({ children, className = "" }: SidebarSectionProps) {
  return (
    <div className={`border-b border-slate-200 px-4 py-4 ${className}`}>
      {children}
    </div>
  );
}
