-- Sprint 9 & 12: AI Typing Coach Persistence Schema

CREATE TABLE IF NOT EXISTS ai_coaching_sessions (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    typing_session_id BIGINT,
    summary VARCHAR(1000) NOT NULL,
    recommended_difficulty VARCHAR(20) NOT NULL,
    practice_focus VARCHAR(255) NOT NULL,
    next_session_goal VARCHAR(500) NOT NULL,
    provider VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_ai_coaching_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_ai_coaching_session FOREIGN KEY (typing_session_id) REFERENCES typing_sessions(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_ai_coaching_user ON ai_coaching_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_coaching_session ON ai_coaching_sessions(typing_session_id);
CREATE INDEX IF NOT EXISTS idx_ai_coaching_created ON ai_coaching_sessions(created_at);
