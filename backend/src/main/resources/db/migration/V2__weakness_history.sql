-- Sprint 6: Progress Dashboard & Long-Term Improvement
-- Weakness and Practice History Schema

CREATE TABLE IF NOT EXISTS user_weaknesses (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    session_id BIGINT,
    target VARCHAR(50) NOT NULL,
    category VARCHAR(50) NOT NULL,
    error_rate DOUBLE PRECISION NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'NEEDS_PRACTICE',
    is_practice BOOLEAN NOT NULL DEFAULT FALSE,
    recorded_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_user_weaknesses_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_user_weaknesses_session FOREIGN KEY (session_id) REFERENCES typing_sessions(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_user_weaknesses_user_id ON user_weaknesses(user_id);
CREATE INDEX IF NOT EXISTS idx_user_weaknesses_target ON user_weaknesses(target);
CREATE INDEX IF NOT EXISTS idx_user_weaknesses_user_target ON user_weaknesses(user_id, target, recorded_at DESC);
