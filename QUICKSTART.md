# Quick Start Guide - Team Task Manager

## 📋 Project Overview

This is a full-stack Team Task Manager application with:
- **Backend**: Java Spring Boot 3.3.0 REST API
- **Frontend**: React 18 with Vite
- **Database**: H2 In-Memory Database with persistent connection

## 🚀 Running the Application

### Step 1: Start the Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

**Expected Output:**
```
Started TaskManagerApplication in X seconds
Server port: 8080
Context path: /api
H2 Console: http://localhost:8080/api/h2-console
```

### Step 2: Start the Frontend

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

**Expected Output:**
```
VITE v5.2.11 ready in X ms

➜  Local:   http://localhost:5173/
```

## 🔐 Login

The application uses a mock authentication system. You can:

1. **Sign Up**: Create a new user account
   - Enter username, email, password
   - Select role: Admin or Member
   
2. **Login**: Use the credentials you just created

**Demo Credentials** (Create these first):
- Username: `admin`
- Email: `admin@example.com`
- Password: `password123`
- Role: Admin

## 📚 Features Overview

### Dashboard
- View overall statistics (total tasks, completed, in progress, etc.)
- See overdue tasks at a glance
- Track team members and projects

### Projects
- Create new projects
- Edit existing projects
- Delete projects
- View all projects across the team

### Tasks
- Create tasks and assign them to projects
- Assign tasks to team members
- Set due dates
- Track task status (To Do, In Progress, Done)
- Filter tasks by project
- Flag overdue tasks

## 📊 Database

H2 Console is accessible at: `http://localhost:8080/api/h2-console`

**Connection Details:**
- JDBC URL: `jdbc:h2:mem:taskdb`
- Username: `sa`
- Password: (empty)

## 🛠️ API Endpoints

### Users
```
POST   /api/users/register        - Register new user
POST   /api/users/login           - Login user
GET    /api/users                 - Get all users
GET    /api/users/{id}            - Get user by ID
PUT    /api/users/{id}            - Update user
DELETE /api/users/{id}            - Delete user
```

### Projects
```
POST   /api/projects              - Create project
GET    /api/projects              - Get all projects
GET    /api/projects/{id}         - Get project by ID
GET    /api/projects/owner/{id}   - Get projects by owner
PUT    /api/projects/{id}         - Update project
DELETE /api/projects/{id}         - Delete project
```

### Tasks
```
POST   /api/tasks                 - Create task
GET    /api/tasks                 - Get all tasks
GET    /api/tasks/{id}            - Get task by ID
GET    /api/tasks/project/{id}    - Get tasks by project
GET    /api/tasks/user/{id}       - Get tasks by user
GET    /api/tasks/overdue         - Get overdue tasks
PUT    /api/tasks/{id}            - Update task
PATCH  /api/tasks/{id}/status     - Update task status
DELETE /api/tasks/{id}            - Delete task
```

### Dashboard
```
GET    /api/dashboard/stats       - Get statistics
GET    /api/dashboard/overdue-tasks        - Get overdue tasks
GET    /api/dashboard/completed-tasks      - Get completed tasks
```

## 📱 Frontend Pages

- **Auth Page**: Login/Sign Up (shown when not authenticated)
- **Dashboard**: Overview of all statistics and overdue items
- **Projects**: Manage all projects
- **Tasks**: Create, edit, and manage tasks

## 🎨 UI Features

- Clean, modern interface with CSS styling
- Responsive design for mobile and desktop
- Status indicators and badges
- Real-time updates
- Confirmation dialogs for destructive actions
- Error handling and validation

## 📝 Notes

1. The application uses localStorage to persist user sessions
2. All data is stored in H2 in-memory database (cleared on restart)
3. CORS is configured to allow frontend (localhost:5173) to communicate with backend
4. Default context path is `/api` for all backend endpoints

## 🔧 Troubleshooting

### Port Already in Use
- Backend uses port 8080
- Frontend uses port 5173

To use different ports:
- **Backend**: Edit `application.properties` → `server.port`
- **Frontend**: Edit `vite.config.js` → `server.port`

### CORS Errors
- Ensure backend is running on `http://localhost:8080`
- Ensure frontend is running on `http://localhost:5173`
- CORS is configured in `CorsConfig.java`

### Database Issues
- H2 database is in-memory and resets on application restart
- Check H2 console at `http://localhost:8080/api/h2-console` for debugging

## 📚 Tech Stack Details

### Backend Dependencies
- `spring-boot-starter-web` - REST API support
- `spring-boot-starter-data-jpa` - ORM and database access
- `com.h2database:h2` - In-memory database
- `lombok` - Reduce boilerplate code

### Frontend Dependencies
- `react` - UI library
- `react-dom` - React rendering
- `axios` - HTTP client
- `vite` - Build tool and dev server

## 🎯 Next Steps

1. Start both backend and frontend servers
2. Sign up for a new account
3. Create a project
4. Create tasks and assign them
5. Update task statuses
6. View statistics on the dashboard

Enjoy using Team Task Manager! 🎉
