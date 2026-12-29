/**
 * Référencement : une seule source pour les pages publiées, leurs adresses et leur <head> (titre, description,
 * adresse canonique, hreflang, balises de partage, données structurées), le plan du site et robots.txt.
 *
 * Lu à deux endroits :
 * - au build, par vite.config.ts (via src/entry-server.tsx), qui écrit une page HTML complète par adresse ;
 * - dans le navigateur, par src/hooks/useSEO.ts, qui remet le <head> à jour quand on change de langue sans recharger.
 *
 * Les coordonnées (adresse, téléphone, horaires) sont celles affichées sur le site : les garder identiques au texte
 * visible (src/context.tsx, Footer, Visit, ContactPage).
 */

export type Lang = 'fr' | 'nl'
export type PageId = 'accueil' | 'services' | 'tarifs' | 'parfumerie' | 'contact' | 'mentions-legales'

export const ORIGINE = 'https://institut-vendome.be'
export const LANGUES: Lang[] = ['fr', 'nl']
export const PAGES: PageId[] = ['accueil', 'services', 'tarifs', 'parfumerie', 'contact', 'mentions-legales']

/** Date du build (AAAA-MM-JJ, heure de Bruxelles), posée par vite.config.ts. Sert au plan du site et aux promotions. */
export const DATE_BUILD: string = import.meta.env.VITE_DATE_BUILD ?? new Date().toISOString().slice(0, 10)

/** /fr/ pour l'accueil, /fr/services pour les autres pages. */
export function adresse(page: PageId, lang: Lang): string {
  return page === 'accueil' ? `/${lang}/` : `/${lang}/${page}`
}

/**
 * Adresses sans langue de l'ancien site : elles reçoivent au build une copie de la page française, avec la canonique
 * de la page française. Dans le navigateur, src/main.tsx les remplace par la vraie adresse. La racine / suit la langue
 * choisie par le visiteur (vd_lang), le français par défaut.
 */
export const ANCIENNES_ADRESSES: Record<string, PageId> = {
  '/': 'accueil',
  '/services': 'services',
  '/tarifs': 'tarifs',
  '/contact': 'contact',
  '/mentions-legales': 'mentions-legales',
}

/** /fr, /fr/ et /fr/services/ désignent la même page : forme commune pour les comparer. */
export function normaliser(chemin: string): string {
  const sansSlash = chemin.replace(/\/+$/, '')
  return /^\/(fr|nl)$/.test(sansSlash) ? `${sansSlash}/` : sansSlash || '/'
}

const urlDe = (page: PageId, lang: Lang) => ORIGINE + adresse(page, lang)

interface TextePage {
  titre: string
  description: string
  /** Nom de la page dans le fil d'Ariane (données structurées). */
  fil: string
}

