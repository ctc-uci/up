-- dedupe_key is unique forever, including resolved alerts, so each key must
-- name ONE occurrence of an alert. include the period or event that makes it
-- distinct, or a repeat alert can never be created again.
-- Format: <kind>:<entity>:<id>:<occurrence>
--   mou_renewal:partner:12:2026                (yearly)
--   coi_renewal:partner:12:2026                (yearly)
--   checklist_overdue:item:88:2026-12-01       (per item + due date)
--   session_cancelled:session:41               (once per session)
--   session_changed:session:41:<changed_at>    (per change)
--   calendar_failed:program:5:2026-12-03       (at most one per day)
--   sync_failed:program:5:2026-12-03           (at most one per day)
--   email_failed:email:203                     (per email_outbox row)

CREATE TABLE alerts (
    id serial PRIMARY KEY,
    kind varchar(32) NOT NULL
        CHECK (kind IN ('checklist_overdue', 'session_cancelled', 
                        'session_changed', 'mou_renewal', 
                        'coi_renewal', 'calendar_failed', 
                        'sync_failed', 'email_failed')),
    scope varchar(16) NOT NULL
        CHECK (scope IN ('program', 'partner', 'system')),
    program_id int REFERENCES programs(id) ON DELETE CASCADE,
    partner_id int REFERENCES partners(id) ON DELETE CASCADE,
    message text NOT NULL,
    dedupe_key varchar(200) NOT NULL UNIQUE,
    created_at timestamptz DEFAULT now() NOT NULL,
    resolved_at timestamptz,
    resolved_by int REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX alerts_program_idx ON alerts (program_id);
CREATE INDEX alerts_partner_idx ON alerts (partner_id);