import type { LignePanier, Produit } from "./types.ts";

export function ajouterAuPanier(panier: LignePanier[], produit: Produit): LignePanier[] {
  const existe = panier.some((l) => l.produit.id === produit.id);
  if (!existe) {
    return [...panier, { produit, quantite: 1 }];
  }
  return panier.map((l) =>
    l.produit.id === produit.id ? { ...l, quantite: l.quantite + 1 } : l,
  );
}

export function retirerDuPanier(panier: LignePanier[], idProduit: number): LignePanier[] {
  return panier.filter((l) => l.produit.id !== idProduit);
}

export function nombreArticles(panier: LignePanier[]): number {
  return panier.reduce((somme, l) => somme + l.quantite, 0);
}

export function totalPanier(panier: LignePanier[]): number {
  return panier.reduce((somme, l) => somme + l.produit.prix * l.quantite, 0);
}