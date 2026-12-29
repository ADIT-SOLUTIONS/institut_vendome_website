import { useEffect } from 'react'
import { useApp } from '../context'
import { appliquerTete, construireTete, type PageId } from '../seo'

/**
 * Le <head> de la page est écrit au build (src/seo.ts, vite.config.ts). Ce hook le remet à jour dans le navigateur
 * quand la page change sans rechargement, par exemple au changement de langue.
 */
export function useSEO(page: PageId) {
  const { lang } = useApp()
  useEffect(() => {
    appliquerTete(construireTete(page, lang))
  }, [page, lang])
}
