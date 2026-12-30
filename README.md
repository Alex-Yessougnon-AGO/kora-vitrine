# KORA — Site vitrine d'un électricien professionnel au Bénin

**Version 1.0 — 30 décembre 2026**
HTML5 · CSS3 · JavaScript Vanilla · aucune dépendance · aucun backend

KORA est une vitrine professionnelle et un canal d'acquisition simple pour un électricien indépendant au Bénin. Le site présente les prestations, la méthode, les visuels, les zones d'intervention et prépare des demandes de devis envoyées par WhatsApp.

> **À lire avant toute mise en ligne.** Le site est complet et fonctionnel, mais les informations réelles du professionnel n'ont pas été fournies. Les champs concernés sont donc affichés **« À compléter »** et le numéro WhatsApp est vide. Aucun numéro, nom, chiffre d'activité, témoignage, diplôme, zone couverte ou garantie n'a été inventé. Voir la **checklist de mise en ligne** plus bas.

---

## 1. Ce qui est livré

- 6 pages publiques : accueil, services, à propos, réalisations, zones d'intervention, contact.
- 7 pages légales et conformité : mentions légales, confidentialité, cookies, CGU, CGV, réclamations, déclaration d'accessibilité.
- Galerie filtrable avec visionneuse accessible au clavier.
- FAQ en accordéon accessible.
- Formulaire de demande de devis avec validation côté client, qui **prépare un message WhatsApp** sans enregistrer ni envoyer de données.
- Bouton WhatsApp flottant, présent sur toutes les pages.
- Design system documenté (`DESIGN.md`, `css/tokens.css`), polices locales, logo et favicon SVG.
- `robots.txt`, `sitemap.xml`, balises Open Graph, données structurées `Electrician`.
- Documentation de personnalisation et de déploiement (ce fichier).

### Périmètre volontairement exclu

Pas d'application mobile, d'espace client, d'admin, de paiement en ligne, de réservation automatique, de géolocalisation, de facturation, d'IA, de marketplace, ni de mesure d'audience.

---

## 2. Arborescence

```text
kora-electricite/
├── index.html
├── services.html
├── apropos.html
├── realisations.html
├── zones-intervention.html
├── contact.html
├── legal/
│   ├── mentions-legales.html
│   ├── confidentialite.html
│   ├── cookies.html
│   ├── cgu.html
│   ├── cgv.html
│   ├── reclamations.html
│   └── accessibilite.html
├── assets/
│   ├── fonts/            7 fichiers WOFF2 (Newsreader, IBM Plex Sans, IBM Plex Mono)
│   ├── images/           WebP 720/1200 (hero 560/880) + repli JPEG + og-kora.jpg
│   ├── logo/             kora-mark.svg, kora-logo.svg, favicon.svg
│   └── icons/            (réservé — les icônes sont inline dans le HTML)
├── css/
│   ├── reset.css
│   ├── tokens.css
│   ├── global.css
│   ├── layout.css
│   ├── components.css
│   ├── responsive.css
│   └── pages/            home, services, about, gallery, zones, contact, legal
├── js/
│   ├── config.js         ← coordonnées centralisées
│   ├── whatsapp.js
│   ├── navigation.js
│   ├── faq.js
│   ├── gallery.js
│   ├── form.js
│   └── main.js
├── robots.txt
├── sitemap.xml
├── DESIGN.md
└── README.md
```

Le dossier `assets/icons/` est vide : les icônes sont de petits SVG inline, sans requête supplémentaire.

---

## 3. Lancer le site en local

Aucune installation n'est nécessaire. Ouvrez `index.html` dans un navigateur, ou servez le dossier avec un petit serveur local (recommandé pour tester les chemins et WhatsApp) :

```bash
cd kora-electricite
python3 -m http.server 3000
# puis http://localhost:3000
```

Sur Windows, `py -m http.server 3000` fonctionne aussi. N'importe quel serveur statique convient (Live Server, `npx serve`, etc.).

---

## 4. Configurer les coordonnées (essentiel)

Tout se règle dans **`js/config.js`** :

```js
window.KORA_CONFIG = {
  brandName: "KORA",
  whatsappNumber: "",   // chiffres uniquement, format international sans « + »
  whatsappDisplay: "",  // ex. "+229 01 XX XX XX XX"
  phone: "",            // ex. "+229 01 XX XX XX XX"
  phoneDisplay: "",
  email: "",            // ex. "contact@votre-domaine.bj"
  address: "",
  hours: "",
  placeholderText: "À compléter",
  siteUrl: "https://kora-electricite.example"
};
```

