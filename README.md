# Flapboard · Mechanical Split-Flap Typing Engine & Performance Intelligence Platform

> A full-stack typing platform featuring a mechanical split-flap departure board interface, zero-latency keystroke analytics, deterministic adaptive practice, production-grade Spring Boot JWT authentication, and an LLM-based typing coach.

---

## 1. System Architecture

```
                                 WEB BROWSER
                         (Next.js 16 / React 19 Client)
                                      │
                                      ▼
                        ┌───────────────────────────┐
                        │   Split-Flap UI & Audio   │
                        │   • Mechanical 3D Flaps   │
                        │   • Web Audio Synthesizer │
                        │   • Keystroke Event Buffer│
                        └─────────────┬─────────────┘
                                      │
                                      │ HTTPS / JSON (Bearer JWT)
                                      ▼
                        ┌───────────────────────────┐
                        │  Spring Boot REST API     │
                        │  (Java 21 / Spring 3.4.2) │
                        │  • Security & Auth (JWT)  │
                        │  • Analytics & Streaks    │
                        │  • Adaptive Engine        │
                        │  • AI Coach Orchestration │
                        └──────┬─────────────┬──────┘
                               │             │
                    (JDBC/SQL) │             │ (HTTPS/JSON)
                               ▼             ▼
                     ┌──────────────────┐  ┌──────────────────┐
                     │  PostgreSQL 16   │  │   Gemini 2.5     │
                     │  (Flyway V1–V4)  │  │   LLM API        │
                     └──────────────────┘  └──────────────────┘
```

---

## 2. Tech Stack Summary

- **Frontend**: React 19, Next.js 16 (App Router, Standalone Build), TypeScript (Strict Mode), Tailwind CSS, Framer Motion, Web Audio API.
- **Backend**: Java 21 (LTS), Spring Boot 3.4.2, Spring Security 6 (Stateless JWT Filter, BCrypt-12, IDOR defense), Spring Data JPA / Hibernate.
- **Database**: PostgreSQL 16 (Flyway version-controlled migrations `V1` to `V4`), H2 in-memory mode for unit tests.
- **AI & Adaptive Training**: Google Gemini 2.5 Flash API with token bucket rate-limiting and deterministic heuristic fallback.
- **Testing & Quality**: JUnit 5, MockMvc (34 automated backend test cases), Next.js production build validation.
- **DevOps & Infrastructure**: Docker, Multi-Stage Dockerfiles (`temurin:21-jre-alpine`, `node:20-alpine`), Docker Compose, GitHub Actions CI.

---

## 3. Core Features & Capabilities

### 1. Authentic Split-Flap Departure Board Interface
- Physical 3D card flips on keystroke entry with color feedback (amber hits, red errors).
- Custom procedural mechanical audio clicks synthesized in real time via Web Audio API (`AudioContext`).
- Full support for `prefers-reduced-motion` and keyboard shortcuts (`Enter`/`Esc` restart, `P` adaptive practice).

### 2. Deterministic Performance Intelligence
- **Consistency Score ($0–100\%$)**: Computed via coefficient of variation $100 \times \max(0, 1 - \frac{\sigma_{\text{wpm}}}{\mu_{\text{wpm}}})$.
- **Improvement Progression Index**: Weighted linear comparison of recent rolling averages against baseline metrics.
- **7-Session Rolling Moving Averages**: Rolling window calculations across sequential historical points.
- **Session-over-Session Comparisons**: Delta speed ($\Delta \text{WPM}$), accuracy gain, and percentage error reductions.
- **Active Practice Streaks**: UTC calendar date tracking across daily active test sessions.

### 3. Adaptive Muscle Memory Trainer
- Continuous diagnostic tracking of single-key and bigram error rates (e.g. `th`, `er`, `qu`).
- Automatic generation of targeted repetition drills tailored to the user's specific hesitation patterns.
- Quantifiable effectiveness evaluation measuring before vs after error reduction percentages.

