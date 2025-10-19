import { Personne } from './personne';
import { Adresse } from './adresse';
import { ListePersonnes } from './listepersonnes';

// création des adresses
const adresse1 = new Adresse("123 Rue de la Paix", "Paris", "75001");
const adresse2 = new Adresse("456 Avenue des Champs", "Lyon", "69001");
const adresse3 = new Adresse("789 Boulevard Central", "Marseille", "13001");

// création des personnes
const personne1 = new Personne("Alice Martin", "F", [adresse1]);
const personne2 = new Personne("Bob Dupont", "M", [adresse2]);
const personne3 = new Personne("Charlie Durand", "M", [adresse3]);

const listePersonnes = new ListePersonnes([personne1, personne2, personne3]);

console.log("\nPersonnes dans la liste :");
listePersonnes.afficherPersonnes();

// recherche par nom
console.log("\nRecherche de 'Alice Martin' :");
const alice = listePersonnes.findByNom("Alice Martin");
if (alice) {
    console.log(`Trouvée : ${alice.nom} (${alice.sexe})`);
}

// recherche par code postal
console.log("\nRecherche par code postal '75001' :");
const existe = listePersonnes.findByCodePostal("75001");
console.log(`Existe : ${existe ? "Oui" : "Non"}`);

// nombre de personnes par ville
console.log("\nNombre de personnes à Paris :");
const nbParis = listePersonnes.countPersonneVille("Paris");
console.log(`Résultat : ${nbParis}`);

console.log("\nAjout d'une nouvelle personne :");
const nouvellePersonne = new Personne("Diana Moreau", "F", [adresse1]);
listePersonnes.ajouterPersonne(nouvellePersonne);
listePersonnes.afficherPersonnes();

console.log("\nModification du nom 'Bob Dupont' :");
listePersonnes.editPersonneNom("Bob Dupont", "Robert Dupont");
listePersonnes.afficherPersonnes();
