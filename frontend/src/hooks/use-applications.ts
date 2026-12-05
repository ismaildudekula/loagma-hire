import { useQuery } from "@tanstack/react-query";
import { applicationsApi } from "@/services/applications.api";
import type { ApplicationListParams } from "@/types/application";

const applicationKey = ["applications"] as const;

export const applicationQueryKeys = {
  all: applicationKey,
  lists: () => [...applicationKey, "list"] as const,
  list: (params: ApplicationListParams) =>
    [...applicationKey, "list", params] as const,
  detail: (id: number | undefined) =>
    [...applicationKey, "detail", id] as const,
  notes: (id: number | undefined) =>
    [...applicationKey, "notes", id] as const,
  history: (id: number | undefined) =>
    [...applicationKey, "history", id] as const,
};

export function useApplications(params: ApplicationListParams) {
  const queryKey = applicationQueryKeys.list(params);

  return useQuery({
    queryKey,
    queryFn: () => applicationsApi.getApplications(params),
    placeholderData: (previousData, previousQuery) => {
      const previousParams = previousQuery?.queryKey[2];
      if (!previousData || !previousParams) {
        return undefined;
      }

      const sameResultSet =
        previousParams.jobId === params.jobId &&
        previousParams.stageId === params.stageId &&
        previousParams.search === params.search &&
        previousParams.size === params.size &&
        previousParams.sortBy === params.sortBy &&
        previousParams.sortDirection === params.sortDirection;

      return sameResultSet ? previousData : undefined;
    },
  });
}
