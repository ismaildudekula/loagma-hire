import { useQuery } from "@tanstack/react-query";
import { applicationsApi } from "@/services/applications.api";
import { applicationQueryKeys } from "@/hooks/use-applications";

export function useApplicationHistory(applicationId: number) {
  return useQuery({
    queryKey: applicationQueryKeys.history(applicationId),
    queryFn: () => applicationsApi.getHistory(applicationId),
  });
}
