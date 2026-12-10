import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Area } from '../content/pages'
import { Photo } from './ui'
import { crumbs, lead as leadStyle } from './styles'

const PARENTS: Partial<Record<Area, { to: string; label: string }>> = {
  clinica: { to: '/respira-conmigo', label: 'Respira Conmigo' },
  medicaer: { to: '/medicaer', label: 'MedicAer' },
}

export function PageHead({ area = 'comun', title, lead, photo, aside, children }: {
  area?: Area
  title: string
  lead?: string
  photo?: { src: string; alt: string }
  aside?: ReactNode
  children?: ReactNode
}) {
  const parent = PARENTS[area]
  const side = photo ? <Photo {...photo} eager /> : aside
  return (
    <header className="bg-[linear-gradient(var(--page)_10%,var(--mist))] pt-[clamp(1.75rem,4.5vw,3.5rem)] pb-[clamp(2.25rem,5vw,4rem)]">
      <div className={side ? 'wrap grid grid-cols-[1.1fr_1fr] items-center gap-[clamp(1.75rem,5vw,4.5rem)] max-md:grid-cols-[minmax(0,1fr)]' : 'wrap md:text-center md:[&_.actions]:justify-center md:[&_h1]:mx-auto md:[&_p]:mx-auto'}>
        <div>
          {parent && (
            <nav className={crumbs} aria-label="Ruta">
              <Link to="/">Inicio</Link> / <Link to={parent.to}>{parent.label}</Link>
            </nav>
          )}
          <h1 className="max-w-[18ch]">{title}</h1>
          {lead && <p className={leadStyle}>{lead}</p>}
          {children}
        </div>
        {side}
      </div>
    </header>
  )
}
