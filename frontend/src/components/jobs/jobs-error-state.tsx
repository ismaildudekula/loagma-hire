import { Button } from "@/components/ui/button";

export function JobsErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <section
      role="alert"
      className="rounded-lg border border-rose-200 bg-white px-5 py-10 text-center"
    >
      <h3 className="text-base font-semibold text-slate-900">
        Jobs could not be loaded
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
        The hiring service could not return the available positions. Please try
        again.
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
    </section>
  );
}
