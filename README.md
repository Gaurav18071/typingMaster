# Flapboard · Mechanical Split-Flap Typing Engine & Intelligence Platform

A high-performance full-stack typing platform featuring an authentic split-flap departure board aesthetic, zero-latency keystroke analytics, 100% deterministic adaptive learning, advanced performance intelligence, production-grade Spring Boot JWT authentication, and an AI-powered typing coach.

---

## 1. Overview & Architecture

Flapboard reimagines the traditional typing test by blending tactile mechanical aesthetics with deep diagnostic performance intelligence. Beyond raw speed and accuracy metrics, Flapboard captures micro-hesitations, finger transition latency, error clusters, and keystroke cadence to provide actionable remediation.

```
                 INTERNET / BROWSER
                         │
                         ▼
        ┌───────────────────────────────────┐
        │  Next.js 16 / React 19 Frontend   │ (Port 3000)
        └─────────────────┬─────────────────┘
                          │
                          │ HTTPS / JSON (Bearer JWT)
                          ▼
        ┌───────────────────────────────────┐
        │  Spring Boot 3.4.2 REST API       │ (Port 8080)
        │  • Analytics & Intelligence       │
        │  • Adaptive Engine & Evaluator    │
        │  • AI Coach Orchestration         │
        └─────────┬───────────────┬─────────┘
                  │               │
                  │ (JDBC / SQL)  │ (HTTPS / JSON)
                  ▼               ▼
        ┌──────────────────┐  ┌──────────────────┐
        │ PostgreSQL 16 DB │  │ LLM Provider API │
        │ (Flyway Managed) │  │ (Gemini / OpenAI)│
        └──────────────────┘  └──────────────────┘
```

---

## 2. Advanced Performance Intelligence & Analytics Formulas

Flapboard strictly separates **deterministic mathematical calculations** from **AI natural-language coaching**:

```
Typing Session ──► PostgreSQL ──► Aggregation ──► Performance Profile ──► AI Coach ──► Adaptive Drills
```

### Deterministic Formulas:

1. **Consistency Score ($0–100\%$)**:
   Distinguishes steady, uniform velocity from erratic, high-variance typing:
   $$\text{Consistency} = \max\left(0, \min\left(100, 100 \times \left(1 - \frac{\sigma_{\text{wpm}}}{\mu_{\text{wpm}}}\right)\right)\right)$$
   where $\sigma_{\text{wpm}}$ is the sample standard deviation and $\mu_{\text{wpm}}$ is the mean WPM across sessions ($N=1 \rightarrow 100\%$, $N=0 \rightarrow 0\%$).

2. **Improvement Progression Index**:
   Measures genuine skill evolution by comparing the rolling average of recent sessions against the user's historical baseline:
   $$\Delta_{\text{wpm}} = \frac{\overline{\text{WPM}}_{\text{recent}} - \overline{\text{WPM}}_{\text{baseline}}}{\max(1, \overline{\text{WPM}}_{\text{baseline}})}, \quad \Delta_{\text{acc}} = \overline{\text{Acc}}_{\text{recent}} - \overline{\text{Acc}}_{\text{baseline}}$$
   $$\text{Improvement Index} = 0.6 \times (\Delta_{\text{wpm}} \times 100) + 0.4 \times (\Delta_{\text{acc}} \times 2)$$

3. **7-Session Moving Average**:
   Eliminates single-session anomalies by computing a 7-test rolling average for both WPM and accuracy over sequential historical points.

4. **Adaptive Practice Effectiveness**:
   Quantifies exact error reduction and accuracy improvements achieved through targeted adaptive drills:
   $$\text{Error Reduction \%} = \frac{\text{Baseline Error Rate} - \text{Post-Practice Error Rate}}{\text{Baseline Error Rate}} \times 100$$
   $$\text{Accuracy Gain} = \text{Post-Practice Accuracy} - \text{Baseline Accuracy}$$

5. **Session Quality Classification**:
   - `EXCELLENT`: $\text{WPM} \ge \mu_{\text{wpm}} \times 1.05$ and $\text{Accuracy} \ge 96.0\%$
   - `GOOD`: $\text{WPM} \ge \mu_{\text{wpm}} \times 0.95$ and $\text{Accuracy} \ge 93.0\%$
   - `ACCURACY_PROBLEM`: $\text{Accuracy} < 90.0\%$
   - `SPEED_PROBLEM`: $\text{WPM} < \mu_{\text{wpm}} \times 0.85$ and $\text{Accuracy} \ge 95.0\%$
   - `INCONSISTENT`: $\frac{\text{Backspaces}}{\text{Total Characters}} > 0.15$

