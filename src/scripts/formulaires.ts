// Validation des formulaires marqués data-valider : messages sous chaque champ,
// focus sur le premier champ à corriger. Sans JavaScript, le formulaire s'envoie normalement.
// Temps passé sur la page avant l'envoi, transmis à public/envoyer.php (champ « delai ») :
// un robot qui n'exécute pas JavaScript ou qui envoie instantanément est refusé.
const debut = performance.now();

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-valider]')) {
  form.addEventListener('submit', (e) => {
    let delai = form.querySelector<HTMLInputElement>('input[name="delai"]');
    if (!delai) {
      delai = document.createElement('input');
      delai.type = 'hidden';
      delai.name = 'delai';
      form.append(delai);
    }
    delai.value = String(Math.round(performance.now() - debut));
    let premier: HTMLInputElement | HTMLTextAreaElement | null = null;
    for (const c of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[required], textarea[required]')) {
      const err = document.getElementById(`e-${c.id}`);
      let msg = '';
      if (c.validity.valueMissing) msg = c.dataset.msgVide ?? 'Ce champ est obligatoire.';
      else if (!c.validity.valid) msg = c.dataset.msgInvalide ?? 'Valeur invalide.';
      if (err) err.textContent = msg;
      c.setAttribute('aria-invalid', String(!!msg));
      if (err) c.setAttribute('aria-describedby', err.id);
      if (msg && !premier) premier = c;
    }
    if (premier) { e.preventDefault(); premier.focus(); }
  });
}
