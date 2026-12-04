CREATE TABLE grants (
  id VARCHAR(16) PRIMARY KEY,
  sponsor VARCHAR(200) NOT NULL,
  name VARCHAR(200) NOT NULL,
  amount NUMERIC(12,2) NOT NULL DEFAULT 0.00 CHECK (amount >= 0.00),
  status VARCHAR(32) NOT NULL CHECK (status in ('confirmed', 'pending', 'cancelled')),
  active BOOLEAN NOT NULL DEFAULT TRUE
);