import type { ApplicationListItem } from "@/types/application";

export type StageApplicationCount = {
  stageId: number;
  stageKey: string;
  stageName: string;
  displayOrder: number;
  terminal: boolean;
  applicationCount: number;
};

export type DashboardSummary = {
  totalApplications: number;
  underReview: number;
  hired: number;
  rejected: number;
  applicationsByStage: StageApplicationCount[];
  recentApplications: ApplicationListItem[];
};
