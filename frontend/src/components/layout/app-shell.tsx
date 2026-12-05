import type { ReactNode } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      <div className="min-h-screen lg:pl-60">
        <AppHeader />
        <main
          id="main-content"
          className="min-h-[calc(100vh-4rem)] overflow-x-hidden px-4 py-8 sm:px-6 sm:py-10 lg:px-10"
        >
          <div className="mx-auto w-full max-w-[1440px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
