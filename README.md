# Flapboard · Mechanical Split-Flap Typing Engine & Intelligence Platform

A high-performance full-stack typing platform featuring a mechanical split-flap display aesthetic, zero-latency keystroke analytics, 100% deterministic adaptive learning, and production-grade Spring Boot JWT authentication.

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
Spring Service Layer (@Service - Business logic & validation)
       │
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
- **Animation**: Split-Flap mechanical character transitions & Web Audio API synthesis

### Backend (`/backend`):
- **Language**: Java 21 (LTS)
- **Framework**: Spring Boot 3.4.2
- **Security**: Spring Security 6 (Stateless JWT Filter, BCrypt hashing, Method Security)
- **Persistence**: Spring Data JPA & Hibernate ORM
- **Database**: PostgreSQL (Production) / H2 in PostgreSQL Mode (Development & Testing)
- **Token Handling**: JJWT (`io.jsonwebtoken` 0.12.6) with HMAC-SHA256 signatures

### Testing & Validation:
- **Unit & Integration Tests**: JUnit 5, Spring Boot Test, MockMvc
- **API Testing**: Postman Collection (`/postman/Flapboard_Auth_API.postman_collection.json`)

---

## 3. Authentication & Security Flow

1. **User Registration** (`POST /api/auth/register`):
   - Accepts `name`, `email`, `password`.
   - Validates constraints (`@Email`, `@Size`, `@NotBlank`).
   - Rejects duplicate emails with `409 Conflict`.
   - Hashes password using `BCryptPasswordEncoder` (12 rounds).
   - Persists user with `Role.USER`.
   - Issues signed 24-hour HMAC-SHA256 JWT containing user claims.
2. **User Login** (`POST /api/auth/login`):
   - Authenticates credentials via Spring `AuthenticationManager`.
   - Returns `{ token, tokenType: "Bearer", user: { id, name, email, role, createdAt } }`.
3. **Protected Endpoints** (`GET /api/auth/me`, `/api/typing/**`, `/api/progress/**`, `/api/adaptive/**`):
   - `JwtAuthenticationFilter` intercepts request, extracts `Bearer <token>`, validates signature & expiry, and sets `SecurityContextHolder`.
   - Identity is strictly retrieved from authenticated `UserPrincipal`.

---

## 4. Configuration & Environment Variables

| Variable | Description | Default (Dev/Test) | Production Example |
|---|---|---|---|
| `JWT_SECRET` | 256-bit Base64-encoded secret key for signing JWTs | Pre-configured dev secret | `404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970` |
| `JWT_EXPIRATION_MS` | Token validity duration in milliseconds | `86400000` (24 hours) | `86400000` |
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

# Run tests
.\apache-maven-3.9.9\bin\mvn.cmd test

# Run application
.\apache-maven-3.9.9\bin\mvn.cmd spring-boot:run
```
*Backend runs on `http://localhost:8080`*

### B. Run Next.js Frontend
```powershell
cd flapboard

# Install dependencies (if needed)
npm install

# Run dev server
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
7. `GET /api/auth/me` Unauthenticated (401 Unauthorized)
8. `GET /api/auth/me` Invalid Token (401 Unauthorized)
