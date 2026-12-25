# Librairie Touba Darou Rahim (LTDR) — Site Vitrine

Site web vitrine trilingue (**Français**, **Anglais**, **Arabe** avec support complet RTL) de la **Librairie Touba Darou Rahim**, librairie et papeterie située à **Petersen, Dakar (Sénégal)**.

## Fonctionnalités

- **Multilingue (FR / EN / AR)** : bascule instantanée entre le français, l'anglais et l'arabe (direction `rtl` automatique) avec mémorisation du choix dans `localStorage`.
- **Mode clair & mode sombre** : détection automatique de la préférence système + bouton de bascule manuel persistant.
- **Catalogue enrichi avec recherche et filtres** : ouvrages religieux (Coran, La Voie du Musulman, Al-Muqaddima Al-'Izziyya, La Risâla, Riyad as-Salihin, Ibn Kathir, Tabary, As-Sa'dî...), littérature africaine et sénégalaise, classiques mondiaux, jeunesse, développement personnel, ainsi que **manuels d'éducation** (*Ami et Rémi* CI/CP/CE1, calcul et maths, encyclopédies, atlas, dictionnaires, annales BFEM/Bac).
- **Vraies couvertures automatiques** : chargement prioritaire depuis **Open Library** (par ISBN), puis bascule automatique sur **Google Books API**, et enfin illustration SVG de secours stylisée.
- **Contact direct** : formulaire interactif permettant d'envoyer une demande pré-remplie directement sur **WhatsApp** (`+221 77 103 24 76`) ou par **e-mail** (`Diopccheikh89@gmail.com`).

## Comment lancer le site en local

1. **Ouverture directe** : double-cliquez sur `index.html`.
2. **Avec Python 3** :
   ```bash
   python3 -m http.server 8000
   ```
   Puis ouvrez `http://localhost:8000`.
3. **Avec Node.js** : `npm start`.
4. **Déploiement** : fichiers `netlify.toml`, `render.yaml` et `vercel.json` prêts à l'emploi.
