const oneColumn = 'max-md:grid-cols-[minmax(0,1fr)]'

export const split = `grid gap-[clamp(2rem,6vw,5rem)] items-center ${oneColumn}`
export const lead = 'text-[1.14rem] max-w-[60ch]'
export const tapLink = 'inline-flex min-h-[44px] min-w-[44px] items-center'
export const crumbs = 'text-[0.88rem] mb-2 text-muted [&_a]:inline-flex [&_a]:min-h-[44px] [&_a]:min-w-[44px] [&_a]:items-center [&_a]:justify-center'
export const message = 'm-0 font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.28] text-accent-deep max-w-[26ch] text-balance'
export const products =
  'grid grid-cols-[repeat(auto-fill,minmax(min(100%,220px),1fr))] gap-x-5 gap-y-9 my-8 max-sm:grid-cols-2 max-sm:gap-x-3 max-sm:gap-y-7'
export const productMedia =
  'grid [grid-template:minmax(0,1fr)/minmax(0,1fr)] place-items-center aspect-square min-h-0 overflow-hidden p-5 bg-white border border-line rounded-[28px_6px] [&_img]:size-full [&_img]:object-contain'
export const hours = 'mb-[1em] [&>div]:flex [&>div]:flex-wrap [&>div]:gap-x-3 [&_dt]:font-bold'
