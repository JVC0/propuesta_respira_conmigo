import { useId } from 'react'
import { Link } from 'react-router'
import type { Cta } from '../content/pages'
import { contactPath } from './links'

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

/** Trazo de respiración: inspiración corta, espiración larga. Es la firma visual de la web. */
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
          <stop offset="0.35" stopColor="#724587" />
          <stop offset="0.65" stopColor="#008ec6" />
        </linearGradient>
      </defs>
      <path className="stroke-[2.5] [stroke-linecap:round] [vector-effect:non-scaling-stroke]" stroke={`url(#${gradient})`} d="M0 56C50 56 70 10 120 10S210 56 300 56 370 10 420 10 510 56 600 56 670 10 720 10 810 56 900 56 970 10 1020 10 1110 56 1200 56" />
    </svg>
  )
}

export function Photo({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  return <img className="block w-full aspect-4/3 object-cover rounded-[28px_28px_28px_4px]" src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} />
}
