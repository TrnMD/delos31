// Assistant d'ajout d'un événement / projet : « npm run nouveau »
// Pose quelques questions, copie la photo et crée le fichier du projet dans src/content/projets/.
import { createInterface } from 'node:readline';
import { stdin as entree, stdout as sortie } from 'node:process';
import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';

const DOSSIER = 'src/content/projets';
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const rl = createInterface({ input: entree });
const lignes = rl[Symbol.asyncIterator]();
const ask = async (q, defaut = '') => {
  sortie.write(q + (defaut ? ` [${defaut}]` : '') + ' : ');
  const { value } = await lignes.next();
  return (value ?? '').trim() || defaut;
};

const slug = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
// Chemin glissé depuis le Finder : retire les guillemets et les « \ » devant les espaces.
const chemin = (c) => c.replace(/^['"]|['"]$/g, '').replace(/\\(.)/g, '$1').trim();

console.log('\nNouvel événement ou projet — répondez aux questions (Entrée pour passer une question facultative).\n');

const titre = await ask('Titre');
if (!titre) { console.log('Il faut un titre. Recommencez avec « npm run nouveau ».'); process.exit(1); }
const nom = slug(titre);
if (!nom || existsSync(join(DOSSIER, `${nom}.md`))) { console.log(`Un projet « ${nom} » existe déjà. Choisissez un autre titre.`); process.exit(1); }

const type = await ask('Type (Performance, Exposition, Installation…)', 'Performance');

let date;
for (;;) {
  const saisie = await ask('Date (jour/mois/année, par exemple 14/05/2027)');
  const m = saisie.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);
  if (m) {
    const [j, mo, a] = [Number(m[1]), Number(m[2]), Number(m[3])];
    const d = new Date(a, mo - 1, j);
    if (d.getFullYear() === a && d.getMonth() === mo - 1 && d.getDate() === j) { date = { j, mo, a }; break; }
  }
  console.log('  Date non reconnue. Exemple : 14/05/2027');
}
const iso = `${date.a}-${String(date.mo).padStart(2, '0')}-${String(date.j).padStart(2, '0')}`;
const affichee = `${date.j === 1 ? '1er' : date.j} ${MOIS[date.mo - 1]} ${date.a}`;

const lieu = await ask('Lieu (facultatif)');
const artistes = (await ask('Artistes, séparés par une virgule (facultatif)')).split(',').map((a) => a.trim()).filter(Boolean);

let photo;
for (;;) {
  const saisie = chemin(await ask('Photo : glissez le fichier de la photo ici, puis Entrée'));
  if (saisie && existsSync(saisie) && /\.(jpe?g|png|webp)$/i.test(saisie)) { photo = saisie; break; }
  console.log('  Fichier introuvable ou format non accepté (jpg, png ou webp). Réessayez.');
}
const alt = await ask('Description de la photo, pour les personnes qui ne la voient pas');
rl.close();

const fichierPhoto = `${nom}${extname(photo).toLowerCase()}`;
copyFileSync(photo, join(DOSSIER, fichierPhoto));

const q = (v) => JSON.stringify(v); // texte entre guillemets, sûr pour le format du fichier
const contenu = [
  '---',
  `titre: ${q(titre)}`,
  `type: ${q(type)}`,
  `date: ${iso}`,
  `dateAffichee: ${q(affichee)}`,
  ...(lieu ? [`lieu: ${q(lieu)}`] : []),
  ...(artistes.length ? [`artistes: [${artistes.map(q).join(', ')}]`] : []),
  `image: ./${fichierPhoto}`,
  `alt: ${q(alt || titre)}`,
  '---',
  '',
];
writeFileSync(join(DOSSIER, `${nom}.md`), contenu.join('\n'));

const futur = new Date(date.a, date.mo - 1, date.j) >= new Date(new Date().setHours(0, 0, 0, 0));
console.log(`\nC'est créé : ${DOSSIER}/${nom}.md et ${DOSSIER}/${fichierPhoto}`);
console.log(futur ? 'La date est à venir : l\'événement apparaîtra dans l\'agenda de l\'accueil.' : 'La date est passée : le projet apparaîtra dans la page Projets, pas dans l\'agenda.');
console.log('\nPour le voir : npm run dev      Pour publier : npm run build, puis envoyer le contenu de dist/ chez OVH.\n');
