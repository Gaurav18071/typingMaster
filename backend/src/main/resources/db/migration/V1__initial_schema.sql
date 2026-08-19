-- Sprint 5: User Accounts, Authentication & Persistent Progress
-- Initial PostgreSQL Flyway Schema

CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    display_name VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

CREATE TABLE IF NOT EXISTS typing_sessions (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    mode VARCHAR(50) NOT NULL,
    duration_seconds DOUBLE PRECISION NOT NULL,
    wpm INTEGER NOT NULL,
    raw_wpm INTEGER NOT NULL,
    accuracy DOUBLE PRECISION NOT NULL,
    cpm INTEGER NOT NULL,
    total_characters INTEGER NOT NULL,
    correct_characters INTEGER NOT NULL,
    incorrect_characters INTEGER NOT NULL,
    corrected_errors INTEGER NOT NULL,
    uncorrected_errors INTEGER NOT NULL,
    backspace_count INTEGER NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_typing_sessions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_typing_sessions_user_id ON typing_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_typing_sessions_completed_at ON typing_sessions(completed_at);
CREATE INDEX IF NOT EXISTS idx_typing_sessions_user_completed ON typing_sessions(user_id, completed_at DESC);
