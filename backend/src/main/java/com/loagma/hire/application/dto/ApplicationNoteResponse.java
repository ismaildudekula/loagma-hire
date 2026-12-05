package com.loagma.hire.application.dto;

import com.loagma.hire.admin.dto.AdminSummaryResponse;

import java.time.Instant;

public record ApplicationNoteResponse(
        Long id,
        String content,
        AdminSummaryResponse createdBy,
        Instant createdAt
) { }
