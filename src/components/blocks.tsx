// Bloques de interfaz que se repiten en varias páginas.
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Product } from '../content/catalog'
import { ProductCard } from './ProductCard'
import { articleSection, indexItem, indexLink, indexList, indexText, linkPill, linkRow, list, products as productGrid } from './styles'

export function IndexList({ items }: { items: { to: string; label: string; text: string }[] }) {
  return (
    <ul role="list" className={indexList}>
      {items.map((item) => (
        <li key={item.to} className={indexItem}>
          <Link className={indexLink} to={item.to}>{item.label}</Link>
          <p className={indexText}>{item.text}</p>
        </li>
      ))}
    </ul>
  )
}

export function PillLinks({ items }: { items: { to: string; label: string }[] }) {
  return (
    <ul role="list" className={linkRow}>
      {items.map((item) => (
        <li key={item.label}><Link className={linkPill} to={item.to}>{item.label}</Link></li>
      ))}
    </ul>
  )
}

export function BulletList({ items }: { items: string[] }) {
  return <ul className={list}>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
}

export function ArticleSection({ title, items, text, children }: {
  title: string
  items?: string[]
  text?: string
  children?: ReactNode
}) {
  return (
    <section className={articleSection}>
      <h2>{title}</h2>
      <div>
        {items && <BulletList items={items} />}
        {text && <p>{text}</p>}
        {children}
      </div>
    </section>
  )
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul role="list" className={productGrid}>
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </ul>
  )
}