### 4. AI Performance Coach
- Analyzes session keystroke cadence, error clusters, and transition latency.
- Returns structured, evidence-based recommendations and next-session measurable goals.
- Deterministic fallback rules ensure coaching is always available even during LLM provider outages.

---

## 4. API Endpoints

| Domain | Method | Endpoint | Description | Auth |
|---|---|---|---|---|
| **Auth** | `POST` | `/api/auth/register` | Create new account & return JWT | Public |
| **Auth** | `POST` | `/api/auth/login` | Authenticate credentials & return JWT | Public |
| **Auth** | `GET` | `/api/auth/me` | Retrieve authenticated profile | **JWT** |
| **Typing** | `POST` | `/api/typing/sessions` | Persist completed typing test session | **JWT** |
| **Typing** | `GET` | `/api/typing/sessions` | List user sessions with pagination | **JWT** |
| **Typing** | `GET` | `/api/typing/sessions/{id}` | Retrieve session details (IDOR protected) | **JWT** |
| **Analytics** | `GET` | `/api/analytics/overview` | Performance intelligence (median, consistency, streak) | **JWT** |
| **Analytics** | `GET` | `/api/analytics/trends` | Sequential trends with 7-session rolling average | **JWT** |
| **Analytics** | `GET` | `/api/analytics/comparison` | Session-over-session velocity and error delta comparison | **JWT** |
| **Analytics** | `GET` | `/api/analytics/adaptive-effectiveness` | Quantifiable drill effectiveness and error reductions | **JWT** |
| **Analytics** | `GET` | `/api/analytics/character-insights` | Problematic key frequencies and bigram matrix | **JWT** |
| **Analytics** | `GET` | `/api/analytics/records` | All-time personal bests across speed and clean runs | **JWT** |
| **Adaptive** | `GET` | `/api/adaptive/current-focus` | Priority target muscle memory area | **JWT** |
| **Adaptive** | `GET` | `/api/adaptive/next-plan` | Generate calibrated practice plan | **JWT** |
| **Adaptive** | `POST` | `/api/adaptive/evaluate` | Evaluate drill result & adapt difficulty | **JWT** |
| **AI Coach** | `POST` | `/api/ai/typing-analysis` | Generate structured AI typing coaching | **JWT** |
| **Actuator** | `GET` | `/actuator/health` | Service health status probe | Public |

---

## 5. Local Setup & Docker Deployment

### Prerequisites:
- Docker & Docker Compose **or** Java 21 LTS + Node.js 20+

### Option A: Docker Compose (One Command)
```bash
cp .env.example .env
docker compose up --build
```
- **Web Client**: `http://localhost:3000`
- **REST API & Swagger UI**: `http://localhost:8080/swagger-ui.html`
- **Actuator Health**: `http://localhost:8080/actuator/health`

### Option B: Local Development
```powershell
# 1. Run Backend Tests & Start Spring Boot (Dev Profile)
cd backend
$env:JAVA_HOME = "C:\java"
.\apache-maven-3.9.9\bin\mvn.cmd test
.\apache-maven-3.9.9\bin\mvn.cmd spring-boot:run

# 2. Start Next.js Frontend
cd flapboard
npm install
npm run dev
```

---

## 6. Backend Production Configuration & Cloud Deployment

The Spring Boot backend is architected for zero-code configuration changes across environments via Spring Profiles (`dev`, `test`, `prod`):

### 1. Environment Variable Reference

