# Identité visuelle de Communalis

**Source.** L'identité reprend celle du document « Synthèse Communalis » et de l'affiche du Bootcamp (LAA / HubCity / WoeLab) : jaune, noir, rouge de l'affiche, titres de section magenta, et les polices du document. Les couleurs sont raffinées pour l'écran (voir Couleurs). À faire valider par la coordination du bootcamp.

**Intention.** Une interface d'affiche et de programme imprimé, pas un assistant générique. Pas d'emoji, pas de dégradé, pas de cartes arrondies flottantes : des filets noirs, des angles droits, de grands titres, et une trace visible de la façon dont chaque réponse est trouvée.

## Symbole

Le **« C » ouvert** de l'affiche du bootcamp (même famille que l'anneau de L'Africaine d'Architecture), avec **un point au centre** : le milieu, ce que les solutions ont en commun.

<div class="logo-show">
  <figure><img src="./logo-communalis-symbole.svg" alt="Symbole Communalis">symbole</figure>
  <figure><img src="./logo-communalis.svg" alt="Symbole sur carré jaune">favicon</figure>
  <figure><img src="./logo-communalis-lockup.svg" alt="Symbole et nom">lockup</figure>
  <figure><img src="./logo-communalis-affiche.svg" alt="Logotype affiche">logotype affiche</figure>
</div>

| Fichier | Usage |
|---|---|
| `logo-communalis.svg` | Symbole sur carré jaune Communalis : favicon, avatar, icône d'application |
| `logo-communalis-symbole.svg` | Symbole seul, une couleur (`currentColor`) : icône flottante, impression, tampon |
| `logo-communalis-lockup.svg` | Symbole + COMMUNALIS (Poiret One) + « Intelligence territoriale · HubCity » |
| `logo-communalis-affiche.svg` | Logotype d'affiche : le symbole remplace le C de COMMUNALIS (Anton) |

**Géométrie** (viewBox 64) : anneau de rayon 22 et d'épaisseur 9, ouverture de 50° en haut à droite (de −70° à −20°), coupes franches ; point central de rayon 6.

**Règles**
- Encre sur jaune, sable ou crème ; ou jaune sur encre. Jamais de jaune sur blanc.
- Ne pas combler l'ouverture, ne pas arrondir les extrémités, ne pas déformer.
- Taille minimale : 16 px (favicon), 24 px dans une interface.
- Marge de protection : le rayon du point central, tout autour.
- Les textes des SVG lockup et affiche sont vivants : les convertir en tracés avant impression.

## Couleurs

Le jaune vif du document (#FFEB3D) est très lumineux et légèrement acide à l'écran. Il est **raffiné** en un jaune plus chaud et **réservé aux accents** ; les grandes surfaces passent en sable et crème, ce qui garde l'esprit du document sans fatiguer l'œil.

<div class="swatches">
  <div style="background:#F3E9C6;color:#15140F">Sable doré<br>#F3E9C6</div>
  <div style="background:#FBF6E6;color:#15140F">Crème<br>#FBF6E6</div>
  <div style="background:#F2CC2F;color:#15140F">Jaune<br>#F2CC2F</div>
  <div style="background:#F8E39A;color:#15140F">Jaune pâle<br>#F8E39A</div>
  <div style="background:#15140F;color:#F2CC2F">Encre<br>#15140F</div>
  <div style="background:#B3261E;color:#FFFCF3">Rouge brique<br>#B3261E</div>
  <div style="background:#9E1F7A;color:#FFFCF3">Prune<br>#9E1F7A</div>
</div>

| Nom | Valeur | Rôle |
|---|---|---|
| Sable doré | `#F3E9C6` | Fond de page |
| Crème | `#FBF6E6` | Surfaces de lecture : dialogue, panneau du widget |
| Papier | `#FFFCF3` | Fichiers et artefacts produits |
| Jaune Communalis | `#F2CC2F` | Accent : icône flottante, sélection, symbole sur fond encre |
| Jaune pâle | `#F8E39A` | Trace de recherche, surlignage |
| Encre | `#15140F` | Texte, filets, symbole, rail de navigation (noir chaud) |
| Rouge brique | `#B3261E` | Appels de note, refus (tampon), écriture à confirmer |
| Prune | `#9E1F7A` | État « en cours » de l'agent, une seule occurrence à l'écran |
| Gris chaud | `#8B8576` / `#5C5647` | Métadonnées (sur fond sombre / sur fond clair) |

**Dosage** : environ 70 % sable et crème, 20 % encre, 10 % jaune ; rouge et prune ponctuels.

Contrastes : encre sur crème ≈ 17:1 ; jaune sur encre ≈ 11:1 ; rouge brique sur crème ≈ 6:1 (AA). Le jaune n'est jamais utilisé pour du texte sur fond clair.

Valeurs d'origine du document, pour mémoire : jaune `#FFEB3D`, jaune affiche `#FED400`, rouge `#C21D1B`, magenta `#E600E6`.

**Texture** : un grain très léger (6 %, mode multiplication) donne à l'écran un aspect imprimé. Il peut être retiré sans rien casser.

## Typographie

| Police | Rôle | Origine |
|---|---|---|
| **Poiret One** | Marque, grands titres | Titre COMMUNALIS du document |
| **Anton** (italique synthétique) | Questions, titres d'affiche | Capitales condensées de l'affiche |
| **Syne Mono** | Trace de recherche, métadonnées, navigation | Programme du bootcamp |
| **Ubuntu** | Texte des réponses | Corps du document |

Les fichiers sont embarqués dans `docs/public/fonts/` (licences OFL et UFL incluses) avec `fonts.css` : l'interface fonctionne hors ligne (ADR 0002).

## Composants signature

- **La trace** : avant chaque réponse, un encart jaune pâle à filet jaune affiche en monospace ce que fait le moteur (recherche, nombre de passages, pertinence au regard du seuil). L'honnêteté devient un élément visuel.
- **Les notes** : les sources sont présentées comme des notes de bas de page numérotées en rouge, avec pertinence, licence et consentement.
- **Le tampon** : un refus est un tampon rouge légèrement incliné (« Sans source fiable », « Hors limites »), pas une alerte d'erreur.
- **La liste de questions** : filets noirs, numérotation, balayage noir au survol.
- **L'icône flottante** : disque jaune Communalis cerné d'encre, symbole qui tourne très lentement, halo discret.

## Mouvement

| Moment | Mouvement | Durée |
|---|---|---|
| Service au repos | Rotation lente du symbole | 14 s, boucle |
| Attention | Halo autour de l'icône | 3,2 s, boucle discrète |
| Survol d'une ligne | Balayage noir de gauche à droite | 400 ms |
| Ouverture du panneau | Découpe circulaire depuis l'icône | 500 ms |
| Trace | Lignes tapées l'une après l'autre, curseur bloc | ~260 ms par ligne |
| Refus | Tampon qui frappe | 450 ms |
| Bandeau | Défilement continu des noms des solutions | 70 s |

Toujours : un mouvement = une information ; coupes franches (`cubic-bezier(.7,0,.2,1)`), aucun rebond gadget ; tout est coupé si l'utilisateur réduit les animations.

## Ton

Vouvoiement (à confirmer). Phrases courtes et factuelles. « Je n'ai pas de source fiable » plutôt qu'une réponse inventée. Communalis est un outil commun : pas de prénom, pas de personnage, pas d'enthousiasme forcé.

## À ne pas faire

Emojis, étincelles, robots, cerveaux ; dégradés et ombres floues ; cartes arrondies flottantes ; réponse sans source ; jaune en grand fond de lecture ou sur blanc ; modifier le symbole.
