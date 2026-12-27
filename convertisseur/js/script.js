// Valeur de chaque unité dans l'unité de base (mètre, gramme)
const unites = {
  longueur: { m: 1, km: 1000, cm: 0.01, mile: 1609.344 },
  masse: { g: 1, kg: 1000, mg: 0.001, livre: 453.59237 },
  temperature: { '°C': null, '°F': null, K: null }
};
const [categorie, valeur, depart, arrivee] = ['categorie', 'valeur', 'depart', 'arrivee']
  .map((id) => document.getElementById(id));
const resultat = document.querySelector('#resultat');

function remplirUnites() {
  const noms = Object.keys(unites[categorie.value]);
  [depart, arrivee].forEach((liste) => liste.replaceChildren(...noms.map((nom) => new Option(nom))));
  arrivee.selectedIndex = 1;
  convertir();
}

// La température passe par les degrés Celsius
function convertirTemperature(x, de, vers) {
  let celsius = x;
  if (de === '°F') celsius = (x - 32) * 5 / 9;
  if (de === 'K') celsius = x - 273.15;
  if (vers === '°F') return celsius * 9 / 5 + 32;
  if (vers === 'K') return celsius + 273.15;
  return celsius;
}

function convertir() {
  const texte = valeur.value.trim().replace(',', '.');
  const x = Number(texte);
  if (texte === '' || !Number.isFinite(x)) {
    resultat.textContent = 'Saisissez une valeur numérique.';
    return;
  }
  const table = unites[categorie.value];
  const y = categorie.value === 'temperature'
    ? convertirTemperature(x, depart.value, arrivee.value)
    : x * table[depart.value] / table[arrivee.value];
  resultat.textContent = `${y.toLocaleString('fr-FR', { maximumFractionDigits: 6 })} ${arrivee.value}`;
}

categorie.addEventListener('change', remplirUnites);
[valeur, depart, arrivee].forEach((champ) => champ.addEventListener('input', convertir));
document.querySelector('#inverser').addEventListener('click', () => {
  [depart.value, arrivee.value] = [arrivee.value, depart.value];
  convertir();
});
remplirUnites();
