import { useId } from 'react'
import { Link } from 'react-router'
import type { Cta } from '../content/pages'
import { asset, contactPath } from './links'

export function Ctas({ items, className = '' }: { items: Cta[]; className?: string }) {
  return (
    <div className={`actions ${className}`}>
      {items.map((cta, i) => (
        <Link
          key={cta.label}
          className={i === 0 ? 'button' : 'button button--ghost'}
          to={'to' in cta ? cta.to : contactPath(cta.contact, cta.topic)}
        >
          {cta.label}
        </Link>
      ))}
    </div>
  )
}

export function BreathLine({ className }: { className: string }) {
  const gradient = useId()
  return (
    <svg
      className={`block w-full fill-none ${className}`}
      viewBox="0 0 1200 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradient} gradientUnits="userSpaceOnUse" x1="0" x2="1200">
          <stop offset="0.35" style={{ stopColor: 'var(--accent)' }} />
          <stop offset="0.65" style={{ stopColor: 'var(--wave)' }} />
        </linearGradient>
      </defs>
      <path className="stroke-3 [stroke-linecap:round] [vector-effect:non-scaling-stroke]" stroke={`url(#${gradient})`} d="M0 70C45 70 55 10 105 10S200 70 300 70C345 70 355 10 405 10S500 70 600 70C645 70 655 10 705 10S800 70 900 70C945 70 955 10 1005 10S1100 70 1200 70" />
    </svg>
  )
}

export function Closing({ items }: { items: Cta[] }) {
  return (
    <div className="wrap flex flex-col items-center py-[clamp(2.25rem,5vw,3.75rem)]">
      <BreathLine className="h-[44px] max-w-[320px]" />
      <Ctas items={items} className="justify-center" />
    </div>
  )
}

export function Photo({ src, alt, eager = false, className = 'aspect-4/3' }: {
  src: string
  alt: string
  eager?: boolean
  className?: string
}) {
  return <img className={`wing block w-full object-cover ${className}`} src={asset(src)} alt={alt} loading={eager ? 'eager' : 'lazy'} />
}
