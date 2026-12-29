import { useApp, DictKey } from '../context'
import { useSEO } from '../hooks/useSEO'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import Dock from '../components/Dock'
import Promotions from '../components/sections/Promotions'
import { MARQUES } from '../data/marques'

type Product = { slug: string; brand: string; name: string; height: number; altKey: DictKey }

const PRODUCTS: Product[] = [
  { slug: 'alien-pulp', brand: 'Mugler', name: 'Alien Pulp', height: 750, altKey: 'parf_alt_alien' },
  { slug: 'idole-peach-n-roses', brand: 'Lancôme', name: "Idôle Peach 'n Roses", height: 750, altKey: 'parf_alt_idole' },
  { slug: 'la-nuit-tresor', brand: 'Lancôme', name: 'La Nuit Trésor Rouge Drama', height: 1333, altKey: 'parf_alt_nuit' },
]

const SEO = {
  fr: { title: 'Parfumerie à Comines : parfums et coffrets | Institut Vendôme', description: "Parfums et coffrets vendus à l'Institut Vendôme, Rue du Fort 24 à Comines : Lancôme, Yves Saint Laurent, Mugler, Azzaro et d'autres marques." },
  nl: { title: 'Parfumerie in Komen: parfums en geschenksets | Institut Vendôme', description: 'Parfums en geschenksets te koop bij Institut Vendôme, Rue du Fort 24 in Komen: Lancôme, Yves Saint Laurent, Mugler, Azzaro en andere merken.' },
}

const ALTERNATES = [
  { hreflang: 'fr-BE', href: 'https://institut-vendome.be/fr/parfumerie' },
  { hreflang: 'nl-BE', href: 'https://institut-vendome.be/nl/parfumerie' },
  { hreflang: 'x-default', href: 'https://institut-vendome.be/fr/parfumerie' },
]

export default function ParfumeriePage() {
  const { t, lang } = useApp()
  useSEO({ ...SEO[lang], canonical: `https://institut-vendome.be/${lang}/parfumerie`, alternates: ALTERNATES })
  return (
    <>
      <NavBar activePage="parfumerie" />
      <main>
        <section className="parf-hero">
          <img
            className="parf-hero-img"
            src="/images/parfumerie/coffrets.webp"
            width={1600}
            height={900}
            alt={t('parf_alt_coffrets')}
          />
          <div className="parf-hero-overlay" />
          <div className="container parf-hero-text">
            <div className="crumbs">{t('parf_crumbs')}</div>
            <h1>{t('parf_title')}</h1>
            <p className="lede">{t('parf_lede')}</p>
          </div>
        </section>

        <Promotions />

        <section className="parf-section">
          <div className="container">
            <h2 className="section-title">{t('parf_products_title')}</h2>
            <ul className="parf-products">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <figure>
                    <img
                      className={`parf-img-${p.slug}`}
                      src={`/images/parfumerie/${p.slug}.webp`}
                      width={1000}
                      height={p.height}
                      loading="lazy"
                      alt={t(p.altKey)}
                    />
                    <figcaption>
                      <span className="eyebrow">{p.brand}</span>
                      <span className="parf-name">{p.name}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="parf-section">
          <div className="container">
            <h2 className="section-title">{t('parf_brands_title')}</h2>
            <ul className="parf-brands">
              {MARQUES.map((m) => (
                <li key={m.logo}>
                  <img src={`/images/marques/${m.logo}.webp`} width={m.width} height={m.height} loading="lazy" alt={m.name} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="parf-section">
          <div className="container">
            <h2 className="section-title">{t('parf_visit_title')}</h2>
            <p className="lede">{t('parf_visit_text')}</p>
            <address className="parf-address">{t('parf_address')}</address>
            <div className="parf-actions">
              <a className="btn primary" href="tel:+3256555529">{t('parf_call')} +32 56 55 55 29</a>
              <a className="btn" href={`/${lang}/contact`}>{t('parf_contact')}</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Dock />
    </>
  )
}
