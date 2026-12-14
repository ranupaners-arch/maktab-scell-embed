import { kitabList, type Chunk, type Kitab } from './data'

export interface HasilCari {
  kitab: Kitab
  chunk: Chunk
  skor: number
}

/**
 * Pencarian demo lokal: pencocokan kata kunci dengan skor kemiripan contoh.
 *
 * Untuk produksi, ganti isi fungsi ini dengan:
 * 1. Embed query lewat RouterKu: POST {ROUTERKU_BASE_URL}/embeddings
 *    dengan header Authorization: Bearer {ROUTERKU_API_KEY}.
 * 2. Cari vektor terdekat di Supabase pgvector (RPC match_chunks)
 *    memakai SUPABASE_URL dan SUPABASE_ANON_KEY.
 * Bentuk hasil (HasilCari) sengaja dibuat sama agar UI tidak berubah.
 */
export function cariKitab(query: string): HasilCari[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const kata = q.split(/\s+/)
  const hasil: HasilCari[] = []

  for (const kitab of kitabList) {
    for (const chunk of kitab.chunks) {
      const teks = `${chunk.judul} ${chunk.teks} ${chunk.kataKunci.join(' ')} ${kitab.judul}`.toLowerCase()
      let cocok = 0
      for (const k of kata) if (teks.includes(k)) cocok++
      if (chunk.kataKunci.some((kk) => q.includes(kk) || kk.includes(q))) cocok += 2
      if (cocok === 0) continue
      const skor = Math.min(0.98, 0.55 + cocok * 0.12)
      hasil.push({ kitab, chunk, skor })
    }
  }
  return hasil.sort((a, b) => b.skor - a.skor)
}

export const saranPencarian = [
  'adab menuntut ilmu',
  'dzikir pagi',
  'niat dan ikhlas',
  'doa ketika gelisah',
  'akhlak bergaul',
]
