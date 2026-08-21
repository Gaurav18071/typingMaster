# Changelog

All notable changes to the **Flapboard** typing platform are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-08-22

### Added
- **Split-Flap Mechanical Typing Engine**: Authentic airport departure board aesthetics with 3D flip card animations and zero-latency keystroke response.
- **Procedural Mechanical Audio Engine**: Dynamic audio synthesis via Web Audio API (`AudioContext`) for realistic keystroke feedback without external MP3 latency.
- **Spring Boot 3.4 REST API & Persistence**: Java 21 LTS backend with Spring Security 6 stateless JWT authentication and Flyway-managed PostgreSQL migrations (`V1` to `V4`).
- **Deterministic Performance Intelligence**:
  - Sample standard deviation consistency score ($100 \times (1 - \sigma / \mu)$).
  - Improvement progression index comparing recent rolling averages against baseline.
  - 7-session rolling moving average trajectory curves.
  - UTC calendar active practice streak calculation.
  - Session-over-session velocity and error reduction comparisons.
- **Adaptive Muscle Memory Trainer**: Diagnostic engine targeting single-key and bigram error patterns (`th`, `er`, `qu`) with customizable practice drills.
- **AI Performance Coach**: LLM-powered performance interpretation with structured JSON output, paired with a deterministic rule-based fallback service.
- **Observability & API Documentation**: Springdoc OpenAPI / Swagger UI (`/swagger-ui.html`), Actuator health probes (`/actuator/health`), and structured Postman test collection.
- **Containerization & CI/CD**: Multi-stage Dockerfiles (`node:20-alpine`, `temurin:21-jre-alpine`), Docker Compose stack, and GitHub Actions CI workflow.
- **Accessibility & UX**: Full keyboard navigation, `prefers-reduced-motion` support, custom 404 page, and client error boundaries.

### Security
- Passwords hashed with BCrypt-12.
- Server-side IDOR defense enforcing strict JWT user ownership on all personal sessions and analytics endpoints.
- AI token bucket rate-limiting protecting against unbounded LLM consumption.
- Zero committed secrets or credentials in git tracking.
