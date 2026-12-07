import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { PRODUCTS, type Product } from '../content/catalog'
import { ProductCard } from './ProductCard'
import { products as productGrid } from './styles'

type Item = { to: string; label: string; text?: string }

export function Rows({ items }: { items: Item[] }) {
  return (
    <ul role="list" className="m-0 border-b border-line">
      {items.map((item) => (
        <li key={item.to} className="border-t border-line">
          <Link
            to={item.to}
            className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 py-5 text-ink no-underline hover:text-ink"
          >
            <span>
              <span className="block font-display text-[clamp(1.35rem,2.3vw,1.8rem)] leading-[1.2] text-accent-deep">{item.label}</span>
              {item.text && <span className="mt-1 block text-muted">{item.text}</span>}
            </span>
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="size-6 fill-none stroke-accent stroke-2 group-hover:translate-x-1 motion-safe:transition-transform">
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function Tiles({ items, stacked = false }: { items: Item[]; stacked?: boolean }) {
  const basis = stacked ? 'basis-full' : items.length === 4 || items.length === 7 ? 'basis-[max(12rem,22%)]' : 'basis-[max(12rem,30%)]'
  return (
    <ul role="list" className="m-0 flex flex-wrap gap-3">
      {items.map((item) => (
        <li key={item.to} className={`flex grow ${basis}`}>
          <Link
            to={item.to}
            className="flex w-full flex-col gap-3 rounded-[24px_4px] border border-line bg-white p-5 text-ink no-underline hover:border-accent hover:text-ink"
          >
            <span className="font-display text-[1.4rem] leading-[1.2] text-accent-deep">{item.label}</span>
            {item.text && <span className="text-[0.95rem] text-muted">{item.text}</span>}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function BulletList({ items, columns = false }: { items: string[]; columns?: boolean }) {
  return (
    <ul role="list" className={`mb-5 ${columns ? 'grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-x-8' : ''}`}>
      {items.map((item, i) => (
        <li
          key={i}
          className="relative py-[0.4rem] pl-7 before:absolute before:left-0 before:top-[0.85rem] before:size-3 before:rounded-full before:border-2 before:border-accent before:content-['']"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

export function ArticleSection({ title, items, text, children }: {
  title: string
  items?: string[]
  text?: string
  children?: ReactNode
}) {
  return (
    <section className="py-[clamp(2.25rem,5vw,3.75rem)] even:bg-mist">
      <div className="wrap grid grid-cols-[1fr_1.7fr] gap-x-12 gap-y-3 max-md:grid-cols-[minmax(0,1fr)]">
        <h2 className="m-0 text-[clamp(1.5rem,2.6vw,2.1rem)]">{title}</h2>
        <div className="[&>*:last-child]:mb-0">
          {items && <BulletList items={items} columns />}
          {text && <p className="text-[1.08rem]">{text}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}

export function ProductStage({ slugs, className = '' }: { slugs: string[]; className?: string }) {
  return (
    <div className={`wing grid auto-cols-[minmax(0,1fr)] grid-flow-col grid-rows-[minmax(0,1fr)] items-center gap-3 overflow-hidden bg-[#e3f2fa] p-[clamp(1rem,2.5vw,2rem)] ${className}`}>
      {slugs.map((slug) => {
        const product = PRODUCTS.find((p) => p.slug === slug)
        return product?.images[0] ? (
          <img key={slug} className={`size-full min-h-0 object-contain mix-blend-multiply ${slugs.length > 1 ? 'scale-[1.2]' : ''}`} src={product.images[0]} alt={product.name} width="800" height="800" />
        ) : null
      })}
    </div>
  )
}

export function ProductGrid({ products, four = false }: { products: Product[]; four?: boolean }) {
  return (
    <ul role="list" className={`${productGrid} ${four ? 'max-lg:grid-cols-2 lg:grid-cols-4' : ''}`}>
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </ul>
  )
}
