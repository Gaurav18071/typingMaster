# Flapboard · Mechanical Split-Flap Typing Engine & Intelligence Platform

A high-performance full-stack typing platform featuring an authentic split-flap departure board aesthetic, zero-latency keystroke analytics, 100% deterministic adaptive learning, production-grade Spring Boot JWT authentication, and an AI-powered typing coach.

---

## 1. Overview & Vision

Flapboard reimagines the traditional typing test by blending tactile mechanical aesthetics with deep diagnostic performance intelligence. Beyond raw speed and accuracy metrics, Flapboard captures micro-hesitations, finger transition latency, error clusters, and keystroke cadence to provide actionable remediation.

### Key Capabilities:
- **Mechanical Split-Flap Display**: Real-time tile flipping animation driven by pure CSS and Web Audio API synthesizer clicks.
- **Micro-Cadence Analytics**: Tracks net WPM, raw WPM, CPM, accuracy, error correction latency, hesitation bursts, and bigram flow.
- **Deterministic Adaptive Engine**: Calculates skill mastery across key and word groups, generating targeted practice plans that scale dynamically across 4 difficulty tiers.
- **AI Performance Coach**: Leverages backend LLM inference (Google Gemini / OpenAI compatible) with automated fallback to deterministic rule engines for quantitative keystroke coaching.
- **Stateless JWT Security**: Spring Security 6 architecture with strict IDOR protections and server-side authorization enforcement.
- **Enterprise Observability**: Centralized `@RestControllerAdvice` error formatting, Spring Boot Actuator health checks, and interactive OpenAPI / Swagger UI.

---

## 2. System Architecture

```
                                  +--------------------------------------------------+
                                  |            React 19 / Next.js 16 Frontend        |
                                  |    (App Router, Turbopack, Framer Motion, Audio) |
                                  +------------------------+-------------------------+
                                                           |
                                                           | HTTP / JSON (Bearer JWT)
                                                           v
+--------------------------------------------------------------------------------------------------------------------+
|                                           Spring Boot 3.4.2 REST Backend                                           |
|                                                                                                                    |
|   +------------------------------------------------------------------------------------------------------------+   |
|   |                                          Spring Security 6 Pipeline                                        |   |
|   |         CorsFilter  -->  JwtAuthenticationFilter  -->  SecurityContextHolder  -->  MethodSecurity          |   |
|   +------------------------------------------------------------------------------------------------------------+   |
|                                                          |                                                         |
|         +-----------------------+------------------------+------------------------+-----------------------+        |
|         |                       |                        |                        |                       |        |
|         v                       v                        v                        v                       v        |
|   AuthController      TypingSessionController    ProgressController       AdaptiveController       AiCoachController |
|         |                       |                        |                        |                       |        |
|         +-----------------------+------------------------+------------------------+-----------------------+        |
|                                                          |                                                         |
|   +------------------------------------------------------------------------------------------------------------+   |
|   |                                                Service Layer                                               |   |
|   |    AuthService · UserService · TypingSessionService · ProgressAnalyticsService · AdaptiveEngineService    |   |
|   |                                                      |                                                     |   |
|   |                                             AiCoachService                                                 |   |
|   |                                        /                      \                                            |   |
|   |                          LlmClient (Gemini/OpenAI)    DeterministicFallbackCoach                           |   |
|   +------------------------------------------------------------------------------------------------------------+   |
|                                                          |                                                         |
|   +------------------------------------------------------------------------------------------------------------+   |
|   |                                            Spring Data JPA / ORM                                           |   |
|   |         UserRepository · TypingSessionRepository · UserWeaknessRepository · UserSkillRepository            |   |
|   +------------------------------------------------------------------------------------------------------------+   |
|                                                          |                                                         |
+----------------------------------------------------------+---------------------------------------------------------+
                                                           |
                                                           v
                                         +-----------------------------------+
                                         |         PostgreSQL Database       |
                                         |    (Persistent Schema & Indexes)  |
                                         +-----------------------------------+
```

---

## 3. Technology Stack

