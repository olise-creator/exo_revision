/**
 * Un caillou de compagnie du refuge.
 */
export default class Caillou {
  /**
   * Énumération des tempéraments (id → nom). Un caillou garde seulement l'id.
   * @type {Map<number, string>}
   */
  static TEMPERAMENTS = new Map([
    [1, "boudeur"],
    [2, "contemplatif"],
    [3, "dramatique"],
    [4, "espiègle"],
    [5, "stoïque"],
  ]);

  #id;
  #nom;
  #temperament;
  #poids;
  #dateAdoption;
  #certificat;
  #adoptant = null;

  /**
   * Crée un caillou à partir des données reçues de l'API.
   * L'adoptant n'est pas lu ici : il est relié plus tard par Adoptant.ajouterCaillou().
   * @param {{id: string, nom: string, temperament: number, poids: number, dateAdoption: ?string, certificat: string}} donnees
   */
  constructor(donnees) {
    this.#id = donnees.id;
    this.#nom = donnees.nom;
    this.#certificat = donnees.certificat;
    this.temperament = donnees.temperament;
    this.poids = donnees.poids;
    this.dateAdoption = donnees.dateAdoption;
  }

  /**
   * Identifiant attribué par MockAPI.
   * @returns {string}
   */
  get id() {
    return this.#id;
  }

  /**
   * Nom du caillou.
   * @returns {string}
   */
  get nom() {
    return this.#nom;
  }

  /**
   * Numéro de certificat (ex. CAI-2026-0001).
   * @returns {string}
   */
  get certificat() {
    return this.#certificat;
  }

  /**
   * Id du tempérament (clé de Caillou.TEMPERAMENTS).
   * @returns {number}
   */
  get temperament() {
    return this.#temperament;
  }

  /**
   * Change le tempérament après avoir vérifié qu'il existe dans l'énumération.
   * @param {number|string} id
   * @throws {Error} si l'id n'est pas dans Caillou.TEMPERAMENTS
   */
  set temperament(id) {
    // TODO B1 : lancer une erreur « Tempérament inconnu : … » si l'id n'est pas une clé de Caillou.TEMPERAMENTS
    this.#temperament = Number(id);
  }

  /**
   * Nom du tempérament, lu dans l'énumération.
   * @returns {string}
   */
  get temperamentNom() {
    // TODO B1 : retourner le nom du tempérament, lu dans Caillou.TEMPERAMENTS
    return "";
  }

  /**
   * Poids en grammes.
   * @returns {number}
   */
  get poids() {
    return this.#poids;
  }

  /**
   * Change le poids.
   * @param {number|string} valeur poids en grammes
   * @throws {Error} si le poids n'est pas plus grand que 0
   */
  set poids(valeur) {
    if (Number(valeur) <= 0) {
      throw new Error("Le poids doit être plus grand que 0.");
    }
    this.#poids = Number(valeur);
  }

  /**
   * Date d'adoption, ou null si le caillou est au refuge.
   * @returns {?Date}
   */
  get dateAdoption() {
    return this.#dateAdoption;
  }

  /**
   * Change la date d'adoption.
   * @param {?(string|Date)} valeur une date, ou null
   */
  set dateAdoption(valeur) {
    this.#dateAdoption = valeur ? new Date(valeur) : null;
  }

  /**
   * Adoptant du caillou, ou null s'il est au refuge.
   * @returns {?Adoptant}
   */
  get adoptant() {
    return this.#adoptant;
  }

  /**
   * Change l'adoptant. Utilisé par la classe Adoptant seulement.
   * @param {?Adoptant} adoptant
   */
  set adoptant(adoptant) {
    this.#adoptant = adoptant;
  }

  /**
   * Indique si le caillou attend encore une famille.
   * @returns {boolean}
   */
  get estDisponible() {
    return this.#adoptant !== null;
  }

  /**
   * Objet envoyé à l'API et au stockage local (appelée automatiquement par JSON.stringify).
   * On envoie l'id de l'adoptant et non l'objet : c'est ce que MockAPI attend.
   * @returns {Object}
   */
  toJSON() {
    // TODO B2 : retourner un objet avec id, nom, temperament, poids, dateAdoption, certificat et adoptantId
    // (adoptantId : l'id de l'adoptant converti en nombre, ou null si le caillou est au refuge)
    return {};
  }
}
