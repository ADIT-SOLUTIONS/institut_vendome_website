import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { ANCIENNES_ADRESSES, adresse, normaliser, type Lang } from './seo'

const racine = document.getElementById('root')!

// Une ancienne adresse sans langue (/, /services...) reçoit au build une copie de la page française. On affiche tout
// de suite la vraie adresse : la langue choisie par le visiteur pour la racine, le français pour les autres.
const ancienne = ANCIENNES_ADRESSES[normaliser(window.location.pathname)]
if (ancienne) {
  const choisie = localStorage.getItem('vd_lang')
  const lang: Lang = ancienne === 'accueil' && choisie === 'nl' ? 'nl' : 'fr'
  window.history.replaceState(null, '', adresse(ancienne, lang) + window.location.search + window.location.hash)
}

const arbre = (
  <StrictMode>
    <App />
  </StrictMode>
)

// La page a été écrite au build (src/entry-server.tsx) : React reprend son HTML s'il correspond à ce qui doit
// s'afficher, c'est-à-dire si l'adresse est celle de la page prérendue (data-page) et sans paramètre (?filtre= change
// la page des tarifs). Sinon on repart d'un rendu neuf.
const prerendue = racine.dataset.page
if (prerendue && prerendue === normaliser(window.location.pathname) && !window.location.search) hydrateRoot(racine, arbre)
else {
  racine.textContent = ''
  createRoot(racine).render(arbre)
}
