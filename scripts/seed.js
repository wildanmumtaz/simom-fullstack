// scripts/seed.js — isi data demo ke NeonDB. Idempotent-ish: TRUNCATE lalu insert.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { makeDirectClient } from "../models/db.js";
import { env } from "../config/env.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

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
  return stripComments(sqlText).split(";").map((s) => s.trim()).filter(Boolean);
}

async function main() {
  const conn = env.DIRECT_URL || env.DATABASE_URL;
  if (!conn) { console.error("DIRECT_URL/DATABASE_URL belum diatur."); process.exit(1); }
  const sql = makeDirectClient(conn);
  await sql.query(`TRUNCATE anggota, proker, kegiatan, keuangan, administrasi RESTART IDENTITY`, []);
  const seed = readFileSync(join(__dirname, "..", "database", "seeds", "seed.sql"), "utf8");
  for (const stmt of splitStatements(seed)) { await sql.query(stmt, []); }
  console.log("Seed selesai.");
}

main().catch((e) => { console.error("Seed gagal:", e.message); process.exit(1); });
