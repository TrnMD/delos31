<?php
// Réception des formulaires du site (contact, adhésion, agenda) et envoi par e-mail.
// À déposer à la racine du site chez OVHcloud, à côté de index.html.

// ----- Réglages à modifier si besoin ---------------------------------------
const DESTINATAIRE = 'bonjour@delos31.com';   // reçoit les messages
const EXPEDITEUR   = 'formulaire@delos31.com'; // domaine de l'hébergement OVHcloud ; n'a pas besoin d'exister comme boîte
// Si les mails n'arrivent pas, essayez : 'bonjour@delos31.com' (si ce domaine est ajouté à l'hébergement).
// ---------------------------------------------------------------------------

mb_internal_encoding('UTF-8');

function nettoyer(string $v, int $max): string {
    // Supprime les retours à la ligne (anti-injection d'en-têtes) pour les champs d'une ligne.
    $v = trim(preg_replace('/[\r\n\t]+/', ' ', $v));
    return mb_substr($v, 0, $max);
}

function page_erreur(string $message, int $code = 400): void {
    http_response_code($code);
    header('Content-Type: text/html; charset=utf-8');
    $m = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
    echo '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
       . '<title>Envoi impossible — Delos 31</title>'
       . '<body style="font:18px/1.5 Helvetica,Arial,sans-serif;background:#4a9e63;color:#010201;padding:10vh 5vw">'
       . '<h1 style="font-size:2.4rem;margin:0 0 1rem">Envoi impossible</h1>'
       . '<p>' . $m . '</p><p><a href="javascript:history.back()" style="color:inherit">Retour au formulaire</a></p></body></html>';
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: /');
    exit;
}

// Champ piège : un robot le remplit, une personne ne le voit pas. On fait semblant que tout va bien.
if (trim($_POST['adresse-postale'] ?? '') !== '') {
    header('Location: /merci/', true, 303);
    exit;
}

$formulaire = $_POST['formulaire'] ?? '';
$formulaires = [
    'contact'  => ['sujet' => 'Message depuis le site',      'merci' => '/merci/',               'message' => true,  'nom' => true],
    'adhesion' => ['sujet' => "Demande d'adhésion",          'merci' => '/merci/?f=adhesion',    'message' => false, 'nom' => true],
    'lettre'   => ['sujet' => "Inscription à l'agenda",      'merci' => '/merci/?f=lettre',      'message' => false, 'nom' => false],
];
if (!isset($formulaires[$formulaire])) {
    page_erreur('Formulaire inconnu.');
}
$f = $formulaires[$formulaire];

$nom     = nettoyer((string)($_POST['nom'] ?? ''), 120);
$email   = nettoyer((string)($_POST['email'] ?? ''), 200);
$message = trim((string)($_POST['message'] ?? ''));
$message = mb_substr(str_replace("\r\n", "\n", $message), 0, 5000);

if ($f['nom'] && $nom === '') {
    page_erreur('Indiquez votre nom.');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    page_erreur("Cette adresse e-mail n'est pas valide.");
}
if ($f['message'] && $message === '') {
    page_erreur('Écrivez votre message.');
}

$corps  = "Formulaire : $formulaire\n";
if ($nom !== '')     { $corps .= "Nom : $nom\n"; }
$corps .= "E-mail : $email\n";
if ($message !== '') { $corps .= "\nMessage :\n$message\n"; }
$corps .= "\n--\nEnvoyé depuis le site delos31.com le " . date('d/m/Y à H:i') . "\n";

$entetes = [
    'From: Site Delos 31 <' . EXPEDITEUR . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];
$sujet = '=?UTF-8?B?' . base64_encode('[Delos 31] ' . $f['sujet'] . ($nom !== '' ? ' — ' . $nom : '')) . '?=';

if (!mail(DESTINATAIRE, $sujet, $corps, implode("\r\n", $entetes), '-f' . EXPEDITEUR)) {
    page_erreur("Le message n'a pas pu être envoyé. Écrivez-nous directement à " . DESTINATAIRE . '.', 500);
}

header('Location: ' . $f['merci'], true, 303);
