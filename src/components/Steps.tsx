import { STEPS } from '../content/steps'

export function Steps() {
  return (
    <ol role="list" className="m-0 grid grid-cols-[repeat(4,minmax(0,1fr))] gap-x-6 gap-y-8 [counter-reset:step] max-lg:grid-cols-[repeat(2,minmax(0,1fr))] max-sm:grid-cols-[minmax(0,1fr)]">
      {STEPS.map((s) => (
        <li
          key={s.name}
          className="relative [counter-increment:step] before:relative before:z-10 before:mb-5 before:flex before:size-14 before:items-center before:justify-center before:rounded-full before:border-2 before:border-accent before:bg-white before:font-display before:text-[1.5rem] before:text-accent-deep before:content-[counter(step)] after:absolute after:left-14 after:right-[-1.5rem] after:top-7 after:h-[2px] after:bg-accent/30 after:content-[''] last:after:hidden max-lg:after:hidden max-sm:grid max-sm:grid-cols-[auto_minmax(0,1fr)] max-sm:content-start max-sm:gap-x-4 max-sm:before:row-span-2 max-sm:before:mb-0 max-sm:before:size-11 max-sm:before:text-[1.2rem] max-sm:[&_h3]:mb-1"
        >
          <h3>{s.name}</h3>
          <p className="m-0">{s.text}</p>
        </li>
      ))}
    </ol>
  )
}
