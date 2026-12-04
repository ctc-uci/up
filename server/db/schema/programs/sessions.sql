CREATE TABLE sessions (
  id SERIAL PRIMARY KEY,
  program_id INT NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  session_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  status VARCHAR(16) NOT NULL DEFAULT 'scheduled'
    CHECK (status IN ('scheduled', 'cancelled')),
  note TEXT,
  google_event_id VARCHAR(128),
  CONSTRAINT sessions_time_order CHECK (end_time > start_time)
);

CREATE INDEX sessions_program_date_idx ON sessions (program_id, session_date);