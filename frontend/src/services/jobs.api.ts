import { apiClient } from "@/services/api-client";
import type { JobResponse, JobStage, JobSummary } from "@/types/job";

export const jobsApi = {
  async getActiveJobs(): Promise<JobSummary[]> {
    const response = await apiClient.get<JobSummary[]>("/api/jobs");
    return response.data;
  },

  async getJob(jobId: number): Promise<JobResponse> {
    const response = await apiClient.get<JobResponse>(`/api/jobs/${jobId}`);
    return response.data;
  },

  async getJobStages(jobId: number): Promise<JobStage[]> {
    const response = await apiClient.get<JobStage[]>(
      `/api/jobs/${jobId}/stages`,
    );
    return response.data;
  },
};
