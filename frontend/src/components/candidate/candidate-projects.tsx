import { ExternalLink } from "lucide-react";
import { CandidateSection } from "@/components/candidate/candidate-section";
import { getSafeExternalUrl } from "@/lib/external-url";
import type { ApplicationProjectLink } from "@/types/application";

export function CandidateProjects({
  projectLinks,
}: {
  projectLinks: ApplicationProjectLink[];
}) {
  return (
    <CandidateSection title="Projects and portfolio">
      {projectLinks.length === 0 ? (
        <p className="text-sm text-slate-500">
          No project links were provided.
        </p>
      ) : (
        <ul className="space-y-3">
          {projectLinks.map((project) => {
            const safeUrl = getSafeExternalUrl(project.url);

            return (
              <li
                key={project.id}
                className="min-w-0 rounded-md border border-border px-3 py-3"
              >
                {safeUrl ? (
                  <a
                    href={safeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex max-w-full items-start gap-2 break-all text-sm font-medium text-primary hover:text-primary/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{project.url}</span>
                    <ExternalLink
                      aria-hidden="true"
                      className="mt-0.5 size-3.5 shrink-0"
                    />
                  </a>
                ) : (
                  <div>
                    <p className="break-all text-sm text-slate-700">
                      {project.url}
                    </p>
                    <p className="mt-1 text-xs text-amber-700">
                      This link cannot be opened because it is not a valid HTTP
                      or HTTPS address.
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </CandidateSection>
  );
}
