import { JobDetails } from "@/components/jobs/job-details";

export default async function JobDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <JobDetails jobId={id} />;
}
