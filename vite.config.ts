import { resolve } from 'node:path'
import { createServer, defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Jour du build, heure de Bruxelles (DATE_BUILD dans src/seo.ts) : plan du site et premier affichage des promotions.
// Posé avant que Vite lise l'environnement, pour que le build, le rendu des pages et le navigateur aient la même valeur.
process.env.VITE_DATE_BUILD ??= new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Brussels' }).format(new Date())

const MARQUEUR_TETE = '<!--tete-->'
const MARQUEUR_PAGE = '<div id="root"><!--page--></div>'

type Serveur = typeof import('./src/entry-server')

/** Le fichier d'une adresse : / devient index.html, /fr/ devient fr/index.html, /fr/services fr/services/index.html. */
const fichierDe = (chemin: string) => (chemin === '/' ? 'index.html' : `${chemin.replace(/^\/|\/$/g, '')}/index.html`)

/**
 * Sans JavaScript, toutes les adresses recevaient le même index.html vide, avec la canonique de l'accueil. Ce plugin
 * écrit une page HTML complète par page et par langue (/fr/services, /nl/parfumerie...) : son <head> (titre,
 * description, canonique, hreflang, partage, données structurées, src/seo.ts) et son contenu, rendu par React
 * (src/entry-server.tsx). Le navigateur reprend ensuite ce HTML (src/main.tsx). Il écrit aussi une copie de la page
 * française pour les anciennes adresses sans langue (/, /services...), sitemap.xml et robots.txt.
 *
 * Le build échoue si une balise attendue manque, plutôt que de publier une page sans titre ou sans contenu.
 * Vite 5 n'a pas runnerImport : le rendu passe par un serveur Vite temporaire (ssrLoadModule).
 */
function pagesStatiques(): Plugin {
  let root = process.cwd()
  return {
    name: 'pages-statiques',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      root = config.root
    },
    async generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') throw new Error('pages-statiques : index.html absent du build')
      const modele = String(index.source)
      for (const marqueur of [MARQUEUR_TETE, MARQUEUR_PAGE, '<html lang="fr-BE">'])
        if (!modele.includes(marqueur)) throw new Error(`pages-statiques : « ${marqueur} » introuvable dans index.html`)

      const vite = await createServer({
        root,
        configFile: false,
        plugins: [react()],
        logLevel: 'error',
        appType: 'custom',
        server: { middlewareMode: true, hmr: false, watch: null },
        optimizeDeps: { noDiscovery: true, include: [] },
        // react-router-dom 7 se résout en CommonJS sous Node, sans exports nommés : on prend sa version ESM (module-sync).
        ssr: { resolve: { externalConditions: ['module-sync'] } },
      })
      let serveur: Serveur
      try {
        serveur = (await vite.ssrLoadModule(resolve(root, 'src/entry-server.tsx'))) as Serveur
      } catch (erreur) {
        await vite.close()
        throw erreur
      }

      const pages: { fichier: string; html: string }[] = []
      try {
        for (const page of serveur.PAGES) {
          for (const lang of serveur.LANGUES) {
            const chemin = serveur.adresse(page, lang)
            const tete = serveur.construireTete(page, lang)
            const precharges = page === 'accueil' ? ['<link rel="preload" as="image" href="/institut_facade.webp" fetchpriority="high" />'] : []
            const html = modele
              .replace('<html lang="fr-BE">', `<html lang="${tete.langue}">`)
              .replace(MARQUEUR_TETE, () => [serveur.teteVersHtml(tete), ...precharges].join('\n    '))
              .replace(MARQUEUR_PAGE, () => `<div id="root" data-page="${chemin}">${serveur.rendrePage(chemin)}</div>`)

            const attendus = [
              /<title>[^<]+<\/title>/,
              /<meta name="description" content="[^"]+"/,
              new RegExp(`<link rel="canonical" href="https://institut-vendome\\.be${chemin}"`),
              /<meta property="og:image" content="https:\/\//,
              /hreflang="fr-BE"/,
              /hreflang="nl-BE"/,
              /hreflang="x-default"/,
              /<script type="application\/ld\+json">/,
              /<h1[ >]/,
              /index, follow/,
              new RegExp(`<div id="root" data-page="${chemin}"><[a-z]`),
            ]
            for (const attendu of attendus)
              if (!attendu.test(html)) throw new Error(`pages-statiques : ${chemin} : élément introuvable (${attendu.source})`)
            if (html.includes('noindex')) throw new Error(`pages-statiques : ${chemin} : noindex sur une page publique`)
            pages.push({ fichier: fichierDe(chemin), html })
          }
        }
      } finally {
        await vite.close()
      }

      const parFichier = new Map(pages.map((p) => [p.fichier, p.html]))
      // Anciennes adresses : copie de la page française (sa canonique pointe vers la page française).
      for (const [ancienne, page] of Object.entries(serveur.ANCIENNES_ADRESSES)) {
        const html = parFichier.get(fichierDe(serveur.adresse(page, 'fr')))
        if (!html) throw new Error(`pages-statiques : page introuvable pour l'ancienne adresse ${ancienne}`)
        parFichier.set(fichierDe(ancienne), html)
      }

      for (const [fichier, html] of parFichier) {
        if (fichier === 'index.html') index.source = html
        else this.emitFile({ type: 'asset', fileName: fichier, source: html })
      }
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: serveur.construireSitemap() })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: serveur.construireRobots() })
    },
  }
}

/** En développement, un titre provisoire à la place des balises écrites au build ; src/hooks/useSEO.ts complète le <head>. */
function marqueursDeDeveloppement(): Plugin {
  return {
    name: 'marqueurs-developpement',
    apply: 'serve',
    transformIndexHtml: (html) => html.replace(MARQUEUR_TETE, '<title>Institut Vendôme (dev)</title>').replace('<!--page-->', ''),
  }
}

export default defineConfig({
  plugins: [react(), marqueursDeDeveloppement(), pagesStatiques()],
  build: {
    outDir: 'out',
  },
})
