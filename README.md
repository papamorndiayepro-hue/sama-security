# Sama Sécurité : site vitrine

Site d'une seule page pour Sama Sécurité, agence de sécurité privée au Sénégal.
HTML, CSS et JavaScript sans framework ni étape de compilation.

## Contenu

- `index.html` : la page complète (styles et scripts inclus)
- `images/` : le logo et les photos

## Voir le site en local

Ouvrez `index.html` dans un navigateur, ou lancez dans ce dossier :

    python3 -m http.server 8000

puis allez sur http://localhost:8000

## Mise en ligne

Envoyez `index.html` et le dossier `images/` à la racine de votre hébergeur.

## Modifications courantes

- **Numéro de téléphone et WhatsApp** : remplacez dans tout `index.html` les formes `221765889698`, `76 588 96 98` et `+221 76 588 96 98`.
- **Photo** : remplacez le fichier dans `images/` en gardant le même nom. La grande photo d'accueil existe en deux tailles : `img02.webp` et `img02-800.webp`.
- **Couleurs** : variables au début du bloc `<style>` (`--navy`, `--red`, etc.).
- **Textes et services** : directement dans `index.html`. Un nouveau service doit aussi être ajouté à la liste du formulaire (`id="fService"`).

## Formulaire de devis

Il n'y a pas de serveur : le formulaire prépare un message et ouvre WhatsApp.

## Avant publication

- [ ] Mettre l'adresse complète (avec le nom de domaine) dans la balise `og:image`, de préférence vers un JPG
- [ ] Tester les boutons d'appel, WhatsApp et « Copier » sur téléphone
- [ ] Vérifier l'affichage sur ordinateur et sur mobile
- [ ] Vérifier que les photos et leurs légendes ne présentent pas d'images fictives comme des missions réelles
