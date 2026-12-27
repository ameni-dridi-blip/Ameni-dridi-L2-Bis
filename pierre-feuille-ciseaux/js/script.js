// Chaque coup bat le coup indiqué
const bat = { pierre: 'ciseaux', feuille: 'pierre', ciseaux: 'feuille' };
const boutons = document.querySelectorAll('[data-choix]');
const resultat = document.querySelector('#resultat');
const historique = document.querySelector('#historique');
let joueur = 0;
let ordinateur = 0;

function afficherScore() {
  document.querySelector('#score').textContent = `Vous ${joueur}, ordinateur ${ordinateur}`;
  const fini = joueur === 5 || ordinateur === 5;
  boutons.forEach((bouton) => { bouton.disabled = fini; });
  if (fini) resultat.textContent += joueur === 5 ? ' Vous gagnez la partie !' : ' L’ordinateur gagne la partie.';
}

function jouer(choix) {
  const coups = Object.keys(bat);
  const adverse = coups[Math.floor(Math.random() * coups.length)];
  let issue = 'Égalité';
  if (bat[choix] === adverse) {
    issue = 'Gagné';
    joueur += 1;
  } else if (bat[adverse] === choix) {
    issue = 'Perdu';
    ordinateur += 1;
  }
  resultat.textContent = `${issue} : ${choix} contre ${adverse}.`;
  const manche = document.createElement('li');
  manche.textContent = resultat.textContent;
  historique.append(manche);
  afficherScore();
}

boutons.forEach((bouton) => bouton.addEventListener('click', () => jouer(bouton.dataset.choix)));
document.querySelector('#rejouer').addEventListener('click', () => {
  joueur = 0;
  ordinateur = 0;
  historique.replaceChildren();
  resultat.textContent = 'Choisissez un coup.';
  afficherScore();
});
