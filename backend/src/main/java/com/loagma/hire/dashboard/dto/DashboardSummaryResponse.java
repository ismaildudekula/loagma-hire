package com.loagma.hire.dashboard.dto;

import com.loagma.hire.application.dto.ApplicationListItemResponse;

import java.util.List;

public record DashboardSummaryResponse(
        long totalApplications,
        long underReview,
        long hired,
        long rejected,
        List<StageApplicationCountResponse> applicationsByStage,
        List<ApplicationListItemResponse> recentApplications
) { }
