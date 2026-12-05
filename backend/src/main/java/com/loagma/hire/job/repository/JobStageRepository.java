package com.loagma.hire.job.repository;

import com.loagma.hire.job.JobStage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

/** Persistence operations for job-specific hiring stages. */
public interface JobStageRepository extends JpaRepository<JobStage, Long> {

    List<JobStage> findAllByJob_IdOrderByDisplayOrderAsc(Long jobId);

    Optional<JobStage> findByIdAndJob_Id(Long stageId, Long jobId);

    Optional<JobStage> findFirstByJob_IdAndInitialTrue(Long jobId);

    List<JobStage> findAllByJob_IdAndTerminalTrueOrderByDisplayOrderAsc(Long jobId);

    long countByJob_Id(Long jobId);
}
