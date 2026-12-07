import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Area } from '../content/pages'
import { BreathLine, Photo } from './ui'
import { crumbs, split } from './styles'

const PARENTS: Partial<Record<Area, { to: string; label: string }>> = {
  clinica: { to: '/respira-conmigo', label: 'Respira Conmigo' },
  medicaer: { to: '/medicaer', label: 'MedicAer' },
}

export function PageHead({ area = 'comun', title, lead, photo, children }: {
  area?: Area
  title: string
  lead?: string
  photo?: { src: string; alt: string }
  children?: ReactNode
}) {
  const parent = PARENTS[area]
  return (
    <header className="bg-[linear-gradient(var(--mist),#fff)] pt-[clamp(1.5rem,4vw,3rem)]">
      <div className={photo ? `wrap ${split} grid-cols-[1.15fr_1fr]` : 'wrap'}>
        <div>
          {parent && (
            <nav className={crumbs} aria-label="Ruta">
              <Link to="/">Inicio</Link> / <Link to={parent.to}>{parent.label}</Link>
            </nav>
          )}
          <h1>{title}</h1>
          {lead && <p className="text-[1.12rem]">{lead}</p>}
          {children}
        </div>
        {photo && <Photo {...photo} eager />}
      </div>
      <BreathLine className="mt-5 h-[40px]" />
    </header>
  )
}