const TEXTES: Record<PageId, Record<Lang, TextePage>> = {
  accueil: {
    fr: {
      titre: 'Institut de beauté et coiffure à Comines | Institut Vendôme',
      description:
        "Coiffure, soins visage Guinot, SPA avec sauna, hammam et jacuzzi, onglerie, épilation laser et parfumerie, Rue du Fort 24 à Comines. Ouvert du mardi au samedi.",
      fil: 'Accueil',
    },
    nl: {
      titre: 'Schoonheidsinstituut en kapsalon in Komen | Institut Vendôme',
      description:
        'Kapsalon, Guinot gezichtsbehandelingen, SPA met sauna, hammam en jacuzzi, nagelstudio, laserontharing en parfumerie in Komen. Open van dinsdag tot zaterdag.',
      fil: 'Home',
    },
  },
  services: {
    fr: {
      titre: 'Coiffure, soins Guinot, SPA et onglerie à Comines | Vendôme',
      description:
        "Les services de l'Institut Vendôme à Comines : coiffure dame, homme et enfant, soins visage Guinot, SPA et massages, onglerie, épilation à la cire et au laser.",
      fil: 'Services',
    },
    nl: {
      titre: 'Kapsalon, Guinot, SPA en nagelstudio in Komen | Vendôme',
      description:
        'De diensten van Institut Vendôme in Komen: kapsalon voor dames, heren en kinderen, Guinot gezichtsbehandelingen, SPA en massages, nagelstudio en laserontharing.',
      fil: 'Diensten',
    },
  },
  tarifs: {
    fr: {
      titre: "Tarifs 2026 de l'institut à Comines | Institut Vendôme",
      description:
        "Tous les prix de l'Institut Vendôme à Comines, TVA comprise : coiffure, soins visage Guinot, forfaits SPA, massages, onglerie, épilation et épilation laser.",
      fil: 'Tarifs',
    },
    nl: {
      titre: 'Tarieven 2026 van het instituut in Komen | Institut Vendôme',
      description:
        'Alle prijzen van Institut Vendôme in Komen, inclusief btw: kapsalon, Guinot gezichtsbehandelingen, SPA-pakketten, massages, nagelstudio en laserontharing.',
      fil: 'Tarieven',
    },
  },
  parfumerie: {
    fr: {
      titre: 'Parfumerie à Comines : parfums et coffrets | Institut Vendôme',
      description:
        "Parfums et coffrets vendus à l'Institut Vendôme, Rue du Fort 24 à Comines : Lancôme, Yves Saint Laurent, Mugler, Azzaro et d'autres marques.",
      fil: 'Parfumerie',
    },
    nl: {
      titre: 'Parfumerie in Komen: parfums en geschenksets | Institut Vendôme',
      description:
        'Parfums en geschenksets te koop bij Institut Vendôme, Rue du Fort 24 in Komen: Lancôme, Yves Saint Laurent, Mugler, Azzaro en andere merken.',
      fil: 'Parfumerie',
    },
  },
  contact: {
    fr: {
      titre: 'Contact et accès, Rue du Fort 24 à Comines | Institut Vendôme',
      description:
        'Institut Vendôme, Rue du Fort 24, 7780 Comines-Warneton. Tél. +32 56 55 55 29. Ouvert du mardi au samedi, rendez-vous par téléphone ou Messenger.',
      fil: 'Contact',
    },
    nl: {
      titre: 'Contact en route, Rue du Fort 24 in Komen | Institut Vendôme',
      description:
        'Institut Vendôme, Rue du Fort 24, 7780 Komen-Waasten. Tel. +32 56 55 55 29. Open van dinsdag tot zaterdag, afspraken via telefoon of Messenger.',
      fil: 'Contact',
    },
  },
  'mentions-legales': {
    fr: {
      titre: 'Mentions légales et confidentialité | Institut Vendôme',
      description:
        "Mentions légales, politique de confidentialité et cookies du site de l'Institut Vendôme à Comines : Vendome SRL, BCE 0675.509.087.",
      fil: 'Mentions légales',
    },
    nl: {
      titre: 'Wettelijke vermeldingen en privacy | Institut Vendôme',
      description:
        'Wettelijke vermeldingen, privacyverklaring en cookiebeleid van de website van Institut Vendôme in Komen: Vendome BV, KBO 0675.509.087.',
      fil: 'Wettelijke vermeldingen',
    },
  },
}

interface ImagePartage {
  url: string
  largeur: number
  hauteur: number
}

const FACADE: ImagePartage = { url: `${ORIGINE}/institut_facade.webp`, largeur: 720, hauteur: 459 }
const COFFRETS: ImagePartage = { url: `${ORIGINE}/images/parfumerie/coffrets.webp`, largeur: 1600, hauteur: 900 }

/** Le commerce, tel qu'il est affiché sur le site (pied de page, section « Nous trouver », page contact). */
function commerce(lang: Lang): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    '@id': `${ORIGINE}/#institut`,
    name: 'Institut Vendôme',
    legalName: 'Vendome SRL',
    url: urlDe('accueil', lang),
    description:
      lang === 'fr'
        ? "Institut multi-services à Comines : coiffure, soins visage Guinot, SPA avec sauna, hammam et jacuzzi, massages, onglerie, épilation et épilation laser, rajeunissement de la peau à l'acide hyaluronique, parfumerie, solarium."
        : 'Multi-service instituut in Komen: kapsalon, Guinot gezichtsbehandelingen, SPA met sauna, hammam en jacuzzi, massages, nagelstudio, ontharing en laserontharing, huidverjonging met hyaluronzuur, parfumerie, zonnebank.',
    image: [FACADE.url],
    telephone: '+32 56 55 55 29',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rue du Fort 24',
      postalCode: '7780',
      addressLocality: 'Comines-Warneton',
      addressCountry: 'BE',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 50.76635, longitude: 3.00353 },
    hasMap: 'https://maps.google.com/?q=Rue+du+Fort+24,+7780+Comines-Warneton',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:30',
      },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '08:30', closes: '17:00' },
    ],
    priceRange: '€€',
    paymentAccepted: 'Cash, Credit Card',
    currenciesAccepted: 'EUR',
    vatID: 'BE0675509087',
    sameAs: ['https://www.facebook.com/cominesvendome'],
  }
}

function site(lang: Lang): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${ORIGINE}/#site`,
    url: urlDe('accueil', lang),
    name: 'Institut Vendôme',
    inLanguage: lang === 'fr' ? 'fr-BE' : 'nl-BE',
    publisher: { '@id': `${ORIGINE}/#institut` },
  }
}

function filDAriane(page: PageId, lang: Lang): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: TEXTES.accueil[lang].fil, item: urlDe('accueil', lang) },
      { '@type': 'ListItem', position: 2, name: TEXTES[page][lang].fil, item: urlDe(page, lang) },
    ],
  }
}

