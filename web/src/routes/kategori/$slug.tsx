import { createFileRoute } from '@tanstack/react-router'
import { KartuKitab } from '../../components/ui'
import { kategoriList, kitabByKategori } from '../../lib/data'

export const Route = createFileRoute('/kategori/$slug')({
  component: HalamanKategori,
})

function HalamanKategori() {
  const { slug } = Route.useParams()
  const kategori = kategoriList.find((k) => k.slug === slug)
  const daftar = kitabByKategori(slug)
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">{kategori?.nama ?? 'Kategori'}</h1>
      {kategori && <p className="mt-2 text-redup">{kategori.keterangan}</p>}
      <div className="mt-6 grid gap-3">
        {daftar.map((kitab) => (
          <KartuKitab key={kitab.id} kitab={kitab} />
        ))}
        {daftar.length === 0 && (
          <p className="rounded-lg border border-garis bg-permukaan p-5 text-redup">
            Belum ada kitab di kategori ini. Tambahkan lewat folder kbs/ lalu jalankan embed.
          </p>
        )}
      </div>
    </div>
  )
}
