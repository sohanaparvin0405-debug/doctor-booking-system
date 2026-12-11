# Wellspring Medical — Doctor Appointment Booking System

Full-stack Doctor Appointment Booking System combining a **React** patient portal (`/`), an **AngularJS 1.x** clinic admin dashboard (`/admin/`), and an **Express.js + Mongoose/MongoDB** REST API (`/api/*`) served from a unified Node.js server.

## Project Structure

- `server.js` — Unified entry point on port `3000` (Express REST API + AngularJS Admin + React/Vite SPA)
- `backend/` — Express app, Mongoose models (`User`, `Doctor`, `Appointment`), JWT/bcrypt auth, controllers, routes, and seed data
- `src/` — React Patient Application (React Router, Context API, Tailwind CSS, reusable components)
- `angular-admin/` — AngularJS 1.8.3 Admin Dashboard (`ngRoute`, custom directives, `$http` services, controllers, validated views)

## Setup & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables in `.env` (see `.env.example`):
   - `MONGODB_URI`: Optional MongoDB connection string (defaults to local persistent store when omitted)
   - `JWT_SECRET`: Optional JWT signing key
   - `ADMIN_PASSWORD`: Optional pre-configured admin password
3. Start development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Testing the End-to-End Flows

1. **Patient Flow (`/`)**:
   - Search doctors from the Home page or filter by specialization on `/doctors`.
   - Open a physician profile, select an available date & time slot, and click **Book Appointment**.
   - Register a new patient account on `/register`, submit the booking form, and verify the booking confirmation.
   - Open `/dashboard` to view Upcoming visits and cancel a visit to confirm the slot is released back to the doctor's schedule.
2. **Admin Flow (`/admin/`)**:
   - Visit `/admin/` to complete first-run administrator setup (or sign in if `ADMIN_PASSWORD` is configured).
   - Review KPI statistics on the Dashboard, approve or decline pending appointments, add/edit doctors, and manage availability dates/time slots.
   - Verify changes immediately reflect on the React Patient Portal.
