import type { ReactNode } from "react";

type SidebarSettingRowProps = {
  label: string;
  children: ReactNode;
};

export function SidebarSettingRow({ label, children }: SidebarSettingRowProps) {
  return (
    <div className="flex items-start justify-between gap-3 py-1.5 text-[13px]">
      <span className="shrink-0 text-slate-800">{label}</span>
      <div className="min-w-0 flex-1 text-right">{children}</div>
    </div>
  );
}

export function SidebarLinkValue({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick?: () => void;
}) {
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="text-blue-600 hover:text-blue-800 hover:underline"
      >
        {children}
      </button>
    );
  }
  return <span className="text-blue-600">{children}</span>;
}
