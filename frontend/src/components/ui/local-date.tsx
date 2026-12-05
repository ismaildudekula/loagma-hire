"use client";

import { useSyncExternalStore } from "react";
import { formatDate, formatDateTime } from "@/lib/date-formatters";

type LocalDateProps = {
  value: string;
  includeTime?: boolean;
  className?: string;
};

function formatValue(value: string, includeTime: boolean, timeZone: string) {
  return includeTime
    ? formatDateTime(value, timeZone)
    : formatDate(value, timeZone);
}

function subscribeToNothing() {
  return () => {};
}

export function LocalDate({
  value,
  includeTime = false,
  className,
}: LocalDateProps) {
  const formattedValue = useSyncExternalStore(
    subscribeToNothing,
    () => (includeTime ? formatDateTime(value) : formatDate(value)),
    () => formatValue(value, includeTime, "UTC"),
  );

  return (
    <time dateTime={value} className={className}>
      {formattedValue}
    </time>
  );
}
