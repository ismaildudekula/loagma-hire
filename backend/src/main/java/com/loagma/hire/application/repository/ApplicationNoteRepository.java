package com.loagma.hire.application.repository;

import com.loagma.hire.application.ApplicationNote;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/** Persistence operations for private hiring-team notes. */
public interface ApplicationNoteRepository extends JpaRepository<ApplicationNote, Long> {

    List<ApplicationNote> findAllByApplication_IdOrderByCreatedAtDesc(Long applicationId);
}
