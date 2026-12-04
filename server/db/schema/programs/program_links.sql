

CREATE TABLE program_links (
    id SERIAL PRIMARY KEY,
    program_id INT NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
    token VARCHAR(64),
    expiry_option VARCHAR(16) CHECK (expiry_option IN ('program_end', 'one_week', 'one_month')),
    expires_at TIMESTAMPTZ,
    revoked BOOLEAN DEFAULT FALSE,
    last_sent_at TIMESTAMPTZ,
    created_by INT REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT NOW()
);
