# Project Architecture & User Journeys

## Scope & Roles
1. **Public Visitor**: Explores the 8-section home page, searches/filters the course catalogue, views course details and curriculum previews.
2. **Student (Learner)**: Registers/logs in (or signs in via Firebase Google Auth), verifies email, completes Razorpay Test checkout, accesses protected video lessons, marks lessons complete, tracks course progress percentage, and manages profile/password.
3. **Admin**: Views platform revenue & enrollment metrics, creates/edits/publishes/deletes courses, builds modules and lessons, and monitors registered users and payment enrollments.

## Collections Design
- `users`: identity, role (`student` | `admin`), hashed password, email verification status, optional Firebase UID.
- `emailTokens`: SHA-256 hashed one-time tokens with `type` (`verify-email` | `reset-password`), `expiresAt`, and `usedAt`.
- `courses`: course catalog metadata, pricing (`INR`), instructor, level, category, published status.
- `modules`: ordered sections belonging to a `courseId`.
- `lessons`: ordered video lessons belonging to a `moduleId` and `courseId`, with optional `isFreePreview`.
- `enrollments`: `userId` + `courseId` link, `status` (`pending` | `active` | `cancelled`), cached `progressPercent`, `completedLessonsCount`, `totalLessonsCount`.
- `payments`: Razorpay order ID, payment ID, signature, DB-enforced amount in paise, verification timestamp & status.
- `lessonProgress`: per-user per-lesson completion state (`isCompleted`, `completedAt`, `watchedSeconds`).

## Security Invariants
- Passwords hashed with `bcryptjs` (salt rounds: 12); never returned in queries.
- Protected endpoints verify JWT and check `role` server-side.
- Protected lesson video URLs are stripped from public responses unless `isFreePreview === true` or the user has an `active` enrollment (or is `admin`).
- Course prices are read exclusively from MongoDB on the server during payment order creation.
- Enrollments activate strictly after server-side Razorpay HMAC-SHA256 signature verification.
- Email verification and reset tokens are single-use (`usedAt` enforced) and time-limited.
