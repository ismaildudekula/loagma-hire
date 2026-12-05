package com.loagma.hire.job;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;

// A hiring stage configured for one specific job
@Entity
@Table(name = "job_stages", uniqueConstraints = {
        @UniqueConstraint(name = "uq_job_stages_job_stage_key", columnNames = {"job_id", "stage_key"}),
        @UniqueConstraint(name = "uq_job_stages_job_display_order", columnNames = {"job_id", "display_order"}),
        @UniqueConstraint(name = "uq_job_stages_job_id_id", columnNames = {"job_id", "id"})
})

@Getter
@Setter
public class JobStage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "job_id", nullable = false)
    private Job job;

    @Column(name = "stage_key", nullable = false, length = 60)
    private String stageKey;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(name = "display_order", nullable = false)
    private int displayOrder;

    @Column(name = "is_initial", nullable = false)
    private boolean initial;

    @Column(name = "is_terminal", nullable = false)
    private boolean terminal;

    @Column(name = "created_at", nullable = false, columnDefinition = "TIMESTAMPTZ")
    private Instant createdAt;

    protected JobStage() { }

    public JobStage(Job job, String stageKey, String name, int displayOrder,
                    boolean initial, boolean terminal) {
        this.job = job;
        this.stageKey = stageKey;
        this.name = name;
        this.displayOrder = displayOrder;
        this.initial = initial;
        this.terminal = terminal;
    }

    @jakarta.persistence.PrePersist
    protected void onCreate() {
        if (createdAt == null) createdAt = Instant.now();
    }
}
