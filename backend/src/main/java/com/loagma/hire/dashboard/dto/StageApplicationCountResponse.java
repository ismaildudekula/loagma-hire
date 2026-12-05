package com.loagma.hire.dashboard.dto;

public record StageApplicationCountResponse(
        Long stageId,
        String stageKey,
        String stageName,
        int displayOrder,
        boolean terminal,
        long applicationCount
) { }
