# Pharma Pilote — installation et publication

## 1. Fichiers à envoyer sur GitHub

Place ces sept fichiers à la racine du dépôt :

- `index.html` — application ;
- `manifest.json` — paramètres de la PWA ;
- `sw.js` — cache hors ligne ;
- `icon-192.png` — icône 192 × 192 ;
- `icon-512.png` — icône 512 × 512 ;
- `icon-maskable-512.png` — icône adaptée aux masques Android ;
- `LISEZ-MOI.md` — ce guide.

Garde exactement ces noms et ne place pas les fichiers dans un sous-dossier.

## 2. Publication avec GitHub Pages

1. Crée un dépôt public nommé `pharma-pilote`.
2. Envoie les sept fichiers à la racine du dépôt.
3. Ouvre **Settings → Pages**.
4. Sélectionne **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis enregistre.
5. Attends la fin du déploiement.

Adresse prévue : https://kyvar04.github.io/pharma-pilote/

Cette adresse suppose que le compte GitHub et le nom du dépôt restent identiques.

## 3. Installation Android

1. Ouvre l'adresse HTTPS dans Chrome avec Internet.
2. Attends que l'application se charge entièrement.
3. Dans le menu Chrome, choisis **Installer l'application** ou **Ajouter à l'écran d'accueil**.
4. Lance Pharma Pilote depuis son icône.

Le premier chargement et l'installation du Service Worker nécessitent une connexion. Ensuite, les fichiers principaux sont mis en cache.

**Import Excel :** SheetJS est préchargé si le téléchargement est disponible lors de l'installation. Si ce préchargement échoue, ouvre l'application une fois avec Internet avant de tenter un import XLSX hors ligne. L'import CSV ne dépend pas de cette bibliothèque.

## 4. Mise à jour

À chaque publication, remplace les fichiers concernés dans GitHub et incrémente `CACHE_NAME` dans `sw.js` (par exemple `pharma-pilote-v2` vers `pharma-pilote-v3`). Après le déploiement, ferme puis rouvre l'application.

Le Service Worker ne supprime que les anciens caches dont le nom commence par `pharma-pilote-` ; il ne touche pas aux caches d'autres applications du domaine.

## 5. Sauvegarde des données

Les données de stock restent dans le navigateur de chaque appareil. Elles ne sont pas synchronisées automatiquement entre plusieurs téléphones ou pharmacies.

Utilise régulièrement **Plus → Sauvegarder** et conserve les fichiers JSON dans un emplacement sûr. Avant de vider les données du navigateur, de désinstaller l'application ou de changer d'appareil, vérifie qu'une sauvegarde récente existe.

Cette PWA est un outil de gestion de stock. Elle ne remplace pas les contrôles professionnels, les procédures réglementaires ni un système centralisé sécurisé.

## 6. APK et signature

Tu peux fournir l'adresse HTTPS publiée à PWABuilder ou à un outil équivalent. Vérifie le nom de l'application, l'identifiant de paquet, l'orientation portrait et le mode d'affichage.

**Sécurité :** conserve toi-même la clé privée Android (keystore) et ses mots de passe. Ne les transmets à personne. Une application déjà distribuée doit conserver la même identité de signature pour recevoir des mises à jour. Crée une clé et garde-en plusieurs copies sécurisées avant de distribuer l'APK.
