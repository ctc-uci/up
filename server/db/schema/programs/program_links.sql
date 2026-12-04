CREATE TABLE program_links (
    id SERIAL PRIMARY KEY,
    program_id INT NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
    token VARCHAR(64) NOT NULL UNIQUE,
    expiry_option VARCHAR(16) CHECK (expiry_option IN ('program_end', 'one_week', 'one_month')),
    expires_at TIMESTAMPTZ,
    revoked BOOLEAN NOT NULL DEFAULT FALSE,
    last_sent_at TIMESTAMPTZ,
    created_by INT REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX program_links_program_idx ON program_links (program_id);