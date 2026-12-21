/* Le même fichier est chargé par la carte et par la page de lecture.
   Ce bloc isolé évite de modifier les variables créées par qgis2web. */
(() => {
  const fenetre = document.querySelector('#methode');

  // Dans la page de lecture, Échap demande à la carte de fermer la fenêtre.
  // Un message fixe sans données permet aussi un test local depuis le disque.
  if (!fenetre) {
    if (window.parent !== window) {
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') window.parent.postMessage('fermer-methode', '*');
      });
    }
    return;
  }

  // Dans la carte, le bouton ouvre la fenêtre au-dessus des couches.
  const ouvrir = document.querySelector('#ouvrir-methode');
  const fermer = document.querySelector('#fermer-methode');
  const article = fenetre.querySelector('iframe');

  ouvrir.addEventListener('click', () => fenetre.showModal());
  fermer.addEventListener('click', () => fenetre.close());

  // Accepter uniquement la demande de fermeture émise par cette page de lecture.
  window.addEventListener('message', (event) => {
    if (event.source === article.contentWindow && event.data === 'fermer-methode') {
      fenetre.close();
    }
  });

  // Un clic sur la partie assombrie de la carte referme aussi la fenêtre.
  fenetre.addEventListener('click', (event) => {
    if (event.target !== fenetre) return;
    const rect = fenetre.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) {
      fenetre.close();
    }
  });

  // Rendre le clavier au bouton sans déplacer la carte.
  fenetre.addEventListener('close', () => ouvrir.focus({ preventScroll: true }));
})();
