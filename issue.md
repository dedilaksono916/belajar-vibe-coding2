# Setup Project Backend Baru (Bun + ElysiaJS + Drizzle + MySQL)

## Ringkasan
Membuat inisialisasi project backend baru di root folder repository ini menggunakan runtime **Bun**, framework **ElysiaJS**, **Drizzle ORM**, dan database **MySQL**.

Dokumen ini disusun secara high-level sebagai panduan implementasi. Detail teknis penulisan kode diserahkan kepada implementer selama tetap mengikuti stack dan kriteria selesai di bawah.

---

## Tech Stack
- **Runtime & Package Manager:** Bun
- **Web Framework:** ElysiaJS
- **ORM & Migration Tool:** Drizzle ORM (`drizzle-orm`, `drizzle-kit`)
- **Database:** MySQL (menggunakan driver yang kompatibel dengan Drizzle & Bun, misal `mysql2`)

---

## Rencana Implementasi (High-Level)

### 1. Inisialisasi Project & Dependency
- Inisialisasi project Bun di folder ini (`package.json`, `tsconfig.json`).
- Install dependency utama: ElysiaJS, Drizzle ORM, dan driver MySQL.
- Install dev dependency yang dibutuhkan untuk tooling (seperti `drizzle-kit` dan type definitions Bun jika diperlukan).
- Tambahkan script standar di `package.json` untuk menjalankan server (mode dev & production) serta perintah Drizzle (generate/migrate/push).

### 2. Konfigurasi Environment & Repository
- Buat `.env.example` berisi variabel konfigurasi dasar (minimal `PORT` dan koneksi database MySQL seperti `DATABASE_URL` atau host/user/password/db).
- Pastikan `.gitignore` mengabaikan `node_modules`, `.env`, dan file hasil build/log yang tidak perlu di-commit.

### 3. Setup Database & Drizzle ORM
- Buat file konfigurasi Drizzle (`drizzle.config.ts`) yang mengarah ke schema dan kredensial database dari environment variable.
- Buat modul koneksi database yang menginisialisasi Drizzle dengan client MySQL.
- Buat satu contoh schema tabel sederhana sebagai validasi awal bahwa setup Drizzle + MySQL berfungsi.

### 4. Setup Server ElysiaJS
- Buat struktur folder yang rapi dan modular di dalam `src/` (memisahkan entry point server, konfigurasi database, schema, dan routes).
- Setup instance server ElysiaJS yang membaca `PORT` dari environment.
- Sediakan minimal endpoint dasar / health check (misal `GET /` dan `GET /health`) untuk memastikan aplikasi berjalan dan bisa terhubung ke database.

### 5. Dokumentasi & Verifikasi
- Tambahkan `README.md` singkat yang menjelaskan prasyarat, konfigurasi `.env`, cara menjalankan server, dan perintah database Drizzle.
- Verifikasi project dapat dijalankan tanpa error, endpoint merespons dengan benar, dan konfigurasi Drizzle valid.

---

## Catatan untuk Implementer
- Jaga implementasi tetap minimal, bersih, dan idiomatis untuk Bun + ElysiaJS (hindari over-engineering).
- Jangan hardcode kredensial database atau secret di dalam source code.
- Gunakan TypeScript strictness yang wajar dan pastikan tidak ada error type-check.

---

## Kriteria Selesai (Definition of Done)
- [ ] Project berhasil diinisialisasi di folder ini menggunakan Bun.
- [ ] Dependency ElysiaJS, Drizzle, dan MySQL terpasang dan terkonfigurasi.
- [ ] Struktur folder awal (`src/`, konfigurasi Drizzle, `.env.example`, `.gitignore`) tersedia.
- [ ] Server ElysiaJS dapat dijalankan dan endpoint dasar merespons dengan baik.
- [ ] Koneksi Drizzle ke MySQL siap digunakan dan dapat diverifikasi.
- [ ] `README.md` berisi instruksi singkat cara setup dan menjalankan project.
