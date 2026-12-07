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
      <Link to={productPath(product.slug)} className="group flex flex-col gap-3 text-ink no-underline hover:text-accent-deep">
        <span className={`${productMedia} group-hover:border-accent`}><ProductImage src={product.images[0]} name="" /></span>
        <span className="font-bold leading-[1.35] group-hover:underline">{product.name}</span>
      </Link>
      <span className="text-[0.85rem] text-muted">{GROUPS[product.group]}</span>
      {SHOW_PRICES && product.price && <span>{formatPrice(product.price)}</span>}
      <a className="mt-auto flex min-h-[32px] items-center text-[0.92rem] font-bold max-sm:min-h-[44px] max-sm:text-[0.85rem] max-sm:leading-[1.3]" aria-label={`Consultar disponibilidad: ${product.name}`} href={whatsappLink(availabilityMessage(product.name))}>
        Consultar disponibilidad
      </a>
    </li>
  )
}
