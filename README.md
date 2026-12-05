# Loagma Hire

Loagma Hire is a local-first internal applicant-tracking and hiring workflow application for a hiring team. It provides a dashboard, application inbox, candidate profiles, job-specific pipelines, internal notes, and stage history.

## Problem and scope

The application helps a hiring team review submitted applications, filter and sort candidates, inspect candidate answers and links, move candidates through configured stages, record private notes, and monitor job-level hiring activity.

This repository does not claim direct integration with Loagma's existing PHP application portal. The standalone REST ingestion endpoint implements the fixed field model observed from a supplied live-form screenshot.

## Features

- Job-scoped dashboard metrics, stage distribution, and recent applications
- Application inbox with case-insensitive name/email search, job/stage filters, sorting, and server-side pagination
- Candidate profile with contact details, application answers, LinkedIn/resume/project links, notes, and stage history
- Job-specific ordered pipelines with initial and terminal stages
- Private internal notes attributed to the seeded demo admin
- Active job and pipeline views

Job creation/editing and applicant-facing account features are not implemented.

## Screenshots

No screenshots are currently included. Capture reviewed, synthetic demo screenshots under [docs/screenshots/](docs/screenshots/README.md). Do not publish real applicant PII or private resume content.

## Tech stack and versions

| Component | Verified version/configuration |
| --- | --- |
| Java | 21, from `backend/pom.xml` |
| Spring Boot | 4.2.0 |
| Spring Data JPA/Hibernate | Spring Boot-managed |
| PostgreSQL | Server version is not pinned; used by the backend and Flyway |
| Flyway | Spring Boot-managed; PostgreSQL database module |
| Maven | Maven Wrapper 3.3.4 downloads Maven 3.10.2 from `backend/.mvn/wrapper/maven-wrapper.properties` |
| Node.js | Next.js declares `>=20.9.0`; use Node.js 20.9 or newer |
| npm | Lockfile version 3; no npm version is pinned |
| Next.js | 16.4.6 |
| React | 19.3.0 |
| TypeScript | 5.x range in `package.json` |
| TanStack React Query | 5.108.4 |
| Axios | 1.21.1 |
| Tailwind CSS | 4.3.3 |

Library versions in `package.json` and exact resolved packages in `package-lock.json` are the frontend dependency sources of truth.

## Architecture overview

The backend is a modular monolith containing `application`, `job`, `dashboard`, `admin`, and `common` packages. Spring MVC controllers call transactional services, Spring Data JPA repositories persist entities, and Flyway owns PostgreSQL migrations.

The frontend uses Next.js App Router routes, shared layout/components, typed service modules, TanStack Query hooks, and one Axios client.

```mermaid
flowchart LR
  Browser["Browser"]
  Next["Next.js frontend"]
  API["Axios / TanStack Query"]
  Spring["Spring Boot REST API"]
  DB[("PostgreSQL")]
  Flyway["Flyway migrations"]

  Browser --> Next --> API --> Spring
  Spring --> DB
  Flyway --> DB
```

See [docs/architecture.md](docs/architecture.md) for the backend layers, data flow, lifecycles, and ER diagram.

## Repository structure

```text
.
├── backend/
│   ├── src/main/java/com/loagma/hire/
│   ├── src/main/resources/application.properties
│   ├── src/main/resources/db/migration/
│   └── mvnw.cmd
├── frontend/
│   ├── src/app/
│   ├── src/components/
│   ├── src/hooks/
│   ├── src/services/
│   ├── src/types/
│   ├── postman/
│   └── package.json
├── docs/
│   ├── architecture.md
│   └── screenshots/
├── ASSUMPTIONS.md
└── README.md
```

## Prerequisites

- Java 21
- Maven wrapper support; use `backend\mvnw.cmd` on Windows
- Node.js 20.9.0 or newer
- npm compatible with lockfile version 3
- PostgreSQL with permission to create and migrate a database

PostgreSQL server and npm versions are not pinned.

## Local setup

### Windows PowerShell

Clone the repository and enter it:

```powershell
git clone <repository-url>
Set-Location loagma-hire
```

Create an empty database:

```powershell
psql -h localhost -p 5434 -U postgres -d postgres -c "CREATE DATABASE loagma_hire;"
```

Run this only if `loagma_hire` does not already exist. Do not drop or reset an existing database.

Set backend environment variables in the PowerShell process that starts Spring Boot:

