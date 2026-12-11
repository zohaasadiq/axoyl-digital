/**
 * One-time migration: uploads public/team, public/work, public/images and
 * public/clients to Vercel Blob storage, then rewrites every reference to
 * those files (in source code and in the seeded database) to point at the
 * new Blob URLs instead of the local /public paths.
 *
 * Usage: npx tsx scripts/migrate-to-blob.ts
 * Requires BLOB_READ_WRITE_TOKEN and DATABASE_URL (in .env.local).
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from "fs";
import { join, relative, sep } from "path";
import { put } from "@vercel/blob";
import { neon } from "@neondatabase/serverless";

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
    // ignore, assume env vars are already set
  }
}

const TARGET_DIRS = ["team", "work", "images", "clients"];

function listFilesRecursive(dir: string): string[] {
  const entries = readdirSync(dir);
  let files: string[] = [];
  for (const entry of entries) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files = files.concat(listFilesRecursive(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

async function main() {
  loadEnvLocal();

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    console.error("BLOB_READ_WRITE_TOKEN is not set. Add it to .env.local first.");
    process.exit(1);
  }

  const publicDir = join(process.cwd(), "public");
  const mapping: Record<string, string> = {};

  for (const dirName of TARGET_DIRS) {
    const dirPath = join(publicDir, dirName);
    const files = listFilesRecursive(dirPath);
    console.log(`\nUploading ${files.length} files from public/${dirName}...`);

    for (const filePath of files) {
      const relPath = relative(publicDir, filePath).split(sep).join("/");
      const oldRef = `/${relPath}`;
      const body = readFileSync(filePath);

      const blob = await put(relPath, body, {
        access: "public",
        addRandomSuffix: false,
        allowOverwrite: true,
        token: process.env.BLOB_READ_WRITE_TOKEN,
      });

      mapping[oldRef] = blob.url;
      console.log(`  ${oldRef} -> ${blob.url}`);
    }
  }

  writeFileSync(join(process.cwd(), "scripts", "blob-mapping.json"), JSON.stringify(mapping, null, 2));
  console.log(`\nUploaded ${Object.keys(mapping).length} files. Mapping saved to scripts/blob-mapping.json`);

  // Sort keys longest-first so e.g. "/team/1.png" doesn't accidentally
  // get matched as a substring of a longer path before it's tried.
  const sortedOldRefs = Object.keys(mapping).sort((a, b) => b.length - a.length);

  const filesToPatch = [
    "src/lib/data.ts",
    "src/components/ViralShowcase.tsx",
    "src/components/FounderCallSection.tsx",
    "src/components/ClientShowcase.tsx",
  ];

  console.log("\nRewriting source file references...");
  for (const relFilePath of filesToPatch) {
    const filePath = join(process.cwd(), relFilePath);
    let content = readFileSync(filePath, "utf-8");
    let replacements = 0;
    for (const oldRef of sortedOldRefs) {
      const quoted = `"${oldRef}"`;
      if (content.includes(quoted)) {
        content = content.split(quoted).join(`"${mapping[oldRef]}"`);
        replacements++;
      }
    }
    writeFileSync(filePath, content);
    console.log(`  ${relFilePath}: ${replacements} references updated`);
  }

  // Update already-seeded team_members rows in the database too.
  console.log("\nUpdating team_members image URLs in the database...");
  const sql = neon(process.env.DATABASE_URL!);
  const rows = await sql`SELECT id, image FROM team_members`;
  for (const row of rows as unknown as { id: number; image: string }[]) {
    const newUrl = mapping[row.image];
    if (newUrl) {
      await sql`UPDATE team_members SET image = ${newUrl} WHERE id = ${row.id}`;
      console.log(`  team_members.id=${row.id}: ${row.image} -> ${newUrl}`);
    }
  }

  console.log("\nDone! All content images now live on Vercel Blob.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
