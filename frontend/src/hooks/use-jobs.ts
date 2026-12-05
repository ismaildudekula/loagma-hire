import { useQuery } from "@tanstack/react-query";
import { jobsApi } from "@/services/jobs.api";

const jobsKey = ["jobs"] as const;

export const jobQueryKeys = {
  all: jobsKey,
  detail: (jobId: number | undefined) =>
    [...jobsKey, "detail", jobId] as const,
  stages: (jobId: number | undefined) =>
    [...jobsKey, "stages", jobId] as const,
};

export function useJobs() {
  return useQuery({
    queryKey: jobQueryKeys.all,
    queryFn: jobsApi.getActiveJobs,
  });
}

export function useJob(jobId: number | undefined) {
  return useQuery({
    queryKey: jobQueryKeys.detail(jobId),
    queryFn: () => {
      if (jobId === undefined) {
        throw new Error("A job ID is required to load job details.");
      }

      return jobsApi.getJob(jobId);
    },
    enabled: jobId !== undefined,
  });
}
