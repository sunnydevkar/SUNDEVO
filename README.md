# SUNDEVO — Workflow Management System

A full-stack workflow automation and approval management platform built with Django REST Framework and Next.js.

SUNDEVO centralizes employee requests, manager approvals, workflow administration, and performance analytics through a role-based web application.

<p align="center">
  <strong>People · Work · Grow</strong>
</p>

## Live Application

| Resource | Link |
|---|---|
| Live Frontend | https://sundevo.vercel.app/ |
| Backend API | https://sundevo-api.onrender.com |
| Swagger API Docs | https://sundevo-api.onrender.com/api/docs/ |
| GitHub Repository | https://github.com/sunnydevkar/SUNDEVO |


## Application Screenshots

### Login Page
![SUNDEVO Login Page](docs/screenshots/login.png)

### Employee Dashboard
![SUNDEVO Employee Dashboard](docs/screenshots/employee-dashboard.png)

### Employee Dashboard — Additional View
![SUNDEVO Employee Dashboard Details](docs/screenshots/employee-dashboard-details.png)

## Project Overview

SUNDEVO provides a centralized platform for managing organizational workflows and approval processes.

It supports three user roles:

- **Employee:** Access workflows and submit requests.
- **Manager:** Review employee requests and approve or reject them.
- **Admin:** Manage workflows and administrative operations.

The application includes authentication, role-based permissions, request tracking, analytics, and asynchronous email notification processing.

## Key Features

### Authentication and Access Control
- User registration and login.
- JWT authentication using SimpleJWT.
- Access and refresh token support.
- Role-based access control.
- Protected frontend routes.

### Workflow Management
- Create and manage workflows.
- Activate and manage workflow availability.
- Submit employee workflow requests.
- Track request status and history.

### Approval Management
- Manager approval and rejection.
- Review comments.
- Request history and audit trail.
- Protection against duplicate concurrent review operations.

### Analytics
- Total request statistics.
- Approval and rejection rates.
- Pending request tracking.
- Active workflow statistics.
- Employee performance analytics.

### Profile and Notifications
- Profile management.
- Account settings and password change.
- Asynchronous email notifications using Celery and Redis.

### API Documentation
- Swagger UI.
- ReDoc API documentation.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js 16, React 19 |
| Programming Languages | Python, TypeScript |
| UI | Tailwind CSS |
| Backend | Django, Django REST Framework |
| Authentication | SimpleJWT |
| Database | PostgreSQL |
| Background Processing | Celery |
| Message Broker | Redis |
| API Documentation | drf-spectacular |
| Production Server | Gunicorn |
| Containerization | Docker, Docker Compose |
| Version Control | Git, GitHub |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Database Hosting | Neon PostgreSQL |

## System Architecture

The following diagram illustrates the logical application architecture, including asynchronous notification components. It does not represent the exact production hosting topology.
```mermaid
flowchart TD
    U[Users: Employee / Manager / Admin]
    FE[Next.js Frontend]
    API["Django REST Framework API (JWT Authentication)"]
    DB[(PostgreSQL - Neon)]
    REDIS[(Redis)]
    CELERY[Celery Worker]
    EMAIL[Email Service]

    U --> FE
    FE --> API
    API --> DB
    API --> REDIS
    REDIS --> CELERY
    CELERY --> EMAIL
```


## Simplified Database Entity Relationship Diagram

The database uses Django's built-in `User` model along with four application models.

```mermaid
erDiagram
    AUTH_USER ||--o| PROFILE : has
    AUTH_USER ||--o{ WORKFLOW : creates
    AUTH_USER ||--o{ WORKFLOW_REQUEST : submits
    AUTH_USER o|--o{ WORKFLOW_REQUEST : reviews
    WORKFLOW ||--o{ WORKFLOW_REQUEST : contains
    WORKFLOW_REQUEST ||--o{ WORKFLOW_REQUEST_HISTORY : tracks
    AUTH_USER o|--o{ WORKFLOW_REQUEST_HISTORY : performs

    AUTH_USER {
        int id PK
        string username
        string email
    }

    PROFILE {
        int id PK
        int user_id FK
        string role
        string department
        string phone
        string gender
    }

    WORKFLOW {
        int id PK
        int created_by_id FK
        string name
        string status
    }

    WORKFLOW_REQUEST {
        int id PK
        int workflow_id FK
        int submitted_by_id FK
        int reviewed_by_id FK
        string title
        string status
        text review_comment
    }

    WORKFLOW_REQUEST_HISTORY {
        int id PK
        int workflow_request_id FK
        int action_by_id FK
        string previous_status
        string new_status
        text comment
    }




```


