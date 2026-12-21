# 🏆 Pro du CE1

Appli éducative pour enfants de CE1 : **multiplications**, **orthographe** et **Dictée magique**, en fichiers HTML autonomes.

## Contenu
- 🔐 Écran de connexion multi-utilisateurs (prénom pré-rempli « Maxime », avatars dont des dinosaures 🦖)
- ✖️ **Multiplications** : mode Découverte (groupes d'objets) et Entraînement (quiz, tables de 1 à 10, médailles)
- 🪄 **Orthographe** : 5 séries d'exercices CE1 (son [é], mots invariables, homophones, son [o], syllabes), avec 230 questions et des quiz de 5 questions tirées au hasard
- 🧙 **Dictée magique** : l'appli d'origine, ouverte dans un nouvel onglet (fichier 'othomagique.html')
- ⭐ Étoiles et progrès sauvegardés par enfant dans le navigateur (localStorage)
- 📱 Interface adaptée aux mobiles et tablettes

## Utilisation
Télécharge 'index.html' et ouvre-le dans n'importe quel navigateur. Aucune installation nécessaire. L'onglet Dictée magique nécessite que 'othomagique.html' soit dans le même dossier.

## 🧙 Dictée magique : 100 % sans clé API
- **Lecture de la photo** : OCR local (Tesseract.js) directement dans le navigateur, aucune clé à saisir.
- **Quiz de mots** : fausses orthographes générées automatiquement en JavaScript.
- **Voix de dictée** : voix française intégrée au navigateur (speechSynthesis).
- Une connexion internet suffit au premier usage pour charger Tesseract.js (licence de mots incluse au cache du navigateur ensuite). Aucune inscription, aucune clé.
