# Collabris

Collabris is a team collaboration platform: teams, projects, a Kanban task board, real-time project chat, file sharing and role-based dashboards in one place. The backend is a Spring Boot REST and WebSocket API; the frontend is a React single-page app.

## Features

- **Accounts and roles** – sign up, email verification, password reset and JWT sign-in, with three roles: Admin, Manager and Member.
- **Teams** – create teams and manage who belongs to them.
- **Projects** – create projects, assign members and follow progress on a project page.
- **Task board** – a drag-and-drop Kanban board per project, plus a "my tasks" view.
- **Real-time chat** – a chat room per project over STOMP and WebSocket.
- **Files** – upload and download files attached to a project.
- **Notifications and activity feed** – see what changed and who changed it.
- **Search** – find users, projects and tasks from one box.
- **Dashboards** – a different dashboard for admins, managers and members.
- **API documentation** – Swagger UI generated from the code.

## Tech stack

| Layer | Technology |
|---|---|
| Backend | Java 17, Spring Boot 3.2, Spring Security (JWT), Spring Data JPA, Spring WebSocket (STOMP) |
| Database | PostgreSQL |
| Frontend | React 18, TypeScript, Vite, Redux Toolkit, Material UI, Tailwind CSS |
| Real time | STOMP over SockJS |
| API docs | springdoc OpenAPI (Swagger UI) |

## Project structure

```
backend/    Spring Boot API (controllers, services, entities, security)
frontend/   React app (pages, components, Redux store, API services)
src/        Standalone landing page (Vite + React)
```

## Getting started

### Prerequisites

- Java 17 or newer and Maven 3.6 or newer
- Node.js 18 or newer
- PostgreSQL 12 or newer

### 1. Database

```sql
CREATE DATABASE collabris_db;
CREATE USER collabris_user WITH PASSWORD 'choose-a-password';
GRANT ALL PRIVILEGES ON DATABASE collabris_db TO collabris_user;
```

Tables are created automatically when the backend starts.

### 2. Backend

Set your own values in `backend/src/main/resources/application.properties`: the database URL, user and password, a JWT secret, and the SMTP account used for verification and reset emails. Use your own credentials and keep them out of version control.

```bash
cd backend
mvn spring-boot:run
```

The API runs on `http://localhost:8080`. Swagger UI is at `http://localhost:8080/swagger-ui.html`.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173` and talks to `http://localhost:8080` by default. To point it at another backend, create `frontend/.env`:

```
VITE_API_BASE_URL=http://localhost:8080
VITE_WS_BASE_URL=http://localhost:8080
```

## API overview

| Area | Base path |
|---|---|
| Authentication | `/api/auth` |
| Users | `/api/users` |
| Teams | `/api/teams` |
| Projects | `/api/projects` |
| Tasks | `/api/tasks` |
| Files | `/api/files` |
| Notifications | `/api/notifications` |
| Dashboards | `/api/dashboard` |

The full list of endpoints, with request and response shapes, is in Swagger UI. More backend detail is in [backend/README.md](backend/README.md).

## Contributing

Issues and pull requests are welcome. For a larger change, please open an issue first to discuss it.

## Author

Built by [@Elissa100](https://github.com/Elissa100).
