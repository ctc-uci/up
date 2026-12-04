CREATE TABLE partners (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    type VARCHAR(64) NOT NULL CHECK (type IN ('school', 'company', 'district', 'community org', 'other')),
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    county TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    mou_signed_date DATE,
    coi_signed_date DATE,
    contacts JSONB NOT NULL DEFAULT '[]',
    archived BOOLEAN NOT NULL DEFAULT FALSE,
    created_by INT REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);