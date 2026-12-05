package com.loagma.hire.application.dto;

import com.loagma.hire.job.dto.JobStageResponse;
import com.loagma.hire.job.dto.JobSummaryResponse;

import java.time.Instant;
import java.util.List;

/** Full candidate/application view. Notes and stage history have separate endpoints. */
public record ApplicationDetailResponse(
        Long id,
        JobSummaryResponse job,
        JobStageResponse currentStage,
        String fullName,
        String email,
        String phone,
        String currentCity,
        String yearsExperience,
        String linkedinUrl,
        String resumeUrl,
        String hardestProductionProblem,
        String whyHireMe,
        List<ApplicationProjectLinkResponse> projectLinks,
        Instant submittedAt,
        Instant createdAt,
        Instant updatedAt
) { }
