package com.loagma.hire.job.dto;

public record JobStageResponse(
        Long id,
        String stageKey,
        String name,
        int displayOrder,
        boolean initial,
        boolean terminal
) { }
