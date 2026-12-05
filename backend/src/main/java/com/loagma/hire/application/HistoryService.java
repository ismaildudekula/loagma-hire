package com.loagma.hire.application;

import com.loagma.hire.admin.Admin;
import com.loagma.hire.application.dto.ApplicationStageHistoryResponse;
import com.loagma.hire.application.repository.ApplicationRepository;
import com.loagma.hire.application.repository.ApplicationStageHistoryRepository;
import com.loagma.hire.common.exception.ResourceNotFoundException;
import com.loagma.hire.job.JobStage;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/** Writes append-only stage events and reads an application's audit timeline. */
@Service
public class HistoryService {

    private final ApplicationRepository applicationRepository;
    private final ApplicationStageHistoryRepository historyRepository;
    private final ApplicationMapper applicationMapper;

    public HistoryService(ApplicationRepository applicationRepository,
                          ApplicationStageHistoryRepository historyRepository,
                          ApplicationMapper applicationMapper) {
        this.applicationRepository = applicationRepository;
        this.historyRepository = historyRepository;
        this.applicationMapper = applicationMapper;
    }

    /** Must participate in the outer application-submission transaction. */
    @Transactional(propagation = Propagation.MANDATORY)
    public void recordInitialStage(Application application, JobStage initialStage) {
        historyRepository.save(new ApplicationStageHistory(
                application, null, initialStage, null));
    }

    /** Must participate in the outer stage-transition transaction. */
    @Transactional(propagation = Propagation.MANDATORY)
    public void recordTransition(Application application,
                                 JobStage fromStage,
                                 JobStage toStage,
                                 Admin changedBy) {
        historyRepository.save(new ApplicationStageHistory(
                application, fromStage, toStage, changedBy));
    }

    @Transactional(readOnly = true)
    public List<ApplicationStageHistoryResponse> getApplicationHistory(Long applicationId) {
        ensureApplicationExists(applicationId);
        return historyRepository
                .findAllByApplication_IdOrderByChangedAtDesc(applicationId)
                .stream()
                .map(applicationMapper::toHistoryResponse)
                .toList();
    }

    private void ensureApplicationExists(Long applicationId) {
        if (!applicationRepository.existsById(applicationId)) {
            throw new ResourceNotFoundException("Application not found: " + applicationId);
        }
    }
}
