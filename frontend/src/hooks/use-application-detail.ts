import { useQuery } from "@tanstack/react-query";
import { applicationsApi } from "@/services/applications.api";
import { applicationQueryKeys } from "@/hooks/use-applications";

export function useApplicationDetail(applicationId: number | undefined) {
  return useQuery({
    queryKey: applicationQueryKeys.detail(applicationId),
    queryFn: () => {
      if (applicationId === undefined) {
        throw new Error("An application ID is required.");
      }

      return applicationsApi.getApplication(applicationId);
    },
    enabled: applicationId !== undefined,
  });
}
