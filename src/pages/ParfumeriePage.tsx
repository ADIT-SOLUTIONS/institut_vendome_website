import { useApp, Lang } from '../context'
import { useSEO } from '../hooks/useSEO'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import Dock from '../components/Dock'
import Promotions from '../components/sections/Promotions'
import { MARQUES_GRILLE, logoSrc } from '../data/marques'

// Flacons détourés sur fond blanc (1000 x 1000, WebP) dans public/images/parfumerie/flacons/,
// d'après les photos de l'institut (site et page Facebook), détourage ChatGPT du 2026-12-29.
// Garder un nombre pair, multiple de 4 de préférence : la grille fait 4, puis 2 colonnes.
type Product = { slug: string; brand: string; name: string; alt: Record<Lang, string> }

const PRODUCTS: Product[] = [
  { slug: 'la-vie-est-belle', brand: 'Lancôme', name: 'La vie est belle',
    alt: { fr: 'Flacon La vie est belle de Lancôme, jus doré et nœud gris pailleté', nl: 'Flacon La vie est belle van Lancôme, goudkleurig sap en grijze glitterstrik' } },
  // Nom à confirmer avec l'institut : version au jus rouge de La vie est belle
  { slug: 'la-vie-est-belle-rouge', brand: 'Lancôme', name: "La vie est belle L'Elixir",
    alt: { fr: 'Flacon La vie est belle de Lancôme au jus rouge et nœud noir', nl: 'Flacon La vie est belle van Lancôme met rood sap en zwarte strik' } },
  { slug: 'idole', brand: 'Lancôme', name: 'Idôle',
    alt: { fr: 'Flacon rectangulaire Idôle de Lancôme, jus rose pâle', nl: 'Rechthoekige flacon Idôle van Lancôme, lichtroze sap' } },
  { slug: 'idole-peach-n-roses', brand: 'Lancôme', name: "Idôle Peach 'n Roses",
    alt: { fr: "Flacon Idôle Peach 'n Roses de Lancôme, jus orangé", nl: "Flacon Idôle Peach 'n Roses van Lancôme, oranje sap" } },
  { slug: 'la-nuit-tresor', brand: 'Lancôme', name: 'La Nuit Trésor Rouge Drama',
    alt: { fr: 'Flacon La Nuit Trésor Rouge Drama de Lancôme, rouge profond à facettes avec ruban rouge', nl: 'Flacon La Nuit Trésor Rouge Drama van Lancôme, dieprood met facetten en rood lint' } },
  { slug: 'ferragamo-red-leather', brand: 'Ferragamo', name: 'Red Leather',
    alt: { fr: 'Flacon Ferragamo Red Leather, verre fumé et plaque rouge', nl: 'Flacon Ferragamo Red Leather, donker glas en rode plaat' } },
  { slug: 'canyon-rush', brand: 'Hollister', name: 'Canyon Rush',
    alt: { fr: 'Flacon bleu Hollister Canyon Rush avec bouchon en bois', nl: 'Blauwe flacon Hollister Canyon Rush met houten dop' } },
  { slug: 'feelin-good', brand: 'Hollister', name: "Feelin' Good",
    alt: { fr: "Flacon Hollister Feelin' Good, dégradé rouge et violet", nl: "Flacon Hollister Feelin' Good, verloop van rood naar paars" } },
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
                      src={`/images/parfumerie/flacons/${p.slug}.webp`}
                      width={1000}
                      height={1000}
                      loading="lazy"
                      alt={p.alt[lang]}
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

        <section className="parf-section parf-brands-section">
          <div className="container">
            <h2 className="section-title">{t('parf_brands_title')}</h2>
            <ul className="parf-brands">
              {MARQUES_GRILLE.map((m) => (
                <li key={m.logo}>
                  <img src={logoSrc(m)} width={m.width} height={m.height} loading="lazy" alt={m.name} />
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
