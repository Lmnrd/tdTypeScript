"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Adresse = void 0;
var Adresse = /** @class */ (function () {
    function Adresse(rue, ville, codePostal) {
        this._rue = rue;
        this._ville = ville;
        this._codePostal = codePostal;
    }
    Object.defineProperty(Adresse.prototype, "rue", {
        get: function () {
            return this._rue;
        },
        set: function (rue) {
            this._rue = rue;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Adresse.prototype, "ville", {
        get: function () {
            return this._ville;
        },
        set: function (ville) {
            this._ville = ville;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Adresse.prototype, "codePostal", {
        get: function () {
            return this._codePostal;
        },
        set: function (codePostal) {
            this._codePostal = codePostal;
        },
        enumerable: false,
        configurable: true
    });
    return Adresse;
}());
exports.Adresse = Adresse;
