package com.loagma.hire.job;

import com.loagma.hire.job.dto.JobResponse;
import com.loagma.hire.job.dto.JobStageResponse;
import com.loagma.hire.job.dto.JobSummaryResponse;
import jakarta.validation.constraints.Positive;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** Read-only endpoints for active job positions and their hiring pipelines. */
@RestController
@RequestMapping("/api/jobs")
@Validated
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @GetMapping
    public ResponseEntity<List<JobSummaryResponse>> getActiveJobs() {
        return ResponseEntity.ok(jobService.getActiveJobs());
    }

    @GetMapping("/{jobId}")
    public ResponseEntity<JobResponse> getJob(@PathVariable @Positive Long jobId) {
        return ResponseEntity.ok(jobService.getJob(jobId));
    }

    @GetMapping("/{jobId}/stages")
    public ResponseEntity<List<JobStageResponse>> getJobStages(
            @PathVariable @Positive Long jobId) {
        return ResponseEntity.ok(jobService.getJobStages(jobId));
    }
}
