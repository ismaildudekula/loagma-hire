# Loagma Hire architecture

## Component overview

Loagma Hire is a modular monolith: Spring Boot exposes the REST API, uses Spring Data JPA for PostgreSQL persistence, and Flyway owns schema creation and seed data. The Next.js frontend uses the App Router and calls the backend over HTTP.

```mermaid
flowchart LR
  Browser["Browser"]
  Next["Next.js App Router"]
  Query["TanStack Query"]
  Axios["Axios API client"]
  Controllers["Spring MVC REST controllers"]
  Services["Application, Job, Dashboard, Admin, and Note services"]
  Repositories["Spring Data JPA repositories"]
  DB[("PostgreSQL")]
  Flyway["Flyway migrations"]

  Browser --> Next
  Next --> Query
  Query --> Axios
  Axios -->|"GET, POST, PATCH /api/*"| Controllers
  Controllers --> Services
  Services --> Repositories
  Repositories --> DB
  Flyway -->|"V1, V2, V3"| DB
```

## Backend layers

The Java packages are organized by domain:

- `application` contains application intake, inbox/detail queries, notes, history, entities, DTOs, services, and repositories.
- `job` contains jobs and job-specific stages.
- `dashboard` contains the job-scoped summary endpoint.
- `admin` contains the fixed demo-admin identity used for attribution.
- `common` contains CORS configuration, DTOs, exceptions, and structured API errors.

Controllers validate HTTP inputs and expose JSON. Services implement business rules and transaction boundaries. Spring Data repositories execute JPA queries and pessimistic locking. `V1` defines the tables and constraints; Hibernate is configured with `ddl-auto=validate`.

## Frontend data flow

The App Router route components compose feature components from `src/components`. TanStack Query hooks in `src/hooks` call typed modules in `src/services`. The modules use one Axios client configured with `NEXT_PUBLIC_API_BASE_URL`; all API requests use the `/api/*` backend paths.

## Application creation

```mermaid
sequenceDiagram
  participant Caller
  participant Controller as ApplicationController
  participant Service as ApplicationService
  participant DB as PostgreSQL
  participant History as HistoryService

  Caller->>Controller: POST /api/applications
  Controller->>Controller: Validate fixed request DTO
  Controller->>Service: createApplication(request)
  Service->>DB: Load active job and initial stage
  Service->>DB: Insert application and project links
  Service->>History: Record initial history event
  History->>DB: Insert history row
  Service-->>Controller: Created response
  Controller-->>Caller: 201 Created
```

Creation is transactional. It requires an active job and a configured initial stage, lowercases and trims the email, deduplicates project URLs, requires at least one project link, and creates the initial history event in the same transaction.

## Stage transition

```mermaid
sequenceDiagram
  participant UI as Candidate profile
  participant Controller as ApplicationController
  participant Service as ApplicationService
  participant DB as PostgreSQL
  participant History as HistoryService

  UI->>Controller: PATCH /api/applications/{id}/stage
  Controller->>Service: updateStage(id, stageId)
  Service->>DB: Pessimistically lock application
  Service->>DB: Validate target stage belongs to same job
  alt Terminal source stage
    Service-->>Controller: Reject transition
  else Same stage
    Service-->>Controller: Return unchanged application
  else Valid transition
    Service->>DB: Update current stage
    Service->>History: Append history event
    History->>DB: Insert history row
    Service-->>Controller: Updated application
  end
```

The transition is transactional. The service permits transitions to any same-job stage while the source stage is non-terminal; it does not enforce sequential `display_order` progression. Repeating a stage is a no-op and adds no history row.

## Database relationships

```mermaid
erDiagram
  JOBS ||--o{ JOB_STAGES : configures
  JOBS ||--o{ APPLICATIONS : receives
  JOB_STAGES ||--o{ APPLICATIONS : current_stage
  APPLICATIONS ||--o{ APPLICATION_PROJECT_LINKS : includes
  APPLICATIONS ||--o{ APPLICATION_NOTES : has
  ADMINS ||--o{ APPLICATION_NOTES : authors
  APPLICATIONS ||--o{ APPLICATION_STAGE_HISTORY : records
  ADMINS o|--o{ APPLICATION_STAGE_HISTORY : attributes
  JOB_STAGES o|--o{ APPLICATION_STAGE_HISTORY : from_stage
  JOB_STAGES o|--o{ APPLICATION_STAGE_HISTORY : to_stage
```

- `jobs` owns active job metadata.
- `job_stages` belongs to one job and has ordered, initial, and terminal flags.
- `applications` belongs to one job and has one current same-job stage.
- `application_project_links` stores separate ordered URLs.
- `application_notes` stores private hiring-team notes attributed to an admin.
- `application_stage_history` stores append-only stage events.
- `admins` holds the unauthenticated demo identity.

Composite foreign keys ensure application stages and history references belong to the application's job. The schema has no unique email constraint, so one person may submit multiple applications.

## Key trade-offs

- Modular monolith rather than separate deployment units.
- Relational job-specific pipelines instead of a global stage table.
- Separate application, project-link, note, and history tables rather than serialized JSON fields.
- Fixed application DTO and observed-form fields rather than a dynamic form builder.
- Seeded demo admin attribution rather than authentication or authorization.
