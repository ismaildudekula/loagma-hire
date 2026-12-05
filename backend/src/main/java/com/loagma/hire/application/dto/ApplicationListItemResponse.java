package com.loagma.hire.application.dto;

import com.loagma.hire.job.dto.JobSummaryResponse;
import com.loagma.hire.job.dto.JobStageResponse;

import java.time.Instant;

public record ApplicationListItemResponse(
        Long id,
        String fullName,
        String email,
        String phone,
        String currentCity,
        String yearsExperience,
        JobSummaryResponse job,
        JobStageResponse currentStage,
        int projectLinkCount,
        Instant submittedAt
) { }
