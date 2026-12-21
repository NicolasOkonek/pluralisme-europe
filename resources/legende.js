// Les cinq cartes sont les couches exportées par QGIS. Une seule est visible à la fois.
(() => {
  const id = cle => document.getElementById(cle);
  const vues = {
    2010: lyr_Indice2010_5, 2015: lyr_Indice2015_4,
    2020: lyr_Indice2020_3, 2025: lyr_Indice2025_2,
    evolution: lyr_volution20102025_1
  };
  const panneau = id("choix-carte");
  const compact = matchMedia("(max-width: 760px), (max-height: 490px)");

  function deplier(ouvert) {
    id("corps-legende").hidden = !ouvert;
    id("plier").setAttribute("aria-expanded", String(ouvert));
    id("action-legende").textContent = ouvert ? "Replier la légende" : "Cartes et légende";
    panneau.scrollTop = 0;
    if (ouvert && compact.matches) id("a-propos").open = false;
  }
  id("plier").onclick = () => deplier(id("corps-legende").hidden);
  id("a-propos").addEventListener("toggle", () => {
    if (id("a-propos").open && compact.matches) deplier(false);
  });
  const largeur = () => compact.matches ? 0 : panneau.offsetWidth + 18;
  function cadrer() {
    const marge = largeur();
    const portrait = compact.matches && innerHeight > innerWidth;
    const haut = portrait ? panneau.offsetHeight + 20 : 12;
    // Sur téléphone, utiliser les limites des pays étudiés et réserver la place des boutons.
    const zone = portrait ? vues[2010].getSource().getExtent() : [423593.277141,1171598.400261,7329124.449826,5757046.199556];
    map.updateSize();
    map.getView().fit(zone, {size: map.getSize(), padding:portrait ? [haut, 14, 120, 14] : [haut, marge, 18, 8]});
  }
  deplier(!compact.matches);
  cadrer();
  compact.addEventListener("change", () => { deplier(!compact.matches); cadrer(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !id("methode").open && !id("fiche-pays")?.open) {
      if (id("a-propos").open) id("a-propos").open = false;
      else if (!id("corps-legende").hidden) { deplier(false); id("plier").focus(); }
    }
  });

  // Les indices de cet extrait ont trois décimales. Dans le style QGIS, 0,940
  // appartient à la classe qui se termine à 0,940. La suivante commence donc à 0,941.
  const indice = ["0 à 0,600","0,601 à 0,750","0,751 à 0,850","0,851 à 0,900","0,901 à 0,940","0,941 à 1"];
  const ecart = ["−1 à −0,200","−0,199 à −0,100","−0,099 à −0,050","−0,049 à 0","+0,001 à +1"];
  function afficher(vue) {
    overlayPopup.setPosition(undefined);
    for (const couche of Object.values(vues)) {
      if (couche !== vues[vue]) couche.setVisible(false);
    }
    vues[vue].setVisible(true);
    const variation = vue === "evolution";
    id("vue-active").textContent = variation ? "Évolution 2010–2025" : "Indice en " + vue;
    id("titre-legende").textContent = variation ? "Légende · Écart en points d’indice" : "Légende · Indice de 0 à 1";
    const echelle = id("echelle-repliee");
    echelle.classList.toggle("ecart", variation);
    echelle.firstElementChild.textContent = variation ? "Baisse" : "Indice faible";
    echelle.lastElementChild.textContent = variation ? "Hausse" : "Indice élevé";
    id("sens").textContent = variation
      ? "La carte indique de combien l’indice a baissé ou augmenté entre 2010 et 2025."
      : "Plus le bleu est foncé, plus les conditions sont favorables au pluralisme.";
    id("belgique").hidden = !variation && vue !== "2025";
    id("classes").replaceChildren();
    const style = variation ? "volution20102025_1" : "Indice2025_2";
    const bords = variation ? ["Forte baisse","Baisse","Baisse","Faible baisse ou stabilité","Hausse"] : ["Indice faible","","","","","Indice élevé"];
    (variation ? ecart : indice).forEach((texte, i) => {
      const item = document.createElement("li");
      const image = new Image();
      image.alt = "";
      image.src = "styles/legend/" + style + "_" + i + ".png";
      const libelle = document.createElement("span");
      libelle.textContent = bords[i];
      item.append(image, texte, libelle);
      id("classes").append(item);
    });
  }
  panneau.querySelectorAll('input[name="vue"]').forEach(bouton => {
    bouton.onchange = () => afficher(bouton.value);
    if (bouton.checked) afficher(bouton.value);
  });
  id("contexte").onchange = e => lyr_HorsAnalyse_0.setVisible(e.target.checked);
  lyr_HorsAnalyse_0.setVisible(id("contexte").checked);
})();
