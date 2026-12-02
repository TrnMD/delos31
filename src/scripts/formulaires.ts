// Validation des formulaires marqués data-valider : messages sous chaque champ,
// focus sur le premier champ à corriger. Sans JavaScript, le formulaire s'envoie normalement.
for (const form of document.querySelectorAll<HTMLFormElement>('form[data-valider]')) {
  form.addEventListener('submit', (e) => {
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
