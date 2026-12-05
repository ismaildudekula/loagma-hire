package com.loagma.hire.application.repository;

import com.loagma.hire.application.ApplicationProjectLink;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/** Persistence operations for applicant-supplied portfolio/project links. */
public interface ApplicationProjectLinkRepository extends JpaRepository<ApplicationProjectLink, Long> {

    List<ApplicationProjectLink> findAllByApplication_IdOrderByDisplayOrderAsc(Long applicationId);

    long countByApplication_Id(Long applicationId);
}
