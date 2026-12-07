// « Ferme » une page annexe (Mentions légales, Confidentialité) :
// retour à la page précédente du site, ou à l'accueil si on est arrivé directement.
export function fermer() {
  const ref = document.referrer ? new URL(document.referrer) : null;
  const memeSite = ref && ref.origin === location.origin && ref.pathname !== location.pathname;
  if (memeSite && history.length > 1) history.back();
  else location.href = '/';
}
