# SkillForge — Full-Stack Online Course Platform

> **Synent Technologies | Web Development Internship — Advanced Level | Task 8**  
> **Candidate:** Salma Akther Mim  
> **Repository:** `synent-task8-onlinecourse-salma`

A production-ready full-stack Online Course Platform built with **React**, **Node.js (Express)**, **MongoDB Atlas**, **JWT Authentication**, **Firebase Web SDK**, **Nodemailer**, and **Razorpay Test Mode**.

---

## Key Features

### Public Experience
- **8-Section Landing Page:** Hero banner, impact metrics, category explorer, featured courses, 4-step learning journey, platform highlights, student testimonials, and CTA + FAQ.
- **Course Catalogue:** Real-time search, category filtering, level filtering, and sorting.
- **Course Details:** Rich curriculum preview (modules & lessons metadata), highlights, instructor profile, free-preview support, and enrollment checkout.

### Authentication & Security
- **JWT Authentication & Role-Based Access Control (`student` / `admin`)** with `bcryptjs` password hashing.
- **Email Verification & Forgot/Reset Password:** Cryptographically hashed, time-limited, single-use tokens delivered via Nodemailer.
- **Firebase Auth Integration:** Client-side Firebase SDK initialization + optional Google Sign-In synced with backend JWT issuance.

### Enrollment & Razorpay Test Payment
- **Server-Trusted Pricing:** Course price is always fetched from MongoDB on the server.
- **Razorpay Test Mode:** Server-side order creation (`POST /api/enrollments/:courseId/order`) and cryptographic HMAC-SHA256 signature verification (`POST /api/payments/verify`) before activating any enrollment. Also includes a local Razorpay Test Sandbox simulator when test keys are not yet supplied.
- **Confirmation Emails:** Automatic enrollment confirmation email sent upon verified payment.

### Student Learning Portal
- **Student Dashboard & My Courses:** Track enrolled courses, overall progress, and jump back into the active lesson.
- **Protected Learning Player:** Strict backend enrollment verification before serving lesson video URLs or resources; supports HTML5 video and YouTube/Vimeo embeds, module/lesson navigation, and real-time completion percentage updates.
- **Profile Management:** Update account details, resend email verification, and change password.

### Admin Portal
- **Analytics Dashboard:** Revenue, users, active enrollments, published courses, and recent payment history.
- **Course Management:** Create, edit, publish/unpublish, and delete courses.
- **Curriculum Builder:** Add, edit, reorder, and delete modules and lessons per course.
- **Users & Enrollments View:** Inspect registered learners, verification status, payment records, and course progress.

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React, Vite, React Router DOM, Tailwind CSS, Axios, Firebase SDK, Lucide React |
| **Backend** | Node.js, Express, Mongoose, JSON Web Token (JWT), bcryptjs, Zod, Helmet |
| **Database** | MongoDB Atlas (`users`, `courses`, `modules`, `lessons`, `enrollments`, `payments`, `lessonProgress`, `emailTokens`) |
| **Payments** | Razorpay (Test Mode + HMAC-SHA256 signature verification) |
| **Email** | Nodemailer (SMTP / Ethereal dev fallback) |

---

## Project Structure

```text
Task-8-Online-Course-Platform/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── common/
│       │   ├── courses/
│       │   └── layout/
│       ├── config/
│       ├── context/
│       ├── hooks/
│       ├── pages/
│       │   ├── admin/
│       │   ├── auth/
│       │   ├── public/
│       │   └── student/
│       ├── routes/
│       ├── services/
│       └── utils/
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       └── validators/
└── docs/
```

---

## Local Setup & Run Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/salmaakthermim/-synent-task8-onlinecourse-salma.git
cd -synent-task8-onlinecourse-salma
```

### 2. Configure Backend (`server/.env`)
```bash
cd server
cp .env.example .env
npm install
```
Update `server/.env` with your MongoDB URI, `JWT_SECRET`, SMTP credentials, and Razorpay Test keys.

Seed initial courses, modules, lessons, and demo accounts:
```bash
npm run seed
```
Start the backend server:
```bash
npm run dev
```

### 3. Configure Frontend (`client/.env`)
```bash
cd ../client
cp .env.example .env
npm install
npm run dev
```
The frontend runs at `http://localhost:5173` and connects to the backend API at `http://localhost:5000/api`.

---

## Environment Variables

### Server (`server/.env`)
- `PORT` — API server port (default `5000`)
- `MONGODB_URI` — MongoDB Atlas connection string
- `JWT_SECRET` — Secret key for signing JWTs
- `JWT_EXPIRES_IN` — Token lifetime (e.g. `7d`)
- `CLIENT_URL` — Frontend origin URL for CORS and email links
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` — SMTP configuration for Nodemailer
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` — Razorpay Test Mode credentials
- `FIREBASE_PROJECT_ID` — Firebase project ID for verifying Firebase Auth ID tokens

### Client (`client/.env`)
- `VITE_API_BASE_URL` — Backend REST API base URL (e.g. `http://localhost:5000/api`)
- `VITE_RAZORPAY_KEY_ID` — Razorpay public test key ID
- `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID` — Firebase web app configuration

---

## API Overview

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Server & database health check |
| `POST` | `/api/auth/register` | Public | Register user & send verification email |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT |
| `POST` | `/api/auth/verify-email` | Public | Verify account with one-time token |
| `POST` | `/api/auth/forgot-password` | Public | Request one-time password reset email |
| `POST` | `/api/auth/reset-password` | Public | Reset password with one-time token |
| `POST` | `/api/auth/firebase` | Public | Verify Firebase ID token & issue app JWT |
| `GET` | `/api/courses` | Public | List, search, filter, and sort published courses |
| `GET` | `/api/courses/:id` | Public | Course details + modules/lessons metadata |
| `POST` | `/api/enrollments/:courseId/order` | Student | Create Razorpay order using DB price |
| `POST` | `/api/payments/verify` | Student | Verify payment signature & activate enrollment |
| `GET` | `/api/me/enrollments` | Student | Get logged-in user's enrollments & progress |
| `GET` | `/api/learn/courses/:courseId` | Enrolled | Access full curriculum & protected video URLs |
| `PATCH` | `/api/lessons/:lessonId/progress` | Enrolled | Toggle lesson completion & recalculate progress % |
| `GET/POST/PATCH/DELETE` | `/api/admin/courses` | Admin | Manage courses |
| `POST/PATCH/DELETE` | `/api/admin/modules` & `/lessons` | Admin | Manage course modules and lessons |
| `GET` | `/api/admin/users` & `/enrollments` | Admin | Inspect users and enrollment/payment records |

---

## Seeded Demo Accounts (Development)

After running `npm run seed` inside `server/`:
- **Student Account:** `student@skillforge.edu` / `Student@12345`
- **Admin Account:** `admin@skillforge.edu` / `Admin@12345`

---

## Screenshots & Live Links

- **Live Frontend:** _Add deployed Vercel/Netlify URL here_
- **Live Backend API:** _Add deployed Render/Railway URL here_
- **Screenshots:** See `docs/` for architecture notes and UI previews once captured.
