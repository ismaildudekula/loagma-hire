import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "@/services/dashboard.api";

const dashboardKey = ["dashboard"] as const;

export const dashboardQueryKeys = {
  all: dashboardKey,
  summary: (jobId: number | undefined) =>
    [...dashboardKey, "summary", jobId] as const,
};

export function useDashboardSummary(jobId: number | undefined) {
  return useQuery({
    queryKey: dashboardQueryKeys.summary(jobId),
    queryFn: () => {
      if (jobId === undefined) {
        throw new Error("A job must be selected before loading its dashboard.");
      }

      return dashboardApi.getSummary(jobId);
    },
    enabled: jobId !== undefined,
  });
}
