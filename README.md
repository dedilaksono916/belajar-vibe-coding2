# belajar-vibe-coding

Backend starter project menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**.

## Prasyarat

- [Bun](https://bun.sh/) (v1.x)
- Server **MySQL** yang aktif

## Setup

1. Install dependencies:

```bash
bun install
```

2. Salin `.env.example` menjadi `.env` dan sesuaikan konfigurasi database MySQL:

```bash
cp .env.example .env
```

Variabel yang digunakan:
- `PORT` — Port HTTP server (default: `3000`)
- `DATABASE_URL` — Connection string MySQL (contoh: `mysql://root:password@localhost:3306/belajar_vibe_coding`)

3. Jalankan migrasi/push schema ke MySQL:

```bash
bun run db:push
```

## Menjalankan Server

- Mode development (auto-reload):

```bash
bun run dev
```

- Mode production:

```bash
bun run start
```

## Endpoint Tersedia

- `GET /` — Cek status dasar API
- `GET /health` — Cek status server dan koneksi database MySQL

## Perintah Lainnya

- `bun run typecheck` — Type-check TypeScript menggunakan Bun
- `bun run db:generate` — Generate file migrasi SQL dari schema Drizzle
- `bun run db:migrate` — Jalankan migrasi Drizzle
- `bun run db:push` — Sinkronkan schema langsung ke database MySQL
- `bun run db:studio` — Buka Drizzle Studio
