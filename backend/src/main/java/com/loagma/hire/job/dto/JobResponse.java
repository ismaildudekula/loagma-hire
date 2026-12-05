package com.loagma.hire.job.dto;

import java.time.Instant;
import java.util.List;

public record JobResponse(
        Long id,
        String title,
        String slug,
        String department,
        String description,
        boolean active,
        List<JobStageResponse> stages,
        Instant createdAt,
        Instant updatedAt
) { }
