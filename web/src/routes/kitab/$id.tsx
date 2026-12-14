import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { SampulKitab, namaKategori } from '../../components/ui'
import { getKitab } from '../../lib/data'

export const Route = createFileRoute('/kitab/$id')({
  loader: ({ params }) => {
    const kitab = getKitab(params.id)
    if (!kitab) throw notFound()
    return { kitab }
  },
  component: DetailKitab,
})

function DetailKitab() {
  const { kitab } = Route.useLoaderData()
  return (
    <div>
      <Link to="/" className="text-sm text-redup hover:text-aksen">
        ← Beranda
      </Link>
      <div className="mt-4 flex flex-wrap gap-6">
        <SampulKitab kitab={kitab} besar />
        <div className="min-w-56 flex-1">
          <h1 className="text-3xl font-bold tracking-tight">{kitab.judul}</h1>
          <p className="font-arab mt-1 text-2xl text-redup" dir="rtl">
            {kitab.judulArab}
          </p>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            <dt className="text-redup">Pengarang</dt>
            <dd>{kitab.pengarang}</dd>
            <dt className="text-redup">Kategori</dt>
            <dd>
              <Link to="/kategori/$slug" params={{ slug: kitab.kategori }} className="text-aksen hover:underline">
                {namaKategori(kitab.kategori)}
              </Link>
            </dd>
            <dt className="text-redup">Bahasa</dt>
            <dd>{kitab.bahasa.join(', ')}</dd>
            <dt className="text-redup">Isi</dt>
            <dd>{kitab.chunks.length} bagian</dd>
          </dl>
          <p className="mt-4 max-w-xl leading-relaxed">{kitab.deskripsi}</p>
        </div>
      </div>

      <h2 className="mt-10 text-lg font-semibold">Isi kitab</h2>
      <div className="mt-3 grid gap-3">
        {kitab.chunks.map((chunk) => (
          <article key={chunk.id} className="rounded-lg border border-garis bg-permukaan p-5">
            <h3 className="font-medium">{chunk.judul}</h3>
            <p className="font-arab mt-3 text-right text-2xl leading-relaxed" dir="rtl">
              {chunk.arab}
            </p>
            <p className="mt-3 leading-relaxed">{chunk.teks}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
