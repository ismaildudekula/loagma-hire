package com.loagma.hire.application;

import com.loagma.hire.admin.Admin;
import com.loagma.hire.admin.AdminService;
import com.loagma.hire.application.dto.ApplicationCreateRequest;
import com.loagma.hire.application.dto.ApplicationCreatedResponse;
import com.loagma.hire.application.dto.ApplicationDetailResponse;
import com.loagma.hire.application.dto.ApplicationListItemResponse;
import com.loagma.hire.application.dto.ApplicationStageUpdateRequest;
import com.loagma.hire.application.repository.ApplicationProjectLinkRepository;
import com.loagma.hire.application.repository.ApplicationRepository;
import com.loagma.hire.common.dto.PageResponse;
import com.loagma.hire.common.exception.BusinessRuleException;
import com.loagma.hire.common.exception.InvalidRequestException;
import com.loagma.hire.common.exception.ResourceNotFoundException;
import com.loagma.hire.job.Job;
import com.loagma.hire.job.JobStage;
import com.loagma.hire.job.repository.JobRepository;
import com.loagma.hire.job.repository.JobStageRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;
import java.util.Set;

/** Core application ingestion, inbox, profile, and stage-transition use cases. */
@Service
public class ApplicationService {

    private static final int MAX_PAGE_SIZE = 100;
    private static final Set<String> ALLOWED_SORT_FIELDS =
            Set.of("submittedAt", "fullName", "currentCity", "yearsExperience");

    private final JobRepository jobRepository;
    private final JobStageRepository jobStageRepository;
    private final ApplicationRepository applicationRepository;
    private final ApplicationProjectLinkRepository projectLinkRepository;
    private final AdminService adminService;
    private final HistoryService historyService;
    private final ApplicationMapper applicationMapper;

    public ApplicationService(JobRepository jobRepository,
                              JobStageRepository jobStageRepository,
                              ApplicationRepository applicationRepository,
                              ApplicationProjectLinkRepository projectLinkRepository,
                              AdminService adminService,
                              HistoryService historyService,
                              ApplicationMapper applicationMapper) {
        this.jobRepository = jobRepository;
        this.jobStageRepository = jobStageRepository;
        this.applicationRepository = applicationRepository;
        this.projectLinkRepository = projectLinkRepository;
        this.adminService = adminService;
        this.historyService = historyService;
        this.applicationMapper = applicationMapper;
    }

