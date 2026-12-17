# 🏆 Pro du CE1

Appli éducative pour enfants de CE1 : **multiplications**, **orthographe** et **Dictée magique**, en fichiers HTML autonomes.

## Contenu
- 🔐 Écran de connexion multi-utilisateurs (prénom pré-rempli « Maxime », avatars dont des dinosaures 🦖)
- ✖️ **Multiplications** : mode Découverte (groupes d'objets) et Entraînement (quiz, tables de 1 à 10, médailles)
- 🪄 **Orthographe** : 5 séries d'exercices CE1 (son [é], mots invariables, homophones, son [o], syllabes)
- 🧙 **Dictée magique** : l'appli d'origine, ouverte dans un nouvel onglet (fichier 'othomagique.html')
- ⭐ Étoiles et progrès sauvegardés par enfant dans le navigateur (localStorage)
- 📱 Interface adaptée aux mobiles et tablettes

## Utilisation
Télécharge 'index.html' et ouvre-le dans n'importe quel navigateur. Aucune installation nécessaire. L'onglet Dictée magique nécessite que 'othomagique.html' soit dans le même dossier.

## 🧙 Dictée magique et lecture photo (IA Gemini)
Deux options :
1. **Clé API personnelle** (aucun serveur) : crée une clé gratuite sur [aistudio.google.com](https://aistudio.google.com), l'appli la demande à la première photo et la mémorise sur l'appareil.
2. **Cloudflare Worker** (clé cachée côté serveur, partage facile) :
   - Crée un compte gratuit sur [cloudflare.com](https://dash.cloudflare.com)
   - Workers & Pages → **Create** → Create Worker → **Edit code** → colle le contenu de [worker/index.js](worker/index.js) → **Deploy**
   - Dans Settings → Variables → **Add** : nom 'GEMINI_API_KEY', type *Secret*, valeur = ta clé Google AI Studio
   - Copie l'adresse du Worker ('https://xxx.workers.dev') : dans l'appli, à la première photo, colle cette adresse au lieu d'une clé. Elle est mémorisée et les copains peuvent en faire autant sans jamais voir la clé.
