package com.loagma.hire.application;

import com.loagma.hire.application.dto.ApplicationStageHistoryResponse;
import jakarta.validation.constraints.Positive;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** Read-only endpoint for an application's stage-change timeline. */
@RestController
@RequestMapping("/api/applications/{applicationId}/history")
@Validated
public class HistoryController {

    private final HistoryService historyService;

    public HistoryController(HistoryService historyService) {
        this.historyService = historyService;
    }

    @GetMapping
    public ResponseEntity<List<ApplicationStageHistoryResponse>> getHistory(
            @PathVariable @Positive Long applicationId) {
        return ResponseEntity.ok(historyService.getApplicationHistory(applicationId));
    }
}
