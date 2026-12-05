import { CandidateSection } from "@/components/candidate/candidate-section";
import { LocalDate } from "@/components/ui/local-date";
import type { ApplicationDetail } from "@/types/application";

function InformationField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-medium text-slate-500">{label}</dt>
      <dd className="mt-1 break-words text-sm text-slate-800">
        {value.trim() || "Not provided"}
      </dd>
    </div>
  );
}

export function CandidateInformation({
  application,
}: {
  application: ApplicationDetail;
}) {
  return (
    <CandidateSection title="Personal and contact information">
      <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <InformationField label="Email" value={application.email} />
        <InformationField label="Phone" value={application.phone} />
        <InformationField label="Current city" value={application.currentCity} />
        <InformationField
          label="Years of experience"
          value={application.yearsExperience}
        />
        <div className="min-w-0">
          <dt className="text-xs font-medium text-slate-500">
            Application received
          </dt>
          <dd className="mt-1 break-words text-sm text-slate-800">
            <LocalDate value={application.submittedAt} includeTime />
          </dd>
        </div>
      </dl>
    </CandidateSection>
  );
}
