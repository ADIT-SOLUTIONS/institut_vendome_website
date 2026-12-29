// Marques vendues à l'institut, utilisées par le bandeau de l'accueil et la page Parfumerie.
// Logos blancs sur fond transparent dans public/images/marques/ : WebP enregistrés à 3 fois
// leur taille d'affichage, ou SVG (ext: 'svg'). width et height donnent la taille d'affichage.
// inGrid: false = dans le bandeau de l'accueil seulement. La grille de la page Parfumerie
// garde 12 marques pour rester un rectangle plein en 4, 3 et 2 colonnes.
export type Marque = { name: string; logo: string; width: number; height: number; ext?: 'webp' | 'svg'; inGrid?: boolean }

export const logoSrc = (m: Marque) => `/images/marques/${m.logo}.${m.ext ?? 'webp'}`

export const MARQUES: Marque[] = [
  { name: 'Lancôme', logo: 'lancome', width: 122, height: 30 },
  { name: 'Yves Saint Laurent', logo: 'yves-saint-laurent', width: 141, height: 25 },
  { name: 'Mugler', logo: 'mugler', width: 112, height: 32 },
  { name: 'Azzaro', logo: 'azzaro', width: 174, height: 21 },
  { name: 'Lalique', logo: 'lalique', width: 131, height: 27 },
  { name: 'Rochas', logo: 'rochas', width: 133, height: 27 },
  { name: 'Lacoste', logo: 'lacoste', width: 155, height: 23 },
  { name: 'Kate Spade', logo: 'kate-spade', width: 107, height: 53 },
  { name: 'Ariana Grande', logo: 'ariana-grande', width: 200, height: 11 },
  { name: 'Bentley', logo: 'bentley', width: 134, height: 42, inGrid: false },
  { name: 'Leonard', logo: 'leonard', width: 144, height: 25 },
  { name: 'Kérastase', logo: 'kerastase', width: 123, height: 29 },
  // Logo officiel (guinot.com), rouge #AB0033 passé en blanc
  { name: 'Guinot', logo: 'guinot', width: 114, height: 36, ext: 'svg' },
]

export const MARQUES_GRILLE = MARQUES.filter((m) => m.inGrid !== false)
