# Frontend Auth & User Dashboard

Responsive Single Page Application built with React, TypeScript, and Vite. Integrates with the [backend-api-auth](https://github.com/andreafoggiato/backend-api-auth) REST service to handle user registration, stateless JWT authentication, and protected profile views.

## Tech Stack
- **Framework & Language:** React, TypeScript
- **Build Tool:** Vite
- **Styling:** Custom CSS3 (Responsive Dark UI)
- **Authentication Flow:** Bearer JWT stored in `localStorage`, automatic session validation via `GET /me`

## Features
- **Auth Switcher:** Seamless toggle between user registration (`POST /register`) and login (`POST /login`).
- **Protected Dashboard:** Automatically fetches and renders authenticated user metadata (`ID`, `email`, creation timestamp) from `GET /me`.
- **Error & Session Handling:** Displays real-time API validation errors and clears expired/invalid tokens automatically.

## Local Setup

1. **Start the backend API first** (must be running on `http://localhost:3000`):
   ```bash
   git clone https://github.com/andreafoggiato/backend-api-auth.git
   cd backend-api-auth
   npm install
   npx tsx watch src/index.ts
   ```

2. **Clone and run the frontend application:**
   ```bash
   git clone https://github.com/andreafoggiato/frontend-auth-dashboard.git
   cd frontend-auth-dashboard
   npm install
   npm run dev
   ```
