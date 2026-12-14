# MaktabahKu Web

Frontend perpustakaan kitab digital MaktabahKu. TanStack Start,
Tailwind CSS, Bahasa Indonesia.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Build produksi `npm run build`,
pratinjau `npm run preview`.

## Halaman

- `/` beranda: pencarian, kategori, kitab terbaru
- `/cari?q=...` hasil pencarian dengan skor kemiripan
- `/kitab/$id` detail kitab dan isi chunk
- `/kategori/$slug` daftar kitab per kategori

## Data dan pencarian

Demo memakai data contoh di `src/lib/data.ts` dan pencarian lokal
di `src/lib/search.ts`. Untuk produksi, salin `.env.example` ke
`.env`, isi kredensial Supabase dan RouterKu, lalu ganti isi
`cariKitab` dengan embedding RouterKu plus pencarian pgvector.
