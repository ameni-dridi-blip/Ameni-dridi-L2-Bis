const boutonTheme = document.querySelector('#theme');
const boutonHaut = document.querySelector('#haut');
const formulaire = document.querySelector('#formulaire');

// Mode sombre / clair
boutonTheme.addEventListener('click', () => {
  const sombre = document.body.classList.toggle('sombre');
  boutonTheme.textContent = sombre ? 'Mode clair' : 'Mode sombre';
});

// Bouton « retour en haut »
window.addEventListener('scroll', () => {
  boutonHaut.hidden = window.scrollY < 200;
});
boutonHaut.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Validation du formulaire (aucun envoi : le site n'a pas de serveur)
formulaire.addEventListener('submit', (evenement) => {
  evenement.preventDefault();
  const champs = [...formulaire.querySelectorAll('input, textarea')];
  const valide = champs.every((champ) => champ.value.trim() !== '' && champ.checkValidity());
  document.querySelector('#retour').textContent = valide
    ? 'Le message est valide.'
    : 'Remplissez tous les champs avec un e-mail correct.';
});
