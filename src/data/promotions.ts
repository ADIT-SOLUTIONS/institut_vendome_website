import type { Lang } from '../context'

export type Promotion = {
  id: string
  brand: string
  name: string
  kind: 'coffret' | 'parfum'
  /** Prix normal en euros (barré) */
  basePrice: number
  /** Prix promo en euros : la réduction affichée est calculée automatiquement */
  price: number
  image: string
  alt: Record<Lang, string>
  /** Dernier jour de la promotion (inclus), au format 'AAAA-MM-JJ' */
  endsOn?: string
}

// Modifier les promotions :
// - ajouter : copier un bloc { ... }, changer ses valeurs et mettre la photo
//   (format 4:3, fond blanc, WebP) dans public/images/promotions/
// - retirer : supprimer le bloc
// - changer un prix : modifier basePrice (prix normal) ou price (prix promo)
// - date de fin (facultative) : ajouter endsOn: '2027-01-31', l'article disparaît le lendemain.
//   Sans endsOn, l'article reste affiché jusqu'à son retrait et aucune date n'est indiquée
// Seuls les 3 premiers articles encore valables sont affichés.
// Sans article valable, la section n'apparaît pas.
const PROMOTIONS: Promotion[] = [
  {
    id: 'lalique-lamour',
    brand: 'Lalique',
    name: "L'Amour Lalique",
    kind: 'coffret',
    basePrice: 89,
    price: 25,
    image: '/images/promotions/lamour-lalique.webp',
    alt: {
      fr: "Coffret L'Amour Lalique : boîte blanche et or, flacon à pompon noir et tube de lait pour le corps rose",
      nl: "Geschenkset L'Amour Lalique: wit met gouden doos, flacon met zwarte kwast en roze tube bodylotion",
    },
  },
  {
    id: 'ariana-grande-mod-blush',
    brand: 'Ariana Grande',
    name: 'MOD Blush',
    kind: 'coffret',
    basePrice: 59,
    price: 25,
    image: '/images/promotions/ariana-grande-mod-blush.webp',
    alt: {
      fr: 'Coffret MOD Blush d’Ariana Grande : boîte rose, flacon rose et vaporisateur de voyage rose',
      nl: 'Geschenkset MOD Blush van Ariana Grande: roze doos, roze flacon en roze reisspray',
    },
  },
]

const MAX_PROMOTIONS = 3

/** Date du jour en Belgique, au format 'AAAA-MM-JJ' */
function todayInBrussels(now: Date): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Brussels',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now)
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? ''
  return `${get('year')}-${get('month')}-${get('day')}`
}

export function getActivePromotions(now: Date = new Date()): Promotion[] {
  const today = todayInBrussels(now)
  return PROMOTIONS.filter((p) => !p.endsOn || p.endsOn >= today).slice(0, MAX_PROMOTIONS)
}
