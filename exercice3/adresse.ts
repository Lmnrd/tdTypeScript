export class Adresse {
    private _rue: string;
    private _ville: string;
    private _codePostal: string;

    constructor(rue: string, ville: string, codePostal: string) {
        this._rue = rue;
        this._ville = ville;
        this._codePostal = codePostal;
    }
    
    public set rue(rue: string) {
        this._rue = rue;
    }

    public set ville(ville: string) {
        this._ville = ville;
    }

    public set codePostal(codePostal: string) {
        this._codePostal = codePostal;
    }

    public get rue(): string {
        return this._rue;
    }

    public get ville(): string {
        return this._ville;
    }

    public get codePostal(): string {
        return this._codePostal;
    }
}
