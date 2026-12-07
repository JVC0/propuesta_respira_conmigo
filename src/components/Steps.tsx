import { STEPS } from '../content/steps'

export function Steps() {
  return (
    <ol role="list" className="grid grid-cols-[repeat(4,1fr)] gap-6 [counter-reset:step] max-lg:grid-cols-[1fr_1fr] max-sm:grid-cols-[minmax(0,1fr)]">
      {STEPS.map((s) => (
        <li
          key={s.name}
          className="border-t-2 border-accent pt-4 [counter-increment:step] before:font-display before:text-[2rem] before:text-accent before:content-[counter(step)]"
        >
          <h3>{s.name}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  )
}
