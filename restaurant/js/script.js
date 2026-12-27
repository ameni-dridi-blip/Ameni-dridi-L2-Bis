const hamburger = document.querySelector('#hamburger');
const menu = document.querySelector('#menu');

// Ouvre ou ferme le menu sur mobile
function basculerMenu() {
  const ouvert = menu.classList.toggle('ouvert');
  hamburger.setAttribute('aria-expanded', ouvert);
}
hamburger.addEventListener('click', basculerMenu);
menu.addEventListener('click', () => {
  if (menu.classList.contains('ouvert')) basculerMenu();
});

// Validation de la réservation
document.querySelector('#formulaire').addEventListener('submit', (evenement) => {
  evenement.preventDefault();
  const nom = document.querySelector('#nom').value.trim();
  const date = document.querySelector('#date').value;
  const personnes = Number(document.querySelector('#personnes').value);
  const aujourdhui = new Date().toLocaleDateString('en-CA'); // format AAAA-MM-JJ
  let message = `Merci ${nom}, demande notée pour ${personnes} personne(s) le ${date} (démonstration).`;
  if (!nom) message = 'Saisissez votre nom.';
  else if (!date || date < aujourdhui) message = 'Choisissez une date à partir d’aujourd’hui.';
  else if (!Number.isInteger(personnes) || personnes < 1 || personnes > 12) message = 'Indiquez entre 1 et 12 personnes.';
  document.querySelector('#retour').textContent = message;
});
