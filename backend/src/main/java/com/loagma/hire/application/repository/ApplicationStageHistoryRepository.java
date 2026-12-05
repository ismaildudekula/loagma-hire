package com.loagma.hire.application.repository;

import com.loagma.hire.application.ApplicationStageHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

/** Persistence operations for the append-only application stage audit trail. */
public interface ApplicationStageHistoryRepository extends JpaRepository<ApplicationStageHistory, Long> {

    List<ApplicationStageHistory> findAllByApplication_IdOrderByChangedAtDesc(Long applicationId);

    Optional<ApplicationStageHistory> findFirstByApplication_IdOrderByChangedAtDesc(Long applicationId);

    List<ApplicationStageHistory> findTop20ByOrderByChangedAtDesc();
}
