"use client";

import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

type DashboardErrorProps = {
  message: string;
  onRetry: () => void;
};

export function DashboardError({ message, onRetry }: DashboardErrorProps) {
  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-lg border border-rose-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-sm text-slate-700">{message}</p>
      <Button
        variant="outline"
        size="sm"
        onClick={onRetry}
        className="w-fit"
      >
        <RefreshCw aria-hidden="true" />
        Try again
      </Button>
    </div>
  );
}
