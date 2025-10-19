import { Adresse } from './adresse';

export class Personne {
    private _nom: string;
    private _sexe: string;
    private _adresses: Adresse[];

    constructor(nom: string, sexe: string, adresses: Adresse[]) {
        this._nom = nom;
        this._adresses = adresses;

        if (sexe !== 'M' && sexe !== 'F') {
            throw new Error("Le sexe doit être 'M' ou 'F'");
        }
        this._sexe = sexe;
    }

    public set nom(nom: string) {
        this._nom = nom;
    }

    public set sexe(sexe: string) {
        if (sexe !== 'M' && sexe !== 'F') {
            throw new Error("Le sexe doit être 'M' ou 'F'");
        }
        this._sexe = sexe;
    }

    public set adresses(adresses: Adresse[]) {
        this._adresses = adresses;
    }

    public get nom(): string {
        return this._nom;
    }

    public get sexe(): string {
        return this._sexe;
    }

    public get adresses(): Adresse[] {
        return this._adresses;
    }
}