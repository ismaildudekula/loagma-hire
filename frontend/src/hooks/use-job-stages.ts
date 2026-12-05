import { useQuery } from "@tanstack/react-query";
import { jobsApi } from "@/services/jobs.api";
import { jobQueryKeys } from "@/hooks/use-jobs";

export function useJobStages(jobId: number | undefined) {
  return useQuery({
    queryKey: jobQueryKeys.stages(jobId),
    queryFn: () => {
      if (jobId === undefined) {
        throw new Error("A job ID is required to load hiring stages.");
      }

      return jobsApi.getJobStages(jobId);
    },
    enabled: jobId !== undefined,
  });
}
