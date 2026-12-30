# boutique-react

Mini-boutique (catalogue, recherche, filtre, panier) en React et TypeScript.

## Lancer le projet

    npm install
    npm run dev

## Comparaison des ateliers 1 et 2

**1. Combien d'appels à afficherPanier() ou afficherCatalogue() ?**
Dans l'atelier 1 : 6 appels, et afficherCatalogue était aussi passée à 2 écouteurs d'événements.
Dans l'atelier 2 : aucun, React réaffiche l'écran quand l'état change.

**2. Quels fichiers sont identiques, et pourquoi ?**
types.ts et catalogue.ts. Ils ne contiennent que des types et des données.
outils.ts et panier.ts gardent les mêmes fonctions de calcul, mais j'ai retiré
le code d'affichage qui s'y trouvait et les fonctions non utilisées.

**3. Un avantage et une difficulté**
Avantage : l'affichage suit automatiquement l'état.
Difficulté : transmettre les fonctions entre les composants avec les props.
