# Loagma Hire assumptions and scope

This document distinguishes the written brief, the supplied live-form screenshot, and behavior verified in the implementation.

## Observed from the assignment

The written take-home brief describes a public application form with name, email, phone, resume file, optional cover letter, and the job applied for. It asks for an internal hiring workspace where a team can review applications and move candidates through stages.

The brief is not evidence of a direct integration with Loagma's existing PHP application portal.

## Observed from the supplied live-form screenshot

A supplied screenshot of the then-observed live application form showed current city, years of experience, optional LinkedIn, a Google Drive resume URL, project/app links, hardest production problem fixed, and why the candidate should be hired.

The written brief and screenshot are not identical. The fixed implementation model follows the supplied screenshot as an observed form snapshot, not a claimed direct inspection of the PHP backend.

## Implementation decisions

### Application intake

- Application intake is a standalone `POST /api/applications` endpoint; there is no direct PHP portal integration.
- Each submission creates one application row. There is no separate candidate entity.
- Required fields are `jobId`, `fullName`, `email`, `phone`, `currentCity`, `yearsExperience`, `resumeUrl`, `projectLinks`, `hardestProductionProblem`, and `whyHireMe`.
- `linkedinUrl` is optional.
- LinkedIn, resume, and project URLs must use HTTP(S). Resume content is represented as a URL and no resume bytes are uploaded or stored.
- `projectLinks` requires 1–20 entries. Values are trimmed, duplicate URLs within a submission are ignored, and links are stored as separate ordered rows.
- Email is trimmed and lowercased. It is not unique; the same person may submit multiple applications.
- Applications are accepted only for active jobs and are assigned the job's initial stage.

### Jobs and pipelines

- Every application belongs to one job.
- Stages are job-specific and have a key, name, display order, initial flag, and terminal flag.
- V2 seeds three jobs with distinct pipelines.
- Composite foreign keys prevent application and history stage references from using another job's stages.
- Initial assignment creates a history row with null prior-stage and null acting admin.
- Arbitrary same-job stage jumps are allowed; sequential `display_order` progression is not enforced.
- A terminal source stage cannot be left. Repeating the current stage is an idempotent no-op without history.
- Application stage update and history insert share one transaction.

### Collaboration and history

- Notes are private hiring-team records and are not applicant-facing.
- Notes and stage changes are attributed to seeded `Demo Admin` (`demo-admin@loagma.example`).
- Authentication and authorization are out of scope. The demo admin is not a login.
- Stage history is append-only in the service implementation.

### Data and storage

- PostgreSQL is the persistence system and Flyway owns schema changes.
- Hibernate validates rather than creates or updates the schema.
- V1 creates tables/constraints, V2 seeds jobs/stages/admin, and V3 seeds 60 fictional applications, project links, history, and selected notes.
- Timestamps use `TIMESTAMPTZ`; the frontend formats timestamps for browser-local display.
- Inbox search is case-insensitive across full name and email. Job/stage filters and search are optional.
- Inbox sorting supports `submittedAt`, `fullName`, `currentCity`, and `yearsExperience`; pagination is zero-based and page size is 1–100.
- The dashboard requires a job ID and does not aggregate all jobs.

## Out of scope

- No direct PHP portal integration
- No resume file upload or binary storage
- No login, authentication, or authorization
- No real email delivery or notifications
- No deployment or public hosting
- No applicant-facing portal
- No job creation/editing API or UI
- No interview scheduling
- No claim that seed applicants or jobs are real
- No automated test suite; build verification skips tests
