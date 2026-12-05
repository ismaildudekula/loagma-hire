package com.loagma.hire.application.dto;

import java.time.Instant;

public record ApplicationProjectLinkResponse(
        Long id,
        String url,
        int displayOrder,
        Instant createdAt
) { }
