package com.loagma.hire.job.dto;

public record JobSummaryResponse(
        Long id,
        String title,
        String slug,
        String department,
        boolean active
) { }
