# Flapboard · Mechanical Split-Flap Typing Engine & Intelligence Platform

A high-performance full-stack typing platform featuring a mechanical split-flap display aesthetic, zero-latency keystroke analytics, 100% deterministic adaptive learning, production-grade Spring Boot JWT authentication, and an AI-powered typing performance coach.

---

## 1. System Architecture

```
React (Next.js) Frontend
       │  (HTTP / JSON)
       ▼
Spring Security & CORS Filter
       │
JWT Authentication Filter (Bearer token validation)
       │
Spring MVC REST Controllers (@RestController)
       │
Spring Service Layer (@Service - Business logic, AI orchestrator, & validation)
       │
   ┌───┴───────────────────────────────┐
   ▼                                   ▼
LlmClient (Gemini/OpenAI)    Deterministic Fallback Engine
   │                                   │
   └───────────────┬───────────────────┘
                   ▼
Spring Data JPA Repositories (@Repository)
                   │
           PostgreSQL Database
```

---

## 2. Technology Stack

### Frontend (`/flapboard`):
- **Framework**: Next.js 16 (App Router, Turbopack) & React 19
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS & Vanilla CSS Design System
- **State & Hooks**: Custom non-reactive keystroke engine (`useTypingEngine`), `useAuth` React Context
- **Animation**: Split-Flap mechanical character transitions, Framer Motion staggered reveals & Web Audio API synthesis
- **AI UI**: Asynchronous AI Coaching Card with live cadence analysis and direct adaptive practice integration

### Backend (`/backend`):
- **Language**: Java 21 (LTS)
- **Framework**: Spring Boot 3.4.2
- **Security**: Spring Security 6 (Stateless JWT Filter, BCrypt hashing, Method Security)
- **AI Layer**: `LlmClient` interface, `GeminiLlmClient`, `DeterministicFallbackCoachService`, `AiRateLimiter`
- **Persistence**: Spring Data JPA & Hibernate ORM
- **Database**: PostgreSQL (Production) / H2 in PostgreSQL Mode (Development & Testing)
- **Token Handling**: JJWT (`io.jsonwebtoken` 0.12.6) with HMAC-SHA256 signatures

### Testing & Validation:
- **Unit & Integration Tests**: JUnit 5, Spring Boot Test, MockMvc (26 automated backend tests)
- **API Testing**: Postman Collection (`/postman/Flapboard_Auth_API.postman_collection.json` with 11 test suites)

---

## 3. AI Typing Coach Architecture (Sprint 9)

```
User completes typing test
        ↓
Typing session stored in PostgreSQL
        ↓
Backend calculates performance metrics
        ↓
AI analysis service receives structured performance data
        ↓
LLM analyzes weaknesses (or Deterministic Fallback if offline/no key)
        ↓
Structured JSON AI response validated
        ↓
Frontend displays AI coaching card with Framer Motion reveal
        ↓
User clicks "Practice AI Focus" to launch targeted adaptive drill
```

### Key AI Design Principles:
1. **Zero Client-Side LLM Exposure**: The frontend never communicates directly with LLM providers; `${LLM_API_KEY}` is kept securely on the Spring Boot backend only.
2. **Non-Blocking User Experience**: Normal typing results and speed charts render immediately. AI analysis loads asynchronously in the background.
3. **Deterministic Fallback Engine**: If no LLM API key is configured or the provider is unavailable, `DeterministicFallbackCoachService` produces quantitative, evidence-based recommendations.
4. **Prompt Injection Mitigation**: All user-typed text is isolated in delimited data blocks, explicitly preventing arbitrary typing test text from altering coaching instructions.
5. **Strict Data Privacy**: Session data is retrieved solely using the authenticated user identity (`UserPrincipal`) from the verified JWT.

---

## 4. Configuration & Environment Variables

| Variable | Description | Default (Dev/Test) | Production Example |
|---|---|---|---|
| `JWT_SECRET` | 256-bit Base64-encoded secret key for signing JWTs | Pre-configured dev secret | `404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970` |
| `JWT_EXPIRATION_MS` | Token validity duration in milliseconds | `86400000` (24 hours) | `86400000` |
| `LLM_API_KEY` | API Key for LLM provider (Gemini, OpenAI, Groq) | `""` (Uses deterministic engine) | `AIzaSyD...` |
| `LLM_MODEL` | LLM model identifier | `gemini-2.5-flash` | `gemini-2.5-flash` or `gpt-4o-mini` |
| `LLM_API_ENDPOINT` | LLM API generate content endpoint | Google Gemini generateContent URL | `https://generativelanguage.googleapis.com/v1beta/models/...` |
| `AI_ENABLED` | Global flag to enable/disable AI coach | `true` | `true` |
| `SPRING_DATASOURCE_URL` | JDBC database URL | `jdbc:h2:file:./flapboard-data` | `jdbc:postgresql://localhost:5432/flapboard` |
| `SPRING_DATASOURCE_USERNAME` | Database username | `sa` | `postgres` |
| `SPRING_DATASOURCE_PASSWORD` | Database password | `""` | `YourPostgresPassword` |
| `CORS_ALLOWED_ORIGINS` | Comma-separated allowed frontend origins | `http://localhost:3000,http://127.0.0.1:3000` | `https://typing.yourdomain.com` |
| `NEXT_PUBLIC_API_URL` | Frontend API client base URL | `http://localhost:8080` | `https://api.yourdomain.com` |

---

## 5. Running the Application

### A. Run Spring Boot Backend
```powershell
cd backend
# Set JAVA_HOME to Java 21+
$env:JAVA_HOME = "C:\java"

# Run all 26 automated integration tests
.\apache-maven-3.9.9\bin\mvn.cmd test

# Run application server (port 8080)
.\apache-maven-3.9.9\bin\mvn.cmd spring-boot:run
```
*Backend runs on `http://localhost:8080`*

### B. Run Next.js Frontend
```powershell
cd flapboard

# Install dependencies (if needed)
npm install

# Run dev server (port 3000)
npm run dev

# Run production build check
npm run build
```
*Frontend runs on `http://localhost:3000`*

---

## 6. Postman API Testing

Import the collection located at:
`postman/Flapboard_Auth_API.postman_collection.json`

Test scenarios included:
1. `POST /api/auth/register` (201 Created)
2. `POST /api/auth/register` Duplicate Email (409 Conflict)
3. `POST /api/auth/register` Validation Constraints (400 Bad Request)
4. `POST /api/auth/login` (200 OK)
5. `POST /api/auth/login` Invalid Credentials (401 Unauthorized)
6. `GET /api/auth/me` Authenticated (200 OK)
7. `POST /api/typing/sessions` Create Session (201 Created)
8. `POST /api/ai/typing-analysis` Unauthenticated (401 Unauthorized)
9. `POST /api/ai/typing-analysis` Authenticated Direct Metrics (200 OK)
10. `POST /api/ai/typing-analysis` By Session ID (200 OK)
11. `POST /api/ai/typing-analysis` Prompt Injection Security Handling (200 OK)