    /**
     * Creates the application, project links, and initial audit event atomically.
     * No email uniqueness check is performed: one person may apply to multiple jobs.
     */
    @Transactional
    public ApplicationCreatedResponse createApplication(ApplicationCreateRequest request) {
        Job job = jobRepository.findById(request.jobId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Job not found: " + request.jobId()));
        if (!job.isActive()) {
            throw new BusinessRuleException("Applications are not being accepted for this job");
        }

        JobStage initialStage = jobStageRepository
                .findFirstByJob_IdAndInitialTrue(job.getId())
                .orElseThrow(() -> new BusinessRuleException(
                        "The selected job does not have an initial hiring stage configured"));

        Application application = new Application(
                job,
                initialStage,
                request.fullName().trim(),
                request.email().trim().toLowerCase(Locale.ROOT),
                request.phone().trim(),
                request.currentCity().trim(),
                request.yearsExperience().trim(),
                normalizeOptional(request.linkedinUrl()),
                request.resumeUrl().trim(),
                request.hardestProductionProblem().trim(),
                request.whyHireMe().trim()
        );

        Application savedApplication = applicationRepository.save(application);

        // Use a stable sequential order and ignore duplicate URLs from the same submission.
        List<ApplicationProjectLink> orderedLinks = new java.util.ArrayList<>();
        int displayOrder = 0;
        for (String url : request.projectLinks()) {
            String normalizedUrl = url.trim();
            if (normalizedUrl.isEmpty() || orderedLinks.stream()
                    .anyMatch(link -> link.getUrl().equals(normalizedUrl))) {
                continue;
            }
            orderedLinks.add(new ApplicationProjectLink(
                    savedApplication, normalizedUrl, displayOrder++));
        }
        if (orderedLinks.isEmpty()) {
            throw new BusinessRuleException("At least one project link is required");
        }
        projectLinkRepository.saveAll(orderedLinks);

        // Initial system event intentionally has null from-stage and null admin per V1.
        historyService.recordInitialStage(savedApplication, initialStage);

        return applicationMapper.toCreatedResponse(savedApplication);
    }

    @Transactional(readOnly = true)
    public PageResponse<ApplicationListItemResponse> getApplications(
            Long jobId,
            Long stageId,
            String searchTerm,
            int page,
            int size,
            String sortBy,
            Sort.Direction sortDirection) {

        if (page < 0) {
            throw new InvalidRequestException("Page index must be zero or greater");
        }
        if (size < 1 || size > MAX_PAGE_SIZE) {
            throw new InvalidRequestException("Page size must be between 1 and " + MAX_PAGE_SIZE);
        }

        String sortField = (sortBy == null || sortBy.isBlank()) ? "submittedAt" : sortBy;
        if (!ALLOWED_SORT_FIELDS.contains(sortField)) {
            throw new InvalidRequestException("Unsupported application sort field: " + sortField);
        }
        Sort.Direction direction = sortDirection == null ? Sort.Direction.DESC : sortDirection;
        String normalizedSearch = (searchTerm == null || searchTerm.isBlank())
                ? null : searchTerm.trim();

        Page<Application> applications = applicationRepository.searchInbox(
                jobId,
                stageId,
                normalizedSearch,
                PageRequest.of(page, size, Sort.by(direction, sortField))
        );

        Page<ApplicationListItemResponse> responsePage = applications.map(application -> {
            int linkCount = Math.toIntExact(
                    projectLinkRepository.countByApplication_Id(application.getId()));
            return applicationMapper.toListItemResponse(application, linkCount);
        });
        return PageResponse.from(responsePage);
    }

    @Transactional(readOnly = true)
    public ApplicationDetailResponse getApplicationDetails(Long applicationId) {
        Application application = applicationRepository.findWithDetailsById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Application not found: " + applicationId));
        return applicationMapper.toDetailResponse(application);
    }

    /**
     * Locks the application row, validates same-job stage ownership, changes the
     * current stage, and appends the audit event in one transaction.
     */
    @Transactional
    public ApplicationDetailResponse updateStage(Long applicationId,
                                                  ApplicationStageUpdateRequest request) {
        Application application = applicationRepository.findByIdForUpdate(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Application not found: " + applicationId));

        Long jobId = application.getJob().getId();
        JobStage currentStage = jobStageRepository
                .findByIdAndJob_Id(application.getCurrentStageId(), jobId)
                .orElseThrow(() -> new BusinessRuleException(
                        "Application has an invalid current hiring stage"));

        JobStage targetStage = jobStageRepository
                .findByIdAndJob_Id(request.stageId(), jobId)
                .orElseThrow(() -> new BusinessRuleException(
                        "The requested stage does not belong to this application's job"));

        // Repeating the current stage is an idempotent no-op and adds no audit row.
        if (currentStage.getId().equals(targetStage.getId())) {
            return getApplicationDetails(applicationId);
        }
        if (currentStage.isTerminal()) {
            throw new BusinessRuleException(
                    "An application in a terminal stage cannot be moved to another stage");
        }

        Admin admin = adminService.getDemoAdmin();
        application.changeStage(targetStage);
        historyService.recordTransition(application, currentStage, targetStage, admin);

        // Reload the associations needed by the detail DTO within this transaction.
        Application updated = applicationRepository.findWithDetailsById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Application not found after stage update: " + applicationId));
        return applicationMapper.toDetailResponse(updated);
    }

    private String normalizeOptional(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
