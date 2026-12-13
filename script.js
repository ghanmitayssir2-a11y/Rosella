// Numéro WhatsApp pour les commandes (à changer plus tard)
const NUMERO = '21656213380';
const $ = id => document.getElementById(id);
const tous = s => document.querySelectorAll(s);
const panier = [];

// Apparition au défilement
const observateur = new IntersectionObserver(liste => liste.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('vu'); observateur.unobserve(e.target); }
}), { threshold: 0.1 });
tous('.reveal').forEach(el => observateur.observe(el));

// Filtre par catégorie
function filtrer(cat) {
  tous('.produit').forEach(p => { p.hidden = cat !== null && p.dataset.cat !== cat; p.classList.add('vu'); });
  tous('.cat').forEach(c => c.classList.toggle('actif', c.dataset.cat === cat));
  $('tout').hidden = cat === null;
}
tous('.cat').forEach(c => c.onclick = () => { filtrer(c.dataset.cat); $('produits').scrollIntoView(); });
$('tout').onclick = () => filtrer(null);

// Panier
const total = () => panier.reduce((s, p) => s + p.prix, 0);
function afficher() {
  $('compte').textContent = panier.length;
  $('liste').replaceChildren(...panier.map((p, i) => {
    const li = document.createElement('li');
    const nom = Object.assign(document.createElement('span'), { textContent: p.nom + ' : ' + p.prix + ' DT' });
    const retirer = Object.assign(document.createElement('button'), { textContent: 'Retirer' });
    retirer.onclick = () => { panier.splice(i, 1); afficher(); };
    li.append(nom, retirer);
    return li;
  }));
  $('total').textContent = panier.length ? 'Total : ' + total() + ' DT' : 'Votre panier est vide.';
  $('commander').disabled = !panier.length;
}
tous('.ajouter').forEach(b => b.onclick = () => {
  panier.push({ nom: b.dataset.nom, prix: Number(b.dataset.prix) });
  afficher();
  $('compte').classList.remove('saut');
  void $('compte').offsetWidth; // relance l'animation
  $('compte').classList.add('saut');
});
$('ouvrir').onclick = () => $('panier').classList.add('ouvert');
$('fermer').onclick = () => $('panier').classList.remove('ouvert');
$('commander').onclick = () => {
  const message = 'Bonjour, je voudrais commander :\n' + panier.map(p => '- ' + p.nom + ' (' + p.prix + ' DT)').join('\n') + '\nTotal : ' + total() + ' DT';
  window.open('https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(message), '_blank');
};
afficher();

// "Selon votre besoin" : montrer le produit conseillé
tous('.souci').forEach(s => s.onclick = () => {
  filtrer(null);
  const carte = document.querySelector('.ajouter[data-nom="' + s.dataset.nom + '"]').closest('.produit');
  carte.scrollIntoView({ block: 'center' });
  carte.animate([{ scale: 1 }, { scale: 1.08 }, { scale: 1 }], { duration: 700, iterations: 2 });
});
