# Maison Économe — site prêt pour Ezoic

Site vitrine + blog statique en français, prêt à être mis en ligne puis connecté à **Ezoic** pour afficher de la publicité. Aucun framework, aucun build : uniquement du HTML, du CSS et du JavaScript.

- **Thème** : conseils pour réduire ses factures d'énergie (isolation, chauffage, eau chaude, aides, jardin). C'est une niche à forte valeur publicitaire.
- **Contenu** : 7 guides complets, page d'accueil, page « Tous les guides », à propos, contact, mentions légales, politique de confidentialité, politique cookies.
- **Ezoic** : scripts d'en-tête déjà intégrés dans toutes les pages, 4 emplacements publicitaires déjà positionnés (IDs 101 à 104), `sitemap.xml`, `robots.txt` et `ads.txt` prêts.

---

## 1. Ouvrir le site sur votre ordinateur

Double-cliquez sur `index.html` : le site s'ouvre dans votre navigateur. La bannière de cookies et le menu mobile fonctionnent. Les scripts Ezoic peuvent afficher des erreurs dans la console tant que le domaine n'est pas relié à votre compte : c'est normal.

Pour voir le site comme en ligne, vous pouvez aussi le déployer (étape 4) ou lancer un petit serveur local avec l'extension « Live Server » de VS Code.

---

## 2. Personnaliser avant la mise en ligne (10 minutes)

### a) Remplacer le domaine d'exemple

Le domaine `https://www.votredomaine.fr` est un **placeholder** présent dans :
- les balises `<link rel="canonical">`, Open Graph et JSON-LD de chaque page,
- `sitemap.xml`,
- `robots.txt`.

Dans un éditeur de texte (ou VS Code : `Ctrl + Maj + H`), faites un **Rechercher / Remplacer global** :
- `https://www.votredomaine.fr` → l'adresse réelle de votre site (avec `https://`, sans `/` final),
- `www.votredomaine.fr` → votre domaine,
- `contact@votredomaine.fr` → votre adresse e-mail.

### b) Compléter les pages légales

