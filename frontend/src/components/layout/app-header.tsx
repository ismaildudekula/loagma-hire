"use client";

import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MobileSidebar } from "@/components/layout/mobile-sidebar";
import { getPageTitle } from "@/lib/navigation";

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <MobileSidebar />
        <h1 className="truncate text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
          {getPageTitle(pathname)}
        </h1>
      </div>
      <div className="ml-4 flex shrink-0 items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium leading-5 text-slate-800">
            Demo Admin
          </p>
          <p className="text-xs leading-4 text-slate-500">Workspace admin</p>
        </div>
        <Avatar aria-label="Demo Admin" className="bg-brand-soft">
          <AvatarFallback className="bg-brand-soft text-xs font-semibold text-primary">
            DA
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