### Frontend (`/flapboard`):
- **Framework**: Next.js 16 (App Router, Turbopack) & React 19
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS & Vanilla CSS Design Tokens
- **Animations**: Framer Motion & CSS 3D Transforms
- **Audio Engine**: Web Audio API Procedural Synthesizer (`lib/sound.ts`)
- **State Management**: Custom Non-Reactive Keystroke Buffers (`hooks/use-typing-engine.ts`) & React Context Auth

### Backend (`/backend`):
- **Language**: Java 21 (LTS)
- **Framework**: Spring Boot 3.4.2
- **Security**: Spring Security 6 (Stateless JWT Filter, BCrypt-12, Method Security)
- **Persistence**: Spring Data JPA & Hibernate ORM
- **Database**: PostgreSQL (Production) / H2 in PostgreSQL Mode (Dev & Testing)
- **Token Handling**: JJWT (`io.jsonwebtoken` 0.12.6) with HMAC-SHA256
- **Documentation**: Springdoc OpenAPI 2.8.5 & Swagger UI
- **Observability**: Spring Boot Actuator (`/actuator/health`)

### Testing & Quality:
- **Backend Testing**: JUnit 5, Spring Boot Test, MockMvc (29 automated tests)
- **API Testing**: Postman Collection (`/postman/Flapboard_Auth_API.postman_collection.json`)

---

## 4. Security & Authorization Model

1. **Stateless JWT Flow**:
   - Client sends credentials to `POST /api/auth/login`.
   - Server verifies credentials with `AuthenticationManager` and issues a signed HMAC-SHA256 token valid for 24 hours.
   - All subsequent requests include `Authorization: Bearer <token>`.
   - `JwtAuthenticationFilter` validates signature, extracts claims, and populates `SecurityContextHolder`.
2. **Strict Server-Side IDOR Defense**:
   - Access to user typing sessions (`GET /api/typing/sessions/{id}`) and AI analyses (`POST /api/ai/typing-analysis` with `sessionId`) strictly verifies `session.getUser().getId().equals(principal.getId())`.
   - Unauthorized cross-user access attempts immediately yield `403 Forbidden` with a standardized error structure.
3. **Password Security**:
   - Passwords hashed using `BCryptPasswordEncoder(12)`.
   - Password fields are annotated with `@JsonProperty(access = JsonProperty.Access.WRITE_ONLY)` and omitted from all API responses and logs.
4. **Prompt Injection Mitigation**:
   - User-typed text and error patterns are encapsulated within delimited untrusted performance blocks with clear boundary markers.
   - LLM system instructions command strict JSON output parsing with zero commentary.

---

## 5. API Documentation & OpenAPI Specification

Interactive Swagger UI documentation is available out of the box when running the backend:

- **Swagger UI**: `http://localhost:8080/swagger-ui.html`
- **OpenAPI JSON Docs**: `http://localhost:8080/v3/api-docs`
- **Health Check**: `http://localhost:8080/actuator/health`

### API Endpoint Summary:

| Domain | Method | Endpoint | Description | Auth Required |
|---|---|---|---|---|
| **Auth** | `POST` | `/api/auth/register` | Register new account & return JWT | No |
| **Auth** | `POST` | `/api/auth/login` | Authenticate user & return JWT | No |
| **Auth** | `GET` | `/api/auth/me` | Get authenticated user profile | **Yes** |
| **Users** | `GET` | `/api/users/me/profile` | Get user account metadata | **Yes** |
| **Users** | `GET` | `/api/users/me/progress` | Get aggregate speed/accuracy summary | **Yes** |
| **Typing** | `POST` | `/api/typing/sessions` | Record completed typing test session | **Yes** |
| **Typing** | `GET` | `/api/typing/sessions` | Get user sessions (supports `?page=0&size=20`) | **Yes** |
| **Typing** | `GET` | `/api/typing/sessions/{id}` | Get session details by ID (IDOR protected) | **Yes** |
| **Progress** | `GET` | `/api/progress/overview` | Get dashboard overview metrics | **Yes** |
| **Progress** | `GET` | `/api/progress/trends` | Get sequential performance data points | **Yes** |
| **Progress** | `GET` | `/api/progress/records` | Get personal best records | **Yes** |
| **Progress** | `GET` | `/api/progress/weaknesses` | Get active weakness remediation status | **Yes** |
| **Adaptive** | `GET` | `/api/adaptive/current-focus` | Get prioritized target muscle memory area | **Yes** |
| **Adaptive** | `GET` | `/api/adaptive/next-plan` | Generate calibrated practice plan | **Yes** |
| **Adaptive** | `POST` | `/api/adaptive/evaluate` | Evaluate drill result & adapt difficulty | **Yes** |
| **Adaptive** | `GET` | `/api/adaptive/skills` | Get comprehensive skill profile | **Yes** |
| **AI Coach** | `POST` | `/api/ai/typing-analysis` | Generate structured AI typing coaching | **Yes** |
| **Actuator** | `GET` | `/actuator/health` | Service health status | No |

