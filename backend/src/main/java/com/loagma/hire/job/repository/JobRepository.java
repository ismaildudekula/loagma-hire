package com.loagma.hire.job.repository;

import com.loagma.hire.job.Job;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

/** Persistence operations for job positions. */
public interface JobRepository extends JpaRepository<Job, Long> {

    Optional<Job> findBySlug(String slug);

    boolean existsBySlug(String slug);

    /** Loads stages with each active job for the job-management screen. */
    @EntityGraph(attributePaths = "stages")
    List<Job> findAllByActiveTrueOrderByTitleAsc();

    /** Loads the selected job and its ordered stages for its detail screen. */
    @EntityGraph(attributePaths = "stages")
    Optional<Job> findWithStagesById(Long id);
}
