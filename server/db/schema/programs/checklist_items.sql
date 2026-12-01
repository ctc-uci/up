DROP TABLE IF EXISTS checklist_items CASCADE;

CREATE TABLE checklist_items (
  program_id INT NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  key VARCHAR(64) NOT NULL,
  label VARCHAR(200) NOT NULL,
  due_date DATE,
  manual_due_date BOOLEAN NOT NULL DEFAULT FALSE,
  gate VARCHAR(16) CHECK (gate IN ('activate', 'close')),
  status VARCHAR(8) NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'done')),
  completed_by INT REFERENCES public.users(id),
  completed_at TIMESTAMPTZ,
  UNIQUE (program_id, key)
);