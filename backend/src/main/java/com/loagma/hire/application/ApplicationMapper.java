package com.loagma.hire.application;

import com.loagma.hire.admin.Admin;
import com.loagma.hire.admin.dto.AdminSummaryResponse;
import com.loagma.hire.application.dto.ApplicationCreatedResponse;
import com.loagma.hire.application.dto.ApplicationDetailResponse;
import com.loagma.hire.application.dto.ApplicationListItemResponse;
import com.loagma.hire.application.dto.ApplicationNoteResponse;
import com.loagma.hire.application.dto.ApplicationProjectLinkResponse;
import com.loagma.hire.application.dto.ApplicationStageHistoryResponse;
import com.loagma.hire.job.JobMapper;
import org.springframework.stereotype.Component;

import java.util.List;

/** Maps application, note, link, and history entities to API DTOs. */
@Component
public class ApplicationMapper {

    private final JobMapper jobMapper;

    public ApplicationMapper(JobMapper jobMapper) {
        this.jobMapper = jobMapper;
    }

    public ApplicationCreatedResponse toCreatedResponse(Application application) {
        return new ApplicationCreatedResponse(
                application.getId(),
                application.getJob().getId(),
                application.getFullName(),
                application.getEmail(),
                jobMapper.toStageResponse(application.getCurrentStage()),
                application.getSubmittedAt()
        );
    }

    public ApplicationListItemResponse toListItemResponse(Application application,
                                                           int projectLinkCount) {
        return new ApplicationListItemResponse(
                application.getId(),
                application.getFullName(),
                application.getEmail(),
                application.getPhone(),
                application.getCurrentCity(),
                application.getYearsExperience(),
                jobMapper.toSummaryResponse(application.getJob()),
                jobMapper.toStageResponse(application.getCurrentStage()),
                projectLinkCount,
                application.getSubmittedAt()
        );
    }

    public ApplicationDetailResponse toDetailResponse(Application application) {
        List<ApplicationProjectLinkResponse> links = application.getProjectLinks().stream()
                .map(this::toProjectLinkResponse)
                .toList();

        return new ApplicationDetailResponse(
                application.getId(),
                jobMapper.toSummaryResponse(application.getJob()),
                jobMapper.toStageResponse(application.getCurrentStage()),
                application.getFullName(),
                application.getEmail(),
                application.getPhone(),
                application.getCurrentCity(),
                application.getYearsExperience(),
                application.getLinkedinUrl(),
                application.getResumeUrl(),
                application.getHardestProductionProblem(),
                application.getWhyHireMe(),
                links,
                application.getSubmittedAt(),
                application.getCreatedAt(),
                application.getUpdatedAt()
        );
    }

    public ApplicationProjectLinkResponse toProjectLinkResponse(ApplicationProjectLink link) {
        return new ApplicationProjectLinkResponse(
                link.getId(), link.getUrl(), link.getDisplayOrder(), link.getCreatedAt());
    }

    public ApplicationNoteResponse toNoteResponse(ApplicationNote note) {
        return new ApplicationNoteResponse(
                note.getId(),
                note.getContent(),
                toAdminSummary(note.getCreatedByAdmin()),
                note.getCreatedAt()
        );
    }

    public ApplicationStageHistoryResponse toHistoryResponse(ApplicationStageHistory history) {
        return new ApplicationStageHistoryResponse(
                history.getId(),
                history.getFromStage() == null
                        ? null : jobMapper.toStageResponse(history.getFromStage()),
                jobMapper.toStageResponse(history.getToStage()),
                history.getChangedByAdmin() == null
                        ? null : toAdminSummary(history.getChangedByAdmin()),
                history.getChangedAt()
        );
    }

    private AdminSummaryResponse toAdminSummary(Admin admin) {
        return new AdminSummaryResponse(admin.getId(), admin.getName(), admin.getEmail());
    }
}
