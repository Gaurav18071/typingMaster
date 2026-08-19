-- Sprint 7: Adaptive Learning Engine & User Skills Schema

CREATE TABLE IF NOT EXISTS user_skills (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    target VARCHAR(50) NOT NULL,
    skill_category VARCHAR(50) NOT NULL,
    level INT NOT NULL DEFAULT 1,
    mastery_score DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    status VARCHAR(30) NOT NULL DEFAULT 'DETECTED',
    consecutive_successes INT NOT NULL DEFAULT 0,
    consecutive_failures INT NOT NULL DEFAULT 0,
    total_practice_count INT NOT NULL DEFAULT 0,
    last_accuracy DOUBLE PRECISION,
    last_wpm INT,
    last_practiced_at TIMESTAMP WITH TIME ZONE,
    next_review_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_user_skills_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT uq_user_skills_user_target UNIQUE (user_id, target)
);

CREATE TABLE IF NOT EXISTS adaptive_practice_sessions (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    skill_id BIGINT,
    primary_target VARCHAR(50) NOT NULL,
    secondary_targets VARCHAR(255),
    difficulty_level INT NOT NULL DEFAULT 1,
    practice_mode VARCHAR(50) NOT NULL,
    prompt_text TEXT NOT NULL,
    target_accuracy DOUBLE PRECISION NOT NULL,
    actual_accuracy DOUBLE PRECISION,
    actual_wpm INT,
    duration_seconds DOUBLE PRECISION,
    previous_mastery DOUBLE PRECISION,
    new_mastery DOUBLE PRECISION,
    level_change INT DEFAULT 0,
    explanation TEXT,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_adaptive_sessions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_adaptive_sessions_skill FOREIGN KEY (skill_id) REFERENCES user_skills(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_user_skills_user_id ON user_skills(user_id);
CREATE INDEX IF NOT EXISTS idx_user_skills_user_status ON user_skills(user_id, status);
CREATE INDEX IF NOT EXISTS idx_user_skills_user_review ON user_skills(user_id, next_review_at);
CREATE INDEX IF NOT EXISTS idx_adaptive_sessions_user_completed ON adaptive_practice_sessions(user_id, completed_at DESC);
