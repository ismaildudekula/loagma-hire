import { CandidateSection } from "@/components/candidate/candidate-section";

export function CandidateAnswerCard({
  title,
  answer,
}: {
  title: string;
  answer: string;
}) {
  return (
    <CandidateSection title={title}>
      <p className="break-words whitespace-pre-wrap text-sm leading-6 text-slate-700">
        {answer}
      </p>
    </CandidateSection>
  );
}
