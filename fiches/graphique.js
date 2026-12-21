/* Cette page peut être ouverte seule ou dans le panneau de la carte. */
(() => {
  const parId = id => document.getElementById(id);
  const parametres = new URLSearchParams(location.search);
  const code = parametres.get("iso") || "FRA";

  if (!Object.hasOwn(series, code)) {
    parId("nom").textContent = "Fiche indisponible";
    document.querySelector("main").hidden = true;
    return;
  }

  const pays = series[code];
  const faits = reperes[code] || [];
  const lignes = pays.lignes;
  const debut = lignes[0];
  const fin = lignes[lignes.length - 1];
  const format = valeur => valeur.toFixed(3).replace(".", ",").replace("-", "−");
  const ecart = fin[1] - debut[1];
  const dates = new Map();
  const boutons = [];
  let selection = -1;

  parId("nom").textContent = pays.nom;
  document.title = pays.nom + " · Le pluralisme des médias en Europe";
  parId("periode").textContent = debut[0] + " – " + fin[0];
  parId("ecart").textContent = (ecart > 0 ? "+" : "") + format(ecart) + " point";
  parId("calcul").textContent = "De " + format(debut[1]) + " en " + debut[0] +
    " à " + format(fin[1]) + " en " + fin[0];

  if (fin[0] < 2025) {
    parId("ecart").textContent = "2025 non retenue";
    parId("calcul").textContent = "Seuls trois experts ont répondu à chaque question en 2025. Il en fallait au moins quatre pour retenir cette année. La courbe s’arrête donc en 2024.";
  }

  // 1. Insérer les informations documentaires sans interpréter de HTML dans les textes.
  function lien(libelle, adresse) {
    const a = document.createElement("a");
    a.textContent = libelle;
    a.href = adresse;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  parId("histoire").hidden = !faits.length;
  if (!faits.length) {
    document.querySelector(".orange").parentElement.hidden = true;
    document.querySelector(".aide").textContent = "Sélectionner une année sur la courbe pour consulter le détail de l’indice.";
  }
  for (const fait of faits) {
    const index = lignes.findIndex(ligne => ligne[0] === fait.annee);
    if (index < 0) continue;
    const bloc = parId("modele").content.firstElementChild.cloneNode(true);
    const trouver = nom => bloc.querySelector("." + nom);
    bloc.id = "repere-" + fait.annee;
    trouver("date").textContent = fait.date;
    bloc.querySelector("strong").textContent = fait.titre;
    trouver("valeur-annuelle").textContent = " · Indice de l’année " + format(lignes[index][1]);
    trouver("texte").textContent = fait.texte;
    for (const source of fait.sources) trouver("renvois").append(lien(...source));

    trouver("miniature").src = fait.photo;
    trouver("photo").src = fait.photo;
    trouver("photo").alt = fait.legende;
    trouver("agrandir").href = fait.photo;
    trouver("agrandir").setAttribute("aria-label", "Ouvrir la photographie. " + fait.legende);
    trouver("legende-photo").textContent = fait.legende;
    const credit = lien(fait.auteur, fait.origine);
    credit.title = decodeURIComponent(fait.origine.split("File:").pop()).replaceAll("_", " ");
    trouver("credits").append(credit, " · ",
      fait.licence[1] ? lien(...fait.licence) : fait.licence[0]);

    // Un clic sur le texte sélectionne aussi la bonne année du graphique.
    bloc.querySelector("summary").addEventListener("click", event => {
      event.preventDefault();
      if (bloc.open) bloc.open = false;
      else choisir(index, true);
    });
    const retour = document.createElement("button");
    retour.className = "retour";
    retour.textContent = "Revenir à la courbe";
    retour.onclick = () => {
      window.scrollTo(0, 0);
      boutons[index].focus({preventScroll: true});
    };
    trouver("recit").append(retour);
    dates.set(fait.annee, bloc);
    parId("liste").append(bloc);
  }

  // 2. La première année est à gauche. La valeur 1 est en haut de l'axe vertical.
  const x = annee => (annee - debut[0]) / (fin[0] - debut[0]);
  const y = valeur => 1 - valeur;
  function trace(colonne) {
    return lignes.map(ligne => (1000 * x(ligne[0])) + "," + (1000 * y(ligne[colonne])));
  }
  // Colonne 1 = indice. Colonnes 2 et 3 = bornes basse et haute.
  parId("ligne").setAttribute("points", trace(1).join(" "));
  parId("bande").setAttribute("points", [...trace(2), ...trace(3).reverse()].join(" "));

  function graduation(texte, classe, position) {
    const valeur = document.createElement("span");
    valeur.className = classe;
    valeur.textContent = texte;
    valeur.style[classe === "abscisse" ? "left" : "top"] = 100 * position + "%";
    valeur.setAttribute("aria-hidden", "true");
    parId("graphique").append(valeur);
  }
  for (const valeur of [0, 0.25, 0.5, 0.75, 1]) {
    graduation(String(valeur).replace(".", ","), "ordonnee", y(valeur));
  }
  for (const [i, ligne] of lignes.entries()) {
    const [annee, indice, bas, haut] = ligne;
    if (annee % 5 === 0 || annee === fin[0]) graduation(annee, "abscisse", x(annee));
    const point = document.createElement("button");
    const documente = dates.has(annee);
    point.className = documente ? "point documente" : "point";
    point.style.left = 100 * x(annee) + "%";
    point.style.top = 100 * y(indice) + "%";
    point.title = annee + " · " + format(indice) + (documente ? " · Ouvrir le repère" : "");
    point.setAttribute("aria-label", point.title);
    if (documente) point.setAttribute("aria-controls", "repere-" + annee);
    point.onclick = () => choisir(i, true);
    boutons.push(point);
    parId("points").append(point);
    ajouterLigne("tableau", [annee, format(indice), format(bas), format(haut)]);
  }

  function ajouterLigne(table, valeurs) {
    const tr = document.createElement("tr");
    valeurs.forEach((contenu, i) => {
      const cellule = document.createElement(i ? "td" : "th");
      if (i === 0) cellule.scope = "row";
      cellule.textContent = contenu;
      tr.append(cellule);
    });
    parId(table).append(tr);
  }

  // 3. Une seule sélection commande la courbe, les chiffres et les repères.
  function choisir(index, ouvrir) {
    if (index < 0 || index >= lignes.length) return;
    selection = index;
    const ligne = lignes[index];
    const [annee, indice, bas, haut] = ligne;
    parId("annee").textContent = annee;
    parId("score").textContent = format(indice);
    parId("bornes").textContent = "Intervalle de " + format(bas) + " à " + format(haut);
    parId("annee-detail").textContent = annee;
    parId("avant").disabled = index === 0;
    parId("apres").disabled = index === lignes.length - 1;
    parId("curseur").style.left = 100 * x(annee) + "%";
    boutons.forEach((bouton, i) => {
      bouton.setAttribute("aria-pressed", i === index);
      bouton.tabIndex = i === index ? 0 : -1;
    });
    // L'indice et les effectifs proviennent de la ligne désignée sur le graphique.
    const preposition = ({CYP:"à", MLT:"à", DNK:"au", LUX:"au", PRT:"au", GBR:"au", NLD:"aux"})[code] || "en";
    parId("rappel-indice").textContent = "En " + annee + ", l’indice est estimé à " + format(indice) +
      " " + preposition + " " + pays.nom + ". Pour le calculer, V‑Dem combine les trois estimations du tableau. La dernière colonne indique le nombre d’experts qui ont répondu à chaque question.";
    parId("dimensions").replaceChildren();
    const noms = ["Diversité des opinions", "Critique du gouvernement", "Équité du traitement de l’opposition"];
    noms.forEach((nom, i) => ajouterLigne("dimensions", [nom, format(ligne[4+i]), ligne[7+i]]));
    // À la première date, prendre la dernière année disponible (2024 pour la Belgique).
    const repere = index === 0 ? fin : ligne;
    const comparaison = debut[6] === repere[6]
      ? "La valeur estimée pour le traitement de l’opposition est par exemple identique en " + debut[0] + " et en " +
        repere[0] + ". Elle s’élève à " + format(repere[6]) + " pour ces deux années."
      : "Pour le traitement de l’opposition, par exemple, l’estimation passe de " + format(debut[6]) + " en " +
        debut[0] + " à " + format(repere[6]) + " en " + repere[0] + ".";
    parId("exemple-critere").textContent = comparaison +
      " Plus cette valeur est élevée, plus le traitement des partis d’opposition est jugé équitable.";
    for (const [date, bloc] of dates) bloc.open = ouvrir && date === annee;

    const actif = dates.get(annee);
    if (ouvrir && actif) {
      // Si le récit est sous le bord de l'écran, le rendre visible, y compris au clavier.
      const rectangle = actif.getBoundingClientRect();
      if (rectangle.top < 78 || rectangle.top + 260 > window.innerHeight) {
        actif.scrollIntoView({block: "start"});
      }
    }
  }

  parId("avant").onclick = () => choisir(selection - 1, false);
  parId("apres").onclick = () => choisir(selection + 1, false);
  parId("graphique").onkeydown = event => {
    const touches = { ArrowRight: selection + 1, ArrowLeft: selection - 1, Home: 0, End: lignes.length-1 };
    if (!Object.hasOwn(touches, event.key)) return;
    event.preventDefault();
    choisir(touches[event.key], false);
    boutons[selection].focus({preventScroll:true});
  };
  // Sur téléphone, toute la colonne de l'année peut être touchée.
  parId("graphique").addEventListener("click", event => {
    if (event.target.closest("button")) return;
    const zone = parId("graphique").getBoundingClientRect();
    const index = Math.round((event.clientX - zone.left) / zone.width * (lignes.length-1));
    choisir(index, true);
  });
  const demande = Number(parametres.get("annee"));
  const indiceInitial = lignes.findIndex(ligne => ligne[0] === demande);
  choisir(indiceInitial < 0 ? lignes.length - 1 : indiceInitial, false);

  // La page reste consultable seule, par exemple pour contrôler les sources avant publication.
  if (window.parent !== window) {
    const quitter = () => window.parent.postMessage("fermer-fiche-pays", "*");
    parId("quitter").hidden = false;
    parId("quitter").onclick = quitter;
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") quitter();
    });
  }
})();
