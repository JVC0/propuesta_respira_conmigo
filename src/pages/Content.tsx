import type { ContentPage } from '../content/pages'
import { PageHead } from '../components/PageHead'
import { ArticleSection, ProductStage, Rows, Tiles } from '../components/blocks'
import { Closing, Ctas, BreathLine } from '../components/ui'
import { message as messageStyle } from '../components/styles'

const SHOTS: Record<string, string[]> = {
  '/medicaer/sueno-cpap': ['dreamstation-2-autocpap', 'mascarilla-dreamwear-nasal'],
  '/medicaer/alquiler-autocpap': ['dreamstation-2-autocpap'],
  '/medicaer/mascarillas-recambios': ['mascarilla-dreamwear-nasal', 'mascarilla-dreamwear-full-face'],
  '/medicaer/dispositivos': ['power-breathe-medic-plus', 'shaker-classic', 'pari-lc-sprint-sinus-year-pack'],
}

export function Content({ page }: { page: ContentPage }) {
  const shots = SHOTS[page.path]
  const quoteInHead = !page.photo && !shots && page.message

  const aside = shots ? (
    <ProductStage slugs={shots} className="aspect-4/3" />
  ) : quoteInHead ? (
    <div>
      <p className={messageStyle}>{page.message}</p>
      <BreathLine className="mt-6 h-[60px]" />
    </div>
  ) : undefined

  return (
    <>
      <PageHead area={page.area} title={page.title} lead={page.lead} photo={page.photo} aside={aside}>
        <Ctas items={page.cta} />
      </PageHead>

      {page.message && !quoteInHead && (
        <div className="wrap pt-[clamp(3rem,6vw,5rem)] pb-4 text-center">
          <p className={`${messageStyle} mx-auto max-w-[34ch]!`}>{page.message}</p>
          <BreathLine className="mx-auto mt-5 h-[44px] max-w-[320px]" />
        </div>
      )}

      <div>
        {page.sections.map((s) => (
          <ArticleSection key={s.title} title={s.title} items={s.items} text={s.text}>
            {s.links && (page.area === 'medicaer' ? <Tiles items={s.links} stacked /> : <Rows items={s.links} />)}
          </ArticleSection>
        ))}
      </div>

      {page.sections.length > 0 && <Closing items={page.cta} />}
    </>
  )
}
