"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListePersonnes = void 0;
var ListePersonnes = /** @class */ (function () {
    function ListePersonnes(personnes) {
        this.personnes = personnes;
    }
    Object.defineProperty(ListePersonnes.prototype, "getPersonnes", {
        get: function () {
            return this.personnes;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ListePersonnes.prototype, "setPersonnes", {
        set: function (personnes) {
            this.personnes = personnes;
        },
        enumerable: false,
        configurable: true
    });
    ListePersonnes.prototype.ajouterPersonne = function (p) {
        this.personnes.push(p);
    };
    ListePersonnes.prototype.afficherPersonnes = function () {
        this.personnes.forEach(function (p) {
            console.log("Nom: ".concat(p.nom, ", Sexe: ").concat(p.sexe));
        });
    };
    ListePersonnes.prototype.findByNom = function (s) {
        return this.personnes.find(function (p) { return p.nom === s; }) || null;
    };
    ListePersonnes.prototype.findByCodePostal = function (cp) {
        return this.personnes.some(function (p) { return p.adresses.some(function (a) { return a.codePostal === cp; }); });
    };
    ListePersonnes.prototype.countPersonneVille = function (ville) {
        return this.personnes.filter(function (p) { return p.adresses.some(function (a) { return a.ville === ville; }); }).length;
    };
    ListePersonnes.prototype.editPersonneNom = function (oldNom, newNom) {
        this.personnes.forEach(function (p) {
            if (p.nom === oldNom) {
                p.nom = newNom;
            }
        });
    };
    ListePersonnes.prototype.editPersonneVille = function (nom, newVille) {
        this.personnes.forEach(function (p) {
            if (p.nom === nom) {
                p.adresses.forEach(function (a) {
                    a.ville = newVille;
                });
            }
        });
    };
    return ListePersonnes;
}());
exports.ListePersonnes = ListePersonnes;
