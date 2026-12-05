package com.loagma.hire.application.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ApplicationNoteCreateRequest(
        @NotBlank @Size(max = 5000) String content
) { }
