# Delos 31 — site de l'association

Site de Delos 31, association révolutionnaire d'art contemporain (Paris).
Construit avec [Astro](https://astro.build) : des pages statiques, rapides, sans base de données.
La direction graphique est décrite dans [`DESIGN.md`](DESIGN.md).

## Pages

| Adresse | Contenu |
|---|---|
| `/` | Accueil : titre, tampon, agenda et inscription aux événements |
| `/projets/` | Tous les projets, avec filtres (Tout et un par type) ; photos en noir et blanc, en couleur au survol ou au toucher |
| `/projets/<nom>/` | Fiche d'un projet |
| `/association/` | « Manifestes » : présentation, PDF des manifestes, comité |
| `/contact/` | Formulaire de contact, formulaire d'adhésion et bandeau « Nous soutenir » (HelloAsso). `/adhesion/` renvoie ici |
| `/mentions-legales/`, `/confidentialite/` | Pages légales |

## Modifier le contenu

### Informations générales
Tout est dans [`src/site.ts`](src/site.ts) : adresse e-mail, lien d'adhésion en ligne (`adhesionUrl`),
lien du bandeau « Nous soutenir » (`soutienUrl`, page HelloAsso), réseaux sociaux (Instagram et X),
siège social, numéro RNA, comité. Une valeur vide masque l'élément sur le site ; tant que `soutienUrl`
est vide, le bandeau « Nous soutenir » affiche « ouvre bientôt ».

### Ajouter un événement ou un projet (le plus simple)
Dans le Terminal, depuis le dossier du site :

```bash
npm run nouveau
```

L'assistant pose les questions une par une : titre, type, date (jour/mois/année), lieu, artistes, puis la photo
(glissez le fichier de la photo dans la fenêtre du Terminal) et sa description. Il crée tout seul les fichiers dans
`src/content/projets/`. Une date **à venir** place l'événement dans l'agenda de l'accueil ; une date passée
le range dans la page Projets. Ensuite : `npm run dev` pour vérifier, `npm run build`, puis envoyer le contenu de
`dist/` chez OVHcloud (voir « Mise en ligne »).

### Ajouter un projet à la main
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

3. `npm run build`, puis envoyez le contenu de `dist/` chez OVHcloud.

Les photos sont optimisées automatiquement. Dans la liste des projets, elles sont en noir et blanc et passent en
couleur au survol (ordinateur) ou au toucher (téléphone) ; sur la fiche d'un projet, elles sont en couleur.

### Les manifestes
Le PDF est dans `public/manifestes-delos31.pdf` ; il se télécharge depuis la page Association.
Le fichier `src/data/manifeste.html` (texte intégral) n'est plus affiché sur le site.

## Travailler sur l'ordinateur

Il faut [Node.js](https://nodejs.org) 22 ou plus récent.

```bash
npm install
```

```bash
npm run dev
```

Le site s'ouvre sur http://localhost:4321. `npm run build` produit la version finale dans `dist/`.

## Mise en ligne (hébergement web OVHcloud)

Le site est un dossier de fichiers statiques (`dist/`) plus un petit script PHP (`envoyer.php`)
qui envoie par e-mail les messages des formulaires à `bonjour@delos31.com`.

1. Sur l'ordinateur, dans le dossier du projet :

```bash
npm install
```

```bash
npm run build
```

2. Dans l'espace client OVHcloud, ouvrez l'hébergement web, rubrique « Multisite », et vérifiez que `delos31.com`
   pointe vers le dossier racine (en général `www`).
3. Envoyez **le contenu** du dossier `dist/` (pas le dossier lui-même) dans ce dossier racine, par FTP/SFTP
   (rubrique « FTP - SSH » de l'espace client, ou un logiciel comme Cyberduck).
   Pensez aux fichiers cachés : `.htaccess` et `_astro/.htaccess` sont indispensables (redirections, HTTPS, cache).
4. Activez le certificat SSL de `delos31.com` (et de `delos31.fr`) (rubrique « Multisite » → « Certificat SSL ») et attendez quelques minutes.
5. Pour `delos31.fr` : l'ajouter aussi comme domaine de l'hébergement vers le même dossier (le `.htaccess` le renvoie vers
   `delos31.com`). Ne modifiez pas les enregistrements MX : ils servent à l'adresse e-mail.
6. Testez : un message depuis `/contact/`, une demande d'adhésion depuis `/contact/` (second formulaire), une inscription depuis l'accueil.
   Les trois arrivent dans la boîte `bonjour@delos31.com`.

À chaque modification du site : `npm run build`, puis renvoyer `dist/`.

### Protection contre le spam et accusé de réception
`public/envoyer.php` refuse les envois sans JavaScript ou faits en moins de 2 secondes, limite chaque adresse IP à
5 envois toutes les 10 minutes, et ignore le champ piège « adresse-postale ». Chaque envoi réussi déclenche aussi un
e-mail de confirmation à la personne (modifiable dans le tableau `$accuses`).

### Réglages de l'envoi (envoyer.php)
En tête du fichier `public/envoyer.php` : `DESTINATAIRE` (qui reçoit les messages) et `EXPEDITEUR`
(adresse d'envoi). Une seule boîte est nécessaire : `bonjour@delos31.com`. L'adresse d'envoi `formulaire@delos31.com`
n'a pas besoin d'exister comme boîte, mais son domaine doit être celui de l'hébergement OVHcloud.
Si les mails n'arrivent pas, regardez d'abord les courriers indésirables, puis essayez `EXPEDITEUR = 'bonjour@delos31.com'`. Les réponses partent toujours vers la personne : son adresse est dans « Répondre à ».
En local (`npm run dev`), les formulaires ne s'envoient pas : le PHP n'y tourne pas.

## Avant l'ouverture

- [x] Noms de domaine `delos31.fr` et `delos31.com` achetés chez OVHcloud
- [ ] Créer la boîte e-mail `bonjour@delos31.com` (la seule boîte nécessaire : elle reçoit tout, y compris les formulaires)
- [x] Siège social, numéro RNA et hébergeur renseignés dans `src/site.ts` (à relire)
- [ ] Ajouter les liens HelloAsso (`adhesionUrl` et `soutienUrl`) dans `src/site.ts` (Instagram et X sont déjà renseignés)
- [ ] Tester les trois formulaires après la mise en ligne (voir « Mise en ligne », étape 6)
- [ ] Déclarer le site dans Google Search Console (voir ci-dessous)

### Google Search Console (apparaître dans les recherches Google)
1. Allez sur <https://search.google.com/search-console> avec un compte Google, puis « Ajouter une propriété ».
2. Choisissez **Domaine** et tapez `delos31.com`. Google affiche une ligne de texte à copier (`google-site-verification=…`).
3. Dans l'espace OVHcloud : « Noms de domaine » → `delos31.com` → « Zone DNS » → « Ajouter une entrée » → type **TXT**,
   sous-domaine vide, valeur = la ligne copiée. Ne touchez pas aux lignes MX (elles servent au courrier).
4. Revenez dans Search Console et cliquez sur « Valider » (la prise en compte peut demander jusqu'à quelques heures).
5. Menu « Sitemaps » : ajoutez `sitemap-index.xml`.

L'agenda de l'accueil est calculé à chaque `npm run build` : un projet daté dans le futur y apparaît ;
il en disparaît à la mise à jour suivante du site, une fois sa date passée.
