package com.loagma.hire.application.dto;

import jakarta.validation.constraints.NotNull;

public record ApplicationStageUpdateRequest(@NotNull Long stageId) { }
