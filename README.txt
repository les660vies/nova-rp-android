NOVA RP — Application PWA Firebase

Contenu :
- index.html : interface mobile
- app.js : connexion Firebase, actualités et sessions en temps réel
- firebase-config.js : configuration du projet Firebase fourni
- firestore.rules : règles à fusionner avec les règles existantes (déjà publiées dans votre projet)
- manifest.json / service-worker.js / icon.svg : éléments PWA

IMPORTANT :
1. Cette archive est une base PWA, pas un APK Android natif.
2. Elle utilise Firebase Authentication (e-mail/mot de passe) et Firestore.
3. Elle n'intègre pas l'envoi direct d'images PNG : Firebase Storage peut nécessiter un forfait payant. Aucun paiement n'est demandé ici.
4. Le compte fondateur est vérifié par son UID dans app.js.
5. Pour tester correctement, les fichiers doivent être servis depuis un hébergement HTTPS ou un serveur local : ouvrir directement index.html depuis le gestionnaire de fichiers peut empêcher les modules JavaScript Firebase de fonctionner.
6. Ne remplacez pas les règles Firestore par une autre version sans sauvegarder les règles actuelles.


VERSION ANDROID — COMMENT OBTENIR L'APK
Ce dossier est un projet Android prêt à compiler dans GitHub Actions.
Il ne contient pas encore le fichier APK compilé.

1. Crée un dépôt GitHub vide.
2. Téléverse tous les fichiers et dossiers de cette archive dans le dépôt, en conservant le dossier .github/workflows.
3. Ouvre l'onglet Actions du dépôt.
4. Choisis « Construire APK Nova RP », puis « Run workflow » si le lancement n'a pas démarré automatiquement.
5. Quand le travail devient vert, ouvre son résultat et télécharge l'artefact « Nova-RP-APK ».
6. Décompresse l'artefact : app-debug.apk est le fichier APK que tu pourras tester puis héberger sur ton site.

À SAVOIR
- Le premier APK généré est un APK debug installable pour les tests. Pour une diffusion publique durable, il faudra ensuite générer un APK release signé.
- Le site web Nova RP existant n'est pas modifié.
- Cette application utilise Firebase Authentication et Firestore.
- L'envoi direct d'images n'est pas inclus dans cette version gratuite.
- Le workflow compile l'application sur les serveurs GitHub ; aucun ordinateur n'est nécessaire pour lancer la compilation depuis un navigateur mobile.
