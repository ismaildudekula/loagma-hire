package com.loagma.hire.application;

import com.loagma.hire.admin.Admin;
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
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;

// Append-only record of an application's initial stage or a subsequent stage transition
@Entity
@Table(name = "application_stage_history")
@Getter
@Setter
public class ApplicationStageHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // This association owns application_id and job_id, matching the composite FK in V1
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumns({
            @JoinColumn(name = "application_id", referencedColumnName = "id", nullable = false),
            @JoinColumn(name = "job_id", referencedColumnName = "job_id", nullable = false)
    })
    private Application application;


    // The scalar ID properties below write from_stage_id and to_stage_id.
    // These associations are read-only on both join columns: job_id is owned
    // by the Application association above, and the stage IDs are owned by
    // their scalar properties
    @Column(name = "from_stage_id")
    private Long fromStageId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumns({
            @JoinColumn(name = "job_id", referencedColumnName = "job_id", insertable = false, updatable = false),
            @JoinColumn(name = "from_stage_id", referencedColumnName = "id", insertable = false, updatable = false)
    })
    private JobStage fromStage;

    @Column(name = "to_stage_id", nullable = false)
    private Long toStageId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumns({
            @JoinColumn(name = "job_id", referencedColumnName = "job_id", insertable = false, updatable = false),
            @JoinColumn(name = "to_stage_id", referencedColumnName = "id", insertable = false, updatable = false)
    })
    private JobStage toStage;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "changed_by_admin_id")
    private Admin changedByAdmin;

    @Column(name = "changed_at", nullable = false, columnDefinition = "TIMESTAMPTZ")
    private Instant changedAt;

    protected ApplicationStageHistory() { }

    public ApplicationStageHistory(Application application, JobStage fromStage,
                                    JobStage toStage, Admin changedByAdmin) {
        this.application = application;
        this.fromStage = fromStage;
        this.fromStageId = fromStage != null ? fromStage.getId() : null;
        this.toStage = toStage;
        this.toStageId = toStage != null ? toStage.getId() : null;
        this.changedByAdmin = changedByAdmin;
    }

    @jakarta.persistence.PrePersist
    protected void onCreate() {
        if (changedAt == null) changedAt = Instant.now();
    }
}
