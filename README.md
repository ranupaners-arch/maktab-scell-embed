# MaktabahKu

Knowledge base kitab digital dengan pencarian berdasarkan makna.
Embedding dibuat lewat RouterKu, hasilnya siap diimpor ke pgvector,
Qdrant, ChromaDB, atau sqlite-vec.

## Struktur

```
maktabahku/
├── catalog.json                  # katalog master semua knowledge base
├── schemas/
│   └── manifest.schema.json      # aturan format manifest tiap kitab
├── scripts/
│   ├── embed.py                  # teks -> embedding lewat RouterKu
│   ├── import_pgvector.py        # hasil embedding -> Postgres/pgvector
│   ├── import_qdrant.py          # hasil embedding -> Qdrant
│   ├── import_chroma.py          # hasil embedding -> ChromaDB
│   ├── import_sqlite_vec.py      # hasil embedding -> SQLite (sqlite-vec)
│   └── export_pgvector.py        # pgvector -> file portabel
└── kbs/
    ├── dua/hisnul-muslim/
    ├── hadith/nawawi-40/
    ├── fiqh/
    └── tafsir/
```

## Isian penting

1. **catalog.json** — daftar semua knowledge base. Setiap entri berisi
   id, judul, kategori, jumlah chunk, model embedding, dan dimensi vektor.
   Ini file pertama yang dibaca orang dan program.
2. **manifest.json** di tiap folder kitab — identitas satu kitab:
   id, judul, kategori (dua, hadith, fiqh, tafsir), bahasa, sumber teks,
   jumlah chunk. Formatnya wajib mengikuti `schemas/manifest.schema.json`.
3. **data per kitab** — teks kitab yang sudah dipecah per chunk,
   satu chunk satu baris JSON, berisi teks Arab, terjemahan bila ada,
   dan metadata bab atau nomor hadits.
4. **scripts/embed.py** — mengubah teks chunk menjadi vektor lewat
   RouterKu (`https://api.kukerjain.dev/v1`). Model dan dimensi
   dicatat di catalog supaya impor tidak salah ukuran vektor.
5. **scripts/import_*.py** — memasukkan vektor ke vector database
   tujuan. Pilih satu sesuai kebutuhan, tidak harus semuanya.

## Cara mengedit dan memodifikasi

### Menambah kitab baru
1. Buat folder `kbs/<kategori>/<id-kitab>/`.
2. Isi `manifest.json` mengikuti skema, id memakai huruf kecil dan tanda hubung.
3. Taruh data teks chunk di folder yang sama.
4. Tambahkan entri kitab itu ke `catalog.json`.
5. Jalankan `scripts/embed.py` untuk membuat vektornya.
6. Impor hasilnya dengan salah satu `scripts/import_*.py`.

### Mengganti model embedding
1. Ubah model di `catalog.json` bagian `embedding`.
2. Embedding ulang semua kitab, karena vektor lama tidak sebanding
   dengan vektor model baru.
3. Perbarui dimensi vektor di catalog dan manifest tiap kitab.

### Mengganti vector database
1. Pakai skrip impor yang sesuai tujuan.
2. Data dan vektor tidak perlu dibuat ulang, formatnya portabel.
3. `export_pgvector.py` dipakai kalau mau memindahkan isi pgvector
   ke file untuk diimpor ke tempat lain.

### Aturan main
- Satu kitab satu folder, satu manifest.
- Id kitab tidak boleh berubah setelah diterbitkan.
- Chunk jangan terlalu panjang, satu hadits atau satu doa satu chunk.
- Sumber teks selalu dicatat di manifest.

## Frontend (web/)

Antarmuka web MaktabahKu ada di folder `web/`, dibangun dengan
TanStack Start dan Tailwind CSS. Halaman yang tersedia: beranda,
pencarian, detail kitab, dan kategori.

Menjalankan secara lokal:

```bash
cd web
npm install
npm run dev
```

Lalu buka http://localhost:3000. Build produksi: `npm run build`,
pratinjau hasil build: `npm run preview`.

Struktur `web/`:

```
web/
├── .env.example          # contoh variabel lingkungan
├── src/
│   ├── routes/           # halaman: beranda, cari, kitab/$id, kategori/$slug
│   ├── components/ui.tsx # sampul kitab, kartu kitab, kotak pencarian
│   └── lib/
│       ├── data.ts       # data contoh kitab dan chunk
│       └── search.ts     # pencarian demo, siap diganti pgvector + RouterKu
└── package.json
```

Pencarian saat ini memakai data contoh lokal. Untuk produksi, isi
`.env` dari `.env.example` (SUPABASE_URL, SUPABASE_ANON_KEY,
ROUTERKU_API_KEY, ROUTERKU_BASE_URL), lalu ganti isi `cariKitab`
di `src/lib/search.ts` dengan embedding query lewat RouterKu dan
pencarian vektor di Supabase pgvector. Bentuk hasilnya sudah sama,
jadi tampilan tidak perlu berubah.
