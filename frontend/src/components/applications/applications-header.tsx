type ApplicationsHeaderProps = {
  totalApplications: number | undefined;
};

export function ApplicationsHeader({
  totalApplications,
}: ApplicationsHeaderProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Applications
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Review and manage candidates across your open positions.
        </p>
      </div>
      <p className="text-sm text-slate-500" aria-live="polite">
        {totalApplications === undefined
          ? "Loading applications..."
          : `${new Intl.NumberFormat("en").format(totalApplications)} ${
              totalApplications === 1 ? "application" : "applications"
            }`}
      </p>
    </div>
  );
}
