import Caillou from "./models/Caillou.js";
import { chargerDonnees, modifierCaillou, creerElement, afficherAlerte } from "./scripts.js";

const PAR_PAGE = 6;
const CLE_FAVORIS = "favoris";

let cailloux = [];
let adoptants = [];
let pageCourante = 1;
let caillouAffiche = null;
let panneau = null;

/**
 * Lit les coups de cœur dans le stockage local.
 * @returns {Object[]} cailloux au format JSON (objets simples, pas des instances de Caillou)
 */
function getFavoris() {
  return JSON.parse(localStorage.getItem(CLE_FAVORIS)) ?? [];
}

/**
 * Indique si un caillou fait partie des coups de cœur.
 * @param {Caillou} caillou
 * @returns {boolean}
 */
function estFavori(caillou) {
  // TODO D1 : chercher dans getFavoris() un favori qui a le même id que le caillou
  return false;
}

/**
 * Ajoute le caillou aux coups de cœur, ou l'en retire s'il y est déjà.
 * @param {Caillou} caillou
 */
function basculerFavori(caillou) {
  // TODO D1 : retirer le caillou des favoris s'il y est, sinon l'ajouter,
  // puis sauvegarder le tableau dans le stockage local au format JSON (clé CLE_FAVORIS)
}

/**
 * Garde les cailloux qui respectent les filtres choisis. Le tri, lui, est fait par l'API.
 * @returns {Caillou[]}
 */
function filtrer() {
  const temperament = document.querySelector("#filtre-temperament").value;
  const favorisSeulement = document.querySelector("#filtre-favoris").checked;

  // TODO D2 : garder seulement les cailloux du tempérament choisi ("" = tous)
  // et, si favorisSeulement est vrai, seulement les coups de cœur
  return cailloux;
}

/**
 * Crée un bouton qui exécute une action au clic.
 * @param {string} classes classes CSS
 * @param {string|number} texte texte visible
 * @param {string} etiquette nom accessible (aria-label)
 * @param {Function} action fonction appelée au clic
 * @returns {HTMLButtonElement}
 */
function creerBouton(classes, texte, etiquette, action) {
  const bouton = creerElement("button", classes, texte);
  bouton.type = "button";
  bouton.setAttribute("aria-label", etiquette);
  bouton.addEventListener("click", action);
  return bouton;
}

/**
 * Crée la carte d'un caillou : li > article.card > div.card-body.
 * @param {Caillou} caillou
 * @returns {HTMLLIElement}
 */
function creerCarteCaillou(caillou) {
  const favori = estFavori(caillou);
  const boutonFavori = creerBouton("btn btn-link p-0 fs-4 text-decoration-none btn-favori", favori ? "♥" : "♡",
    `Coup de cœur pour ${caillou.nom}`, () => {
      basculerFavori(caillou);
      afficherListe();
    });
  boutonFavori.setAttribute("aria-pressed", favori);

  const entete = creerElement("div", "d-flex justify-content-between align-items-start mb-2");
  entete.append(creerElement("h2", "h5 card-title mb-0", caillou.nom), boutonFavori);

  const badges = creerElement("p");
  badges.append(
    creerElement("span", "badge text-bg-light border me-1", caillou.temperamentNom),
    caillou.estDisponible
      ? creerElement("span", "badge text-bg-success", "Disponible")
      : creerElement("span", "badge text-bg-secondary", "Adopté"),
  );

  const corps = creerElement("div", "card-body");
  corps.append(
    entete,
    badges,
    creerElement("p", "card-text text-muted", `${caillou.poids} g`),
    creerBouton("btn btn-outline-dark btn-sm", "Voir la fiche", `Voir la fiche de ${caillou.nom}`,
      () => ouvrirPanneau(caillou)),
  );

  const carte = creerElement("article", "card h-100 shadow-sm");
  carte.append(corps);

  const item = creerElement("li", "col");
  item.append(carte);
  return item;
}

/**
 * Affiche les cartes de la page courante, puis la pagination.
 */
function afficherListe() {
  const resultat = filtrer();
  const nbPages = Math.max(1, Math.ceil(resultat.length / PAR_PAGE));
  pageCourante = Math.min(pageCourante, nbPages);

  const liste = document.querySelector("#liste-cailloux");
  liste.replaceChildren();
  if (resultat.length === 0) {
    liste.append(creerElement("li", "col-12 text-muted", "Aucun caillou trouvé."));
  }
  // TODO D3 : afficher seulement les PAR_PAGE cailloux de la page courante (slice)
  for (const caillou of resultat) {
    liste.append(creerCarteCaillou(caillou));
  }
  afficherPagination(nbPages);
}

/**
 * Affiche un bouton par page. La page courante est marquée active.
 * @param {number} nbPages
 */
