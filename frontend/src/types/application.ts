import type { JobStage, JobSummary } from "@/types/job";

export type ApplicationListItem = {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  currentCity: string;
  yearsExperience: string;
  job: JobSummary;
  currentStage: JobStage;
  projectLinkCount: number;
  submittedAt: string;
};

export type AdminSummary = {
  id: number;
  name: string;
  email: string;
};

export type ApplicationProjectLink = {
  id: number;
  url: string;
  displayOrder: number;
  createdAt: string;
};

export type ApplicationDetail = {
  id: number;
  job: JobSummary;
  currentStage: JobStage;
  fullName: string;
  email: string;
  phone: string;
  currentCity: string;
  yearsExperience: string;
  linkedinUrl: string | null;
  resumeUrl: string;
  hardestProductionProblem: string;
  whyHireMe: string;
  projectLinks: ApplicationProjectLink[];
  submittedAt: string;
  createdAt: string;
  updatedAt: string;
};

export type ApplicationNote = {
  id: number;
  content: string;
  createdBy: AdminSummary;
  createdAt: string;
};

export type ApplicationNoteCreateRequest = {
  content: string;
};

export type ApplicationStageHistory = {
  id: number;
  fromStage: JobStage | null;
  toStage: JobStage;
  changedBy: AdminSummary | null;
  changedAt: string;
};

export type ApplicationStageUpdateRequest = {
  stageId: number;
};

export type ApplicationPage<T> = {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
};

export type ApplicationListParams = {
  jobId?: number;
  stageId?: number;
  search?: string;
  page?: number;
  size?: number;
  sortBy?: "submittedAt" | "fullName" | "currentCity" | "yearsExperience";
  sortDirection?: "ASC" | "DESC";
};
