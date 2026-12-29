/**
 * Point d'entrée du rendu au build, chargé par le plugin « pages-statiques » de vite.config.ts : écrit le HTML de
 * chaque page dans chaque langue, pour que les moteurs de recherche, les robots des IA et les aperçus de lien voient le
 * vrai contenu sans exécuter de JavaScript. Le navigateur reprend ensuite ce HTML (hydrateRoot, voir src/main.tsx).
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App'

export function rendrePage(chemin: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={chemin}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
}

export { ANCIENNES_ADRESSES, LANGUES, PAGES, adresse, construireRobots, construireSitemap, construireTete, teteVersHtml } from './seo'
