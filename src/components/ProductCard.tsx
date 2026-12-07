import { Link } from 'react-router'
import { SHOW_PRICES, whatsappLink } from '../config'
import { formatPrice, GROUPS, type Product } from '../content/catalog'
import { productPath } from './links'
import { availabilityMessage } from './messages'
import { ProductImage } from './ProductImage'
import { productMedia } from './styles'

export function ProductCard({ product }: { product: Product }) {
  return (
    <li className="flex min-w-0 flex-col gap-[0.35rem] wrap-break-word">
      <Link to={productPath(product.slug)} className="group flex flex-col gap-[0.7rem] text-ink no-underline hover:text-accent-deep">
        <span className={productMedia}><ProductImage src={product.images[0]} name="" /></span>
        <span className="font-bold leading-[1.35] group-hover:underline">{product.name}</span>
      </Link>
      <span className="text-[0.85rem] text-muted">{GROUPS[product.group]}</span>
      {SHOW_PRICES && product.price && <span>{formatPrice(product.price)}</span>}
      <a className="mt-auto text-[0.92rem]" aria-label={`Consultar disponibilidad: ${product.name}`} href={whatsappLink(availabilityMessage(product.name))}>
        Consultar disponibilidad
      </a>
    </li>
  )
}
