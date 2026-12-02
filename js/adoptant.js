import Adoptant from "./models/Adoptant.js";
import { chargerDonnees, ajouterAdoptant, creerElement, afficherAlerte } from "./scripts.js";

let adoptants = [];

/**
 * Crée la carte d'un adoptant : li > article.card > div.card-body.
 * Chaque caillou adopté est un lien vers sa fiche (index.html?id=…).
 * @param {Adoptant} adoptant
 * @returns {HTMLLIElement}
 */
function creerCarteAdoptant(adoptant) {
  const pourcentage = Math.round((adoptant.poidsUtilise / adoptant.poidsMax) * 100);

  const barre = creerElement("div", "progress-bar bg-riviere");
  barre.style.width = `${pourcentage}%`;
  const progression = creerElement("div", "progress mb-3");
  progression.setAttribute("role", "progressbar");
  progression.setAttribute("aria-label", `Étagère de ${adoptant.nom}`);
  progression.setAttribute("aria-valuenow", pourcentage);
  progression.setAttribute("aria-valuemin", "0");
  progression.setAttribute("aria-valuemax", "100");
  progression.append(barre);

  const listeCailloux = creerElement("ul", "mb-0");
  for (const caillou of adoptant.cailloux) {
    const lien = creerElement("a", "", caillou.nom);
    lien.href = `index.html?id=${caillou.nom}`;
    const item = creerElement("li");
    item.append(lien);
    listeCailloux.append(item);
  }
  if (adoptant.cailloux.length === 0) {
    listeCailloux.append(creerElement("li", "text-muted", "Aucun caillou"));
  }

  const corps = creerElement("div", "card-body");
  corps.append(
    creerElement("h3", "h5 card-title", adoptant.nom),
    creerElement("p", "text-muted small mb-0", adoptant.courriel),
    creerElement("p", "text-muted small", adoptant.codePostal),
    creerElement("p", "small mb-1", `Étagère : ${adoptant.poidsUtilise} / ${adoptant.poidsMax} g`),
    progression,
    listeCailloux,
  );

  const carte = creerElement("article", "card h-100 shadow-sm");
  carte.append(corps);

  const item = creerElement("li", "col");
  item.append(carte);
  return item;
}

/**
 * Affiche la carte de chaque adoptant.
 */
function afficherAdoptants() {
  const liste = document.querySelector("#liste-adoptants");
  liste.replaceChildren();
  for (const adoptant of adoptants) {
    liste.append(creerCarteAdoptant(adoptant));
  }
}

/**
 * Inscrit un nouvel adoptant : valide le code postal avec la regex, l'enregistre dans l'API,
 * puis l'ajoute à la liste.
 * @param {SubmitEvent} evenement
 */
async function inscrire(evenement) {
  evenement.preventDefault();
  const formulaire = document.querySelector("#form-inscription");
  const champCodePostal = document.querySelector("#code-postal");
  const resultat = document.querySelector("#resultat");

  // TODO E1 : 1. valider le code postal avec Adoptant.REGEX_CODE_POSTAL (sinon classe is-invalid sur le champ et arrêter)
  // 2. créer un Adoptant avec les valeurs du formulaire et l'enregistrer avec ajouterAdoptant()
  // 3. ajouter l'adoptant créé au tableau adoptants, réafficher la liste et vider le formulaire
  // 4. afficher « Bienvenue, … ! » ou le message d'erreur dans resultat avec afficherAlerte()
}

/**
 * Démarre la page : écouteur du formulaire, données, puis liste des adoptants.
 */
async function demarrer() {
  document.querySelector("#form-inscription").addEventListener("submit", inscrire);

  try {
    const donnees = await chargerDonnees();
    adoptants = donnees.adoptants;
  } catch (erreur) {
    afficherAlerte(document.querySelector("#message"), erreur.message, "danger");
    return;
  }
  afficherAdoptants();
}

demarrer();
