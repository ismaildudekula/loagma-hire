"use client";

import { useState } from "react";
import { ApiRequestError } from "@/services/api-client";
import { CandidateSection } from "@/components/candidate/candidate-section";
import { StageBadge } from "@/components/applications/stage-badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useJobStages } from "@/hooks/use-job-stages";
import { useUpdateApplicationStage } from "@/hooks/use-update-application-stage";
import type { ApplicationDetail } from "@/types/application";

export function StageManager({
  application,
}: {
  application: ApplicationDetail;
}) {
  const stagesQuery = useJobStages(application.job.id);
  const updateStage = useUpdateApplicationStage(application.id);
  const [errorMessage, setErrorMessage] = useState<string>();
  const [successMessage, setSuccessMessage] = useState<string>();
  const stages = stagesQuery.data ?? [];
  const isDisabled =
    application.currentStage.terminal ||
    stagesQuery.isPending ||
    stagesQuery.isError ||
    stages.length === 0 ||
    updateStage.isPending;

  async function handleStageChange(value: string | number | null) {
    if (typeof value !== "string") {
      return;
    }

    const stageId = Number(value);
    if (!Number.isSafeInteger(stageId) || stageId <= 0) {
      return;
    }
    if (stageId === application.currentStage.id) {
      return;
    }

    const targetStage = stages.find((stage) => stage.id === stageId);
    if (!targetStage) {
      setErrorMessage("That hiring stage is no longer available.");
      return;
    }

    if (
      targetStage.terminal &&
      !window.confirm(
        `Move ${application.fullName} to ${targetStage.name}? This is a terminal hiring decision. Once decided, the application cannot be moved to another stage.`,
      )
    ) {
      return;
    }

    setErrorMessage(undefined);
    setSuccessMessage(undefined);

    try {
      await updateStage.mutateAsync({ stageId: targetStage.id });
      setSuccessMessage(`Stage updated to ${targetStage.name}.`);
    } catch (error: unknown) {
      setErrorMessage(
        error instanceof ApiRequestError
          ? error.message
          : "The stage could not be updated. The current stage has not changed.",
      );
    }
  }

  return (
    <CandidateSection title="Hiring stage">
      <div className="space-y-4">
        <div>
          <p className="mb-2 text-xs font-medium text-slate-500">
            Current stage
          </p>
          <StageBadge
            stageKey={application.currentStage.stageKey}
            stageName={application.currentStage.name}
          />
        </div>

        {stagesQuery.isPending && (
          <p role="status" className="text-sm text-slate-500">
            Loading stages for {application.job.title}...
          </p>
        )}

        {stagesQuery.isError && (
          <div className="flex items-center justify-between gap-3">
            <p role="alert" className="text-sm text-rose-700">
              Hiring stages could not be loaded.
            </p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                void stagesQuery.refetch();
              }}
            >
              Retry
            </Button>
          </div>
        )}

        {!stagesQuery.isPending &&
          !stagesQuery.isError &&
          stages.length === 0 && (
            <p role="status" className="text-sm text-slate-500">
              No hiring stages are configured for this position.
            </p>
          )}

        <div>
          <label
            id="candidate-stage-label"
            className="mb-1.5 block text-xs font-medium text-slate-600"
          >
            Move to stage
          </label>
          <Select
            items={stages.map((stage) => ({
              value: String(stage.id),
              label: stage.name,
            }))}
            value={String(application.currentStage.id)}
            onValueChange={handleStageChange}
            disabled={isDisabled}
          >
            <SelectTrigger
              aria-labelledby="candidate-stage-label"
              className="w-full bg-white"
            >
              <SelectValue placeholder="Select a stage" />
            </SelectTrigger>
            <SelectContent>
              {stages.map((stage) => (
                <SelectItem
                  key={stage.id}
                  value={String(stage.id)}
                  disabled={stage.id === application.currentStage.id}
                >
                  {stage.name}
                  {stage.terminal ? " (terminal)" : ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {application.currentStage.terminal && (
          <p role="status" className="text-xs leading-5 text-slate-500">
            This application is in a terminal stage and cannot be moved again.
          </p>
        )}
        {successMessage && (
          <p role="status" className="text-sm text-emerald-700">
            {successMessage}
          </p>
        )}
        {errorMessage && (
          <p role="alert" className="text-sm text-rose-700">
            {errorMessage}
          </p>
        )}
      </div>
    </CandidateSection>
  );
}
