export type CaveOwner = "moi" | "pere";

export interface Bottle {
  id: string;
  nom: string;
  domaine: string;
  annee: number;
  quantite: number;
  cave: CaveOwner;
  rangee?: string; // optionnel (absent dans la table Supabase wines)
  createdAt?: string;
}

export interface NewBottle {
  nom: string;
  domaine: string;
  annee: number;
  quantite: number;
  cave: CaveOwner;
  rangee: string;
}
