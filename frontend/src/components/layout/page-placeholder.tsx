type PagePlaceholderProps = {
  title: string;
  description: string;
  upcomingFeature: string;
};

export function PagePlaceholder({
  title,
  description,
  upcomingFeature,
}: PagePlaceholderProps) {
  return (
    <section aria-labelledby="page-title" className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-medium tracking-wide text-slate-500">
          LOAGMA HIRE <span className="px-1 text-slate-300">/</span> WORKSPACE
        </p>
        <h2
          id="page-title"
          className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-[28px]"
        >
          {title}
        </h2>
        <p className="max-w-2xl text-sm leading-6 text-slate-600">
          {description}
        </p>
      </div>

      <div className="rounded-lg border border-border bg-white p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-brand-secondary"
          />
          <p className="text-xs font-medium text-slate-500">
            Workspace foundation
          </p>
        </div>
        <h3 className="text-base font-semibold text-slate-900">
          {upcomingFeature}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          This area is ready for the next milestone. Hiring workflows and
          application data will be added here when they are introduced.
        </p>
      </div>
    </section>
  );
}
