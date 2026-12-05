package com.loagma.hire.application;

import com.loagma.hire.application.dto.ApplicationNoteCreateRequest;
import com.loagma.hire.application.dto.ApplicationNoteResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** Endpoints for private hiring-team notes attached to an application. */
@RestController
@RequestMapping("/api/applications/{applicationId}/notes")
@Validated
public class NoteController {

    private final NoteService noteService;

    public NoteController(NoteService noteService) {
        this.noteService = noteService;
    }

    @GetMapping
    public ResponseEntity<List<ApplicationNoteResponse>> getNotes(
            @PathVariable @Positive Long applicationId) {
        return ResponseEntity.ok(noteService.getNotes(applicationId));
    }

    @PostMapping
    public ResponseEntity<ApplicationNoteResponse> addNote(
            @PathVariable @Positive Long applicationId,
            @Valid @RequestBody ApplicationNoteCreateRequest request) {
        ApplicationNoteResponse response = noteService.addNote(applicationId, request);
        return ResponseEntity.status(201).body(response);
    }
}
