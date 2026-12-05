-- Loagma Hire - initial reference data
-- Flyway migration: V2__seed_jobs_stages_and_admin.sql
--
-- Seeds:
--   * The known Founding Engineer position
--   * Two clearly marked demonstration positions to showcase job-specific pipelines
--   * One demo admin identity for note/history attribution
--
-- The Backend Engineer and Sales Associate jobs are illustrative demo data,
-- not claims about Loagma's currently advertised vacancies.

-- -----------------------------------------------------------------------------
-- 1. Jobs
-- -----------------------------------------------------------------------------
INSERT INTO jobs (title, slug, department, description, is_active)
VALUES
    (
        'Founding Engineer',
        'founding-engineer',
        'Engineering',
        'Loagma Founding Engineer position represented by the live application form.',
        TRUE
    ),
    (
        'Backend Engineer (Demo)',
        'backend-engineer-demo',
        'Engineering',
        'Demonstration-only position used to show that different jobs can have different hiring pipelines.',
        TRUE
    ),
    (
        'Sales Associate (Demo)',
        'sales-associate-demo',
        'Sales',
        'Demonstration-only position used to show a non-engineering hiring pipeline.',
        TRUE
    );

-- -----------------------------------------------------------------------------
-- 2. Job-specific hiring stages
-- -----------------------------------------------------------------------------
INSERT INTO job_stages (
    job_id,
    stage_key,
    name,
    display_order,
    is_initial,
    is_terminal
)
SELECT
    j.id,
    s.stage_key,
    s.name,
    s.display_order,
    s.is_initial,
    s.is_terminal
FROM jobs j
JOIN (
    VALUES
        -- Founding Engineer pipeline
        ('founding-engineer', 'applied', 'Applied', 1, TRUE, FALSE),
        ('founding-engineer', 'initial_review', 'Initial Review', 2, FALSE, FALSE),
        ('founding-engineer', 'technical_call', 'Technical Call', 3, FALSE, FALSE),
        ('founding-engineer', 'practical_task', 'Practical Task', 4, FALSE, FALSE),
        ('founding-engineer', 'final_decision', 'Final Decision', 5, FALSE, FALSE),
        ('founding-engineer', 'hired', 'Hired', 6, FALSE, TRUE),
        ('founding-engineer', 'rejected', 'Rejected', 7, FALSE, TRUE),

        -- Backend Engineer demo pipeline
        ('backend-engineer-demo', 'applied', 'Applied', 1, TRUE, FALSE),
        ('backend-engineer-demo', 'resume_screening', 'Resume Screening', 2, FALSE, FALSE),
        ('backend-engineer-demo', 'technical_interview', 'Technical Interview', 3, FALSE, FALSE),
        ('backend-engineer-demo', 'practical_task', 'Practical Task', 4, FALSE, FALSE),
        ('backend-engineer-demo', 'final_interview', 'Final Interview', 5, FALSE, FALSE),
        ('backend-engineer-demo', 'hired', 'Hired', 6, FALSE, TRUE),
        ('backend-engineer-demo', 'rejected', 'Rejected', 7, FALSE, TRUE),

        -- Sales Associate demo pipeline
        ('sales-associate-demo', 'applied', 'Applied', 1, TRUE, FALSE),
        ('sales-associate-demo', 'initial_review', 'Initial Review', 2, FALSE, FALSE),
        ('sales-associate-demo', 'sales_interview', 'Sales Interview', 3, FALSE, FALSE),
        ('sales-associate-demo', 'role_play_assessment', 'Role-play Assessment', 4, FALSE, FALSE),
        ('sales-associate-demo', 'final_interview', 'Final Interview', 5, FALSE, FALSE),
        ('sales-associate-demo', 'hired', 'Hired', 6, FALSE, TRUE),
        ('sales-associate-demo', 'rejected', 'Rejected', 7, FALSE, TRUE)
) AS s(job_slug, stage_key, name, display_order, is_initial, is_terminal)
    ON j.slug = s.job_slug;

-- -----------------------------------------------------------------------------
-- 3. Demo administrator
-- -----------------------------------------------------------------------------
-- Reserved example domain: this is a local demo identity, not a real Loagma user.
INSERT INTO admins (name, email)
VALUES ('Demo Admin', 'demo-admin@loagma.example');

-- -----------------------------------------------------------------------------
-- 4. Sanity checks
-- -----------------------------------------------------------------------------
-- Fail the migration if any seeded job is missing an initial stage.
DO $$
BEGIN
    IF EXISTS (
        SELECT 1
        FROM jobs j
        LEFT JOIN job_stages js
            ON js.job_id = j.id
           AND js.is_initial = TRUE
        WHERE j.slug IN (
            'founding-engineer',
            'backend-engineer-demo',
            'sales-associate-demo'
        )
        GROUP BY j.id
        HAVING COUNT(js.id) <> 1
    ) THEN
        RAISE EXCEPTION 'Each seeded job must have exactly one initial stage';
    END IF;
END;
$$;
