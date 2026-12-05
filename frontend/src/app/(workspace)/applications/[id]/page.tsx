import { CandidateProfile } from "@/components/candidate/candidate-profile";

export default async function CandidateDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <CandidateProfile applicationId={id} />;
}
