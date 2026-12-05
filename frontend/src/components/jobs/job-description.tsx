export function JobDescription({ description }: { description: string }) {
  return (
    <section
      aria-labelledby="job-description-title"
      className="self-start rounded-lg border border-border bg-white p-5 sm:p-6"
    >
      <h3
        id="job-description-title"
        className="text-base font-semibold text-slate-900"
      >
        Description
      </h3>
      <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-slate-600">
        {description}
      </p>
    </section>
  );
}
