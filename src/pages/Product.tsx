import { useState } from 'react'
import { Link } from 'react-router'
import { SHOW_PRICES, whatsappLink } from '../config'
import { FICHAS, formatPrice, GROUPS, PRODUCTS, type Product as ProductData } from '../content/catalog'
import { BulletList, ProductGrid } from '../components/blocks'
import { contactPath, groupPath } from '../components/links'
import { availabilityMessage } from '../components/messages'
import { ProductImage } from '../components/ProductImage'
import { crumbs, hours, productMedia } from '../components/styles'

export function Product({ product }: { product: ProductData }) {
  const [image, setImage] = useState(0)
  const ficha = product.ficha ? FICHAS[product.ficha] : null
  const details = !ficha || ['autocpap', 'mascarillas', 'filtros'].includes(product.ficha!) ? product.description : []
  const related = PRODUCTS.filter((p) => p.group === product.group && p.id !== product.id).slice(0, 4)

  return (
    <>
    <div className="wrap pt-8 pb-[clamp(3rem,6vw,5rem)]">
      <nav className={crumbs} aria-label="Ruta">
        <Link to="/medicaer">MedicAer</Link> / <Link to="/medicaer/catalogo">Catálogo</Link> /{' '}
        <Link to={groupPath(product.group)}>{GROUPS[product.group]}</Link>
      </nav>

      <article className="grid grid-cols-[1.05fr_1fr] items-start gap-[clamp(1.75rem,5vw,4.5rem)] [&>div]:min-w-0 [&>div]:wrap-break-word [&_h1]:text-[clamp(1.7rem,3.5vw,2.4rem)] [&_h2]:mt-8 [&_h2]:text-[1.35rem] max-md:grid-cols-[minmax(0,1fr)]">
        <div>
          <div className={productMedia}>
            <ProductImage src={product.images[image]} name={product.name} eager />
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {product.images.map((src, i) => (
                <button key={src} type="button" className="size-[72px] cursor-pointer rounded-[10px] border-2 border-line bg-white p-[4px] aria-pressed:border-accent" aria-pressed={i === image} aria-label={`Ver foto ${i + 1}`} onClick={() => setImage(i)}>
                  <img className="size-full object-contain" src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1>{product.name}</h1>
          {SHOW_PRICES && product.price && <p className="text-[1.4rem] font-bold">{formatPrice(product.price)}</p>}
          <p className="text-muted">Disponibilidad: consúltanos.</p>
          <div className="actions mt-4 border-b border-line pb-8">
            <a className="button" href={whatsappLink(availabilityMessage(product.name))}>Consultar disponibilidad</a>
            <Link className="button button--ghost" to={contactPath('medicaer', product.name)}>Necesito asesoramiento</Link>
          </div>

          {ficha && (
            <>
              <h2>Descripción</h2>
              <p>{ficha}</p>
            </>
          )}

          {details.length > 0 && (
            <>
              <h2>{ficha ? 'Características' : 'Descripción'}</h2>
              {details.map((block, i) =>
                Array.isArray(block) ? (
                  <BulletList key={i} items={block} />
                ) : (
                  <p key={i}>{block}</p>
                ),
              )}
            </>
          )}

          {product.attributes.length > 0 && (
            <>
              <h2>Opciones</h2>
              <dl className={hours}>
                {product.attributes.map((a) => (
                  <div key={a.label}><dt>{a.label}</dt><dd>{a.values.join(', ')}</dd></div>
                ))}
              </dl>
            </>
          )}

          <p className="mt-8 rounded-[24px_4px] bg-mist px-6 py-5">
            La elección depende de tu situación y, cuando corresponda, de la prescripción médica.
            {['entrenamiento', 'secreciones'].includes(product.group) && (
              <> Si no sabes qué necesitas, <Link to={contactPath('clinica')}>solicita una valoración</Link>.</>
            )}
          </p>
        </div>
      </article>

    </div>

      {related.length > 0 && (
        <section className="section-y bg-mist">
          <div className="wrap">
            <h2>En la misma categoría</h2>
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  )
}
