"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Personne = void 0;
var Personne = /** @class */ (function () {
    function Personne(nom, sexe, adresses) {
        this._nom = nom;
        this._adresses = adresses;
        if (sexe !== 'M' && sexe !== 'F') {
            throw new Error("Le sexe doit être 'M' ou 'F'");
        }
        this._sexe = sexe;
    }
    Object.defineProperty(Personne.prototype, "nom", {
        get: function () {
            return this._nom;
        },
        set: function (nom) {
            this._nom = nom;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Personne.prototype, "sexe", {
        get: function () {
            return this._sexe;
        },
        set: function (sexe) {
            if (sexe !== 'M' && sexe !== 'F') {
                throw new Error("Le sexe doit être 'M' ou 'F'");
            }
            this._sexe = sexe;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Personne.prototype, "adresses", {
        get: function () {
            return this._adresses;
        },
        set: function (adresses) {
            this._adresses = adresses;
        },
        enumerable: false,
        configurable: true
    });
    return Personne;
}());
exports.Personne = Personne;
