"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Main = void 0;
var stagiaire_1 = require("./stagiaire");
var formation_1 = require("./formation");
var Main = /** @class */ (function () {
    function Main() {
    }
    Main.main = function () {
        console.log("Démarrage du programme Exercice 2");
        var formation = Main.initialiserDonnees();
    };
    Main.initialiserDonnees = function () {
        // création de trois stagiaires
        var stagiaire1 = new stagiaire_1.Stagiaire("Alice", [12, 15, 14]);
        var stagiaire2 = new stagiaire_1.Stagiaire("Bob", [10, 18, 16]);
        var stagiaire3 = new stagiaire_1.Stagiaire("Charlie", [17, 13, 19]);
        var stagiaires = [stagiaire1, stagiaire2, stagiaire3];
        // création d'une formation et ajout des stagiaires
        var formation = new formation_1.Formation("Typescript", 90, stagiaires);
        console.log("Moyenne de la formation ".concat(formation.intitule, " : ").concat(formation.calculerMoyenneFormation()));
        console.log("Stagiaire avec la meilleure moyenne: ".concat(formation.afficherNomMax()));
        return formation;
    };
    return Main;
}());
exports.Main = Main;
var stagiaire1 = new stagiaire_1.Stagiaire("Alice", [12, 15, 14]);
var stagiaire2 = new stagiaire_1.Stagiaire("Bob", [10, 18, 16]);
var stagiaire3 = new stagiaire_1.Stagiaire("Charlie", [17, 13, 19]);
var formation = new formation_1.Formation("BUT MMI", 5, [stagiaire1, stagiaire2, stagiaire3]);
// test des méthodes sur les stagiaires
formation.stagiaires.forEach(function (stagiaire, i) {
    console.log("Stagiaire ".concat(i + 1, " : ").concat(stagiaire.nom));
    console.log("Notes :", stagiaire.notes);
    console.log("Moyenne :", stagiaire.calculerMoyenne());
    console.log("Note max :", stagiaire.trouverMax());
    console.log("Note min :", stagiaire.trouverMin());
    console.log("-----------------------------");
});
console.log("Indice du meilleur stagiaire :", formation.getIndexMax());
console.log("Nom du meilleur stagiaire :", formation.stagiaires[formation.getIndexMax()].nom);
Main.main();
