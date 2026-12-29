import { useEffect, useState } from 'react'
import { useApp, Lang } from '../../context'
import { getActivePromotions } from '../../data/promotions'
import { DATE_BUILD } from '../../seo'

function formatPrice(euros: number): string {
  return `${Number.isInteger(euros) ? euros : euros.toFixed(2).replace('.', ',')} €`
}

function percentOff(basePrice: number, price: number): number {
  return Math.round((1 - price / basePrice) * 100)
}

function formatDate(isoDate: string, lang: Lang): string {
  return new Intl.DateTimeFormat(`${lang}-BE`, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`))
}

export default function Promotions({ showLink = false }: { showLink?: boolean }) {
  const { t, lang } = useApp()
  // Premier rendu à la date du build, comme la page prérendue ; puis à la date du jour, pour retirer une promotion
  // terminée depuis le dernier déploiement.
  const [jour, setJour] = useState(() => new Date(`${DATE_BUILD}T12:00:00Z`))
  useEffect(() => setJour(new Date()), [])
  const items = getActivePromotions(jour)
  if (items.length === 0) return null

  return (
    <section className="promos" aria-labelledby="promos-title">
      <div className="container">
        <div className="promos-head">
          <span className="eyebrow">{t('promo_eyebrow')}</span>
          <h2 className="section-title" id="promos-title">{t('promo_title_pre')}<em>{t('promo_title_em')}</em></h2>
        </div>
        <ul className={`promos-list promos-${items.length}`}>
          {items.map((p) => (
            <li key={p.id} className="promo-card">
              <div className="promo-media">
                <img src={p.image} width={1000} height={750} loading="lazy" alt={p.alt[lang]} />
                <span className="promo-badge" aria-hidden="true">-{percentOff(p.basePrice, p.price)} %</span>
              </div>
              <div className="promo-body">
                <span className="eyebrow">{p.brand}</span>
                <h3 className="promo-name">{p.name}</h3>
                <span className="promo-kind">{t(p.kind === 'coffret' ? 'promo_coffret' : 'promo_parfum')}</span>
                <p className="promo-prices">
                  <span className="sr-only">{t('promo_base')} </span>
                  <del>{formatPrice(p.basePrice)}</del>
                  <span className="sr-only"> {t('promo_price')} </span>
                  <ins>{formatPrice(p.price)}</ins>
                  <span className="sr-only"> {t('promo_saving')} </span>
                  <span className="promo-saving">-{formatPrice((p.basePrice * 100 - p.price * 100) / 100)}</span>
                </p>
                {p.endsOn && (
                  <p className="promo-end">
                    {t('promo_until_before')} <time dateTime={p.endsOn}>{formatDate(p.endsOn, lang)}</time> {t('promo_until_after')}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className="promos-foot">
          <p>{t('promo_note')}</p>
          {showLink && <a className="btn" href={`/${lang}/parfumerie`}>{t('promo_link')}</a>}
        </div>
      </div>
    </section>
  )
}
