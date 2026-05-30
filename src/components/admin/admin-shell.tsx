"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useState } from "react";
import {
  IconClose,
  IconContent,
  IconDashboard,
  IconMedia,
  IconMenu,
  IconSchema,
  IconTeam,
} from "./icons";

type NavItem = {
  label: string;
  href: string;
  icon: ReactNode;
};

type AdminShellProps = {
  siteSlug: string;
  children: ReactNode;
};

function NavLink({
  item,
  active,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
        active
          ? "bg-blue-600/20 text-white ring-1 ring-blue-500/40"
          : "text-slate-300 hover:bg-slate-800 hover:text-white"
      }`}
    >
      <span className={active ? "text-blue-300" : "text-slate-400"}>
        {item.icon}
      </span>
      {item.label}
    </Link>
  );
}

export function AdminShell({ siteSlug, children }: AdminShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: NavItem[] = [
    {
      label: "Dashboard",
      href: `/admin/${siteSlug}`,
      icon: <IconDashboard className="w-5 h-5" />,
    },
    {
      label: "Content Items",
      href: `/admin/${siteSlug}/content`,
      icon: <IconContent className="w-5 h-5" />,
    },
    {
      label: "Content Type Builder",
      href: `/admin/${siteSlug}/settings/schemas`,
      icon: <IconSchema className="w-5 h-5" />,
    },
    {
      label: "Team Access",
      href: `/admin/${siteSlug}/settings/users`,
      icon: <IconTeam className="w-5 h-5" />,
    },
    {
      label: "Media & Assets",
      href: `/admin/${siteSlug}/media`,
      icon: <IconMedia className="w-5 h-5" />,
    },
  ];

  const isActive = (href: string) => {
    if (href === `/admin/${siteSlug}`) {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  const sidebar = (
    <aside className="flex h-full w-64 flex-col bg-slate-900 text-white">
      <div className="border-b border-slate-800 p-5">
        <div className="text-lg font-bold tracking-tight">
          Bismuth CMS <span aria-hidden="true">🧪</span>
        </div>
        <p className="mt-1 font-mono text-xs text-slate-400">
          Tenant: {siteSlug}
        </p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            item={item}
            active={isActive(item.href)}
            onNavigate={() => setMobileOpen(false)}
          />
        ))}
      </nav>

      <div className="border-t border-slate-800 p-4">
        <div className="rounded-lg bg-slate-800/80 p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              AE
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">
                Alex Editor
              </p>
              <p className="text-xs text-slate-400">Role: EDITOR</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="hidden md:fixed md:inset-y-0 md:left-0 md:z-30 md:block md:w-64">
        {sidebar}
      </div>

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-200 ease-out md:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="relative h-full shadow-2xl">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute right-3 top-4 rounded-md p-1 text-slate-300 hover:bg-slate-800 hover:text-white"
            onClick={() => setMobileOpen(false)}
          >
            <IconClose />
          </button>
          {sidebar}
        </div>
      </div>

      <div className="md:pl-64">
        <div className="sticky top-0 z-20 flex h-14 items-center border-b border-slate-200 bg-white px-4 md:hidden">
          <button
            type="button"
            aria-label="Open navigation menu"
            className="rounded-md p-2 text-slate-600 hover:bg-slate-100"
            onClick={() => setMobileOpen(true)}
          >
            <IconMenu />
          </button>
          <span className="ml-3 text-sm font-semibold text-slate-800">
            Bismuth CMS
          </span>
        </div>

        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
