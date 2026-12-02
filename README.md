# Delos 31 — site de l'association

Site de Delos 31, association révolutionnaire d'art contemporain (Paris).
Construit avec [Astro](https://astro.build) : des pages statiques, rapides, sans base de données.
La direction graphique est décrite dans [`DESIGN.md`](DESIGN.md).

## Pages

| Adresse | Contenu |
|---|---|
| `/` | Accueil : frise de Délos au 31e siècle, manifeste, projets récents, agenda, association |
| `/manifeste/` | Texte intégral des manifestes, et le PDF |
| `/projets/` | Tous les projets (à venir et passés) |
| `/projets/<nom>/` | Fiche d'un projet |
| `/association/` | Présentation, comité, adhésion |
| `/contact/` | Formulaire de contact |
| `/mentions-legales/`, `/confidentialite/` | Pages légales |

## Modifier le contenu

### Informations générales
Tout est dans [`src/site.ts`](src/site.ts) : adresse e-mail, lien d'adhésion HelloAsso, réseaux sociaux,
siège social, numéro RNA, comité. Une valeur vide masque l'élément sur le site.

### Ajouter un projet
1. Déposez la photo principale dans `src/content/projets/`, par exemple `mon-projet.jpg`.
2. Créez à côté un fichier `mon-projet.md` :

```markdown
---
titre: Mon projet
type: Exposition
date: 2027-05-14          # sert au tri ; une date future le place dans l'agenda
dateAffichee: 14 mai 2027
lieu: Paris
artistes: [Prénom Nom, Prénom Nom]
image: ./mon-projet.jpg
alt: Description de la photo pour les personnes aveugles
galerie:                  # facultatif
  - src: ./mon-projet-2.jpg
    alt: Description
---

Le texte de présentation, en paragraphes. **Gras**, *italique* et liens fonctionnent.
```

3. Enregistrez sur GitHub : le site se met à jour tout seul en une minute.

Les photos s'affichent en noir et blanc et sont optimisées automatiquement.

### Le manifeste
Le texte est dans `src/data/manifeste.html`, le PDF dans `public/manifestes-delos31.pdf`.

## Travailler sur l'ordinateur

Il faut [Node.js](https://nodejs.org) 22 ou plus récent.

```bash
npm install
```

```bash
npm run dev
```

Le site s'ouvre sur http://localhost:4321. `npm run build` produit la version finale dans `dist/`.

## Mise en ligne (Netlify, gratuit)

1. Créez un compte sur [netlify.com](https://www.netlify.com) avec votre compte GitHub.
2. « Add new site » → « Import an existing project » → choisissez ce dépôt. Les réglages sont lus dans `netlify.toml`.
3. Dans « Domain management », ajoutez `delos31.fr` et suivez les instructions DNS chez votre registraire.
   Le HTTPS est activé automatiquement.
4. Dans « Forms », activez la détection des formulaires, puis les notifications par e-mail vers
   l'adresse du comité. Les formulaires `contact` et `lettre` (inscription à l'agenda) y apparaissent après la première mise en ligne.

L'offre gratuite de Netlify suffit pour ce site (100 envois de formulaire par mois).

## Avant l'ouverture

- [ ] Acheter `delos31.fr` au nom de l'association et créer `contact@delos31.fr`
- [ ] Remplir le siège social, le numéro RNA et l'adresse de l'hébergeur dans `src/site.ts`
- [ ] Ajouter le lien HelloAsso et les réseaux sociaux dans `src/site.ts`
- [ ] Écrire les textes et les artistes des projets
- [ ] Brancher les notifications de formulaires dans Netlify
- [ ] Déclarer le site dans Google Search Console (le plan du site est `/sitemap-index.xml`)

L'agenda est calculé au moment de la mise en ligne : un projet daté dans le futur apparaît dans « À venir »,
puis passe dans les projets passés à la mise à jour suivante du site.
