CREATE TABLE programs (
  id serial PRIMARY KEY,
  name varchar(200) NOT NULL,
  partner_id int NOT NULL REFERENCES partners(id) ON DELETE RESTRICT,
  program_type_id varchar(64) NOT NULL,
  stage varchar(16) DEFAULT 'pending' NOT NULL CHECK (stage IN ('pending', 'active', 'closed', 'cancelled')),
  location text,
  address text,
  parking text,
  attire text,
  supply_dropoff text,
  compensation text,
  waiver_link text,
  mentor_notes text,
  drive_folder_url text,
  pre_survey_sheet text,
  mid_survey_sheet text,
  post_survey_sheet text,
  survey_synced_at timestamptz,
  calendar_synced_at timestamptz,
  created_by int REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

CREATE INDEX programs_partner_idx ON programs (partner_id);