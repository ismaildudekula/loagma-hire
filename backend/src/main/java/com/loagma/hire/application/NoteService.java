package com.loagma.hire.application;

import com.loagma.hire.admin.Admin;
import com.loagma.hire.admin.AdminService;
import com.loagma.hire.application.dto.ApplicationNoteCreateRequest;
import com.loagma.hire.application.dto.ApplicationNoteResponse;
import com.loagma.hire.application.repository.ApplicationNoteRepository;
import com.loagma.hire.application.repository.ApplicationRepository;
import com.loagma.hire.common.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/** Creates and lists private hiring-team notes attached to an application. */
@Service
public class NoteService {

    private final ApplicationRepository applicationRepository;
    private final ApplicationNoteRepository noteRepository;
    private final AdminService adminService;
    private final ApplicationMapper applicationMapper;

    public NoteService(ApplicationRepository applicationRepository,
                       ApplicationNoteRepository noteRepository,
                       AdminService adminService,
                       ApplicationMapper applicationMapper) {
        this.applicationRepository = applicationRepository;
        this.noteRepository = noteRepository;
        this.adminService = adminService;
        this.applicationMapper = applicationMapper;
    }

    @Transactional
    public ApplicationNoteResponse addNote(Long applicationId,
                                           ApplicationNoteCreateRequest request) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Application not found: " + applicationId));
        Admin admin = adminService.getDemoAdmin();

        ApplicationNote note = new ApplicationNote(
                application, admin, request.content().trim());
        return applicationMapper.toNoteResponse(noteRepository.save(note));
    }

    @Transactional(readOnly = true)
    public List<ApplicationNoteResponse> getNotes(Long applicationId) {
        if (!applicationRepository.existsById(applicationId)) {
            throw new ResourceNotFoundException("Application not found: " + applicationId);
        }
        return noteRepository.findAllByApplication_IdOrderByCreatedAtDesc(applicationId)
                .stream()
                .map(applicationMapper::toNoteResponse)
                .toList();
    }
}