---

## 6. Environment Variables & Configuration

| Variable | Description | Default (Dev/Test) | Production Example |
|---|---|---|---|
| `SPRING_PROFILES_ACTIVE` | Active Spring profile | `dev` | `prod` |
| `JWT_SECRET` | 256-bit Base64 HMAC secret key | Pre-configured dev secret | `404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970` |
| `JWT_EXPIRATION_MS` | Token validity duration (ms) | `86400000` (24h) | `86400000` |
| `SPRING_DATASOURCE_URL` | JDBC database URL | `jdbc:h2:file:./flapboard-data` | `jdbc:postgresql://localhost:5432/flapboard` |
| `SPRING_DATASOURCE_USERNAME` | Database username | `sa` | `postgres` |
| `SPRING_DATASOURCE_PASSWORD` | Database password | `""` | `YourSecretPassword` |
| `CORS_ALLOWED_ORIGINS` | Comma-separated allowed origins | `http://localhost:3000,http://127.0.0.1:3000` | `https://typing.yourdomain.com` |
| `LLM_API_KEY` | LLM Provider API Key (Optional) | `""` (Uses deterministic engine) | `AIzaSyD...` |
| `LLM_MODEL` | LLM model identifier | `gemini-2.5-flash` | `gemini-2.5-flash` |
| `NEXT_PUBLIC_API_URL` | Frontend API client base URL | `http://localhost:8080` | `https://api.yourdomain.com` |

---

## 7. Local Development & Quickstart

### Prerequisites:
- **Java 21+ (LTS)**
- **Node.js 18+ & npm**

### 1. Run Spring Boot Backend
```powershell
cd backend
$env:JAVA_HOME = "C:\java"

# Run all 29 automated tests
.\apache-maven-3.9.9\bin\mvn.cmd test

# Start the Spring Boot application (port 8080)
.\apache-maven-3.9.9\bin\mvn.cmd spring-boot:run
```

### 2. Run Next.js Frontend
```powershell
cd flapboard

# Install dependencies (if needed)
npm install

# Start the development server (port 3000)
npm run dev

# Run production build check
npm run build
```

---

## 8. Postman Test Suite

Import the comprehensive test collection located at:
`postman/Flapboard_Auth_API.postman_collection.json`

The collection contains 7 organized test folders:
1. `01 Authentication`: Registration, Conflict handling, Validation rules, Login, and Profile checks.
2. `02 Typing Sessions`: Session persistence, Paginated queries, and ID retrieval.
3. `03 Progress & Dashboard`: Trend analytics, Personal records, and Overview aggregation.
4. `04 Adaptive Training Engine`: Dynamic plan generation and drill evaluation.
5. `05 AI Typing Coach`: Direct metrics analysis and session-based coaching.
6. `06 Security & Authorization`: Unauthorized access and token invalidation checks.
7. `07 Observability & Health`: Spring Boot Actuator health probe validation.

---

## 9. Security & Compliance Checklist

- [x] Stateless JWT authentication with HMAC-SHA256 signature verification.
- [x] Zero secrets or API keys stored in source code; all loaded via environment variables.
- [x] BCrypt(12) password hashing with zero plaintext password persistence.
- [x] Server-side authorization verification preventing IDOR attacks.
- [x] Centralized `@RestControllerAdvice` error formatting with zero stack trace or SQL leakage.
- [x] Rate limiting per user on AI endpoints to prevent quota exhaustion.
- [x] Input sanitization and prompt injection defenses in LLM orchestration.
