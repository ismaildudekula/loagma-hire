import type { LucideIcon } from "lucide-react";

type MetricCardProps = {
  label: string;
  value: number;
  description: string;
  icon: LucideIcon;
  iconClassName: string;
};

export function MetricCard({
  label,
  value,
  description,
  icon: Icon,
  iconClassName,
}: MetricCardProps) {
  return (
    <article className="rounded-lg border border-border bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-slate-600">{label}</p>
        <span
          aria-hidden="true"
          className={`flex size-9 shrink-0 items-center justify-center rounded-md ${iconClassName}`}
        >
          <Icon className="size-[18px]" strokeWidth={1.8} />
        </span>
      </div>
      <p className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">
        {new Intl.NumberFormat("en").format(value)}
      </p>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </article>
  );
}
