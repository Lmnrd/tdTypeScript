import { Personne } from './personne';

export class ListePersonnes {
    private personnes: Personne[];

    constructor(personnes: Personne[]) {
        this.personnes = personnes;
    }

    public get getPersonnes(): Personne[] {
        return this.personnes;
    }

    public set setPersonnes(personnes: Personne[]) {
        this.personnes = personnes;
    }

    public ajouterPersonne(p: Personne): void {
        this.personnes.push(p);
    }

    public afficherPersonnes(): void {
        this.personnes.forEach(p => {
            console.log(`Nom: ${p.nom}, Sexe: ${p.sexe}`);
        });
    }

    public findByNom(s: string): Personne | null {
        return this.personnes.find(p => p.nom === s) || null;
    }

    public findByCodePostal(cp: string): boolean {
        return this.personnes.some(p => p.adresses.some(a => a.codePostal === cp));
    }

    public countPersonneVille(ville: string): number {
        return this.personnes.filter(p => p.adresses.some(a => a.ville === ville)).length;
    }

    public editPersonneNom(oldNom: string, newNom: string): void {
        this.personnes.forEach(p => {
            if (p.nom === oldNom) {
                p.nom = newNom;
            }
        });
    }

    public editPersonneVille(nom: string, newVille: string): void {
        this.personnes.forEach(p => {
            if (p.nom === nom) {
                p.adresses.forEach(a => {
                    a.ville = newVille;
                });
            }
        });
    }
}