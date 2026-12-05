import type { ReactNode } from "react";

type CandidateSectionProps = {
  title: string;
  children: ReactNode;
  action?: ReactNode;
};

export function CandidateSection({
  title,
  children,
  action,
}: CandidateSectionProps) {
  return (
    <section className="rounded-lg border border-border bg-white p-5 sm:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}
