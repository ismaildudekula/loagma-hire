"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BriefcaseBusiness,
  LayoutDashboard,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";

const navigationItems: {
  href: string;
  label: string;
  icon: LucideIcon;
}[] = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/applications", label: "Applications", icon: UsersRound },
  { href: "/jobs", label: "Jobs", icon: BriefcaseBusiness },
];

export function AppSidebarNavigation({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="space-y-1">
      {navigationItems.map(({ href, label, icon: Icon }) => {
        const isActive =
          href === "/"
            ? pathname === href
            : pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={`group flex min-h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
              isActive
                ? "bg-brand-soft text-primary"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
            }`}
          >
            <Icon
              aria-hidden="true"
              className={`size-[18px] shrink-0 ${
                isActive
                  ? "text-primary"
                  : "text-slate-400 group-hover:text-slate-600"
              }`}
              strokeWidth={1.8}
            />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function AppSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-border bg-white lg:flex">
      <div className="flex h-16 items-center border-b border-border px-6">
        <Link
          href="/"
          aria-label="Loagma Hire home"
          className="flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <BrandLogo subtitle />
        </Link>
      </div>
      <div className="px-4 py-6">
        <p className="mb-3 px-3 text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
          Workspace
        </p>
        <AppSidebarNavigation />
      </div>
    </aside>
  );
}
