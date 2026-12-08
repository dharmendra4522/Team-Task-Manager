# Team Task Manager

Team Task Manager is a full-stack project management application designed for teams to collaborate effectively. It features a robust project-level role-based access control system, real-time dashboard statistics, and a sleek, premium user interface.

## Features
- **Project-Level Roles**: The user who creates a project automatically becomes the **Project Admin**. Other members join as **Members**.
- **Join Projects**: Users can browse all projects and join them to start collaborating.
- **Dynamic Dashboard**: 
    - Overview of total projects, tasks, and completion rates.
    - **Tasks per Team Member**: Visual breakdown of each member's productivity and progress.
    - Status distribution charts.
- **Task Management**:
    - Project Admins can create, assign, and manage all tasks.
    - Members can update the status of their assigned tasks.
    - Color-coded priority and status indicators.
- **Responsive UI**: Premium, mobile-first design using Tailwind CSS.
- **Secure Auth**: JWT-based authentication with protected routes.

## Tech Stack
- **Frontend**: React.js (Vite), Tailwind CSS, Lucide Icons
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Auth**: JWT (JSON Web Tokens), Bcryptjs
- **Deployment**: Render (Backend) + Vercel (Frontend)

## Local Setup
```bash
git clone <repo-url>
cd Team-Task-Manager
# Setup Backend
cd server
npm install
# Create .env using the variables listed below.
npm run dev
# Setup Frontend
cd ../client
npm install
# Create .env.local containing:
# VITE_API_URL=https://team-task-manager-api-s74b.onrender.com
npm run dev
```

## Environment Variables
| Variable | Description |
|----------|-------------|
| MONGO_URI | MongoDB connection string (Local or Atlas) |
| JWT_SECRET | Secret key for signing JWT tokens |
| PORT | Backend port supplied by Render (defaults to 5000 locally) |
| NODE_ENV | Set to `production` on Render |
| VITE_API_URL | API origin for the frontend, e.g. `https://team-task-manager-api-s74b.onrender.com` |

## API Documentation

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Authenticate and get token
- `GET /api/auth/users` - Get all users (Admin only)

### Projects
- `GET /api/projects` - List user's projects
- `GET /api/projects?all=true` - List all projects (for discovery)
- `POST /api/projects` - Create new project (Creator becomes Project Admin)
- `PUT /api/projects/:id` - Update project (Project Admin only)
- `DELETE /api/projects/:id` - Delete project (Project Admin only)
- `POST /api/projects/:id/join` - Join a project as a member
- `POST /api/projects/:id/members` - Add member manually (Project Admin only)
- `DELETE /api/projects/:id/members/:userId` - Remove member (Project Admin only)

### Tasks
- `GET /api/tasks?projectId=...` - List tasks for a project
- `POST /api/tasks` - Create task (Project Admin only)
- `PUT /api/tasks/:id` - Update task (Admin: full, Member: status only)
- `DELETE /api/tasks/:id` - Delete task (Project Admin only)

### Dashboard
- `GET /api/dashboard` - Get summary stats and per-member productivity

## Deployment (Render + Vercel)
1. Deploy the `server` directory as a Render web service with the start command `npm start`.
2. Set `MONGO_URI`, `JWT_SECRET`, and `NODE_ENV=production` in the Render service. Render supplies `PORT`.
3. Deploy the `client` directory to Vercel and set `VITE_API_URL` to `https://team-task-manager-api-s74b.onrender.com`.
4. Redeploy the Vercel frontend after setting or changing its environment variable. The backend CORS allowlist includes the local and production frontend origins.

## Live URL
Frontend: https://task-management-six-beta.vercel.app

Backend: https://team-task-manager-api-s74b.onrender.com

## License
Distributed under the MIT License.
