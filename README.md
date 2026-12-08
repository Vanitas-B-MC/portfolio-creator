# Folio — générateur de portfolios

Un éditeur dans le navigateur pour créer un portfolio en quelques minutes : on remplit le formulaire, l’aperçu se met à jour en direct, puis on télécharge un site prêt à publier sur **GitHub Pages**.

HTML, CSS et JavaScript sans framework ni dépendance. Le fichier .zip est lui aussi créé dans le navigateur.

## Fonctionnalités

- **Éditeur** : identité, photo, présentation, compétences, projets (avec captures et liens), parcours, contact et réseaux.
- **Aperçu en direct**, en version ordinateur ou mobile, avec ouverture possible dans un onglet.
- **2 thèmes**, chacun avec plusieurs palettes :
  - *Minimal élégant* : typographie serif, beaucoup d’espace, une seule colonne (Ivoire, Sauge, Encre en sombre).
  - *Pastel kawaii* : formes arrondies, autocollants, animations douces (Fraise, Menthe, Lavande, Pêche).
- **Sections à afficher ou masquer** et listes réordonnables (↑ ↓).
- **Images** redimensionnées et compressées automatiquement.
- **Export du site** en .zip : `index.html`, `style.css`, `assets/` pour les images, un README et le fichier du projet.
- **Sauvegarde automatique** dans le navigateur, et export/import du projet en JSON pour le reprendre plus tard.

## Structure

```
index.html
css/editor.css   style de l'éditeur
js/themes.js     les thèmes : HTML et CSS du site généré
js/zip.js        création du .zip (sans bibliothèque)
js/editor.js     formulaire, aperçu, images, export
```

Pour ajouter un thème, il suffit d’ajouter un objet dans `F.THEMES` avec ses palettes, ses polices, ses fonctions `css()` et `html()`.
