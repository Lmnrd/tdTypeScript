import { Stagiaire } from './stagiaire';



export class Formation {
    private _intitule: string;
    private _nbrJours: number;
    private _stagiaires: Stagiaire[];

    constructor(intitulé: string, nbrJours: number, stagiaires: Stagiaire[]) {
        this._intitule = intitulé;
        this._nbrJours = nbrJours;
        this._stagiaires = stagiaires;
    }

    public get intitule(): string {
        return this._intitule;
    }
    public get nbrJours(): number {
        return this._nbrJours;
    }
    public get stagiaires(): Stagiaire[] {
        return this._stagiaires;
    }
    public set intitule(intitule: string) {
        this._intitule = intitule;
    }
    public set nbrJours(nbrJours: number) {
        this._nbrJours = nbrJours;
    }
    public set stagiaires(stagiaires: Stagiaire[]) {
        this._stagiaires = stagiaires;
    }

    // méthode pour calculer la moyenne de la formation
    public calculerMoyenneFormation(): number {
        if (this._stagiaires.length === 0) return 0;
        const sommeMoyennes = this._stagiaires.reduce((acc, stagiaire) => {return acc + stagiaire.calculerMoyenne();} ,0);
        return sommeMoyennes / this._stagiaires.length;
    }

    public getIndexMax(): number {
        if (this._stagiaires.length === 0) return -1;
        let maxIndex = 0;
        let maxMoyenne = this._stagiaires[0].calculerMoyenne();
        for (let i = 1; i < this._stagiaires.length; i++) {
            const moyenne = this._stagiaires[i].calculerMoyenne();
            if (moyenne > maxMoyenne) {
                maxMoyenne = moyenne;
                maxIndex = i;
            }
        }
        return maxIndex;
    }

    public afficherNomMax(): void {
        const indexMax = this.getIndexMax();
        if (indexMax === -1) {
            console.log(`Le meilleur stagiaire est : ${this._stagiaires[indexMax].nom} avec une moyenne de ${this._stagiaires[indexMax].calculerMoyenne()}`);        }
        else {
            console.log("Aucun stagiaire dans la formation.");
        }
    }

    public afficherMinMax(): void {
        const indexMax = this.getIndexMax();
        if (indexMax === -1) {
            const meilleurStagiaire = this._stagiaires[indexMax];
            const noteMin = meilleurStagiaire.trouverMin();
            console.log(`La note minimale du meilleur stagiaire (${meilleurStagiaire.nom}) est : ${noteMin}`);
            const noteMax = meilleurStagiaire.trouverMax();
            console.log(`La note maximale du meilleur stagiaire (${meilleurStagiaire.nom}) est : ${noteMax}`);
        }   else {
            console.log("Aucun stagiaire dans la formation.");
        }
    }

    public trouverMoyenneParNom(nom: string): void {
        let stagiaireTrouve: Stagiaire | undefined;
        for (let i = 0; i < this._stagiaires.length; i++) {
            if (this._stagiaires[i].nom.toLowerCase() === nom.toLowerCase()) {
                stagiaireTrouve = this._stagiaires[i];
                break;
            }
        }
    }
}