**WhatsApp.** Saisissez le numéro professionnel réel dans `whatsappNumber`, sans `+`, sans espace, sans tiret, avec l'indicatif pays. Exemple de format : `22901XXXXXXXX` (adaptez-le à votre numéro réel). Renseignez aussi `whatsappDisplay` pour l'affichage lisible. Dès que `whatsappNumber` est valide (8 à 15 chiffres), tous les boutons `data-whatsapp` deviennent de vrais liens `https://wa.me/<numéro>?text=<message encodé>`, ouverts dans un nouvel onglet. Le message prérempli contient :

```text
Bonjour, je viens de consulter votre site KORA.

Je souhaite obtenir des renseignements concernant vos prestations.
Type de besoin : [prestation]
Commune : [commune]
Description : [besoin]

Pouvez-vous me renseigner sur les modalités d'intervention et le devis ?

Merci.
```

Le formulaire ajoute le nom et le téléphone du demandeur. **Tant que le numéro est vide, aucun lien factice n'est ouvert** : un message explique que le numéro n'est pas encore renseigné. C'est volontaire pour ne jamais diriger un visiteur vers un numéro inventé.

**Autres coordonnées.** `phone`, `email`, `address` et `hours` remplissent automatiquement le pied de page et la page Contact, à la place de « À compléter ». `phone` et `email` deviennent aussi des liens `tel:` et `mailto:`. Les valeurs légales (nom, statut, IFU, RCCM, adresse, hébergeur) ne sont pas dans `config.js` : elles sont à modifier directement dans `legal/mentions-legales.html`, `legal/confidentialite.html`, `legal/cgv.html`, `legal/reclamations.html` et `legal/accessibilite.html`, où elles apparaissent en surbrillance.

---

## 5. Modifier les contenus

| Contenu | Fichier(s) |
|---|---|
| Coordonnées, WhatsApp, horaires | `js/config.js` (puis, si besoin, textes dans `contact.html` et le pied de page des pages) |
| Titre d'accueil, sections, FAQ, chiffres clés | `index.html` |
| Prestations, listes « Travaux concernés » / « Ce que vous y gagnez » | `services.html` |
| Présentation, parcours, qualifications, engagements | `apropos.html` |
| Galerie, filtres, légendes, visionneuse | `realisations.html` |
| Communes, quartiers, conditions de déplacement | `zones-intervention.html` |
| Formulaire, champs, options des listes | `contact.html` et `js/form.js` |
| Pages légales | `legal/*.html` |
| Menu, pied de page, bouton WhatsApp | répétés dans chaque page HTML (même structure) |

Le site est 100 % statique : chaque page est un fichier HTML autonome. Il n'y a pas de CMS ni d'étape de build obligatoire.

### Ajouter ou retirer une prestation

1. Dans `services.html`, dupliquez ou supprimez un bloc `<article class="service-detail" id="...">` et son entrée dans la navigation `.service-rail`.
2. Mettez à jour la liste du pied de page (`<div class="site-footer__col">` → « Prestations ») et l'accueil (`index.html`, section `.home-services`).
3. Mettez à jour les listes `<select>` de `contact.html` (prestation) et `js/form.js` si les noms changent.
4. **N'affichez jamais une prestation que le professionnel ne maîtrise pas.** Les installations solaires, groupes électrogènes et climatisation sont volontairement exclus du catalogue actuel.

---

## 6. Remplacer les visuels

Les neuf visuels présents dans `assets/images/` sont des **illustrations générées par IA**, utilisées comme placeholders visuels. Ils sont marqués « Illustration » ou « Visuels indicatifs » dans l'interface et la galerie précise qu'ils ne représentent aucun chantier KORA. **Avant la mise en ligne publique, remplacez-les par des photographies authentiques de chantiers**, avec l'accord écrit des clients pour les intérieurs et les domiciles.

Pour chaque photo réelle :

1. Recadrez en 3:2 (portrait 3:4 pour le hero), exportez en WebP qualité ~80 à deux largeurs : `720 px` et `1200 px` (hero : `560` et `880`).
2. Remplacez les fichiers dans `assets/images/` en conservant les noms (`panel`, `conduits`, `lighting`, `outdoor`, `diagnostic`, `renovation`, `grounding`, `workshop`, `hero`), ou adaptez les attributs `src`, `srcset`, `data-full`, `data-full-srcset` dans les pages.
3. Mettez à jour les textes alternatifs (`alt`) pour décrire la photo réelle.
4. Retirez les mentions « Illustration » / « Visuel indicatif » et les encadrés « Galerie de démonstration » dans `index.html`, `realisations.html`, `services.html` et `apropos.html`.
5. Remplacez `assets/images/og-kora.jpg` (1200 × 630) par une image de partage à votre image.

