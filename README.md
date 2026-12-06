# Site Marma

Site statique (HTML/CSS/JS, sans serveur) : Accueil, Notre histoire, Boutique, Espace Pro, Contact & mentions légales, Commande.

- **Produits, prix, frais de livraison, numéro WhatsApp** : en haut de `assets/app.js` (`CONFIG` et `PRODUCTS`).
- **En-tête et pied de page communs** : `src/_header.html` et `src/_footer.html`.
- **Pages** : modifier les fichiers de `src/`, puis régénérer avec `python3 scripts/build.py` (les pages à la racine sont produites par ce script).
- **Commande** : panier conservé dans le navigateur ; la commande (paiement à la livraison) est envoyée sous forme de message WhatsApp pré-rempli.
- **Photos** : photos d'illustration Wikimedia Commons (crédits dans `images/credits.json` et sur la page Contact) à remplacer par les photos des produits Marma, mêmes noms de fichiers dans `images/`.
- À compléter : RC, ICE et hébergeur (page Contact, section Mentions légales).

Mise en ligne : déposer le dossier tel quel sur n'importe quel hébergement statique (Netlify, GitHub Pages, Hostinger…).
