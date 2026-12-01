
DROP TABLE IF EXISTS program_links CASCADE;

CREATE TABLE program_links (
    id SERIAL PRIMARY KEY,
    program_id INT REFERENCES programs(id),
    token VARCHAR(64),
    expiry_option VARCHAR(16) CHECK (expiry_option IN ('program_end', 'one_week', 'one_month')),
    expires_at TIMESTAMPTZ DEFAULT NULL,
    revoked BOOLEAN DEFAULT FALSE,
    last_sent_at TIMESTAMPTZ DEFAULT NULL,
    created_by INT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW()
);
