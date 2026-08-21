# Flapboard v1.0.0 Release Checklist

A comprehensive pre-flight verification checklist for the Flapboard production release.

---

## 1. Code Quality & Compilation
- [x] Backend compiles with Java 21 LTS (`mvn clean compile`).
- [x] Frontend compiles with Next.js 16 Standalone output (`npm run build`).
- [x] TypeScript strict typechecking passes with 0 errors.
- [x] All 34 backend unit & integration tests pass with 0 failures (`mvn test`).
- [x] Version numbers synchronized to `1.0.0` in both `backend/pom.xml` and `flapboard/package.json`.

---

## 2. Security & Secrets Management
- [x] No hardcoded passwords, tokens, or JWT secrets in source code.
- [x] Production secrets configured strictly via environment variables (`JWT_SECRET`, `POSTGRES_PASSWORD`, `GEMINI_API_KEY`).
- [x] `.env.example` template provided without real sensitive values.
- [x] `.gitignore` and `.dockerignore` properly configured to prevent staging `.env`, `node_modules`, `.next`, and `target`.
- [x] Server-side authorization check (IDOR protection) on all personal session and analytics endpoints.
- [x] Passwords hashed with BCrypt-12 before database persistence.

---

## 3. Database & Migrations
- [x] PostgreSQL 16 schema managed with Flyway migrations (`V1` to `V4`).
- [x] Foreign key constraints and cascading behavior verified.
- [x] Indexes on `user_id`, `completed_at`, and `status` active for fast lookups.
- [x] SQL aggregate queries (`AVG`, `MAX`, `SUM`) pushed down to the database layer.

---

## 4. API Integrity & Contracts
- [x] OpenAPI 3.0 / Swagger UI documentation accessible at `/swagger-ui.html`.
- [x] Spring Boot Actuator health endpoint `/actuator/health` returns `UP`.
- [x] Centralized exception handling (`@RestControllerAdvice`) maps all errors to structured JSON `ErrorResponse` DTOs.
- [x] No raw database stack traces or SQL errors exposed to clients.
- [x] Complete Postman collection updated with 7 automated production test suites.

---

## 5. Core User Journey & Performance
- [x] Zero-latency mechanical typing console with split-flap 3D card flips.
- [x] Procedural mechanical audio synthesized with Web Audio API.
- [x] Deterministic calculation of WPM, Accuracy, Consistency, and Streaks.
- [x] AI Coaching gracefully falls back to deterministic heuristic rules if LLM is unavailable.
- [x] Adaptive practice engine accurately targets detected keystroke hesitation bottlenecks.
- [x] Keyboard shortcuts (`Enter`/`Esc` to restart, `P` for adaptive practice) verified.
- [x] `prefers-reduced-motion` respected in `globals.css`.

---

## 6. Docker & CI/CD
- [x] Multi-stage backend Dockerfile (`temurin:21-jre-alpine`) packages runnable JAR.
- [x] Multi-stage frontend Dockerfile (`node:20-alpine`) packages standalone Next.js server.
- [x] `docker-compose.yml` orchestrates PostgreSQL, Spring Boot, and Next.js with automated healthcheck dependency ordering.
- [x] GitHub Actions CI pipeline (`.github/workflows/ci.yml`) executes automated tests and builds on every push.
