package com.loagma.hire.application;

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

/** A single portfolio, repository, product, or project URL supplied by an applicant. */
@Entity
@Table(name = "application_project_links", uniqueConstraints = @UniqueConstraint(
        name = "uq_project_links_application_order",
        columnNames = {"application_id", "display_order"}))
@Getter
@Setter
public class ApplicationProjectLink {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "application_id", nullable = false)
    private Application application;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String url;

    @Column(name = "display_order", nullable = false)
    private int displayOrder;

    @Column(name = "created_at", nullable = false, columnDefinition = "TIMESTAMPTZ")
    private Instant createdAt;

    protected ApplicationProjectLink() { }

    public ApplicationProjectLink(Application application, String url, int displayOrder) {
        this.application = application;
        this.url = url;
        this.displayOrder = displayOrder;
    }

    @jakarta.persistence.PrePersist
    protected void onCreate() {
        if (createdAt == null) createdAt = Instant.now();
    }
}
