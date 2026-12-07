import { Link } from 'react-router'
import type { ContentPage } from '../content/pages'
import { PageHead } from '../components/PageHead'
import { Ctas } from '../components/ui'
import { ArticleSection } from '../components/blocks'
import { article, linkList, message } from '../components/styles'

export function Content({ page }: { page: ContentPage }) {
  return (
    <>
      <PageHead area={page.area} title={page.title} lead={page.lead} photo={page.photo}>
        <Ctas items={page.cta} />
      </PageHead>

      <div className={article}>
        {page.message && <p className={message}>{page.message}</p>}
        {page.sections.map((s) => (
          <ArticleSection key={s.title} title={s.title} items={s.items} text={s.text}>
            {s.links && (
              <ul role="list" className={linkList}>
                {s.links.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
              </ul>
            )}
          </ArticleSection>
        ))}
        <section className="border-t border-line pt-8 [&_h2]:text-[1.5rem]">
          <h2>¿Hablamos?</h2>
          <Ctas items={page.cta} className="mt-0" />
        </section>
      </div>
    </>
  )
}