---

## 3. Technology Stack

### Frontend (`/flapboard`):
- **Framework**: Next.js 16 (App Router, Turbopack, Standalone Output) & React 19
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS & Vanilla CSS Design Tokens
- **Animations**: Framer Motion & CSS 3D Mechanical Split-Flap Transitions
- **Audio Engine**: Web Audio API Procedural Synthesizer (`lib/sound.ts`)
- **API Client**: Centralized `apiClient` with `AbortController` timeouts (15s) and `ApiError` mapping

### Backend (`/backend`):
- **Language**: Java 21 (LTS)
- **Framework**: Spring Boot 3.4.2
- **Security**: Spring Security 6 (Stateless JWT Filter, BCrypt-12, Server-side IDOR defense)
- **Persistence**: Spring Data JPA & Hibernate ORM (Lazy loading, aggregate analytics queries)
- **Migrations**: Flyway (`V1__initial_schema.sql` through `V4__ai_coaching_sessions.sql`)
- **Database**: PostgreSQL 16 (Production) / H2 in PostgreSQL Mode (Testing)
- **Documentation**: Springdoc OpenAPI 2.8.5 & Swagger UI
- **Observability**: Spring Boot Actuator (`/actuator/health`)

---

## 4. API Endpoints Summary

| Domain | Method | Endpoint | Description | Auth Required |
|---|---|---|---|---|
| **Auth** | `POST` | `/api/auth/register` | Register new account & return JWT | No |
| **Auth** | `POST` | `/api/auth/login` | Authenticate user & return JWT | No |
| **Auth** | `GET` | `/api/auth/me` | Get authenticated user profile | **Yes** |
| **Typing** | `POST` | `/api/typing/sessions` | Record completed typing test session | **Yes** |
| **Typing** | `GET` | `/api/typing/sessions` | Get user sessions (supports `?page=0&size=20`) | **Yes** |
| **Typing** | `GET` | `/api/typing/sessions/{id}` | Get session details by ID (IDOR protected) | **Yes** |
| **Analytics** | `GET` | `/api/analytics/overview` | Advanced performance profile (median, consistency, streaks) | **Yes** |
| **Analytics** | `GET` | `/api/analytics/trends` | Sequential trends with 7-session rolling average | **Yes** |
| **Analytics** | `GET` | `/api/analytics/comparison` | Session-over-session comparison with velocity & error deltas | **Yes** |
| **Analytics** | `GET` | `/api/analytics/adaptive-effectiveness`| Quantifiable drill effectiveness and error reductions | **Yes** |
| **Analytics** | `GET` | `/api/analytics/character-insights`| Character/bigram mistake rates and heatmap data | **Yes** |
| **Analytics** | `GET` | `/api/analytics/records` | All-time personal records across speed and clean runs | **Yes** |
| **Adaptive** | `GET` | `/api/adaptive/current-focus` | Priority target muscle memory area | **Yes** |
| **Adaptive** | `GET` | `/api/adaptive/next-plan` | Generate calibrated practice plan | **Yes** |
| **Adaptive** | `POST` | `/api/adaptive/evaluate` | Evaluate drill result & adapt difficulty | **Yes** |
| **AI Coach** | `POST` | `/api/ai/typing-analysis` | Generate structured AI typing coaching | **Yes** |
| **Actuator** | `GET` | `/actuator/health` | Service health status | No |

---

## 5. Local Development Quickstart

### Docker Full-Stack (One Command):
```bash
cp .env.example .env
docker compose up --build
```
- **Web App**: `http://localhost:3000`
- **REST API & Swagger UI**: `http://localhost:8080/swagger-ui.html`
- **Actuator Health**: `http://localhost:8080/actuator/health`

### Running Without Docker:
```powershell
# 1. Start Backend (Java 21)
cd backend
$env:JAVA_HOME = "C:\java"
.\apache-maven-3.9.9\bin\mvn.cmd test
.\apache-maven-3.9.9\bin\mvn.cmd spring-boot:run

# 2. Start Frontend
cd flapboard
npm install
npm run dev
```

---

## 6. Automated Testing

Flapboard contains **34 automated backend tests** covering authentication, typing sessions, progress analytics, adaptive practice, and AI coaching:

```powershell
cd backend
$env:JAVA_HOME = "C:\java"
.\apache-maven-3.9.9\bin\mvn.cmd test
```
**Result**: `Tests run: 34, Failures: 0, Errors: 0, Skipped: 0` $\rightarrow$ `BUILD SUCCESS`.
