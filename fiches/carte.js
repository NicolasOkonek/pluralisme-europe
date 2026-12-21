/* À charger après qgis2web.js. Le paramètre est la liste des codes ISO3 prêts. */
function activerFiches(codes) {
  if (document.getElementById("fiche-pays")) return;
  const panneau = document.createElement("dialog");
  panneau.id = "fiche-pays";
  panneau.setAttribute("aria-label", "Fiche du pays");
  const cadre = document.createElement("iframe");
  cadre.title = "Graphique annuel et repères historiques";
  panneau.append(cadre);
  document.body.append(panneau);
  const mobile = window.matchMedia("(max-width: 930px)");
  let codeActif = null;
  let cadrage = null;

  // Réutiliser la couche de surbrillance vide de cet export. Le remplissage de la carte reste intact.
  const contour = featureOverlay.getSource();
  featureOverlay.setStyle([
    new ol.style.Style({stroke: new ol.style.Stroke({color: "#ffffff", width: 4.5})}),
    new ol.style.Style({stroke: new ol.style.Stroke({color: "#102e4c", width: 2.2})})
  ]);

  // Pour « Indice 2015 », ouvrir la courbe sur 2015. Pour la carte d'évolution, partir de 2025.
  function afficher(code, couche) {
    const titre = couche.get("popuplayertitle") || "";
    const annee = titre.match(/20[0-9]{2}$/)?.[0] || "2025";
    const pays = couche.getSource().getFeatures().find(f => f.get("ISO3") === code);
    if (!pays) return fermer();
    contour.clear();
    contour.addFeature(pays);
    codeActif = code;
    cadre.src = "fiches/fiche.html?iso=" + encodeURIComponent(code) + "&annee=" + annee;
    if (!panneau.open) {
      if (mobile.matches) panneau.showModal();
      else {
        panneau.show();
        // Si la fiche masque le pays, le décaler dans l'espace restant entre la fiche et la légende.
        const vue = map.getView();
        const [largeur, hauteur] = map.getSize();
        const limite = panneau.getBoundingClientRect().right;
        const droite = document.getElementById("choix-carte").getBoundingClientRect().left;
        const boite = pays.getGeometry().getExtent();
        const x = map.getPixelFromCoordinate([(boite[0]+boite[2])/2,(boite[1]+boite[3])/2])[0];
        if (x < limite + 60 && droite > limite) {
          const decalage = (limite + droite)/2 - x;
          const origine = vue.getCenter();
          vue.setCenter(map.getCoordinateFromPixel([largeur/2 - decalage, hauteur/2]));
          cadrage = {origine, position:vue.getCenter(), resolution:vue.getResolution()};
        }
      }
    }
  }

  function fermer() {
    codeActif = null;
    contour.clear();
    if (panneau.open) {
      panneau.close();
      // Si la carte a été déplacée ou agrandie pendant la lecture, conserver le choix du lecteur.
      const vue = map.getView();
      if (cadrage && vue.getResolution() === cadrage.resolution &&
          vue.getCenter().every((n,i) => n === cadrage.position[i])) vue.setCenter(cadrage.origine);
      cadrage = null;
    }
  }

  // Seule la page intégrée dans ce cadre peut demander la fermeture.
  window.addEventListener("message", event => {
    if (event.source === cadre.contentWindow && event.data === "fermer-fiche-pays") fermer();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && panneau.open) fermer();
  });
  panneau.addEventListener("cancel", fermer);
  mobile.addEventListener("change", fermer);

  // Le clic habituel de qgis2web reste disponible pour chaque pays sans fiche.
  // Le fichier d’origine n’est pas modifié. On redistribue les clics pendant la visite.
  map.un("singleclick", onSingleClickFeatures);
  map.on("singleclick", event => {
    const cible = map.forEachFeatureAtPixel(event.pixel, (entite, couche) => {
      if (couche && couche.get("interactive")) {
        return { code: entite.get("ISO3"), couche: couche };
      }
    });
    if (cible && codes.includes(cible.code)) {
      overlayPopup.setPosition(undefined);
      afficher(cible.code, cible.couche);
    } else {
      fermer();
      onSingleClickFeatures(event);
    }
  });

  // Quand une autre carte est cochée, aligner la fiche sur sa date.
  for (const couche of layersList) {
    if (!couche.get("interactive")) continue;
    couche.on("change:visible", () => {
      if (!codeActif || !panneau.open || !couche.getVisible()) return;
      afficher(codeActif, couche);
    });
  }
}
