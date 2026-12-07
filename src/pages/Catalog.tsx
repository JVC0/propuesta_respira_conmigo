import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router'
import { GROUPS, PRODUCTS } from '../content/catalog'
import { PageHead } from '../components/PageHead'
import { ProductGrid } from '../components/blocks'
import { Ctas } from '../components/ui'
import { useHydrated } from '../components/useHydrated'

const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[\s-]/g, '')

function FilterButton({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="min-h-[40px] cursor-pointer rounded-[999px] border border-line bg-white px-4 py-[0.3rem] text-[0.92rem] leading-[normal] text-ink aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-white max-sm:flex-none" aria-pressed={pressed} onClick={onClick}>
      {children}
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

      <div className="wrap section-y">
        <label className="grid max-w-[420px] gap-[0.35rem] font-bold">
          Buscar por nombre
          <input type="search" value={query} onChange={(e) => update('buscar', e.target.value)} placeholder="Mascarilla, filtro, Shaker…" />
        </label>

        <div className="my-5 flex flex-wrap gap-2 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:pb-[0.4rem]" role="group" aria-label="Categorías">
          <FilterButton pressed={!group} onClick={() => update('grupo', '')}>
            Todos ({PRODUCTS.length})
          </FilterButton>
          {Object.entries(GROUPS).map(([id, label]) => (
            <FilterButton key={id} pressed={group === id} onClick={() => update('grupo', id)}>
              {label} ({PRODUCTS.filter((p) => p.group === id).length})
            </FilterButton>
          ))}
        </div>

        <p role="status">{results.length === 1 ? '1 producto' : `${results.length} productos`}</p>

        {results.length ? (
          <ProductGrid products={results} />
        ) : (
          <div className="rounded-[16px] bg-mist p-8">
            <p>No hay productos con esa búsqueda. Prueba con otra palabra o pregúntanos.</p>
            <button type="button" className="button button--ghost" onClick={() => setParams({}, { replace: true })}>
              Ver todo el catálogo
            </button>
          </div>
        )}
      </div>
    </>
  )
}
