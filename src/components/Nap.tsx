import { SITE } from '../config'
import { hours } from './styles'

export function Hours() {
  return (
    <dl className={hours}>
      {SITE.hours.map(([days, time]) => (
        <div key={days}>
          <dt>{days}</dt>
          <dd>{time}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Address() {
  return (
    <address>
      {SITE.street}
      <br />
      {SITE.postalCode} {SITE.city}
    </address>
  )
}
