import { Button } from "@/components/ui/button";
import type { ApplicationPage } from "@/types/application";

type ApplicationsPaginationProps = {
  page: ApplicationPage<unknown>;
  isLoadingNextPage: boolean;
  onPageChange: (page: number) => void;
};

export function ApplicationsPagination({
  page,
  isLoadingNextPage,
  onPageChange,
}: ApplicationsPaginationProps) {
  const firstResult =
    page.totalElements === 0 ? 0 : page.page * page.size + 1;
  const lastResult = Math.min(
    (page.page + 1) * page.size,
    page.totalElements,
  );

  return (
    <nav
      aria-label="Application pages"
      className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-sm text-slate-500" aria-live="polite">
        Showing {new Intl.NumberFormat("en").format(firstResult)}-
        {new Intl.NumberFormat("en").format(lastResult)} of{" "}
        {new Intl.NumberFormat("en").format(page.totalElements)} applications
      </p>
      <div className="flex items-center gap-2">
        {page.totalElements > 0 && (
          <span className="mr-1 text-sm text-slate-500">
            Page {page.page + 1} of {page.totalPages}
          </span>
        )}
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={page.page === 0 || isLoadingNextPage}
          onClick={() => onPageChange(page.page - 1)}
        >
          Previous
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={page.last || isLoadingNextPage}
          onClick={() => onPageChange(page.page + 1)}
        >
          Next
        </Button>
      </div>
    </nav>
  );
}
