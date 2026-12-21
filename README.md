# OpsPulse – Incident & Service Monitoring Platform

OpsPulse is a smart incident and service health monitoring platform built using the MERN stack. It helps users monitor their services, check service availability, track health status, and manage service monitoring through a centralized dashboard.

## Overview

OpsPulse provides a centralized interface to manage and monitor multiple services. Users can create accounts, log in securely, register services for monitoring, and check their current health status.

The platform is designed to make service monitoring easier through a simple and user-friendly dashboard.

## Features

- **User Authentication:** User registration and login.
- **Dashboard:** Centralized dashboard for monitoring services.
- **Service Management:** Add, view, and delete monitored services.
- **Health Checks:** Manually trigger health checks for registered services.
- **Service Status:** Monitor service states such as Operational, Degraded, Down, and Paused.
- **Monitoring History:** View previous health check records.
- **Automated Monitoring:** Background monitoring job for periodic service checks.
- **Responsive Interface:** Clean and user-friendly dashboard.

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

### Tools
- Visual Studio Code
- Git & GitHub
- Postman
- MongoDB Atlas

## Project Structure

```text
OpsPulse-Incident-Monitoring-Platform/
│
├── client/
│   ├── src/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── ...
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── monitoring/
│   │   ├── jobs/
│   │   └── ...
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/saniya-mujawar04/OpsPulse-Incident-Monitoring-Platform.git
```

### 2. Navigate to the Project

```bash
cd OpsPulse-Incident-Monitoring-Platform
```

### 3. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client folder:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/login` | Login user |
| GET | `/api/v1/auth/me` | Get logged-in user |
| GET | `/api/v1/services` | Get monitored services |
| POST | `/api/v1/services` | Add a service |
| DELETE | `/api/v1/services/:id` | Delete a service |
| POST | `/api/v1/services/:id/check` | Trigger health check |
| GET | `/api/v1/services/:id/history` | Get health check history |

## Screenshots

Screenshots of the application dashboard and authentication pages will be added here.
### Login Page
![Login Page](ss11.png)

### Dashboard Overview
![Dashboard](ss12.png)

### Add Service
![Add Service](ss13.png)

### Service Monitoring
![Services Monitoring](14.png)

## Future Improvements

- Real-time monitoring updates.
- Email and notification alerts.
- Detailed incident management.
- Service performance analytics.
- Deployment to cloud platforms.

## Testing
Manual API testing with Postman and browser testing:

User Registration and Login

Service CRUD Operations

SSRF Protection

Service Down Detection

Duplicate Incident Prevention

Postman API Testing

1. User Authentication
![Login API](loginpagetest.png)

2. Get Services
![Get Services API](services.png)

3. Add Service
![Add Service API](add_service.png)

## Known Limitations
- Incident list/status UI and timeline not built yet
- No automated tests (Jest/Supertest) yet
- Roles are user/admin only; no organization model
- No Zod validation, analytics charts or public status page
- Uptime is check-based (last 24h), not continuous availability
- Monitoring runs in the API process (single instance)

## AI Development Experience (Code0)
I used Code0 inside VS Code to review code and plan improvements.

## Code0 Tasks

### 1. Reviewing monitor.js
I asked Code0 to review the monitoring logic for bugs and race conditions.

![Code0 monitor review](code0_monitor.png)

### 2. SSRF review of healthChecker.js
I asked Code0 which SSRF cases my URL validation misses.

![Code0 SSRF review](code0_ssrf.png)

### 3. Auth controller review
I asked Code0 to suggest improvements for validation and error handling in `authController.js`. It suggested using a schema library such as Zod, normalizing inputs and moving validation into middleware. These are listed as future work.

![Code0 auth review](code0_Auth.png)


## Author

**Saniya Mujawar**

GitHub: [saniya-mujawar04](https://github.com/saniya-mujawar04)

## License

This project is developed for educational and learning purposes.
