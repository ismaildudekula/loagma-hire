package com.loagma.hire.application.dto;

import com.loagma.hire.job.dto.JobStageResponse;

import java.time.Instant;

public record ApplicationCreatedResponse(
        Long id,
        Long jobId,
        String fullName,
        String email,
        JobStageResponse currentStage,
        Instant submittedAt
) { }