function afficherPagination(nbPages) {
  const pagination = document.querySelector("#pagination");
  pagination.replaceChildren();

  for (let page = 1; page < nbPages; page++) {
    const bouton = creerBouton("page-link", page, `Page ${page}`, () => {
      pageCourante = page;
      afficherListe();
    });
    const item = creerElement("li", "page-item");
    if (page === pageCourante) {
      item.classList.add("active");
      bouton.setAttribute("aria-current", "page");
    }
    item.append(bouton);
    pagination.append(item);
  }
}

/**
 * Réaffiche la liste à la première page après le changement d'un filtre.
 */
function changerFiltre() {
  pageCourante = 1;
  afficherListe();
}

/**
 * Remplace le texte d'un élément.
 * @param {string} selecteur sélecteur CSS de l'élément
 * @param {string} texte
 */
function afficherTexte(selecteur, texte) {
  document.querySelector(selecteur).textContent = texte;
}

/**
 * Ouvre le panneau de droite avec la fiche d'un caillou.
 * @param {Caillou} caillou
 */
function ouvrirPanneau(caillou) {
  caillouAffiche = caillou;
  afficherPanneau();
  panneau.show();
}

/**
 * Remplit le panneau : détails du caillou, puis formulaire d'adoption ou nom de l'adoptant.
 */
function afficherPanneau() {
  const caillou = caillouAffiche;
  afficherTexte("#panneau-nom", caillou.nom);
  afficherTexte("#panneau-temperament", caillou.temperamentNom);
  afficherTexte("#panneau-poids", `${caillou.poids} g`);
  afficherTexte("#panneau-certificat", caillou.certificat);
  afficherTexte("#panneau-date", caillou.dateAdoption ? caillou.dateAdoption.toLocaleDateString("fr-CA") : "—");
  document.querySelector("#erreur-adoption").replaceChildren();

  document.querySelector("#form-adoption").classList.toggle("d-none", !caillou.estDisponible);
  document.querySelector("#zone-adopte").classList.toggle("d-none", caillou.estDisponible);

  if (caillou.estDisponible) {
    const choix = document.querySelector("#choix-adoptant");
    choix.replaceChildren(new Option("Choisir un adoptant…", ""));
    for (const adoptant of adoptants) {
      choix.append(new Option(`${adoptant.nom} (${adoptant.poidsDisponible} g libres)`, adoptant.nom));
    }
  } else {
    afficherTexte("#nom-adoptant", caillou.adoptant.nom);
  }
}

/**
 * Affiche un message d'erreur dans le panneau.
 * @param {string} texte
 */
function afficherErreurAdoption(texte) {
  afficherAlerte(document.querySelector("#erreur-adoption"), texte, "danger");
}

/**
 * Adopte le caillou affiché, puis l'enregistre dans l'API.
 * Si l'enregistrement échoue, l'adoption est annulée dans la page.
 * @param {SubmitEvent} evenement
 */
async function adopter(evenement) {
  evenement.preventDefault();
  const id = document.querySelector("#choix-adoptant").value;
  const adoptant = adoptants.find((a) => a.id === id);

  try {
    adoptant.adopter(caillouAffiche);
  } catch (erreur) {
    afficherErreurAdoption(erreur.message);
    return;
  }

  try {
    await modifierCaillou(caillouAffiche);
  } catch (erreur) {
    adoptant.retirerCaillou(caillouAffiche);
    afficherErreurAdoption(erreur.message);
    return;
  }

  afficherPanneau();
  afficherListe();
}

/**
 * Charge les données, triées selon la liste « Trier par ».
 * @returns {Promise<boolean>} false si le chargement a échoué (le message est déjà affiché)
 */
async function charger() {
  const message = document.querySelector("#message");
  message.replaceChildren();
  try {
    const donnees = await chargerDonnees(document.querySelector("#tri").value);
    cailloux = donnees.cailloux;
    adoptants = donnees.adoptants;
    return true;
  } catch (erreur) {
    afficherAlerte(message, erreur.message, "danger");
    return false;
  }
}

/**
 * Redemande les données à l'API avec le nouveau tri, puis réaffiche la liste.
 */
async function changerTri() {
  if (await charger()) {
    afficherListe();
  }
}

/**
 * Démarre la page : données, filtres, écouteurs, liste, puis fiche demandée dans l'URL (index.html?id=3).
 */
async function demarrer() {
  if (!(await charger())) {
    return;
  }

  panneau = new bootstrap.Offcanvas("#panneau");

  const filtreTemperament = document.querySelector("#filtre-temperament");
  for (const [id, nom] of Caillou.TEMPERAMENTS) {
    filtreTemperament.append(new Option(nom, id));
  }

  filtreTemperament.addEventListener("change", changerFiltre);
  document.querySelector("#filtre-favoris").addEventListener("change", changerFiltre);
  document.querySelector("#tri").addEventListener("change", changerTri);
  document.querySelector("#form-adoption").addEventListener("submit", adopter);

  afficherListe();

  // TODO D4 : lire le paramètre « id » de l'URL (index.html?id=3) et, si un caillou a cet id, ouvrir sa fiche
}

demarrer();
