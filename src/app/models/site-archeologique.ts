import { Commentaire } from "./commentaire";

export interface SiteArcheologique {
id:string;
nom:string ; 
localisation:string ;
photo : string ;
coordonnees: { lat: number; lng: number };
ouvert: boolean;
dateDecouverte : Date ;
prixEntree : number ;
description: string;
comments:Commentaire[] ;
featured:boolean;

}
