import { HeadContent, Link, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { kategoriList } from '../lib/data'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'MaktabahKu — Perpustakaan Kitab Digital' },
      {
        name: 'description',
        content: 'Cari kitab berdasarkan makna, bukan sekadar kata. Embedding lewat RouterKu.',
      },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  shellComponent: RootDocument,
  component: Layout,
})

function Layout() {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl">
      <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col border-r border-garis px-5 py-6 md:flex">
        <Link to="/" className="text-lg font-bold tracking-tight">
          Maktabah<span className="text-aksen">Ku</span>
        </Link>
        <nav className="mt-8 flex flex-col gap-1 text-sm">
          <Link to="/" className="rounded-md px-3 py-2 hover:bg-aksen-lembut" activeProps={{ className: 'bg-aksen-lembut font-medium' }}>
            Beranda
          </Link>
          <Link to="/cari" search={{ q: '' }} className="rounded-md px-3 py-2 hover:bg-aksen-lembut" activeProps={{ className: 'bg-aksen-lembut font-medium' }}>
            Pencarian
          </Link>
        </nav>
        <p className="mt-8 px-3 text-xs font-medium tracking-widest text-redup uppercase">Kategori</p>
        <nav className="mt-2 flex flex-col gap-1 text-sm">
          {kategoriList.map((k) => (
            <Link
              key={k.slug}
              to="/kategori/$slug"
              params={{ slug: k.slug }}
              className="rounded-md px-3 py-2 hover:bg-aksen-lembut"
              activeProps={{ className: 'bg-aksen-lembut font-medium' }}
            >
              {k.nama}
            </Link>
          ))}
        </nav>
        <p className="mt-auto px-3 text-xs leading-relaxed text-redup">
          Pencarian makna dengan embedding RouterKu.
        </p>
      </aside>
      <main className="min-w-0 flex-1 px-5 py-6 md:px-10 md:py-10">
        <div className="mb-6 flex items-center justify-between md:hidden">
          <Link to="/" className="text-lg font-bold">
            Maktabah<span className="text-aksen">Ku</span>
          </Link>
          <nav className="flex gap-3 text-sm">
            {kategoriList.map((k) => (
              <Link key={k.slug} to="/kategori/$slug" params={{ slug: k.slug }} className="text-redup">
                {k.nama.split(' ')[0]}
              </Link>
            ))}
          </nav>
        </div>
        <Outlet />
      </main>
    </div>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
