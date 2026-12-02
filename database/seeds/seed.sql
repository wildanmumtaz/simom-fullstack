-- database/seeds/seed.sql — data demo (dulu seedDB() di main.js). Jalankan `npm run seed`.

INSERT INTO anggota (nama, jabatan, divisi, status) VALUES
  ('Aulia Rahma', 'Ketua Umum', 'Kepengurusan', 'Aktif'),
  ('Muhammad Rizki', 'Sekretaris', 'Administrasi', 'Aktif'),
  ('Nurul Hidayati', 'Bendahara', 'Keuangan', 'Aktif'),
  ('Fahmi Alfarisi', 'Kepala Divisi', 'Kegiatan', 'Aktif'),
  ('Siti Maulida', 'Anggota', 'Humas', 'Aktif'),
  ('Teuku Ilham', 'Anggota', 'Kegiatan', 'Nonaktif');

INSERT INTO proker (nama, divisi, target, status, progres) VALUES
  ('Pelatihan Kepemimpinan', 'Kegiatan', 'Desember 2026', 'Berjalan', 60),
  ('Bakti Sosial Kampus', 'Humas', 'Januari 2027', 'Berjalan', 30),
  ('Digitalisasi Arsip', 'Administrasi', 'November 2026', 'Selesai', 100),
  ('Seminar Kewirausahaan', 'Kegiatan', 'Februari 2027', 'Direncanakan', 0);

INSERT INTO kegiatan (nama, tanggal, tempat) VALUES
  ('Musyawarah Anggota', '2026-11-14', 'Aula Fakultas'),
  ('Rapat Kerja Pengurus', '2026-12-05', 'Aula Fakultas'),
  ('Pelatihan Kepemimpinan', '2026-12-19', 'Student Center'),
  ('Bakti Sosial Kampus', '2027-01-16', 'Lingkungan Kampus'),
  ('Seminar Kewirausahaan', '2027-02-13', 'Auditorium');

INSERT INTO keuangan (ket, tanggal, jenis, jumlah) VALUES
  ('Iuran anggota semester ganjil', '2026-09-10', 'Masuk', 1500000),
  ('Dana kegiatan dari fakultas', '2026-10-02', 'Masuk', 5000000),
  ('Konsumsi rapat kerja', '2026-10-20', 'Keluar', 650000),
  ('Cetak spanduk pelatihan', '2026-11-08', 'Keluar', 450000);

INSERT INTO administrasi (judul, nomor, jenis, tanggal) VALUES
  ('Undangan Rapat Kerja', '001/SIMOM/XI/2026', 'Surat Keluar', '2026-11-02'),
  ('Izin Penggunaan Aula', '112/FAK/X/2026', 'Surat Masuk', '2026-10-25'),
  ('Proposal Pelatihan Kepemimpinan', '-', 'Arsip', '2026-11-10');
