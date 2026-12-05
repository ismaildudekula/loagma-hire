package com.loagma.hire.application;

import com.loagma.hire.application.dto.ApplicationCreateRequest;
import com.loagma.hire.application.dto.ApplicationCreatedResponse;
import com.loagma.hire.application.dto.ApplicationDetailResponse;
import com.loagma.hire.application.dto.ApplicationListItemResponse;
import com.loagma.hire.application.dto.ApplicationStageUpdateRequest;
import com.loagma.hire.common.dto.PageResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Positive;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;

/** HTTP endpoints for application ingestion, inbox search, profiles, and stage changes. */
@RestController
@RequestMapping("/api/applications")
@Validated
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    /** Public-facing ingestion endpoint compatible with the fields on Loagma's current form. */
    @PostMapping
    public ResponseEntity<ApplicationCreatedResponse> createApplication(
            @Valid @RequestBody ApplicationCreateRequest request) {
        ApplicationCreatedResponse response = applicationService.createApplication(request);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{applicationId}")
                .buildAndExpand(response.id())
                .toUri();
        return ResponseEntity.created(location).body(response);
    }

    /** Search and filter the hiring inbox. Page numbering starts at zero. */
    @GetMapping
    public ResponseEntity<PageResponse<ApplicationListItemResponse>> getApplications(
            @RequestParam(required = false) @Positive Long jobId,
            @RequestParam(required = false) @Positive Long stageId,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") @Min(0) int page,
            @RequestParam(defaultValue = "20") @Min(1) @Max(100) int size,
            @RequestParam(defaultValue = "submittedAt") String sortBy,
            @RequestParam(defaultValue = "DESC") Sort.Direction sortDirection) {

        return ResponseEntity.ok(applicationService.getApplications(
                jobId, stageId, search, page, size, sortBy, sortDirection));
    }

    @GetMapping("/{applicationId}")
    public ResponseEntity<ApplicationDetailResponse> getApplicationDetails(
            @PathVariable @Positive Long applicationId) {
        return ResponseEntity.ok(applicationService.getApplicationDetails(applicationId));
    }

    @PatchMapping("/{applicationId}/stage")
    public ResponseEntity<ApplicationDetailResponse> updateStage(
            @PathVariable @Positive Long applicationId,
            @Valid @RequestBody ApplicationStageUpdateRequest request) {
        return ResponseEntity.ok(applicationService.updateStage(applicationId, request));
    }
}
