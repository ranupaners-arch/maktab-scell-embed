import { Link } from '@tanstack/react-router'
import type { Kitab } from '../lib/data'
import { kategoriList } from '../lib/data'

export function namaKategori(slug: string) {
  return kategoriList.find((k) => k.slug === slug)?.nama ?? slug
}

/** Ubin sampul kitab ala rak perpustakaan: sampul polos hijau tua, judul Arab serif. */
export function SampulKitab({ kitab, besar = false }: { kitab: Kitab; besar?: boolean }) {
  return (
    <div
      className={`flex shrink-0 flex-col justify-between rounded-md bg-aksen text-white ${
        besar ? 'h-56 w-40 p-4' : 'h-36 w-24 p-3'
      }`}
    >
      <span className="text-[10px] font-medium tracking-widest uppercase opacity-80">
        {namaKategori(kitab.kategori)}
      </span>
      <span className={`font-arab leading-snug ${besar ? 'text-3xl' : 'text-xl'}`} dir="rtl">
        {kitab.judulArab}
      </span>
      <span className="text-[10px] leading-tight opacity-80">{kitab.pengarang}</span>
    </div>
  )
}

export function KartuKitab({ kitab }: { kitab: Kitab }) {
  return (
    <Link
      to="/kitab/$id"
      params={{ id: kitab.id }}
      className="flex gap-4 rounded-lg border border-garis bg-permukaan p-4 transition-colors hover:border-aksen"
    >
      <SampulKitab kitab={kitab} />
      <div className="min-w-0">
        <h3 className="font-semibold">{kitab.judul}</h3>
        <p className="text-sm text-redup">{kitab.pengarang}</p>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed">{kitab.deskripsi}</p>
        <p className="mt-2 text-xs text-redup">
          {namaKategori(kitab.kategori)} · {kitab.chunks.length} bagian · {kitab.bahasa.join(', ')}
        </p>
      </div>
    </Link>
  )
}

export function KotakCari({ awal = '', besar = false }: { awal?: string; besar?: boolean }) {
  return (
    <form action="/cari" method="get" className="w-full">
      <div
        className={`flex items-center gap-2 rounded-lg border border-garis bg-permukaan focus-within:border-aksen ${
          besar ? 'px-4 py-3' : 'px-3 py-2'
        }`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-redup" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          name="q"
          defaultValue={awal}
          placeholder="Cari tema, misalnya: adab menuntut ilmu"
          className={`w-full bg-transparent outline-none placeholder:text-redup ${besar ? 'text-base' : 'text-sm'}`}
        />
        <button
          type="submit"
          className="shrink-0 rounded-md bg-aksen px-3 py-1.5 text-sm font-medium text-white hover:opacity-90"
        >
          Cari
        </button>
      </div>
    </form>
  )
}
