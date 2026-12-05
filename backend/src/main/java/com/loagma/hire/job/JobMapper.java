package com.loagma.hire.job;

import com.loagma.hire.job.dto.JobResponse;
import com.loagma.hire.job.dto.JobStageResponse;
import com.loagma.hire.job.dto.JobSummaryResponse;
import org.springframework.stereotype.Component;

import java.util.List;

/** Converts job domain entities into API response DTOs. */
@Component
public class JobMapper {

    public JobStageResponse toStageResponse(JobStage stage) {
        return new JobStageResponse(
                stage.getId(),
                stage.getStageKey(),
                stage.getName(),
                stage.getDisplayOrder(),
                stage.isInitial(),
                stage.isTerminal()
        );
    }

    public JobSummaryResponse toSummaryResponse(Job job) {
        return new JobSummaryResponse(
                job.getId(),
                job.getTitle(),
                job.getSlug(),
                job.getDepartment(),
                job.isActive()
        );
    }

    public JobResponse toResponse(Job job) {
        List<JobStageResponse> stages = job.getStages().stream()
                .map(this::toStageResponse)
                .toList();

        return new JobResponse(
                job.getId(),
                job.getTitle(),
                job.getSlug(),
                job.getDepartment(),
                job.getDescription(),
                job.isActive(),
                stages,
                job.getCreatedAt(),
                job.getUpdatedAt()
        );
    }
}
