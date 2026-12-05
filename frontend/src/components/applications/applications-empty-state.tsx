import { Button } from "@/components/ui/button";

type ApplicationsEmptyStateProps = {
  hasFilters: boolean;
  hasApplicationsOutsideCurrentPage: boolean;
  onClearFilters: () => void;
};

export function ApplicationsEmptyState({
  hasFilters,
  hasApplicationsOutsideCurrentPage,
  onClearFilters,
}: ApplicationsEmptyStateProps) {
  const title = hasApplicationsOutsideCurrentPage
    ? "No applications on this page"
    : hasFilters
      ? "No candidates match these filters"
      : "No applications received yet";

  const description = hasApplicationsOutsideCurrentPage
    ? "Try another page to view the available applications."
    : hasFilters
      ? "Adjust your search or filters to see more candidates."
      : "Applications will appear here as candidates apply to your open positions.";

  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
      <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
        {description}
      </p>
      {hasFilters && !hasApplicationsOutsideCurrentPage && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-5"
          onClick={onClearFilters}
        >
          Clear filters
        </Button>
      )}
    </div>
  );
}
