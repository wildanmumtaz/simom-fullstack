-- database/schema.sql — skema NeonDB (PostgreSQL). Jalankan via `npm run migrate`.
-- Single-tenant; `organization_id` ditandai opsional (multi-org kemudian).

-- ============ AUTH ============
CREATE TABLE IF NOT EXISTS users (
  id              BIGSERIAL PRIMARY KEY,
  nama            TEXT        NOT NULL CHECK (length(trim(nama)) >= 3),
  email           TEXT        NOT NULL UNIQUE,
  password_hash   TEXT,                                   -- NULL untuk akun OAuth-only; scrypt$...
  google_sub      TEXT        UNIQUE,                     -- 'sub' dari Google (NULL untuk manual)
  email_verified  BOOLEAN     NOT NULL DEFAULT false,
  role            TEXT        NOT NULL DEFAULT 'member' CHECK (role IN ('member','admin')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (password_hash IS NOT NULL OR google_sub IS NOT NULL)
);

CREATE TABLE IF NOT EXISTS sessions (
  id          TEXT        PRIMARY KEY,                    -- token acak
  user_id     BIGINT      REFERENCES users(id) ON DELETE CASCADE,  -- NULL = sesi anonim (CSRF)
  csrf        TEXT        NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at  TIMESTAMPTZ NOT NULL,
  ip          TEXT,
  user_agent  TEXT
);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires_at);

-- ============ DATA ORGANISASI ============
CREATE TABLE IF NOT EXISTS anggota (
  id          BIGSERIAL PRIMARY KEY,
  nama        TEXT NOT NULL CHECK (length(trim(nama)) > 0),
  jabatan     TEXT NOT NULL DEFAULT '',
  divisi      TEXT NOT NULL DEFAULT '',
  status      TEXT NOT NULL DEFAULT 'Aktif' CHECK (status IN ('Aktif','Nonaktif')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS proker (
  id          BIGSERIAL PRIMARY KEY,
  nama        TEXT NOT NULL CHECK (length(trim(nama)) > 0),
  divisi      TEXT NOT NULL DEFAULT '',
  target      TEXT NOT NULL DEFAULT '',
  status      TEXT NOT NULL DEFAULT 'Direncanakan' CHECK (status IN ('Direncanakan','Berjalan','Selesai')),
  progres     SMALLINT NOT NULL DEFAULT 0 CHECK (progres BETWEEN 0 AND 100),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS kegiatan (
  id          BIGSERIAL PRIMARY KEY,
  nama        TEXT NOT NULL CHECK (length(trim(nama)) > 0),
  tanggal     DATE NOT NULL,
  tempat      TEXT NOT NULL DEFAULT '',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS keuangan (
  id          BIGSERIAL PRIMARY KEY,
  ket         TEXT NOT NULL CHECK (length(trim(ket)) > 0),
  tanggal     DATE NOT NULL,
  jenis       TEXT NOT NULL CHECK (jenis IN ('Masuk','Keluar')),
  jumlah      NUMERIC(14,2) NOT NULL CHECK (jumlah >= 0),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS administrasi (
  id          BIGSERIAL PRIMARY KEY,
  judul       TEXT NOT NULL CHECK (length(trim(judul)) > 0),
  nomor       TEXT NOT NULL DEFAULT '',
  jenis       TEXT NOT NULL CHECK (jenis IN ('Surat Masuk','Surat Keluar','Arsip')),
  tanggal     DATE NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============ INDEX ============
CREATE INDEX IF NOT EXISTS idx_anggota_status ON anggota(status);
CREATE INDEX IF NOT EXISTS idx_proker_status ON proker(status);
CREATE INDEX IF NOT EXISTS idx_kegiatan_tanggal ON kegiatan(tanggal);
CREATE INDEX IF NOT EXISTS idx_keuangan_jenis ON keuangan(jenis);
CREATE INDEX IF NOT EXISTS idx_keuangan_tanggal ON keuangan(tanggal);