Noms actuels des fichiers : `hero-880.webp/jpg`, `hero-560.webp`, `panel-1200/720.webp`, `panel-1200.jpg`, etc.

---

## 7. Formulaire et WhatsApp : ce qui se passe réellement

- Le formulaire **n'envoie rien** à un serveur et **n'enregistre rien** : ni cookie, ni `localStorage`, ni base de données.
- Il valide le nom, le téléphone, la commune, la prestation et la description, puis construit un message et ouvre `https://wa.me/...` dans un nouvel onglet.
- La photo sélectionnée **n'est pas jointe automatiquement** (WhatsApp Click to Chat ne le permet pas sans API payante). Le site l'indique et invite à l'envoyer dans la conversation.
- Si le numéro WhatsApp n'est pas configuré, le formulaire affiche une erreur claire et n'ouvre rien.
- Le message n'est transmis que lorsque le visiteur appuie sur « Envoyer » dans WhatsApp.

---

## 8. Design system et accessibilité

Le détail est dans **`DESIGN.md`** : palette officielle, typographies locales, grille, composants, mouvement, ton.

Points clés :

- Palette : Deep Graphite `#202A27`, Warm Limestone `#F3F0E8`, Burnt Copper `#A65F43`, Muted Brass `#D5AC50`, Sage Industrial `#66756A`, Stone `#DDD8CC`.
- Polices : **Newsreader** (titres), **IBM Plex Sans** (texte et interface), **IBM Plex Mono** (annotations), toutes hébergées dans `assets/fonts/`.
- Mobile-first à partir de 320 px, sans débordement horizontal.
- HTML sémantique, lien d'évitement, focus visible, navigation clavier, `aria-*`, labels, textes alternatifs, `prefers-reduced-motion`, FAQ et visionneuse accessibles.
- Aucun script d'analyse, aucune police distante, aucun cookie non essentiel.

---

## 9. SEO et domaine

Le domaine `https://kora-electricite.example` est un **placeholder** (domaine réservé `.example`). Avant mise en ligne, remplacez-le partout par votre domaine réel :

