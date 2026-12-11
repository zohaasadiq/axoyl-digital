/**
 * One-time: seeds the projects table from CLIENT_CASE_STUDIES in src/lib/data.ts
 * (already pointing at Blob URLs after the earlier image migration).
 *
 * Usage: npx tsx scripts/seed-projects.ts
 */
import { readFileSync } from "fs";
import { join } from "path";
import { neon } from "@neondatabase/serverless";
import { CLIENT_CASE_STUDIES } from "../src/lib/data";

function loadEnvLocal() {
  try {
    const content = readFileSync(join(process.cwd(), ".env.local"), "utf-8");
    for (const line of content.split("\n")) {
      const match = line.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/);
      if (match && !process.env[match[1]]) {
        process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
      }
    }
  } catch {
    // ignore
  }
}

async function main() {
  loadEnvLocal();
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("DATABASE_URL is not set.");
    process.exit(1);
  }
  const sql = neon(connectionString);

  console.log("Seeding projects...");
  for (let i = 0; i < CLIENT_CASE_STUDIES.length; i++) {
    const p = CLIENT_CASE_STUDIES[i];
    await sql`
      INSERT INTO projects (id, name, service, tagline, description, images, video, stat, category, location, deliverables, metrics, client_quote, sort_order)
      VALUES (
        ${p.id}, ${p.name}, ${p.service}, ${p.tagline}, ${p.description},
        ${JSON.stringify(p.images)}::jsonb, ${p.video ?? null}, ${p.stat}, ${p.category}, ${p.location},
        ${JSON.stringify(p.deliverables)}::jsonb, ${JSON.stringify(p.metrics)}::jsonb, ${p.clientQuote ?? null},
        ${i}
      )
      ON CONFLICT (id) DO NOTHING
    `;
  }

  console.log("Done!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
