import { Link, createFileRoute } from '@tanstack/react-router'
import { KotakCari, namaKategori } from '../components/ui'
import { cariKitab } from '../lib/search'

export const Route = createFileRoute('/cari')({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === 'string' ? search.q : '',
  }),
  component: HasilPencarian,
})

function HasilPencarian() {
  const { q } = Route.useSearch()
  const hasil = cariKitab(q)
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Pencarian</h1>
      <div className="mt-4 max-w-xl">
        <KotakCari awal={q} />
      </div>
      {q && (
        <p className="mt-6 text-sm text-redup">
          {hasil.length} hasil untuk <span className="font-medium text-tinta">“{q}”</span>,
          diurutkan dari yang maknanya paling dekat.
        </p>
      )}
      <div className="mt-4 grid gap-3">
        {hasil.map(({ kitab, chunk, skor }) => (
          <article key={chunk.id} className="rounded-lg border border-garis bg-permukaan p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Link to="/kitab/$id" params={{ id: kitab.id }} className="font-semibold hover:text-aksen">
                  {kitab.judul}
                </Link>
                <p className="text-sm text-redup">
                  {chunk.judul} · {namaKategori(kitab.kategori)}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-aksen-lembut px-2.5 py-1 text-xs font-medium text-aksen">
                kemiripan {Math.round(skor * 100)}%
              </span>
            </div>
            <p className="font-arab mt-4 text-right text-2xl leading-relaxed" dir="rtl">
              {chunk.arab}
            </p>
            <p className="mt-3 leading-relaxed">{chunk.teks}</p>
          </article>
        ))}
        {q && hasil.length === 0 && (
          <p className="rounded-lg border border-garis bg-permukaan p-5 text-redup">
            Belum ada hasil. Coba tema lain, misalnya “dzikir pagi” atau “niat”.
          </p>
        )}
      </div>
    </div>
  )
}
