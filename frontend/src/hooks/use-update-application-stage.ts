import { useMutation, useQueryClient } from "@tanstack/react-query";
import { applicationsApi } from "@/services/applications.api";
import { applicationQueryKeys } from "@/hooks/use-applications";
import { dashboardQueryKeys } from "@/hooks/use-dashboard-summary";
import type { ApplicationStageUpdateRequest } from "@/types/application";

export function useUpdateApplicationStage(applicationId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: ApplicationStageUpdateRequest) =>
      applicationsApi.updateStage(applicationId, request),
    onSuccess: async (application) => {
      queryClient.setQueryData(
        applicationQueryKeys.detail(applicationId),
        application,
      );

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: applicationQueryKeys.detail(applicationId),
        }),
        queryClient.invalidateQueries({
          queryKey: applicationQueryKeys.history(applicationId),
        }),
        queryClient.invalidateQueries({
          queryKey: applicationQueryKeys.lists(),
        }),
        queryClient.invalidateQueries({
          queryKey: dashboardQueryKeys.all,
        }),
      ]);
    },
  });
}
