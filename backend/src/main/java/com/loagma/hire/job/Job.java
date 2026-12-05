package com.loagma.hire.job;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

/** A position for which candidates can submit applications. */
@Entity
@Table(name = "jobs", uniqueConstraints = @UniqueConstraint(
        name = "uq_jobs_slug", columnNames = "slug"))
@Getter
@Setter
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, length = 100)
    private String slug;

    @Column(length = 100)
    private String department;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "is_active", nullable = false)
    private boolean active = true;

    @Column(name = "created_at", nullable = false, columnDefinition = "TIMESTAMPTZ")
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false, columnDefinition = "TIMESTAMPTZ")
    private Instant updatedAt;

    @OneToMany(mappedBy = "job", fetch = FetchType.LAZY)
    @OrderBy("displayOrder ASC")
    private List<JobStage> stages = new ArrayList<>();

    protected Job() { }

    public Job(String title, String slug, String department, String description) {
        this.title = title;
        this.slug = slug;
        this.department = department;
        this.description = description;
        this.active = true;
    }

    @jakarta.persistence.PrePersist
    protected void onCreate() {
        Instant now = Instant.now();
        if (createdAt == null) createdAt = now;
        if (updatedAt == null) updatedAt = now;
    }

    @jakarta.persistence.PreUpdate
    protected void onUpdate() { updatedAt = Instant.now(); }
}
