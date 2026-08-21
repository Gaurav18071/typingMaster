# Technical Debt & Future Architecture Roadmap

This document outlines known architectural trade-offs, limitations, and future scalability milestones for the Flapboard platform.

---

## 1. Identified Technical Debt & Roadmap Items

| Item | Description | Impact | Priority | Recommended Future Solution |
|---|---|---|---|---|
| **In-Memory Caching** | User personal bests and 7-day aggregates are currently queried directly from PostgreSQL via indexed SQL aggregates. | Under extreme concurrent user load ($>10,000$ RPS), repeated aggregate queries could increase database CPU utilization. | **P2 (Medium)** | Introduce Redis caching for user dashboard overviews with cache invalidation on session creation. |
| **Asynchronous AI Queues** | AI coaching requests currently execute synchronously within a 15-second client timeout window. | If third-party LLM providers experience severe latency spikes, client requests wait up to the timeout before triggering fallback. | **P2 (Medium)** | Decouple AI analysis using RabbitMQ or Kafka message queues with WebSocket/SSE client notifications. |
| **Historical Session Partitioning** | All typing sessions reside in a single `typing_sessions` table with composite indexes on `(user_id, completed_at)`. | Table will grow linearly over multi-year user activity. | **P3 (Low)** | Implement PostgreSQL declarative range partitioning by month or year on `completed_at`. |
| **Comprehensive E2E Browser Suite** | Integration testing is currently executed via JUnit 5 MockMvc (34 tests) and Next.js static build validations. | UI visual regressions or browser-specific rendering bugs require manual testing or browser subagents. | **P3 (Low)** | Add Playwright or Cypress end-to-end automation in GitHub Actions for full headless browser testing. |

---

## 2. Bug Triage Status (v1.0.0 Release)

- **P0 (Production Blocker)**: **0**
- **P1 (Major Issue)**: **0**
- **P2 (Non-blocking / Future Optimization)**: **2** (Redis caching, Async AI queue)
- **P3 (Cosmetic / Scalability Milestone)**: **2** (Table partitioning, E2E browser automation)
