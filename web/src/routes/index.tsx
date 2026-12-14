import { Link, createFileRoute } from '@tanstack/react-router'
import { KartuKitab, KotakCari } from '../components/ui'
import { kategoriList, kitabList } from '../lib/data'
import { saranPencarian } from '../lib/search'

export const Route = createFileRoute('/')({ component: Beranda })

function Beranda() {
  const terbaru = [...kitabList].sort((a, b) => b.ditambahkan.localeCompare(a.ditambahkan))
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Cari kitab berdasarkan makna</h1>
      <p className="mt-2 max-w-xl leading-relaxed text-redup">
        Tulis tema yang dicari dalam Bahasa Indonesia. MaktabahKu menemukan kitab yang
        temanya paling dekat, termasuk yang judul dan isinya berbahasa Arab.
      </p>
      <div className="mt-6 max-w-xl">
        <KotakCari besar />
        <div className="mt-3 flex flex-wrap gap-2">
          {saranPencarian.map((s) => (
            <Link
              key={s}
              to="/cari"
              search={{ q: s }}
              className="rounded-full border border-garis bg-permukaan px-3 py-1 text-xs text-redup hover:border-aksen hover:text-aksen"
            >
              {s}
            </Link>
          ))}
        </div>
      </div>

      <h2 className="mt-12 text-lg font-semibold">Kategori</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {kategoriList.map((k) => (
          <Link
            key={k.slug}
            to="/kategori/$slug"
            params={{ slug: k.slug }}
            className="rounded-lg border border-garis bg-permukaan p-4 transition-colors hover:border-aksen"
          >
            <h3 className="font-medium">{k.nama}</h3>
            <p className="mt-1 text-sm text-redup">{k.keterangan}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-12 text-lg font-semibold">Kitab terbaru</h2>
      <div className="mt-3 grid gap-3">
        {terbaru.map((kitab) => (
          <KartuKitab key={kitab.id} kitab={kitab} />
        ))}
      </div>
    </div>
  )
}
