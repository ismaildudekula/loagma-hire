import { apiClient } from "@/services/api-client";
import type { DashboardSummary } from "@/types/dashboard";

export const dashboardApi = {
  async getSummary(jobId: number): Promise<DashboardSummary> {
    const response = await apiClient.get<DashboardSummary>(
      "/api/dashboard/summary",
      { params: { jobId } },
    );
    return response.data;
  },
};
