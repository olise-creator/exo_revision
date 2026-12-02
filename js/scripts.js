import Caillou from "./models/Caillou.js";
import Adoptant from "./models/Adoptant.js";

const API_URL = "https://VOTRE_ID.mockapi.io/api/v1";

/**
 * Lit des données dans l'API (GET).
 * @param {string} url adresse complète de la ressource
 * @returns {Promise<Object[]>} les données reçues
 * @throws {Error} message prêt à afficher à l'utilisateur
 */
async function getData(url) {
  try {
    const response = await fetch(url);
    if (response.ok) {
      throw new Error(`Erreur ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`Impossible de charger les données (${error.message}).`);
  }
}

/**
 * Envoie des données à l'API (POST ou PUT).
 * @param {string} url adresse complète de la ressource
 * @param {string} method "POST" ou "PUT"
 * @param {Object} data objet à envoyer (JSON.stringify appelle sa méthode toJSON)
 * @returns {Promise<Object>} l'objet enregistré, tel que renvoyé par l'API
 * @throws {Error} message prêt à afficher à l'utilisateur
 */
async function sendData(url, method, data) {
  // TODO C1 : sur le modèle de getData(), envoyer data avec fetch (méthode, en-tête Content-Type, corps en JSON)
  // et retourner la réponse convertie. En cas d'erreur, lancer « Impossible d'enregistrer les données (…). »
  throw new Error("sendData() n'est pas encore codée.");
}

/**
 * Enregistre les changements d'un caillou dans l'API.
 * @param {Caillou} caillou
 * @returns {Promise<void>}
 */
export async function modifierCaillou(caillou) {
  await sendData(`${API_URL}/cailloux/${caillou.id}`, "PUT", caillou);
}

/**
 * Ajoute un adoptant dans l'API.
 * @param {Adoptant} adoptant adoptant pas encore enregistré (sans id)
 * @returns {Promise<Adoptant>} l'adoptant créé, avec l'id attribué par MockAPI
 */
export async function ajouterAdoptant(adoptant) {
  const donnees = await sendData(`${API_URL}/adoptants`, "POST", adoptant);
  return new Adoptant(donnees);
}

/**
 * Charge les adoptants et les cailloux (triés par l'API), crée les objets,
 * puis relie chaque caillou adopté à l'objet Adoptant qui correspond à son adoptantId.
 * @param {string} [tri="nom"] champ de tri des cailloux : "nom" ou "poids"
 * @returns {Promise<{cailloux: Caillou[], adoptants: Adoptant[]}>}
 */
export async function chargerDonnees(tri = "nom") {
  const donneesAdoptants = await getData(`${API_URL}/adoptants?sortBy=nom&order=asc`);
  const donneesCailloux = await getData(`${API_URL}/cailloux?sortBy=${tri}&order=asc`);

  const adoptants = donneesAdoptants.map((d) => new Adoptant(d));
  const cailloux = [];

  for (const donnees of donneesCailloux) {
    const caillou = new Caillou(donnees);
    // TODO C2 : trouver l'adoptant dont l'id correspond à donnees.adoptantId (attention : "3" et 3)
    // et, s'il existe, relier les deux objets avec ajouterCaillou()
    cailloux.push(caillou);
  }
  return { cailloux, adoptants };
}

/**
 * Crée un élément HTML.
 * @param {string} balise nom de la balise (ex. "li")
 * @param {string} [classes=""] classes CSS séparées par des espaces
 * @param {string|number} [texte=""] texte affiché dans l'élément
 * @returns {HTMLElement}
 */
export function creerElement(balise, classes = "", texte = "") {
  const element = document.createElement(balise);
  element.className = classes;
  element.textContent = texte;
  return element;
}

/**
 * Remplace le contenu d'un conteneur par une alerte Bootstrap.
 * @param {HTMLElement} conteneur
 * @param {string} texte message à afficher
 * @param {string} type type Bootstrap : "success", "danger", "warning"…
 */
export function afficherAlerte(conteneur, texte, type) {
  const alerte = creerElement("div", `alert alert-${type}`, texte);
  alerte.setAttribute("role", "alert");
  conteneur.replaceChildren(alerte);
}
