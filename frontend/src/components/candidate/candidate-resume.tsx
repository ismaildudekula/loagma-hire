import type { ReactNode } from "react";
import { ExternalLink, FileText, Link2 } from "lucide-react";
import { CandidateSection } from "@/components/candidate/candidate-section";
import { getSafeExternalUrl } from "@/lib/external-url";

type ResourceLinkProps = {
  label: string;
  url: string | null;
  unavailableMessage: string;
  icon: ReactNode;
};

function ResourceLink({
  label,
  url,
  unavailableMessage,
  icon,
}: ResourceLinkProps) {
  const safeUrl = getSafeExternalUrl(url);

  return (
    <div className="flex min-w-0 items-start gap-3">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md bg-slate-50 text-slate-500">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        {safeUrl ? (
          <a
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1.5 break-all text-sm font-medium text-primary hover:text-primary/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Open {label.toLowerCase()}
            <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
          </a>
        ) : (
          <p className="mt-1 text-sm text-slate-500">
            {url ? unavailableMessage : `No ${label.toLowerCase()} provided.`}
          </p>
        )}
      </div>
    </div>
  );
}

export function CandidateResume({
  resumeUrl,
  linkedinUrl,
}: {
  resumeUrl: string;
  linkedinUrl: string | null;
}) {
  return (
    <CandidateSection title="Resume and LinkedIn">
      <div className="grid gap-5 sm:grid-cols-2">
        <ResourceLink
          label="Resume"
          url={resumeUrl}
          unavailableMessage="This URL cannot be opened because it is not a valid HTTP or HTTPS address."
          icon={<FileText aria-hidden="true" className="size-4" />}
        />
        <ResourceLink
          label="LinkedIn"
          url={linkedinUrl}
          unavailableMessage="This URL cannot be opened because it is not a valid HTTP or HTTPS address."
          icon={<Link2 aria-hidden="true" className="size-4" />}
        />
      </div>
    </CandidateSection>
  );
}
