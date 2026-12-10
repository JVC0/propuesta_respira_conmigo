import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router'
import { GROUPS, PRODUCTS } from '../content/catalog'
import { PageHead } from '../components/PageHead'
import { ProductGrid } from '../components/blocks'
import { Ctas } from '../components/ui'
import { useHydrated } from '../components/useHydrated'

const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[\s-]/g, '')

function FilterButton({ pressed, onClick, count, children }: { pressed: boolean; onClick: () => void; count: number; children: ReactNode }) {
  return (
    <button type="button" className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-[999px] border border-transparent px-4 py-[0.4rem] text-left text-[0.95rem] leading-tight text-ink hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-(--on-accent)" aria-pressed={pressed} onClick={onClick}>
      <span>{children}</span>
      <span className="text-[0.85rem]">{count}</span>
    </button>
  )
}

export function Catalog() {
  const [params, setParams] = useSearchParams()
  const hydrated = useHydrated()
  const group = (hydrated && params.get('grupo')) || ''
  const query = (hydrated && params.get('buscar')) || ''

  const update = (key: string, value: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true, preventScrollReset: true },
    )

  const results = PRODUCTS.filter(
    (p) => (!group || p.group === group) && normalize(p.name).includes(normalize(query)),
  )

  return (
    <>
      <PageHead
        area="medicaer"
        title="Catálogo MedicAer"
        lead="Consulta los productos y pregúntanos por disponibilidad. No vendemos en línea. No todos los dispositivos respiratorios son adecuados para todas las personas: si tienes dudas, podemos orientarte antes de elegir."
      >
        <Ctas
          items={[
            { label: 'Necesito asesoramiento', contact: 'medicaer', topic: 'Necesito asesoramiento' },
            { label: 'Solicitar información', contact: 'medicaer', topic: 'Información del catálogo' },
          ]}
        />
      </PageHead>

      <div className="wrap section-y grid grid-cols-[260px_minmax(0,1fr)] items-start gap-x-10 gap-y-8 max-md:grid-cols-[minmax(0,1fr)]">
        <div className="sticky top-4 grid min-w-0 gap-5 max-md:static">
          <label className="grid gap-[0.35rem] font-bold">
            Buscar por nombre
            <input type="search" value={query} onChange={(e) => update('buscar', e.target.value)} placeholder="Mascarilla, filtro, Shaker…" />
          </label>

          <label className="grid gap-[0.35rem] font-bold md:hidden">
            Categoría
            <select value={group} onChange={(e) => update('grupo', e.target.value)}>
              <option value="">Todos ({PRODUCTS.length})</option>
              {Object.entries(GROUPS).map(([id, label]) => (
                <option key={id} value={id}>{label} ({PRODUCTS.filter((p) => p.group === id).length})</option>
              ))}
            </select>
          </label>

          <div className="grid min-w-0 gap-1 max-md:hidden" role="group" aria-label="Categorías">
            <FilterButton pressed={!group} onClick={() => update('grupo', '')} count={PRODUCTS.length}>
              Todos
            </FilterButton>
            {Object.entries(GROUPS).map(([id, label]) => (
              <FilterButton key={id} pressed={group === id} onClick={() => update('grupo', id)} count={PRODUCTS.filter((p) => p.group === id).length}>
                {label}
              </FilterButton>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <h2 className="mb-1 text-[1.7rem]">{GROUPS[group] ?? 'Todos los productos'}</h2>
          <p role="status" className="m-0 text-muted">{results.length === 1 ? '1 producto' : `${results.length} productos`}</p>

          {results.length ? (
            <ProductGrid products={results} />
          ) : (
            <div className="wing mt-6 bg-mist p-8">
              <p>No hay productos con esa búsqueda. Prueba con otra palabra o pregúntanos.</p>
              <button type="button" className="button button--ghost" onClick={() => setParams({}, { replace: true })}>
                Ver todo el catálogo
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