| Variable | Description | Default (Dev) | Production Requirement |
|---|---|---|---|
| `SPRING_PROFILES_ACTIVE` | Active Spring profile | `dev` | **Required**: Set to `prod` |
| `PORT` or `SERVER_PORT` | HTTP server listening port | `8080` | Assigned by cloud host (Render, Railway, Heroku, ECS) |
| `SPRING_DATASOURCE_URL` | JDBC database connection string | `jdbc:h2:file:./flapboard-data` | **Required**: `jdbc:postgresql://<host>:5432/<db>` |
| `SPRING_DATASOURCE_USERNAME` | PostgreSQL database username | `sa` | **Required**: Cloud DB user |
| `SPRING_DATASOURCE_PASSWORD` | PostgreSQL database password | `""` | **Required**: Cloud DB password |
| `JWT_SECRET` | 256-bit+ Base64 HMAC-SHA256 secret key | Dev default key | **Required**: Secure 32+ byte random string |
| `JWT_EXPIRATION_MS` | JWT validity lifetime in milliseconds | `86400000` (24h) | Optional (defaults to 24h) |
| `FRONTEND_URL` / `CORS_ALLOWED_ORIGINS` | Permitted browser origins for CORS | `http://localhost:3000` | **Required**: Production frontend domain |
| `LLM_API_KEY` | Google Gemini API key for AI coach | `""` (bypassed) | Optional (falls back to deterministic coach if empty) |
| `LLM_MODEL` | Gemini LLM model identifier | `gemini-2.5-flash` | Optional |
| `SWAGGER_ENABLED` | Expose Swagger UI in production | `false` | Optional (default `false` in prod for security) |
| `API_DOCS_ENABLED` | Expose `/v3/api-docs` | `false` | Optional (default `false` in prod for security) |

### 2. Database Migration Strategy (Flyway)
- **Production (`prod`)**: Uses `ddl-auto: validate` with automated Flyway migrations (`V1` to `V4`). Destructive operations (`create-drop`) are strictly prohibited.
- **Development (`dev`)**: Uses `ddl-auto: update` with local file-backed H2 (PostgreSQL compatibility mode).
- **Test (`test`)**: Uses `ddl-auto: create-drop` with transient in-memory H2.

### 3. Production Health Probes
- **Liveness & Readiness**: `GET /actuator/health` returns `{"status":"UP"}` without leaking internal credentials.
- Container healthchecks ping this endpoint every 15s.

---

## 7. Automated Testing & Quality Verification

Flapboard contains **34 comprehensive automated tests** across all backend layers:
- `AdaptiveEngineTest`: Validates weakness classification, difficulty calibration, and drill generation.
- `AiCoachControllerTest`: Validates LLM prompt assembly, rate limiting, and deterministic fallback.
- `AnalyticsControllerTest`: Validates consistency formula, median WPM, moving averages, comparison deltas, and user isolation.
- `AuthControllerTest`: Validates registration, password validation, JWT generation, and login failures.
- `ProgressControllerTest`: Validates personal records, trends, and dashboard aggregates.
- `TypingSessionAuthorizationTest`: Validates IDOR defenses ensuring users cannot access or tamper with other accounts.

```powershell
$env:JAVA_HOME = "C:\java"; .\apache-maven-3.9.9\bin\mvn.cmd test
# Result: Tests run: 34, Failures: 0, Errors: 0, Skipped: 0 (BUILD SUCCESS)
```

---

## 8. Resume-Ready Technical Summary & Bullets

### Project Description:
> "Architected and developed Flapboard, a full-stack mechanical typing platform and intelligence engine built with React 19, Next.js 16, TypeScript, Java 21, Spring Boot 3.4, Spring Security, JPA, and PostgreSQL. Features real-time split-flap UI animations, zero-latency keystroke analytics, a deterministic adaptive learning engine, and LLM-powered performance coaching."

