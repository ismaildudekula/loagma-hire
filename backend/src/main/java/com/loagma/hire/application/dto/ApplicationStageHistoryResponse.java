package com.loagma.hire.application.dto;

import com.loagma.hire.admin.dto.AdminSummaryResponse;
import com.loagma.hire.job.dto.JobStageResponse;

import java.time.Instant;

public record ApplicationStageHistoryResponse(
        Long id,
        JobStageResponse fromStage,
        JobStageResponse toStage,
        AdminSummaryResponse changedBy,
        Instant changedAt
) { }