- balises `<link rel="canonical">`, `og:url`, `og:image` dans les 13 pages ;
- JSON-LD de `index.html` (`url`, `image`) ;
- `robots.txt` et `sitemap.xml` ;
- `siteUrl` dans `js/config.js` (non utilisé pour l'instant, prévu pour vos évolutions).

Vérifiez ensuite que le domaine répond en HTTPS, que `sitemap.xml` est accessible, puis déclarez-le dans Google Search Console si vous le souhaitez. Les données structurées `Electrician` ne contiennent que des informations confirmées : ni téléphone, ni adresse, ni note, ni prix.

---

## 10. Déploiement

Le site est prêt à être hébergé sur n'importe quel hébergement statique HTTPS.

### Option A — Netlify Drop (le plus simple)

1. Glissez le dossier complet (sans `qa/`, `_build/`, `assets/images/raw/`) sur [app.netlify.com/drop](https://app.netlify.com/drop).
2. Le site est en ligne en HTTPS. Ajoutez votre domaine dans **Domain settings** si besoin.
3. Aucune commande de build : laisser vide, dossier de publication = racine.

### Option B — Cloudflare Pages

1. Poussez le dépôt sur GitHub (c'est déjà le cas si vous lisez ceci depuis le dépôt).
2. Dans Cloudflare Pages, connectez le dépôt, framework = « None », commande de build vide, répertoire de sortie = `/`.
3. Activez HTTPS et le domaine personnalisé.

### Option C — GitHub Pages

1. Dans le dépôt GitHub : **Settings → Pages → Build and deployment**.
2. Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
3. Le site est publié sur `https://<utilisateur>.github.io/kora-electricite/`. **Attention :** les chemins actuels sont relatifs à la racine du site. Pour un sous-dossier GitHub Pages, vérifiez les liens et le canonique, ou utilisez plutôt un domaine personnalisé à la racine.

### Option D — Hébergement classique (cPanel, OVH, Infomaniak, etc.)

1. Envoyez le contenu du dossier à la racine de `public_html` par FTP/SFTP ou gestionnaire de fichiers.
2. Vérifiez le certificat SSL (Let's Encrypt) et forcez la redirection HTTPS.
3. Renseignez le nom de l'hébergeur et ses coordonnées dans `legal/mentions-legales.html`.

Aucun `.htaccess` n'est fourni : les URL sont de vrais fichiers `.html` avec extensions, compatibles avec tous les serveurs. Pour des URL sans `.html`, ajoutez une règle de réécriture adaptée à votre serveur.

---

## 11. Checklist de mise en ligne

- [ ] Renseigner le **numéro WhatsApp réel** dans `js/config.js` (`whatsappNumber` + `whatsappDisplay`).
- [ ] Renseigner téléphone, e-mail, adresse et horaires dans `js/config.js`.
- [ ] Tester un clic WhatsApp sur Android et sur ordinateur : le bon numéro s'ouvre, le message est prérempli et encodé.
- [ ] Remplacer les neuf visuels de démonstration par des photos réelles autorisées, puis retirer les mentions « Illustration ».
- [ ] Remplacer l'image de partage `assets/images/og-kora.jpg` si nécessaire.
- [ ] Compléter **toutes** les mentions « À compléter » : identité, statut, IFU, RCCM, adresse, hébergeur, responsable de publication, responsable de traitement.
- [ ] Confirmer le catalogue de prestations et retirer celles qui ne sont pas réellement réalisées.
- [ ] Confirmer les communes et quartiers couverts ; remplacer « Couverture à confirmer » par le statut réel.
- [ ] Valider les durées de conservation, les délais de réclamation, les coordonnées de réclamation et l'adresse e-mail d'accessibilité.
- [ ] Faire relire les pages légales (mentions, confidentialité, CGU, CGV) par un conseil compétent ; vérifier les formalités APDP applicables. La CGV est explicitement **non applicable en l'état** tant qu'aucune vente n'est conclue en ligne.
- [ ] Remplacer `https://kora-electricite.example` par le domaine réel dans les pages, `robots.txt`, `sitemap.xml`.
- [ ] Ajouter éventuellement de vrais témoignages clients avec leur accord dans `index.html` (section « Témoignages ») ; ne jamais inventer d'avis.
- [ ] Ajouter les chiffres d'activité vérifiés (années d'expérience, chantiers, zones) dans la section « Repères » et « À propos ».
- [ ] Activer HTTPS, tester sur Android et ordinateur, vérifier `robots.txt` et `sitemap.xml`.
- [ ] Mettre à jour la date « Dernière mise à jour » des pages légales.

---

## 12. Tests effectués et limites

Contrôles réalisés pendant le développement (Chromium, via Playwright) :

- Rendu contrôlé de toutes les pages en desktop 1440 px et en mobile 390 px ; absence de débordement horizontal à 320 px.
- Vérification des 13 pages : liens internes, ancres et fichiers référencés (0 lien cassé, 0 identifiant dupliqué).
- FAQ : ouverture/fermeture, une seule réponse ouverte à la fois.
- Galerie : filtres, compteur, visionneuse, flèches clavier, fermeture Échap, retour du focus.
- Menu mobile : ouverture, focus sur le premier lien, piège à focus, fermeture Échap, retour du focus.
- Formulaire : champs vides, téléphone invalide, message d'erreur si WhatsApp n'est pas configuré ; construction du message vérifiée.
- Accessibilité automatisée : axe-core (WCAG 2.1 A/AA + best practices), aucun résultat sur les 13 pages en desktop et sur les pages clés en mobile. Cela ne remplace pas un audit manuel ni des tests avec lecteur d'écran.
- Aucune erreur JavaScript dans la console lors des parcours testés.

**Non testé / limites :**

- L'ouverture réelle de WhatsApp avec un numéro professionnel : impossible sans le vrai numéro. Le générateur d'URL a été vérifié séparément.
- Lighthouse, Safari, Firefox, anciens Android et lecteurs d'écran réels : non exécutés.
- Les visuels sont des illustrations de démonstration, pas des photos de chantiers.
- Les pages légales sont des modèles rédigés avec des placeholders : elles ne constituent pas un avis juridique.

---

## 13. Crédits et licences

- Typographies : Newsreader, IBM Plex Sans, IBM Plex Mono — licences SIL Open Font License, fichiers hébergés localement (source initiale : Google Fonts).
- Logo, favicon, mise en page, code : réalisés pour KORA.
- Visuels : illustrations générées par IA, à remplacer avant mise en ligne publique.
- Aucune bibliothèque JavaScript, aucun framework CSS, aucun traceur.

Pour toute question technique : se référer à ce README et à `DESIGN.md`.
