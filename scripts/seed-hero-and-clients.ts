/**
 * One-time: seeds the hero_slides and client_logos tables from the current
 * fallback data in src/lib/data.ts (which already points at Blob URLs).
 *
 * Usage: npx tsx scripts/seed-hero-and-clients.ts
 */
import { readFileSync } from "fs";
import { join } from "path";
import { neon } from "@neondatabase/serverless";
import { HERO_SLIDES_FALLBACK, CLIENT_LOGOS_FALLBACK } from "../src/lib/data";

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

  console.log("Seeding hero_slides...");
  for (let i = 0; i < HERO_SLIDES_FALLBACK.length; i++) {
    const s = HERO_SLIDES_FALLBACK[i];
    await sql`
      INSERT INTO hero_slides (id, type, url, caption, sort_order)
      VALUES (${s.id}, ${s.type}, ${s.url}, ${s.caption}, ${i})
      ON CONFLICT (id) DO NOTHING
    `;
  }
  await sql`SELECT setval('hero_slides_id_seq', (SELECT COALESCE(MAX(id), 1) FROM hero_slides))`;

  console.log("Seeding client_logos...");
  for (let i = 0; i < CLIENT_LOGOS_FALLBACK.length; i++) {
    const c = CLIENT_LOGOS_FALLBACK[i];
    await sql`
      INSERT INTO client_logos (id, name, sector, logo_url, sort_order)
      VALUES (${c.id}, ${c.name}, ${c.sector}, ${c.logoUrl}, ${i})
      ON CONFLICT (id) DO NOTHING
    `;
  }
  await sql`SELECT setval('client_logos_id_seq', (SELECT COALESCE(MAX(id), 1) FROM client_logos))`;

  console.log("Done!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
