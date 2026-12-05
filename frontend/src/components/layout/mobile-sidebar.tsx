"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { AppSidebarNavigation } from "@/components/layout/app-sidebar";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function MobileSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Open navigation menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="lg:hidden"
      >
        <Menu aria-hidden="true" />
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-[min(18rem,85vw)]">
          <SheetHeader className="border-b border-border px-6 py-5 text-left">
            <SheetTitle className="text-base">
              <BrandLogo compact />
            </SheetTitle>
            <SheetDescription>
              Navigate your hiring workspace.
            </SheetDescription>
          </SheetHeader>
          <div className="px-4 pt-5">
            <AppSidebarNavigation onNavigate={() => setOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