export interface Tete {
  langue: string
  titre: string
  description: string
  canonique: string
  alternatives: { hreflang: string; href: string }[]
  image: ImagePartage
  localeOg: string
  localeOgAlt: string
  jsonLd: Record<string, unknown>[]
}

export function construireTete(page: PageId, lang: Lang): Tete {
  const textes = TEXTES[page][lang]
  const jsonLd =
    page === 'accueil'
      ? [commerce(lang), site(lang)]
      : page === 'contact'
        ? [commerce(lang), filDAriane(page, lang)]
        : [filDAriane(page, lang)]
  return {
    langue: lang === 'fr' ? 'fr-BE' : 'nl-BE',
    titre: textes.titre,
    description: textes.description,
    canonique: urlDe(page, lang),
    alternatives: [
      { hreflang: 'fr-BE', href: urlDe(page, 'fr') },
      { hreflang: 'nl-BE', href: urlDe(page, 'nl') },
      { hreflang: 'x-default', href: urlDe(page, 'fr') },
    ],
    image: page === 'parfumerie' ? COFFRETS : FACADE,
    localeOg: lang === 'fr' ? 'fr_BE' : 'nl_BE',
    localeOgAlt: lang === 'fr' ? 'nl_BE' : 'fr_BE',
    jsonLd,
  }
}

const echapper = (texte: string) =>
  texte.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Le <head> d'une page, en HTML, pour le build. */
export function teteVersHtml(tete: Tete): string {
  const titre = echapper(tete.titre)
  const description = echapper(tete.description)
  const json = (objet: Record<string, unknown>) => JSON.stringify(objet).replace(/</g, '\\u003c')
  return [
    `<title>${titre}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${tete.canonique}" />`,
    ...tete.alternatives.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${tete.canonique}" />`,
    `<meta property="og:title" content="${titre}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${tete.image.url}" />`,
    `<meta property="og:image:width" content="${tete.image.largeur}" />`,
    `<meta property="og:image:height" content="${tete.image.hauteur}" />`,
    `<meta property="og:locale" content="${tete.localeOg}" />`,
    `<meta property="og:locale:alternate" content="${tete.localeOgAlt}" />`,
    `<meta name="twitter:title" content="${titre}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${tete.image.url}" />`,
    ...tete.jsonLd.map((objet) => `<script type="application/ld+json">${json(objet)}</script>`),
  ].join('\n    ')
}

/** Dans le navigateur : remet le <head> à jour quand la page change sans rechargement (changement de langue). */
export function appliquerTete(tete: Tete): void {
  document.title = tete.titre
  document.documentElement.lang = tete.langue
  const attribut = (selecteur: string, nom: string, valeur: string) => document.querySelector(selecteur)?.setAttribute(nom, valeur)
  attribut('meta[name="description"]', 'content', tete.description)
  attribut('link[rel="canonical"]', 'href', tete.canonique)
  attribut('meta[property="og:url"]', 'content', tete.canonique)
  attribut('meta[property="og:title"]', 'content', tete.titre)
  attribut('meta[property="og:description"]', 'content', tete.description)
  attribut('meta[property="og:image"]', 'content', tete.image.url)
  attribut('meta[property="og:image:width"]', 'content', String(tete.image.largeur))
  attribut('meta[property="og:image:height"]', 'content', String(tete.image.hauteur))
  attribut('meta[property="og:locale"]', 'content', tete.localeOg)
  attribut('meta[property="og:locale:alternate"]', 'content', tete.localeOgAlt)
  attribut('meta[name="twitter:title"]', 'content', tete.titre)
  attribut('meta[name="twitter:description"]', 'content', tete.description)
  attribut('meta[name="twitter:image"]', 'content', tete.image.url)
  for (const alternative of tete.alternatives)
    attribut(`link[rel="alternate"][hreflang="${alternative.hreflang}"]`, 'href', alternative.href)
  document.querySelectorAll('script[type="application/ld+json"]').forEach((script) => script.remove())
  for (const objet of tete.jsonLd) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(objet)
    document.head.appendChild(script)
  }
}

/** Le plan du site : chaque page dans chaque langue, avec ses versions dans l'autre langue. */
export function construireSitemap(date: string = DATE_BUILD): string {
  const urls = PAGES.flatMap((page) =>
    LANGUES.map((lang) => {
      const liens = construireTete(page, lang)
        .alternatives.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
        .join('\n')
      return `  <url>\n    <loc>${urlDe(page, lang)}</loc>\n${liens}\n    <lastmod>${date}</lastmod>\n  </url>`
    }),
  )
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
}

export function construireRobots(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${ORIGINE}/sitemap.xml\n`
}
