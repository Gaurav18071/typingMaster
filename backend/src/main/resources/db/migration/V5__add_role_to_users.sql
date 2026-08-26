-- V5: Add missing role column to users table
-- V1 created the users table without the role column,
-- but the User entity maps @Enumerated(EnumType.STRING) role field.
-- Existing rows receive the default value 'USER'.

ALTER TABLE users
    ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'USER';
