const liste = document.querySelector('#liste');
const saisie = document.querySelector('#saisie');
let taches = JSON.parse(localStorage.getItem('taches')) || [];
let filtre = 'toutes';

function creerBouton(texte, action) {
  const bouton = document.createElement('button');
  bouton.type = 'button';
  bouton.textContent = texte;
  bouton.addEventListener('click', action);
  return bouton;
}

// Sauvegarde puis redessine la liste
function actualiser() {
  localStorage.setItem('taches', JSON.stringify(taches));
  liste.replaceChildren();
  const visibles = taches.filter((t) => filtre === 'toutes' || t.faite === (filtre === 'terminees'));
  visibles.forEach((tache) => {
    const ligne = document.createElement('li');
    ligne.classList.toggle('faite', tache.faite);
    const texte = document.createElement('span');
    texte.textContent = tache.texte;
    ligne.append(
      texte,
      creerBouton(tache.faite ? 'Réactiver' : 'Terminer', () => {
        tache.faite = !tache.faite;
        actualiser();
      }),
      creerBouton('Modifier', () => {
        // La tâche retourne dans le champ de saisie
        saisie.value = tache.texte;
        taches = taches.filter((t) => t !== tache);
        actualiser();
        saisie.focus();
      }),
      creerBouton('Supprimer', () => {
        taches = taches.filter((t) => t !== tache);
        actualiser();
      })
    );
    liste.append(ligne);
  });
  const restantes = taches.filter((t) => !t.faite).length;
  document.querySelector('#compteur').textContent = `Tâches restantes : ${restantes}`;
}

document.querySelector('#ajout').addEventListener('submit', (evenement) => {
  evenement.preventDefault();
  const texte = saisie.value.trim();
  if (!texte) return; // pas de tâche vide
  taches.push({ texte, faite: false });
  saisie.value = '';
  actualiser();
});
document.querySelectorAll('[data-filtre]').forEach((bouton) => {
  bouton.addEventListener('click', () => {
    filtre = bouton.dataset.filtre;
    actualiser();
  });
});
actualiser();
