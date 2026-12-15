// model.js
// v = [niveau normalisé, fréquence dominante normalisée, 8 fractions d'énergie].
function distance(a,b){
  let somme = 0;
  for (let i = 0; i < 10; i++) {
    const ecart = a[i] - b[i];
    somme += ecart * ecart;
  }
  return Math.sqrt(somme);
}

function classify(samples,v,k,maxDistance){
  if (!Array.isArray(samples) || !Number.isInteger(k) || k < 1 || samples.length < k) {
    throw new Error('classify : il faut au moins k exemples (k entier >= 1).');
  }

  // map crée un nouveau tableau : samples n'est jamais modifié par le tri
  const voisins = samples
    .map(s => ({ d: distance(s.v, v), label: s.label }))
    .sort((p, q) => p.d - q.d)
    .slice(0, k);

  const votes = [0, 0, 0];
  for (const n of voisins) votes[n.label]++;

  const d = voisins[0].d; // plus petite distance

  let meilleur = 0;
  for (let c = 1; c < 3; c++) if (votes[c] > votes[meilleur]) meilleur = c;

  const majorite = votes[meilleur] * 2 > k; // strictement plus de la moitié
  const label = (d > maxDistance || !majorite) ? -1 : meilleur;

  return { label, votes, d };
}
