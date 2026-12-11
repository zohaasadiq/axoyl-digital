/**
 * One-time setup: creates the admin dashboard tables in Neon and seeds them
 * with the content that's currently hardcoded in src/lib/data.ts.
 *
 * Usage: npx tsx scripts/seed-db.ts
 * Requires DATABASE_URL to be set (in .env.local or the shell environment).
 */
import { readFileSync } from "fs";
import { join } from "path";
import { neon } from "@neondatabase/serverless";
import {
  EXACT_TESTIMONIALS,
  EXACT_TEAM,
  CONTACT_INFO_FALLBACK,
  SOCIAL_LINKS_FALLBACK,
} from "../src/lib/data";

async function loadEnvLocal() {
  try {
    const envPath = join(process.cwd(), ".env.local");
    const content = readFileSync(envPath, "utf-8");
    for (const line of content.split("\n")) {
      const match = line.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/);
      if (match && !process.env[match[1]]) {
        process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
      }
    }
  } catch {
    // .env.local not found — assume env vars are already set
  }
}

async function main() {
  await loadEnvLocal();

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("DATABASE_URL is not set. Add it to .env.local first.");
    process.exit(1);
  }

  const sql = neon(connectionString);

  console.log("Creating tables (if they don't already exist)...");
  const schema = readFileSync(join(process.cwd(), "db/schema.sql"), "utf-8");
  const statements = schema
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);
  for (const statement of statements) {
    await sql.query(statement);
  }

  console.log("Seeding testimonials...");
  for (let i = 0; i < EXACT_TESTIMONIALS.length; i++) {
    const t = EXACT_TESTIMONIALS[i];
    await sql`
      INSERT INTO testimonials (id, quote, author, role, company, category, rating, initials, sort_order)
      VALUES (${t.id}, ${t.quote}, ${t.author}, ${t.role}, ${t.company}, ${t.category}, ${t.rating}, ${t.initials}, ${i})
      ON CONFLICT (id) DO NOTHING
    `;
  }

  console.log("Seeding team members...");
  for (let i = 0; i < EXACT_TEAM.length; i++) {
    const m = EXACT_TEAM[i];
    await sql`
      INSERT INTO team_members (id, name, role, tag, image, bio_intro, bio_body, is_founder, sort_order)
      VALUES (${m.id}, ${m.name}, ${m.role}, ${m.tag}, ${m.image}, ${m.bioIntro}, ${m.bioBody}, ${m.isFounder}, ${i})
      ON CONFLICT (id) DO NOTHING
    `;
  }
  await sql`SELECT setval('team_members_id_seq', (SELECT COALESCE(MAX(id), 1) FROM team_members))`;

  console.log("Seeding contact info...");
  const c = CONTACT_INFO_FALLBACK;
  await sql`
    INSERT INTO contact_info (id, phone, whatsapp_number, email, founder_email, address)
    VALUES (1, ${c.phone}, ${c.whatsappNumber}, ${c.email}, ${c.founderEmail}, ${c.address})
    ON CONFLICT (id) DO NOTHING
  `;

  console.log("Seeding social links...");
  for (let i = 0; i < SOCIAL_LINKS_FALLBACK.length; i++) {
    const s = SOCIAL_LINKS_FALLBACK[i];
    await sql`
      INSERT INTO social_links (id, platform, handle, url, sort_order)
      VALUES (${s.id}, ${s.platform}, ${s.handle}, ${s.url}, ${i})
      ON CONFLICT (id) DO NOTHING
    `;
  }
  await sql`SELECT setval('social_links_id_seq', (SELECT COALESCE(MAX(id), 1) FROM social_links))`;

  console.log("Done! Tables created and seeded.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
