import { Button } from "@/components/ui/button";

export function ApplicationsErrorState({
  onRetry,
}: {
  onRetry: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-rose-200 bg-white px-5 py-10 text-center"
    >
      <h3 className="text-base font-semibold text-slate-900">
        Applications could not be loaded
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
        The hiring service could not return applications. Please try again.
      </p>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="mt-5"
        onClick={onRetry}
      >
        Retry
      </Button>
    </div>
  );
}
