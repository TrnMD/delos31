# DESIGN.md — Delos 31

Association révolutionnaire d'art contemporain, Paris.
Le site suit la charte graphique de l'association (logo, Helvetica, quatre couleurs) et reprend
la structure du site Lovable d'origine : quatre pages simples, grandes, sans décor.

## Couleur

| Nom | Valeur | Rôle |
|---|---|---|
| Vert | `#4a9e63` | Fond dominant (menu, pages, formulaires) |
| Noir | `#010201` | Texte, boutons, traits, pied de page, agenda |
| Carmin | `#af231b` | Grand titre de l'accueil, bandeaux Manifestes / Adhésion / Nous soutenir |
| Crème | `#f7f6f2` | Texte sur carmin et sur noir, pages légales |
| Rose | `#f09a96` | Accent sur fond noir uniquement (agenda) |

Le vert de la charte est `#3e843e`. Il est éclairci à `#4a9e63` : avec le vert exact,
le texte noir tombe à 3,2:1 et ne passe plus le seuil de lisibilité (4,5:1).

Contrastes (WCAG AA) :
- noir sur vert : 6,3:1 ;
- crème sur carmin : 6,3:1 ;
- rose sur noir : 9,7:1 ;
- **jamais de carmin en texte sur le vert** (2,1:1) ;
- crème sur vert : 3,1:1, à ne pas utiliser pour du texte courant.

## Typographie

**Helvetica** partout (`'Helvetica Neue', Helvetica, Arial, sans-serif`).
Aucune police n'est téléchargée : Helvetica est présente sur Mac et iPhone, Arial la remplace ailleurs.

- Titres de page : capitales, 700, `clamp(2,44rem, 5vw, 3,81rem)`, identiques sur toutes les pages.
- Texte courant : 16 px, interligne 1,55 ; textes longs : 18 px, interligne 1,65.
- Légendes : 14 px.
- Grand titre de l'accueil : `clamp(3rem, 8vw, 5rem)`, 700, carmin.

## Espacement

- Grille de 8 px.
- Sections : 96 px de marge verticale sur ordinateur, 56 px sur téléphone.
- Contenu : 1240 px de large au maximum ; textes : 66 caractères par ligne au maximum.
- Gouttière latérale : `max(5vw, 16px)`.

## Forme

- Rayon 0 partout, aucune ombre.
- Traits noirs de 1 px : séparateurs de la grille des projets et des filtres.

## Composants

- **Menu :** barre verte collée en haut, sans trait ; lévrier carmin et « DELOS 31 » à gauche ; Association, Projets, Adhésion, Contact à droite ; page en cours soulignée.
- **Bandeau de titre :** même hauteur sur toutes les pages (64 px au-dessus du titre, 40 px en dessous).
  Carmin avec texte crème (Manifestes, Adhésion, Nous soutenir) ou vert avec texte noir (Projets, Contact, pages légales).
  Projets et Contact : titre aligné à droite.
- **Bouton principal :** fond noir, texte crème, hauteur 48 px. Focus : contour de 3 px décalé de 3 px.
- **Filtres des projets :** boutons contour noir de 1 px ; le filtre actif est plein noir.
- **Champs :** étiquette au-dessus, trait bas de 2 px. Erreur : message écrit sous le champ.
- **Pied de page :** fond noir ; « DELOS 31 » et « Association d'art contemporain » à gauche ; e-mail, ville, Instagram et X à droite ; liens Mentions légales et Confidentialité en dessous.
- **Pages légales :** un second clic sur le lien du pied de page, un clic sur la partie verte du bandeau ou le bouton « Fermer » ramène à la page précédente.

## Images

- Photos de projets en noir et blanc.
- Le lévrier (carmin sur vert, noir sur crème, crème sur noir) et le tampon circulaire en noir.
- Le dessin du lévrier à la main (`public/img/levrier-dessin.png`) sert à l'image de partage ; il est tiré de la charte.
- Icônes du site : lévrier crème sur fond noir.

## Mouvement

Aucune animation.
