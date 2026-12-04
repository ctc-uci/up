CREATE TABLE activity_log (
    id serial PRIMARY KEY,
    program_id int REFERENCES programs(id) ON DELETE SET NULL,
    partner_id int REFERENCES partners(id) ON DELETE SET NULL,
    author_user_id int REFERENCES users(id) ON DELETE SET NULL,
    kind varchar(8) NOT NULL
        CHECK (kind IN ('auto', 'note')),
    message text NOT NULL,
    created_at timestamptz DEFAULT now() NOT NULL
);

CREATE INDEX activity_log_program_created_idx ON activity_log (program_id, created_at DESC);
CREATE INDEX activity_log_partner_created_idx ON activity_log (partner_id, created_at DESC);
CREATE INDEX activity_log_author_idx ON activity_log (author_user_id);