// Combinaciones de utilidades de Tailwind que se usan en más de un sitio.
const oneColumn = 'max-md:grid-cols-[minmax(0,1fr)]'

export const split = `grid gap-[clamp(1.5rem,5vw,4rem)] items-center ${oneColumn}`
export const indexList = `grid grid-cols-[1fr_1fr] gap-x-12 ${oneColumn}`
export const indexItem = 'border-t border-line pt-[1.1rem] pb-[0.4rem]'
export const indexLink = 'font-display text-[1.45rem] no-underline hover:underline'
export const indexText = 'text-muted mt-[0.2rem] mb-[0.6rem]'
export const linkRow = 'flex flex-wrap gap-[0.6rem] mb-6'
export const linkPill = 'block px-[1.1rem] py-[0.55rem] bg-white border border-line rounded-[999px] no-underline hover:border-accent'
export const crumbs = 'text-[0.88rem] mb-4 text-muted'
export const article = 'wrap pt-8 pb-16'
export const articleSection = `grid grid-cols-[1fr_1.6fr] gap-x-10 gap-y-2 py-8 border-t border-line [&_h2]:text-[1.5rem] ${oneColumn}`
export const message = 'font-display text-[clamp(1.4rem,3vw,2rem)] leading-[1.35] text-accent max-w-[32ch] mt-4 mb-10'
export const list = 'list-disc pl-[1.2rem] marker:text-accent [&>li]:mb-[0.3rem]'
export const linkList = '[&>li]:py-[0.3rem]'
export const products =
  'grid grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-x-5 gap-y-8 my-6 max-sm:grid-cols-2 max-sm:gap-x-3 max-sm:gap-y-6'
export const productMedia =
  'grid [grid-template:minmax(0,1fr)/minmax(0,1fr)] place-items-center aspect-square min-h-0 overflow-hidden p-4 bg-white border border-line rounded-[16px] [&_img]:size-full [&_img]:object-contain'
export const hours = 'mb-[1em] [&>div]:flex [&>div]:flex-wrap [&>div]:gap-x-3 [&_dt]:font-bold'
