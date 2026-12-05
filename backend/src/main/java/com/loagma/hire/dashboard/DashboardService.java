package com.loagma.hire.dashboard;

import com.loagma.hire.application.Application;
import com.loagma.hire.application.ApplicationMapper;
import com.loagma.hire.application.dto.ApplicationListItemResponse;
import com.loagma.hire.application.repository.ApplicationProjectLinkRepository;
import com.loagma.hire.application.repository.ApplicationRepository;
import com.loagma.hire.common.exception.ResourceNotFoundException;
import com.loagma.hire.dashboard.dto.DashboardSummaryResponse;
import com.loagma.hire.dashboard.dto.StageApplicationCountResponse;
import com.loagma.hire.job.Job;
import com.loagma.hire.job.JobStage;
import com.loagma.hire.job.repository.JobRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/** Builds job-scoped hiring metrics from live database records. */
@Service
@Transactional(readOnly = true)
public class DashboardService {

    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final ApplicationProjectLinkRepository projectLinkRepository;
    private final ApplicationMapper applicationMapper;

    public DashboardService(JobRepository jobRepository,
                            ApplicationRepository applicationRepository,
                            ApplicationProjectLinkRepository projectLinkRepository,
                            ApplicationMapper applicationMapper) {
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
        this.projectLinkRepository = projectLinkRepository;
        this.applicationMapper = applicationMapper;
    }

    /** Returns metrics for one job because each job has its own stage pipeline. */
    public DashboardSummaryResponse getSummary(Long jobId) {
        Job job = jobRepository.findWithStagesById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found: " + jobId));

        long total = applicationRepository.countByJob_Id(jobId);
        long underReview = applicationRepository.countUnderReviewByJobId(jobId);

        List<StageApplicationCountResponse> stageCounts = job.getStages().stream()
                .map(stage -> toStageCount(stage,
                        applicationRepository.countByCurrentStageId(stage.getId())))
                .toList();

        long hired = stageCounts.stream()
                .filter(stage -> "hired".equals(stage.stageKey()))
                .mapToLong(StageApplicationCountResponse::applicationCount)
                .sum();
        long rejected = stageCounts.stream()
                .filter(stage -> "rejected".equals(stage.stageKey()))
                .mapToLong(StageApplicationCountResponse::applicationCount)
                .sum();

        List<ApplicationListItemResponse> recent =
                applicationRepository.findTop10ByJob_IdOrderBySubmittedAtDesc(jobId).stream()
                        .map(this::toRecentApplication)
                        .toList();

        return new DashboardSummaryResponse(
                total, underReview, hired, rejected, stageCounts, recent);
    }

    private StageApplicationCountResponse toStageCount(JobStage stage, long count) {
        return new StageApplicationCountResponse(
                stage.getId(),
                stage.getStageKey(),
                stage.getName(),
                stage.getDisplayOrder(),
                stage.isTerminal(),
                count
        );
    }

    private ApplicationListItemResponse toRecentApplication(Application application) {
        int linkCount = Math.toIntExact(
                projectLinkRepository.countByApplication_Id(application.getId()));
        return applicationMapper.toListItemResponse(application, linkCount);
    }
}
