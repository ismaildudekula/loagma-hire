import { apiClient } from "@/services/api-client";
import type {
  ApplicationDetail,
  ApplicationListItem,
  ApplicationListParams,
  ApplicationNote,
  ApplicationNoteCreateRequest,
  ApplicationPage,
  ApplicationStageHistory,
  ApplicationStageUpdateRequest,
} from "@/types/application";

export const applicationsApi = {
  async getApplications(
    params: ApplicationListParams = {},
  ): Promise<ApplicationPage<ApplicationListItem>> {
    const response = await apiClient.get<
      ApplicationPage<ApplicationListItem>
    >("/api/applications", { params });
    return response.data;
  },

  async getApplication(id: number): Promise<ApplicationDetail> {
    const response = await apiClient.get<ApplicationDetail>(
      `/api/applications/${id}`,
    );
    return response.data;
  },

  async getNotes(id: number): Promise<ApplicationNote[]> {
    const response = await apiClient.get<ApplicationNote[]>(
      `/api/applications/${id}/notes`,
    );
    return response.data;
  },

  async createNote(
    id: number,
    request: ApplicationNoteCreateRequest,
  ): Promise<ApplicationNote> {
    const response = await apiClient.post<ApplicationNote>(
      `/api/applications/${id}/notes`,
      request,
    );
    return response.data;
  },

  async getHistory(id: number): Promise<ApplicationStageHistory[]> {
    const response = await apiClient.get<ApplicationStageHistory[]>(
      `/api/applications/${id}/history`,
    );
    return response.data;
  },

  async updateStage(
    id: number,
    request: ApplicationStageUpdateRequest,
  ): Promise<ApplicationDetail> {
    const response = await apiClient.patch<ApplicationDetail>(
      `/api/applications/${id}/stage`,
      request,
    );
    return response.data;
  },
};
