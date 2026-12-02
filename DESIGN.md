# DESIGN.md — Delos 31

Association révolutionnaire d'art contemporain, Paris.
Le nom relie l'île de Délos, où naquit Apollon, au 31e siècle. Le site doit
montrer cet écart de quatre mille ans et le ton du manifeste. Il ne doit pas
ressembler à une vitrine de galerie générique.

## Idée directrice

**La frise.** L'élément fort du site est une frise du temps à l'échelle réelle,
qui va de Délos au XXXIe siècle. Le lévrier y court de l'Antiquité jusqu'à
2026, le présent de l'association. Le reste du site reste calme et tenu.

Ce qui a été écarté, parce que ça fait « template » : hero centré, sur-titres au-dessus des titres,
grille de cartes identiques avec filtres en pilules, Inter partout, filets
fins partout, flèche « → » sur chaque bouton, métadonnées séparées par des
points médians.

## Couleur

Charte d'origine conservée, rôles redistribués.

| Nom | Valeur | Rôle |
|---|---|---|
| Vert Delos | `#589561` | Fond dominant (hero, projets, contact) |
| Noir | `#010201` | Texte, frise, boutons principaux |
| Carmin | `#af2b2e` | Lévrier, et un aplat plein écran : la section Manifeste |
| Crème | `#f2f0e6` | Texte sur carmin et sur noir, section Association |
| Ardoise | `#292f3a` | Pied de page |
| Carmin clair | `#ec7c82` | Accent sur fond noir uniquement |

Règles de contraste (WCAG AA) :
- noir sur vert : 5,8:1, validé ;
- crème sur carmin : 5,7:1, validé ;
- carmin clair sur noir : 7,7:1, validé ;
- **jamais de carmin en texte sur le vert** (1,8:1).

## Typographie

- **Anybody** (Google Fonts, variable : graisse et chasse 50–150 %). Titres, navigation, boutons, frise.
  La chasse exprime la vitesse : le nom « DELOS 31 » est composé très large (150 %),
  les titres en chasse normale, les étiquettes de la frise en chasse étroite (75 %).
- **Newsreader** (Google Fonts). Textes longs : manifeste, présentation, fiches projets.
  Ce sont des textes littéraires et militants, le romain s'y prête mieux qu'une linéale.

Graisses : 400 (texte), 500 (boutons, navigation), 700 (titres en Anybody uniquement).

Échelle, tierce majeure (×1,25) depuis 16 px :

| Taille | Usage | Interligne |
|---|---|---|
| 16 | Texte courant, champs | 1.55 |
| 18 | Textes longs (manifeste, fiches) | 1.65 |
| 14 | Légendes, étiquettes de frise | 1.4 |
| 20 | Chapeau, texte du manifeste | 1.5 |
| 25 | Titres de projet | 1.2 |
| 39 | Titres de section | 1.1 |
| 61 | Citation du manifeste | 1.05 |
| clamp(64px, 16vw, 220px) | « DELOS 31 » seul | 0.85 |

Pas de capitales espacées pour les étiquettes, pas de chasse fixe (monospace).

## Espacement

- Grille de 8 px.
- Sections : 96 px de marge verticale sur ordinateur, 56 px sur téléphone.
- Contenu : 1240 px de large au maximum ; textes : 66 caractères par ligne au maximum.
- Gouttière latérale : max(5vw, 16px).

## Forme et profondeur

- Rayon : 0 partout (charte), sauf le tampon circulaire.
- Aucune ombre.
- Traits : 2 px noirs seulement quand ils portent une structure (axe de la frise, séparation des projets de l'inventaire). Pas de cadres décoratifs.

## Composants

- **Bouton principal :** fond noir, texte crème, Anybody 500, hauteur 48 px.
  Au survol, fond carmin. Focus : contour noir de 3 px, décalé de 3 px.
- **Bouton secondaire :** contour noir de 2 px, texte noir.
- **Lien :** souligné (2 px, décalé de 4 px).
- **Champs :** étiquette visible au-dessus, trait bas de 2 px, texte en 16 px.
  Erreur : message écrit sous le champ, jamais une couleur seule.
- **Navigation :** une ligne de texte simple, page en cours soulignée. Sous 760 px, bouton « Menu » qui ouvre un panneau noir (Échap pour fermer).
- **Pied de page :** fond ardoise ; tampon, adresse, liens Adhérer et mentions légales.

## Images

- Photos de projets en noir et blanc, grandes, non recadrées en vignettes uniformes.
- Le lévrier, en carmin sur fond vert ou noir, en noir sur fond crème.
- Le tampon circulaire « Association révolutionnaire d'art contemporain » sert de signature (pied de page, réseaux sociaux).
- Pas d'icônes, sauf la flèche de téléchargement du PDF.

## Mouvement

- Un seul mouvement : au chargement, le lévrier court le long de la frise, de Délos jusqu'à 2026, en 1,4 s.
- Désactivé si l'utilisateur a demandé à réduire les animations.
