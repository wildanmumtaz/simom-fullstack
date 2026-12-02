// scripts/migrate.js — jalankan schema ke NeonDB memakai DIRECT_URL (unpooled).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { makeDirectClient } from "../models/db.js";
import { env } from "../config/env.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Hilangkan komentar SQL `-- ...` sampai akhir baris (tanpa merusak string).
function stripComments(text) {
  return text.split(/\r?\n/).map((line) => {
    let inS = false, inD = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === "'" && !inD) inS = !inS;
      else if (ch === '"' && !inS) inD = !inD;
      else if (ch === "-" && line[i + 1] === "-" && !inS && !inD) return line.slice(0, i);
    }
    return line;
  }).join("\n");
}

function splitStatements(sqlText) {
  return stripComments(sqlText)
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);
}

async function main() {
  const conn = env.DIRECT_URL || env.DATABASE_URL;
  if (!conn) { console.error("DIRECT_URL/DATABASE_URL belum diatur."); process.exit(1); }
  const sql = makeDirectClient(conn);
  const schema = readFileSync(join(__dirname, "..", "database", "schema.sql"), "utf8");
  const statements = splitStatements(schema);
  for (const stmt of statements) { await sql.query(stmt, []); }
  console.log(`Migrasi selesai: ${statements.length} statement.`);
}

main().catch((e) => { console.error("Migrasi gagal:", e.message); process.exit(1); });
