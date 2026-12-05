package com.loagma.hire.application.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.List;

/** Request body for the standalone application-ingestion endpoint. */
public record ApplicationCreateRequest(
        @NotNull Long jobId,
        @NotBlank @Size(max = 150) String fullName,
        @NotBlank @Email @Size(max = 254) String email,
        @NotBlank @Size(max = 30) String phone,
        @NotBlank @Size(max = 120) String currentCity,
        @NotBlank @Size(max = 50) String yearsExperience,
        @Pattern(regexp = "^https?://\\S+$", message = "LinkedIn URL must use http or https")
        @Size(max = 2000) String linkedinUrl,
        @NotBlank
        @Pattern(regexp = "^https?://\\S+$", message = "Resume URL must use http or https")
        @Size(max = 2000) String resumeUrl,
        @NotEmpty @Size(max = 20)
        List<@NotBlank @Pattern(regexp = "^https?://\\S+$", message = "Project links must use http or https")
                @Size(max = 2000) String> projectLinks,
        @NotBlank @Size(max = 20000) String hardestProductionProblem,
        @NotBlank @Size(max = 20000) String whyHireMe
) { }
