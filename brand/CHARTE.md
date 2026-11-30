# Charte graphique Instagram · KN Digital

Source de vérité visuelle des publications `@kndigia`. Tokens CSS : `brand/brand.css`. Contenu : `brand/calendar.json`. Génération : `node brand/build.mjs` → `brand/out/*.png` + `brand/CALENDARIO.md`.

## 1. Identité
- **Logo** : `brand/assets/kn-logo.png` (barres translucides bleu / rose / orange / vert, fond transparent). Toujours en haut à gauche, hauteur 78 px, suivi de « DIGITAL » (Oswald 700, espacé). Ne pas déformer, ne pas recolorer, ne pas mettre sur photo chargée.
- **Signature** : bande dégradé `bleu → violet → rose → orange → vert` de 14 px en haut de chaque visuel + **motif de barres translucides superposées** (écho du logo) en coin, jamais derrière un texte important.
- **Ton** : espagnol par défaut (marché Alicante), FR/EN ponctuel. Tutoiement, phrases courtes, sans jargon, pas de chiffres non sourcés.
- **Positionnement** : « Consultoría IA · Alicante », automatisation pour pymes.

## 2. Couleurs
| Rôle | Nom | Hex |
|---|---|---|
| Logo | Bleu | `#0a7cff` |
| Logo | Rose | `#f0189b` |
| Logo | Orange | `#ff8a00` |
| Logo | Vert | `#10b45a` (texte : `#0b7a3d`) |
| Accent | Violet | `#7a4dff` |
| Texte / fond sombre | Encre | `#1b1526` · Nuit `#0d0b14` |
| Fond clair | Crème | `#fff9f0` |
| Texte secondaire | Gris | `#5b5369` (sur sombre `#cbc2dc`) |

Règles : texte **encre** sur orange et crème, **blanc** sur sombre/bleu/violet/rose. Le rouge `#ef3a32` n'est réservé qu'aux alertes/tampons. Un seul mot accentué par titre.

## 3. Typographie (les mêmes que le site)
- **Titres** : Oswald 700, MAJUSCULES, interligne 0,98, 104–128 px (max 4 lignes).
- **Texte** : DM Sans 500/700/800, ≥ 30 px (lisible sur mobile).
- **Kicker / tags** : DM Sans 700, majuscules, espacement 0,14 em.

## 4. Format & mise en page
- 1080 × 1350 px (4:5), marge 72 px. Structure fixe : **en-tête** (logo + pilier) → **titre** → **sous-titre** → **éléments** → **CTA** → **pied** (`kndigital.es` + `@kndigia`).
- 4 thèmes : `photo` (voir §4 bis), `dark` (nuit + lueurs), `cream` (crème, accent coloré), `color` (aplat bleu / violet / orange / rose / vert). Alterner pour que la grille reste rythmée (jamais deux thèmes identiques d'affilée).
- 5 layouts d'éléments : `steps` (cartes numérotées), `flow` (étapes en pastilles), `bubbles` (bulles de dialogue), `checks` (puces ✓), `none`.
- Un **seul** CTA par visuel : « Reserva tu llamada gratuita → ». Pas d'offre Black Friday (terminée le 27/11/2026).

## 4 bis. « Design Foto » (thème `photo` · situations humaines, nomades digitaux)
Reprend le style de tes posts existants (« Libera tiempo productivo », « Gestiona tus redes con la IA », « Menos tareas repetitivas ») :
- Photo plein cadre 4:5, liseré **violet → rose → orange** de 10 px sur tout le pourtour, logo KN en haut à gauche (104 px), pas de tag ni de pied de page.
- Dégradé sombre en bas ; **titre Oswald 700 blanc en MAJUSCULES, 2 lignes (≈138 px)**, aligné à gauche, avec **sous-titre DM Sans blanc** (36 px) dessous. Pas de couleur sur les mots du titre.
- CTA optionnel : bouton dégradé violet→orange sous le sous-titre.
- Texte **toujours ajouté par le code**, jamais généré dans l'image (l'IA déforme les mots, comme sur « TENCIÓN AL CLIENTE »).
- Photos : IA, réalistes, golden hour, Alicante, **sans texte ni logo dans l'image**, sujet dans les 2/3 supérieurs, tiers inférieur calme. Fichiers dans `brand/photos/` (≥ 1080×1350), nommés comme le champ `photo` de `calendar.json`.
- Activer l'étiquette « Contenu IA » d'Instagram.