## Workflow Request Lifecycle

The workflow request lifecycle covers employee submission, manager review, status updates, audit history, and email notifications.

```mermaid
flowchart TD
    A([Employee]) --> B[Select Active Workflow]
    B --> C[Submit Workflow Request]
    C --> D[Request Created: PENDING]
    D --> E[Audit History Created]
    E --> F[Manager Inbox]
    F --> G[Manager Reviews Request]
    G --> H{Review Decision}
    H -->|Approve| I[APPROVED]
    H -->|Reject| J[REJECTED]
    I --> K[Audit History Updated]
    J --> K
    K --> L[Queue Email Task After DB Commit]
    L --> M[Employee Receives Status Notification]
```


## Authentication and Authorization Flow

SUNDEVO uses JWT-based authentication with Django REST Framework SimpleJWT. Access tokens are validated through protected API endpoints.

```mermaid
flowchart TD
    A([User]) --> B[Enter Username and Password]
    B --> C[POST /accounts/login/]
    C --> D{Credentials Valid?}
    D -->|No| E[Display Login Error]
    D -->|Yes| F[Receive Access and Refresh Tokens]
    F --> G[Store Tokens in localStorage]
    G --> H[Redirect to Dashboard]
    H --> I[AuthGuard Checks Access Token]
    I --> J[GET /accounts/profile/ with Bearer Token]
    J --> K{Token Valid?}
    K -->|Yes| L[Load User Role]
    L --> M[Allow Protected Page]
    K -->|No| N[Clear Stored Tokens and Role]
    N --> O[Redirect to Login]
    M --> P[Authenticated API Requests]
    P --> Q[Access Token Expires]
    Q --> R[Protected API Request Returns 401]
```

## Project Structure

```text
SUNDEVO/
|-- backend/
|   |-- accounts/
|   |-- workflows/
|   |-- config/
|   |-- Dockerfile
|   |-- manage.py
|-- frontend/
|   |-- app/
|   |-- components/
|   |-- hooks/
|   |-- lib/
|   |-- public/
|   |-- package.json
|-- docs/
|   |-- screenshots/
|-- docker-compose.yml
|-- requirements.txt
|-- .dockerignore
|-- .env.example
|-- .gitignore
|-- README.md
```

## Local Development Setup

### Prerequisites

- Python 3.14
- Node.js and npm
- PostgreSQL
- Docker Desktop
- Git

### 1. Clone Repository

```bash
git clone https://github.com/sunnydevkar/SUNDEVO.git
cd SUNDEVO
```

### 2. Backend Setup

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

Create the environment file:

```powershell
Copy-Item .env.example .env
```

Configure the database, Django secret key, allowed hosts, email settings, and other required environment variables in `.env`.

Create the PostgreSQL database specified in your configuration.

Run migrations:

```bash
cd backend
python manage.py migrate
```

Start the backend:

```bash
python manage.py runserver
```

Backend URL:

http://127.0.0.1:8000

### 3. Frontend Setup

Open a second terminal at the repository root (SUNDEVO/). Run the frontend commands separately from the backend terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

http://localhost:3000

### 4. Redis and Celery Setup

From the project root, ensure the `.env` file is configured and the external Docker volume required by the current Compose configuration exists.

Start Redis and Celery:

```bash
docker compose up -d --build redis celery
```

Check running services:

```bash
docker compose ps
```

Note: The current Compose configuration starts Redis and Celery, not the complete frontend, backend, and PostgreSQL stack. PostgreSQL must be configured separately.

## API Documentation

When the backend is running:

- Swagger: http://127.0.0.1:8000/api/docs/
- ReDoc: http://127.0.0.1:8000/api/redoc/

Production API documentation:

https://sundevo-api.onrender.com/api/docs/

## Testing and Quality Checks

