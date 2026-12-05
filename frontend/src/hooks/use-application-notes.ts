import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { applicationsApi } from "@/services/applications.api";
import { applicationQueryKeys } from "@/hooks/use-applications";
import type { ApplicationNoteCreateRequest } from "@/types/application";

export function useApplicationNotes(applicationId: number) {
  return useQuery({
    queryKey: applicationQueryKeys.notes(applicationId),
    queryFn: () => applicationsApi.getNotes(applicationId),
  });
}

export function useCreateApplicationNote(applicationId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: ApplicationNoteCreateRequest) =>
      applicationsApi.createNote(applicationId, request),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: applicationQueryKeys.notes(applicationId),
      });
    },
  });
}
