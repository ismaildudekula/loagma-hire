package com.loagma.hire.application.repository;

import com.loagma.hire.application.Application;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

/** Persistence operations for candidate applications. */
public interface ApplicationRepository extends JpaRepository<Application, Long> {

    /**
     * Search the inbox. A null jobId, stageId, or searchTerm means that filter
     * is not applied. Search matches candidate name or email (case-insensitive).
     * The to-one associations are fetched to avoid per-row lookups when the
     * service maps results to inbox DTOs.
     */
    @EntityGraph(attributePaths = {"job", "currentStage"})
    @Query("""
            select a
            from Application a
            where (:jobId is null or a.job.id = :jobId)
              and (:stageId is null or a.currentStageId = :stageId)
              and (
                    :searchTerm is null
                    or :searchTerm = ''
                    or lower(a.fullName) like lower(concat('%', :searchTerm, '%'))
                    or lower(a.email) like lower(concat('%', :searchTerm, '%'))
              )
            """)
    Page<Application> searchInbox(
            @Param("jobId") Long jobId,
            @Param("stageId") Long stageId,
            @Param("searchTerm") String searchTerm,
            Pageable pageable
    );

    /** Loads profile associations in one query for a single application. */
    @EntityGraph(attributePaths = {"job", "currentStage", "projectLinks"})
    Optional<Application> findWithDetailsById(Long id);

    /** Recent applications across all jobs. */
    @EntityGraph(attributePaths = {"job", "currentStage"})
    List<Application> findTop10ByOrderBySubmittedAtDesc();

    /** Recent applications for a job-scoped dashboard. */
    @EntityGraph(attributePaths = {"job", "currentStage"})
    List<Application> findTop10ByJob_IdOrderBySubmittedAtDesc(Long jobId);

    long countByJob_Id(Long jobId);

    long countByCurrentStageId(Long currentStageId);

    /** Number of applications currently in a non-terminal stage for one job. */
    @Query("""
            select count(a)
            from Application a
            where a.job.id = :jobId
              and a.currentStage.terminal = false
            """)
    long countUnderReviewByJobId(@Param("jobId") Long jobId);

    /**
     * Locks an application row while a service performs a stage transition.
     * Call this inside a @Transactional service method, then update the stage
     * and insert its history record in that same transaction.
     */
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select a from Application a where a.id = :applicationId")
    Optional<Application> findByIdForUpdate(@Param("applicationId") Long applicationId);
}