### Resume Bullets:
- **Engineered Full-Stack Architecture**: Built a high-performance typing platform using Spring Boot 3.4, Java 21, React 19, and Next.js 16, supporting authenticated typing sessions, personal best tracking, and automated 7-session moving averages.
- **Implemented Deterministic Performance Intelligence**: Developed mathematical calculation engines for median WPM, standard deviation consistency scoring, and session-over-session error reduction deltas, strictly separating deterministic analytics from AI natural-language coaching.
- **Integrated AI & Adaptive Muscle Memory Drills**: Designed an adaptive training engine that detects recurring character/bigram hesitation bottlenecks, generating targeted practice routines with LLM performance coaching and deterministic fallback rules.
- **Enforced Production Security & CI/CD**: Containerized the application using multi-stage Docker builds, configured PostgreSQL Flyway migrations, implemented stateless JWT security with server-side IDOR defenses, and automated CI pipelines with GitHub Actions.

---

## 9. Technical Interview Talking Points

1. **Why React & Next.js?**
   React provides component modularity and declarative UI state management for interactive 3D split-flap cards. Next.js 16 delivers optimized standalone Docker builds, fast page loads, and native TypeScript support.

2. **Why Spring Boot for the Backend?**
   Spring Boot 3.4 with Java 21 provides enterprise-grade type safety, mature ecosystem libraries (Spring Security, Spring Data JPA), dependency injection, and centralized exception handling (`@RestControllerAdvice`).

3. **Why Stateless JWT Security?**
   Stateless JWT tokens eliminate server-side session memory overhead, making the backend horizontally scalable behind load balancers while enforcing cryptographic integrity on user identities.

4. **Why Spring Data JPA & Hibernate?**
   JPA simplifies database operations with type-safe repositories, version-controlled Flyway migrations, and SQL aggregate query pushdown (`AVG`, `MAX`, `SUM`) to minimize database roundtrips.

5. **Why PostgreSQL?**
   PostgreSQL provides ACID compliance, strong relational integrity between users, sessions, and weaknesses, and relational indexing on foreign keys (`user_id`, `completed_at`).

6. **Why Deterministic Analytics Instead of LLM Calculations?**
   LLMs can hallucinate and have higher latency. Deterministic mathematical algorithms calculate exact metrics (WPM, accuracy, standard deviation consistency) instantaneously with 100% accuracy. The LLM is used strictly for interpretive coaching and synthesis.

7. **How Does the AI Coach Work?**
   The backend aggregates the user's verified session metrics and historical baselines into a structured prompt sent to the Gemini LLM. Responses are parsed into structured JSON DTOs matching schema constraints.

8. **What Happens When the LLM Is Unavailable or Rate-Limited?**
   A dedicated `DeterministicFallbackCoachService` evaluates numerical thresholds (e.g. error count, speed gap) and generates coaching directives without interrupting the user experience.

9. **How Does Adaptive Training Work?**
   The engine analyzes uncorrected and corrected keystroke mistakes, groups them into character, bigram, or word clusters, and calculates target error rates. It then generates calibrated drills targeting those exact keys.

10. **How Are User Resources Protected Against IDOR?**
    All resource fetches (e.g. `/api/typing/sessions/{id}`) extract the authenticated `UserPrincipal` from the JWT and verify that `session.getUser().getId().equals(user.getId())`, throwing `403 Forbidden` if mismatched.

11. **How Does Docker Fit into the Architecture?**
    Multi-stage Dockerfiles compile the Next.js frontend into a lightweight standalone Alpine image and package the Java backend into a Temurin JRE container. Docker Compose orchestrates the frontend, backend, and PostgreSQL with automatic health checks.

12. **How Does GitHub Actions CI Work?**
    Every push triggers automated Maven compilation, running all 34 backend unit/integration tests, and executing Next.js TypeScript validation and production builds.

13. **How Are Procedural Audio Sounds Generated?**
    Audio clicks are synthesized dynamically in the browser using the Web Audio API (`AudioContext`) with short noise bursts and gain envelopes, eliminating external MP3 audio latency.

14. **What Would You Improve at Scale?**
    Implement Redis caching for user personal bests and aggregate profiles, introduce Kafka/RabbitMQ message queues for asynchronous LLM analysis, and integrate Prometheus/Grafana metrics dashboards.