### Backend Tests

From the backend directory:

```bash
python manage.py test accounts workflows -v 2
```

The recorded backend test suite contains **46 passing tests**.

Coverage includes backend functionality such as authentication, workflow operations, permissions, and concurrent review handling.

### Frontend TypeScript Validation

From the frontend directory:

```bash
npx tsc --noEmit
```

### Frontend Production Build

```bash
npm run build
```

### Frontend Lint

```bash
npm run lint
```

## Production Deployment

### Frontend — Vercel

The Next.js frontend is deployed on Vercel.

Production URL:

https://sundevo.vercel.app/

Configure the production environment variable:

```env
NEXT_PUBLIC_API_URL=https://sundevo-api.onrender.com/api
```

### Backend — Render

The Django REST Framework backend is deployed on Render.

Production API:

https://sundevo-api.onrender.com

Production start command:

```bash
cd backend && python manage.py migrate --noinput && gunicorn config.wsgi:application --bind 0.0.0.0:$PORT
```

### Database — Neon

PostgreSQL is hosted on Neon.

The backend connects using production database environment variables and SSL configuration.

### Deployment Consideration

The backend uses Render's free hosting tier. Depending on service availability and inactivity, the application may experience cold starts. The first request after inactivity can take longer than subsequent requests.


## Production Deployment Architecture

The production application is deployed using Vercel, Render, and Neon PostgreSQL.

```mermaid
flowchart TD
    U[User / Browser]
    FE[Vercel - Next.js Frontend]
    API[Render - Django REST Framework API]
    DB[(Neon - PostgreSQL Database)]

    U --> FE
    FE -->|HTTPS API Requests with JWT| API
    API -->|Database Connection with SSL| DB
    DB --> API
    API --> FE
    FE --> U
```


## Role-Based Access Control (RBAC)

SUNDEVO enforces role-based permissions at the backend API level using custom Django REST Framework permission classes.

```mermaid
flowchart TD
    A[Authenticated User] --> B{User Role}

    B -->|EMPLOYEE| E[Employee Permissions]
    B -->|MANAGER| M[Manager Permissions]
    B -->|ADMIN| AD[Administrator Permissions]

    E --> E1[View Active Workflows]
    E --> E2[Submit Workflow Requests]
    E --> E3[View Own Requests and History]

    M --> M1[View All Workflows]
    M --> M2[Create and Update Workflows]
    M --> M3[Review Employee Requests]
    M --> M4[Access Manager Inbox]
    M --> M5[View Request Details and History]

    AD --> AD1[All Manager Permissions]
    AD --> AD2[Delete Workflows]
```


### Backend Permission Classes

| Permission Class | Allowed Roles |
|---|---|
| `IsEmployee` | EMPLOYEE |
| `IsManager` | MANAGER, ADMIN |
| `IsAdmin` | ADMIN |

### Access Control Rules

- Employees can view active workflows and submit workflow requests.
- Employees can view only their own requests and related audit history.
- Managers and admins can view all workflows and individual request details.
- The request list endpoint returns only requests submitted by the authenticated user, regardless of role.
- Managers and admins can access the pending request inbox and review requests.
- Only administrators can delete workflows.

## Security Considerations

- Keep `.env` and `.env.local` out of version control.
- Never publish production passwords or secret keys.
- Use HTTPS in production.
- Configure CORS and CSRF trusted origins correctly.
- Use role-based backend permissions rather than relying only on frontend visibility.
- Keep database credentials and email credentials private.

## Current Project Status

- **Core Development:** Completed
- **Frontend Deployment:** Live
- **Backend Deployment:** Live
- **Database:** Production PostgreSQL
- **Backend Automated Tests:** 46 passing tests

### Future Improvements

- Docker-based complete development environment.
- GitHub Actions automated CI pipeline.
- Playwright frontend end-to-end tests.
- Expanded audit logging and approval history.
- Multi-level approval workflow.
- Escalation and notification rules.

## Author

**Sunny Devkar**

GitHub: https://github.com/sunnydevkar

LinkedIn: https://www.linkedin.com/in/sunny-devkar-aab468291

---

<p align="center">
  Built with Python, Django, Next.js and PostgreSQL.
</p>
