CREATE TABLE email_outbox (
    id serial PRIMARY KEY,
    program_id int REFERENCES programs(id) ON DELETE SET NULL,
    to_email varchar(256) NOT NULL,
    subject text NOT NULL,
    body text NOT NULL,
    status varchar(16) NOT NULL DEFAULT 'sending'
        CHECK (status IN ('sending', 'sent', 'failed')),
    delivered_to varchar(256),
    error text,
    sent_by int REFERENCES users(id) ON DELETE SET NULL,
    sent_at timestamptz
);

CREATE INDEX email_outbox_program_idx ON email_outbox (program_id);