```powershell
$env:DB_URL = "jdbc:postgresql://localhost:5434/loagma_hire"
$env:DB_USERNAME = "postgres"
$env:DB_PASSWORD = "<your local PostgreSQL password>"
$env:CORS_ALLOWED_ORIGINS = "http://localhost:3000,http://127.0.0.1:3000,http://127.0.0.1:3100"
```

Spring Boot does not automatically load a plain `.env` file. Use `backend/.env.example` as a variable reference, or set variables in the IDE/terminal.

Start the backend:

```powershell
Set-Location backend
.\mvnw.cmd spring-boot:run
```

The API listens on `http://localhost:8080` with Spring Boot defaults. Flyway runs migrations on startup:

- V1 creates jobs, stages, applications, project links, notes, history, and admins plus constraints/indexes.
- V2 seeds Founding Engineer, two demo jobs, all job-stage pipelines, and `Demo Admin`.
- V3 seeds 60 fictional applications, project links, stage history, and selected synthetic notes.

In a second PowerShell window:

```powershell
Set-Location <repository>\frontend
Copy-Item .env.example .env.local
npm ci
npm run dev
```

Open `http://localhost:3000`. The frontend uses `NEXT_PUBLIC_API_BASE_URL=http://localhost:8080` by default.

### macOS/Linux

Use the same database and environment variables. Set shell variables, enter `backend`, and run `./mvnw spring-boot:run`. Set `NEXT_PUBLIC_API_BASE_URL=http://localhost:8080` in `frontend/.env.local`, then run `npm ci` and `npm run dev` in `frontend`.

## Environment variables

| Variable | Purpose | Required | Safe example |
| --- | --- | --- | --- |
| `DB_URL` | PostgreSQL JDBC URL | Yes for a non-default local database | `jdbc:postgresql://localhost:5434/loagma_hire` |
| `DB_USERNAME` | PostgreSQL user | Yes for non-default credentials | `postgres` |
| `DB_PASSWORD` | PostgreSQL password | Yes | `<your local password>` |
| `CORS_ALLOWED_ORIGINS` | Exact comma-separated browser origins | Optional; defaults exist | `http://localhost:3000,http://127.0.0.1:3000,http://127.0.0.1:3100` |
| `NEXT_PUBLIC_API_BASE_URL` | Browser-visible backend origin | Optional; defaults in local example | `http://localhost:8080` |

Do not commit real passwords or environment files.

## API overview

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/dashboard/summary?jobId={jobId}` | Job-scoped metrics and recent applications |
| `GET` | `/api/jobs` | Active jobs |
| `GET` | `/api/jobs/{jobId}` | Job details with stages |
| `GET` | `/api/jobs/{jobId}/stages` | Ordered stages for a job |
| `POST` | `/api/applications` | Create a fixed-field application |
| `GET` | `/api/applications` | Search/filter/paginate; optional `jobId`, `stageId`, `search`, `page`, `size`, `sortBy`, `sortDirection` |
| `GET` | `/api/applications/{applicationId}` | Candidate profile details |
| `PATCH` | `/api/applications/{applicationId}/stage` | Update the current stage |
| `GET` | `/api/applications/{applicationId}/notes` | List private notes |
| `POST` | `/api/applications/{applicationId}/notes` | Add a private note |
| `GET` | `/api/applications/{applicationId}/history` | Read stage-change history |

Actual sort fields are `submittedAt`, `fullName`, `currentCity`, and `yearsExperience`. Application pagination starts at page `0`, defaults to 20, and is capped at 100.

## Database and demo data

V1 creates six application-domain tables and constraints; V2 seeds three jobs and their stage pipelines plus a demo admin; V3 seeds 60 fictional applications. Demo names and contact details are synthetic. Resume, LinkedIn, and project links are placeholders and may not resolve to real assets.

## Admin/demo access

V2 seeds a demo identity named `Demo Admin` (`demo-admin@loagma.example`). It is used for internal note/stage attribution only. Authentication is intentionally absent. Do not expose this local demo publicly or with real applicant data.

## Assumptions and known limitations

See [ASSUMPTIONS.md](ASSUMPTIONS.md). There is no direct PHP portal integration, real email sending, deployment, login, or applicant-facing portal. There is no automated test suite in the project configuration.

## Future improvements

- Authentication and role-based authorization
- Real applicant form integration and resume file storage
- Job administration and pipeline editing
- Email/notification integration
- Automated backend and frontend tests
- Public deployment and data protection controls

These are ideas, not implemented functionality.

## Submission/demo

Prepare a 2–3 minute demo showing the dashboard, application search, candidate profile, stage transition, notes, and job pipelines. Use synthetic V3 records and do not display real personal data.
