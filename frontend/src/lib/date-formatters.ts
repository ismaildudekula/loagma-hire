const dateOptions: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
  year: "numeric",
};

const dateTimeOptions: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
};

export function formatDate(value: string, timeZone?: string): string {
  return new Intl.DateTimeFormat("en", {
    ...dateOptions,
    ...(timeZone ? { timeZone } : {}),
  }).format(new Date(value));
}

export function formatDateTime(value: string, timeZone?: string): string {
  return new Intl.DateTimeFormat("en", {
    ...dateTimeOptions,
    ...(timeZone ? { timeZone } : {}),
  }).format(new Date(value));
}
