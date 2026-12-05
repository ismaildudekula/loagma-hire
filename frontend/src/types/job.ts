export type JobSummary = {
  id: number;
  title: string;
  slug: string;
  department: string | null;
  active: boolean;
};

export type JobResponse = JobSummary & {
  description: string | null;
  stages: JobStage[];
  createdAt: string;
  updatedAt: string;
};

export type JobStage = {
  id: number;
  stageKey: string;
  name: string;
  displayOrder: number;
  initial: boolean;
  terminal: boolean;
};