## 4 ter. Cibles (photos « où le prospect se reconnaît »)
Pour que les prospects se voient dans les posts, la bibliothèque `brand/segments.json` / `brand/BIBLIOTECA.md` couvre 4 secteurs, avec 4 scènes photo et des idées de texte chacun : **abogados / gestorías de inmigración**, **centros de formación y escuelas de idiomas**, **hoteles**, **inmobiliarias / reformas / seguros**. Une entrée de calendrier `{id, date, time, segment, scene}` suffit : titre, sous-titre, pilier et légende viennent du segment (idée `idea` modifiable), les champs explicites priment.

## 4 quater. Carrousels (pédagogiques)
Un carrousel **enseigne** : chaque diapositive est une mini-leçon, pas une liste d'une phrase.
- Entrée de calendrier avec `slides` : `[{title, text, example, tip}, …]` (4 à 5 leçons) + `title`/`sub` (couverture), `cta`, `endTitle`/`endSub`, `caption`.
- Structure fixe : **couverture** (promesse claire, ex. « N señales / N pasos ») → **leçons numérotées** (titre + **idée** en une ou deux phrases + carte **Ejemplo** concret + carte sombre **Cómo empezar** avec une action faisable aujourd'hui) → **Lo que te llevas** (résumé des leçons, « guarda este carrusel ») → **diapositive finale** (CTA « Reserva tu llamada gratuita »).
- Règles : un seul concept par diapositive ; exemples réalistes du secteur visé ; aucun chiffre non sourcé (les calculs d'exemple doivent être exacts) ; pas de promesse juridique. Publier les PNG de `brand/out/<id>/` dans l'ordre 01, 02, 03…

## 4 quinquies. Rotation des formats
Rotation recommandée **carrusel → texto → personalizado**, une publication tous les 2 jours (`rotation` dans `calendar.json`, résultat dans `brand/ROTACION.md`). Les carrousels servent l'engagement (enregistrements, partages) ; les posts personnalisés montrent le prospect dans la scène ; les posts texte (visuel unique) portent un message ou l'offre.

## 5. Rythme éditorial
- 1 publication **tous les 2 jours**.
- Piliers à alterner : Método · Servicio · Oferta · Diagnóstico · Ventas · Cercanía · Cierre/Temporada. Max. 2 posts « Oferta/CTA » sur 7.
- Légende : accroche + 3 lignes de valeur + CTA « link en bio » + hashtags (`#KNDigital #InteligenciaArtificial #Automatización #PYMES #Alicante …`).

## 6. Produire la suite
1. Ajouter des entrées dans `brand/calendar.json` (champs : `id, date, time, pillar, theme, color/accent, motif a|b|c, title` avec `*mot*` accentué, `sub, layout, items, cta, caption`).
2. `node brand/build.mjs`, relire les PNG dans `brand/out/`.
3. Si un titre déborde, ajouter `"size": 104` (ou moins) à l'entrée.

## 7. À valider / évolutions possibles
- Photos de personnes et vues d'Alicante (style de tes anciens posts, générées par IA) : à ajouter comme variante `photo` si tu veux les garder.
- Confirmer le handle `@kndigia` (le README du site le signale comme à vérifier).

## 7 bis. Vidéos / Reels (1080×1920)
Couvertures et cartes finales : `brand/videos.json` → `node brand/build-video.mjs` → `brand/out/videos/`. Texte dans la bande centrale (la miniature de grille est un recadrage 4:5), bas de l'image (≈ 300 px) libre pour l'interface Instagram. Version « Navidad » avec guirlande d'ampoules aux couleurs du logo, jamais en dehors de décembre. Procédure complète : `brand/VIDEOS.md`, `brand/ELEVENLABS.md`, `brand/VEO-PROMPTS.md`.