Ouvrez `mentions-legales.html`, `politique-confidentialite.html` et `cookies.html` : tous les champs entre crochets `[...]` sont à remplacer (nom, adresse, hébergeur, outil d'e-mailing, durées de conservation…). Ces textes sont des **modèles** : adaptez-les à votre situation réelle et faites-les vérifier si besoin. Ne les supprimez pas : Ezoic vérifie la présence de ces pages lors de l'examen du site.

### c) Brancher les formulaires

- **Newsletter** (`index.html`) : remplacez `action="https://example.com/VOTRE_FORMULAIRE"` par l'URL de votre formulaire (Brevo, MailerLite, Kit…). Ensuite dans `assets/js/main.js`, supprimez ou adaptez le bloc « 4. Formulaire newsletter (démonstration) ».
- **Contact** (`contact.html`) : remplacez `VOTRE_ID_FORMSPREE` par votre identifiant Formspree (ou utilisez Web3Forms, Basin, etc.), puis retirez le bloc « 5. Formulaire de contact (démonstration) » dans `main.js` si nécessaire.

### d) Modifier le nom, les couleurs, les contenus

- Nom du site : « Maison Économe » apparaît dans le header/footer de chaque page (rechercher/remplacer).
- Couleurs et polices : variables en haut de `assets/css/style.css` (`--vert`, `--terre`, etc.).
- Images de couverture : `assets/img/cover-*.svg` et `hero.svg` (SVG faciles à modifier ou à remplacer par vos photos `.jpg`/`.webp`).
- Textes : chaque article est un fichier HTML autonome à la racine. Les dates, auteurs et textes de loi sont à vérifier avant publication.

### e) Bannière de cookies

Le site affiche sa propre bannière (dans `assets/js/main.js`). Ezoic fournit aussi sa plateforme de consentement (CMP) via les scripts d'en-tête. Pour éviter **deux bannières** une fois la CMP Ezoic activée dans votre tableau de bord, passez la constante `ACTIVER_BANNIERE_COOKIES` à `false` en haut de `main.js` (section 3).

---

## 3. Connecter le site à Ezoic

1. **Créer le compte** sur [ezoic.com](https://www.ezoic.com) et ajouter votre domaine (le site doit être en ligne en HTTPS, de préférence avec du contenu déjà publié).
2. **Étape 1 – ads.txt** : dans le tableau de bord Ezoic, récupérez les instructions ads.txt. Deux méthodes :
   - rediriger `/ads.txt` vers `https://srv.adstxtmanager.com/19390/votredomaine.fr` (en remplaçant par votre domaine) — par exemple avec une règle de redirection chez votre hébergeur ou via Cloudflare ;
   - ou remplacer le fichier `ads.txt` fourni par le contenu généré par Ezoic.
3. **Étape 2 – scripts d'en-tête** : c'est **déjà fait**. Les scripts de consentement, `sa.min.js`, `ezstandalone` et `analytics.js` sont dans le `<head>` de toutes les pages. Si vous ajoutez une nouvelle page, copiez ce bloc depuis une page existante.
4. **Étape 3 – emplacements** : dans Ezoic, ouvrez la page **Placeholders** et créez (ou vérifiez) les emplacements suivants, avec exactement ces IDs :

   | ID  | Où il est utilisé | Fichiers |
   |-----|-------------------|----------|
   | **101** | Haut d'article (sous l'intro) | les 7 articles |
   | **102** | Milieu d'article | les 7 articles |
   | **103** | Bas d'article + bas de la page d'accueil | les 7 articles, `index.html` |
   | **104** | Page d'accueil (sous le hero) + bas de `guides.html` | `index.html`, `guides.html` |

   Chaque page appelle `ezstandalone.showAds(...)` avec ses IDs en bas du fichier. Si Ezoic vous attribue d'autres IDs, remplacez-les à la fois dans les `div id="ezoic-pub-ad-placeholder-XXX"` et dans l'appel `showAds(...)`.

   > Ne stylez pas les `div` `ezoic-pub-ad-placeholder-*` : Ezoic gère leur affichage.
5. **CMP / RGPD** : activez la plateforme de consentement Ezoic dans le tableau de bord, puis désactivez la bannière maison (voir 2.e).
6. **Vérification** : ouvrez une page avec `?ez_js_debugger=1` à la fin de l'URL (ex. `https://votresite.fr/isoler-ses-combles.html?ez_js_debugger=1`) pour voir les emplacements détectés par Ezoic.
7. **Search Console** : déclarez le site dans Google Search Console et soumettez `https://votresite.fr/sitemap.xml`. Ça accélère l'indexation et rassure Ezoic sur la qualité du site.

> Les revenus dépendent du trafic et de la niche : avec un site neuf et peu de visites, attendez-vous à de petits montants au début. Publier régulièrement de nouveaux guides est le meilleur levier.

---

## 4. Mettre le site en ligne

Le site étant 100 % statique, l'hébergement est simple et souvent gratuit :

- **Netlify / Cloudflare Pages / Vercel** : créez un compte, glissez-déposez le dossier `maison-econome` (ou connectez un dépôt Git). HTTPS automatique.
- **GitHub Pages** : poussez le dossier dans un dépôt et activez Pages.
- **Hébergeur classique (OVH, Hostinger, Ionos…)** : envoyez le contenu du dossier dans `public_html` ou `www` par FTP, puis activez le certificat SSL gratuit.

Vérifiez ensuite :
- `https://votresite.fr/` s'affiche correctement,
- `https://votresite.fr/ads.txt` renvoie le bon contenu ou la redirection Ezoic,
- `https://votresite.fr/sitemap.xml` et `/robots.txt` sont accessibles,
- les liens du menu et du pied de page fonctionnent.

---

## 5. Structure du projet

```
maison-econome/
├── index.html                        Accueil
├── guides.html                       Tous les guides
├── isoler-ses-combles.html           Article
├── baisser-facture-chauffage.html    Article
├── chauffe-eau-thermodynamique.html  Article
├── double-vitrage.html               Article
├── poele-a-granules.html             Article
├── aides-renovation-energetique.html Article
├── recuperer-eau-de-pluie.html       Article
├── a-propos.html
├── contact.html
├── mentions-legales.html
├── politique-confidentialite.html
├── cookies.html
├── robots.txt
├── sitemap.xml
├── ads.txt                           À remplacer par celui d'Ezoic
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/ (favicon + illustrations SVG)
```

## 6. Ajouter un nouvel article

1. Dupliquez un article existant (par exemple `double-vitrage.html`) sous un nouveau nom.
2. Modifiez `<title>`, la meta description, l'URL canonique, Open Graph, le JSON-LD, le fil d'Ariane, le badge, le `h1`, l'image de couverture et le corps de l'article.
3. Ajoutez les `div id="ezoic-pub-ad-placeholder-101/102/103"` (déjà présents dans le modèle) et gardez l'appel `showAds(101, 102, 103)`.
4. Ajoutez une carte dans `index.html` et `guides.html`, et une ligne `<url>` dans `sitemap.xml`.
5. Ajoutez éventuellement une image dans `assets/img/`.

---

## Avertissements utiles

- Les articles donnent des **ordres de grandeur** (prix, aides, économies) qui évoluent : vérifiez les informations officielles avant publication et mettez à jour les dates.
- Les scripts Ezoic sont chargés sur toutes les pages, y compris les pages légales. Si vous préférez ne pas monétiser ces pages, retirez-y simplement les scripts et les placeholders.
- Testez la bannière cookies et le menu mobile sur ordinateur et sur téléphone après vos modifications.
