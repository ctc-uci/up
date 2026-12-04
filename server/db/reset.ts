// DELETES ALL DATA
// npm run db:reset

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { db, pgp } from "./db-pgp";

const schemaDir = join(dirname(fileURLToPath(import.meta.url)), "schema");

// creation order
const SCHEMA_FILES = [
  "users.sql",
  "partners.sql",
  "app_settings.sql",
  "programs/programs.sql",
  "programs/sessions.sql",
  "programs/survey_responses.sql",
  "programs/people.sql",
  "programs/grants.sql",
  "programs/program_people.sql",
  "programs/program_grants.sql",
  "programs/checklist_items.sql",
  "programs/program_links.sql",
  "activity_log.sql",
  "alerts.sql",
  "email_outbox.sql",
];

const TABLES_TO_DROP = [
  "email_outbox",
  "alerts",
  "activity_log",
  "survey_responses",
  "sessions",
  "program_links",
  "checklist_items",
  "program_grants",
  "program_people",
  "grants",
  "people",
  "programs",
  "app_settings",
  "partners",
  "users",
];

const reset = async () => {
  if (process.env.NODE_ENV !== "development") {
    throw new Error(
      `Refusing to reset: NODE_ENV is "${process.env.NODE_ENV}", not "development".`
    );
  }

  // if any file fails, nothing is dropped or created.
  await db.tx(async (t) => {
    for (const table of TABLES_TO_DROP) {
      await t.none(`DROP TABLE IF EXISTS ${table} CASCADE;`);
    }
    console.info(`Dropped ${TABLES_TO_DROP.length} tables`);

    for (const file of SCHEMA_FILES) {
      const sql = readFileSync(join(schemaDir, file), "utf8");
      await t.none(sql);
      console.info(`Created ${file}`);
    }
  });

  console.info("Database reset complete.");
};

reset()
  .catch((err) => {
    console.error("Database reset failed, nothing was changed:", err.message);
    process.exitCode = 1;
  })
  .finally(() => pgp.end());