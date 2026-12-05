package com.loagma.hire.job;

import com.loagma.hire.common.exception.ResourceNotFoundException;
import com.loagma.hire.job.dto.JobResponse;
import com.loagma.hire.job.dto.JobStageResponse;
import com.loagma.hire.job.dto.JobSummaryResponse;
import com.loagma.hire.job.repository.JobRepository;
import com.loagma.hire.job.repository.JobStageRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/** Read operations for jobs and their job-specific hiring pipelines. */
@Service
@Transactional(readOnly = true)
public class JobService {

    private final JobRepository jobRepository;
    private final JobStageRepository jobStageRepository;
    private final JobMapper jobMapper;

    public JobService(JobRepository jobRepository,
                     JobStageRepository jobStageRepository,
                     JobMapper jobMapper) {
        this.jobRepository = jobRepository;
        this.jobStageRepository = jobStageRepository;
        this.jobMapper = jobMapper;
    }

    public List<JobSummaryResponse> getActiveJobs() {
        return jobRepository.findAllByActiveTrueOrderByTitleAsc().stream()
                .map(jobMapper::toSummaryResponse)
                .toList();
    }

    public JobResponse getJob(Long jobId) {
        Job job = jobRepository.findWithStagesById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found: " + jobId));
        return jobMapper.toResponse(job);
    }

    public List<JobStageResponse> getJobStages(Long jobId) {
        if (!jobRepository.existsById(jobId)) {
            throw new ResourceNotFoundException("Job not found: " + jobId);
        }
        return jobStageRepository.findAllByJob_IdOrderByDisplayOrderAsc(jobId).stream()
                .map(jobMapper::toStageResponse)
                .toList();
    }
}
