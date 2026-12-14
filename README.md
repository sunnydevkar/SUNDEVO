# SUNDEVO

SUNDEVO is a full-stack workflow automation and approval management system built with Django REST Framework and Next.js. It provides role-based workflow management, employee request submission, manager approvals, analytics, and asynchronous email notifications.

## Features

- User registration and JWT authentication
- Role-based access control (Employee, Manager, Admin)
- Workflow creation and management
- Employee workflow request submission
- Manager approval and rejection with review comments
- Request history and audit trail
- Role-based dashboards and analytics
- Profile and account settings
- Password change and logout
- Asynchronous email notifications using Celery and Redis
- API documentation with Swagger and ReDoc
- Automated backend tests, including concurrent review testing

## Tech Stack

**Backend**
- Python
- Django
- Django REST Framework
- PostgreSQL
- Simple JWT
- Celery
- Redis
- drf-spectacular
- Gunicorn

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS

**Development Tools**
- Docker
- Git and GitHub

## Project Structure

```text
FlowPilot/
├── backend/
│   ├── accounts/
│   ├── workflows/
│   ├── config/
│   ├── Dockerfile
│   └── manage.py
├── frontend/
│   ├── app/
│   ├── components/
│   └── lib/
├── docker-compose.yml
├── requirements.txt
├── .env.example
└── README.md
```

## Prerequisites

- Python 3.12+ (Python 3.14.6 used during development)
- Node.js and npm
- PostgreSQL
- Docker Desktop
- Git

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/sunnydevkar/FlowPilot.git
cd FlowPilot
```

### 2. Backend Setup

Create and activate a virtual environment:

```bash
python -m venv venv
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

Create the environment file:

```bash
copy .env.example .env
```

Configure the following in `.env`:

- Django secret key
- Database credentials
- Allowed hosts
- CORS and CSRF trusted origins
- Email configuration
- Redis and Celery configuration

Create the PostgreSQL database specified in your environment configuration.

Run database migrations:

```bash
cd backend
python manage.py migrate
```

Start the backend development server:

```bash
python manage.py runserver
```

Backend: `http://127.0.0.1:8000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create `.env.local` using `.env.example` as a reference and configure:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

Start the frontend development server:

```bash
npm run dev
```

Frontend: `http://localhost:3000`

### 4. Redis and Celery

From the project root, start Redis and Celery:

```bash
docker compose up -d --build redis celery
```

Check service status:

```bash
docker compose ps
```

## API Documentation

When the backend server is running:

- Swagger: `http://127.0.0.1:8000/api/docs/`
- ReDoc: `http://127.0.0.1:8000/api/redoc/`

## Testing

Run backend tests from the backend directory:

```bash
python manage.py test accounts workflows -v 2
```

The backend test suite contains 46 tests.

## Production Build

Build the frontend:

```bash
cd frontend
npm run build
```

Build the backend Docker image from the project root:

```bash
docker compose build celery
```

## Project Status

**Development Status:** Core backend and frontend development is complete.

Implemented:
- Authentication and role-based access control
- Workflow management and approval operations
- Analytics and dashboards
- Email notification processing
- Backend automated tests
- Frontend production build

**Production Deployment:** Pending.

Production hosting, database configuration, environment variables, and deployment-specific service integration will be documented after deployment is completed.

## Security Notes

- Never commit `.env` or `.env.local` files.
- Never expose Django secret keys, database credentials, or email passwords.
- Use HTTPS and production-specific environment variables when deploying.
