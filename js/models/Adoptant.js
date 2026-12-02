/**
 * Une personne qui adopte des cailloux. Son étagère supporte un poids maximal.
 */
export default class Adoptant {
  /**
   * Code postal canadien : lettre, chiffre, lettre, espaces facultatives, chiffre, lettre, chiffre.
   * Les deux groupes capturés servent à reformater le code (« h2x  1y4 » → « H2X 1Y4 »).
   * @type {RegExp}
   */
  static REGEX_CODE_POSTAL = /.*/; // TODO B3 : remplacer par la regex du code postal canadien

  #id;
  #nom;
  #courriel;
  #codePostal;
  #poidsMax;
  #cailloux = [];

  /**
   * Crée un adoptant à partir des données reçues de l'API ou du formulaire d'inscription.
   * @param {{id?: string, nom: string, courriel: string, codePostal: string, poidsMax: number}} donnees
   */
  constructor(donnees) {
    this.#id = donnees.id;
    this.#nom = donnees.nom;
    this.#courriel = donnees.courriel;
    this.codePostal = donnees.codePostal;
    this.poidsMax = donnees.poidsMax;
  }

  /**
   * Identifiant attribué par MockAPI (undefined tant que l'adoptant n'est pas enregistré).
   * @returns {string}
   */
  get id() {
    return this.#id;
  }

  /**
   * Nom de l'adoptant.
   * @returns {string}
   */
  get nom() {
    return this.#nom;
  }

  /**
   * Courriel de l'adoptant.
   * @returns {string}
   */
  get courriel() {
    return this.#courriel;
  }

  /**
   * Code postal au format « A1A 1A1 ».
   * @returns {string}
   */
  get codePostal() {
    return this.#codePostal;
  }

  /**
   * Valide le code postal avec la regex, puis le garde en majuscules avec une seule espace.
   * @param {string} valeur
   * @throws {Error} si le code postal est invalide
   */
  set codePostal(valeur) {
    // TODO B3 : lancer une erreur « Code postal invalide : … » si la valeur ne respecte pas la regex,
    // sinon garder le code en majuscules au format « A1A 1A1 » (utiliser les groupes capturés)
    this.#codePostal = String(valeur);
  }

  /**
   * Poids maximal que l'étagère supporte, en grammes.
   * @returns {number}
   */
  get poidsMax() {
    return this.#poidsMax;
  }

  /**
   * Change le poids maximal de l'étagère.
   * @param {number|string} valeur poids en grammes
   * @throws {Error} si le poids n'est pas plus grand que 0
   */
  set poidsMax(valeur) {
    if (Number(valeur) <= 0) {
      throw new Error("Le poids maximal doit être plus grand que 0.");
    }
    this.#poidsMax = Number(valeur);
  }

  /**
   * Copie de la liste des cailloux adoptés (on ne peut pas la modifier de l'extérieur).
   * @returns {Caillou[]}
   */
  get cailloux() {
    return [...this.#cailloux];
  }

  /**
   * Somme des poids des cailloux adoptés, en grammes.
   * @returns {number}
   */
  get poidsUtilise() {
    // TODO B4 : additionner le poids des cailloux adoptés avec reduce
    return 0;
  }

  /**
   * Poids qu'on peut encore ajouter sur l'étagère, en grammes.
   * @returns {number}
   */
  get poidsDisponible() {
    return this.#poidsMax - this.poidsUtilise;
  }

  /**
   * Relie le caillou et l'adoptant dans les deux sens, sans validation.
   * Sert au chargement des données.
   * @param {Caillou} caillou
   */
  ajouterCaillou(caillou) {
    this.#cailloux.push(caillou);
    caillou.adoptant = this;
  }

  /**
   * Adopte un caillou : vérifie les règles, date l'adoption, puis relie les deux objets.
   * @param {Caillou} caillou
   * @throws {Error} si le caillou est déjà adopté ou trop lourd pour l'étagère
   */
  adopter(caillou) {
    // TODO B5 : lancer une erreur si le caillou est déjà adopté, ou s'il est plus lourd que le poids disponible.
    // Sinon, dater l'adoption (new Date()) et relier les deux objets avec ajouterCaillou().
    throw new Error("adopter() n'est pas encore codée.");
  }

  /**
   * Défait le lien avec un caillou. Sert seulement à annuler une adoption qui n'a pas pu être enregistrée.
   * @param {Caillou} caillou
   */
  retirerCaillou(caillou) {
    this.#cailloux = this.#cailloux.filter((c) => c !== caillou);
    caillou.adoptant = null;
    caillou.dateAdoption = null;
  }

  /**
   * Objet envoyé à l'API (appelée automatiquement par JSON.stringify).
   * La liste de cailloux n'est pas incluse : chaque caillou envoie déjà son adoptantId.
   * @returns {Object}
   */
  toJSON() {
    return {
      id: this.#id,
      nom: this.#nom,
      courriel: this.#courriel,
      codePostal: this.#codePostal,
      poidsMax: this.#poidsMax,
    };
  }
}
