package com.loagma.hire.application;

import com.loagma.hire.job.Job;
import com.loagma.hire.job.JobStage;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinColumns;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

// One submitted application for one job. A person may submit multiple applications
@Entity
@Table(name = "applications", uniqueConstraints = @UniqueConstraint(
        name = "uq_applications_id_job_id", columnNames = {"id", "job_id"}))
@Getter
@Setter
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "job_id", nullable = false)
    private Job job;


    // The scalar property owns current_stage_id. This association is read-only
    // on both join columns because job_id is already written by the Job
    // association above. Keeping both JoinColumns read-only also avoids
    // mixing insertable flags inside one composite association.

    @Column(name = "current_stage_id", nullable = false)
    private Long currentStageId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumns({
            @JoinColumn(name = "job_id", referencedColumnName = "job_id", insertable = false, updatable = false),
            @JoinColumn(name = "current_stage_id", referencedColumnName = "id", insertable = false, updatable = false)
    })
    private JobStage currentStage;

    @Column(name = "full_name", nullable = false, length = 150)
    private String fullName;

    @Column(nullable = false, length = 254)
    private String email;

    @Column(nullable = false, length = 30)
    private String phone;

    @Column(name = "current_city", nullable = false, length = 120)
    private String currentCity;

    @Column(name = "years_experience", nullable = false, length = 50)
    private String yearsExperience;

    @Column(name = "linkedin_url", columnDefinition = "TEXT")
    private String linkedinUrl;

    @Column(name = "resume_url", nullable = false, columnDefinition = "TEXT")
    private String resumeUrl;

    @Column(name = "hardest_production_problem", nullable = false, columnDefinition = "TEXT")
    private String hardestProductionProblem;

    @Column(name = "why_hire_me", nullable = false, columnDefinition = "TEXT")
    private String whyHireMe;

    @Column(name = "submitted_at", nullable = false, columnDefinition = "TIMESTAMPTZ")
    private Instant submittedAt;

    @Column(name = "created_at", nullable = false, columnDefinition = "TIMESTAMPTZ")
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false, columnDefinition = "TIMESTAMPTZ")
    private Instant updatedAt;

    @OneToMany(mappedBy = "application", fetch = FetchType.LAZY)
    @OrderBy("displayOrder ASC")
    private List<ApplicationProjectLink> projectLinks = new ArrayList<>();

    @OneToMany(mappedBy = "application", fetch = FetchType.LAZY)
    @OrderBy("createdAt DESC")
    private List<ApplicationNote> notes = new ArrayList<>();

    @OneToMany(mappedBy = "application", fetch = FetchType.LAZY)
    @OrderBy("changedAt DESC")
    private List<ApplicationStageHistory> stageHistory = new ArrayList<>();

    protected Application() { }

    public Application(Job job, JobStage currentStage, String fullName, String email,
                       String phone, String currentCity, String yearsExperience,
                       String linkedinUrl, String resumeUrl,
                       String hardestProductionProblem, String whyHireMe) {
        this.job = job;
        this.currentStage = currentStage;
        this.currentStageId = currentStage.getId();
        this.fullName = fullName;
        this.email = email;
        this.phone = phone;
        this.currentCity = currentCity;
        this.yearsExperience = yearsExperience;
        this.linkedinUrl = linkedinUrl;
        this.resumeUrl = resumeUrl;
        this.hardestProductionProblem = hardestProductionProblem;
        this.whyHireMe = whyHireMe;
    }

    // Called by the application service after validating that the stage belongs to this job
    public void changeStage(JobStage newStage) {
        if (newStage == null) {
            throw new IllegalArgumentException("New stage must not be null");
        }
        if (job == null || newStage.getJob() == null
                || !job.getId().equals(newStage.getJob().getId())) {
            throw new IllegalArgumentException("Stage must belong to the application's job");
        }
        this.currentStage = newStage;
        this.currentStageId = newStage.getId();
    }

    @jakarta.persistence.PrePersist
    protected void onCreate() {
        Instant now = Instant.now();
        if (submittedAt == null) submittedAt = now;
        if (createdAt == null) createdAt = now;
        if (updatedAt == null) updatedAt = now;
    }

    @jakarta.persistence.PreUpdate
    protected void onUpdate() { updatedAt = Instant.now(); }
}
