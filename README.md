# Team Task Manager

A modern web application for managing team projects and tasks.

## Features

- **User Management**: Simple login/signup with role-based access control (Admin/Member)
- **Project Management**: Create, edit, and delete projects
- **Task Management**: Create, assign, and track tasks with due dates
- **Dashboard**: Overview of tasks, projects, and team statistics
- **Overdue Tracking**: Identify and manage overdue tasks

## Tech Stack

**Backend**: Java Spring Boot 3.3.0 with Maven, JPA/Hibernate, H2 Database
**Frontend**: React 18 with Vite, Axios, and Clean CSS

## Getting Started

### Prerequisites

- Java 17+
- Node.js 16+
- Maven 3.8+

### Installation

#### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build and run:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

   The backend will be available at `http://localhost:8080/api`
   H2 Console: `http://localhost:8080/api/h2-console`

#### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:5173`

## API Documentation

### User Endpoints
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Project Endpoints
- `POST /api/projects` - Create a new project
- `GET /api/projects` - Get all projects
- `GET /api/projects/{id}` - Get project by ID
- `GET /api/projects/owner/{ownerId}` - Get projects by owner
- `PUT /api/projects/{id}` - Update project
- `DELETE /api/projects/{id}` - Delete project

### Task Endpoints
- `POST /api/tasks` - Create a new task
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/{id}` - Get task by ID
- `GET /api/tasks/project/{projectId}` - Get tasks by project
- `GET /api/tasks/user/{userId}` - Get tasks by user
- `GET /api/tasks/overdue` - Get overdue tasks
- `PUT /api/tasks/{id}` - Update task
- `PATCH /api/tasks/{id}/status` - Update task status
- `DELETE /api/tasks/{id}` - Delete task

### Dashboard Endpoints
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/overdue-tasks` - Get overdue tasks
- `GET /api/dashboard/completed-tasks` - Get completed tasks

## Project Structure

```
task-manager/
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/taskmanager/
│       ├── entity/
│       ├── repository/
│       ├── service/
│       ├── controller/
│       └── config/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
```

## License

MIT License
