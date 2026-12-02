# Nexovia Boutique — Kit campagne test (5 jours, 50 000 FCFA)

## Les fichiers

| Fichier | Angle | Utilisation |
|---|---|---|
| `video_A_paiement_9x16.mp4` (23 s) | Paiement | Reels, Stories, fil d'actualité Facebook et Instagram |
| `video_B_image_9x16.mp4` (21 s) | Image | Reels, Stories, fil d'actualité Facebook et Instagram |
| `affiche_1.png` (1080×1350) | Paiement | Fil d'actualité, ensemble de publicités A |
| `affiche_2.png` (1080×1350) | Image | Fil d'actualité, ensemble de publicités B |

Les vidéos ont des sous-titres intégrés et se comprennent sans le son. Elles sont aussi sonorisées : clics, frappe, son de paiement et musique de fond légère.
Toutes les vidéos montrent une **boutique de démonstration** (« Sanu Beauté », une marque fictive), ce qui est indiqué sur l'écran de fin.

## Structure dans le Gestionnaire de publicités Meta

- **Campagne** : Interactions → Messages → **WhatsApp**
- **2 ensembles de publicités**, un par angle, à 5 000 FCFA par jour chacun, du lundi 7 au vendredi 11 décembre
  - A « Paiement » : vidéo A + affiche 1
  - B « Image » : vidéo B + affiche 2
- **Ciblage** : Bamako + 15 km, 20-50 ans, aucun centre d'intérêt (c'est la créa qui fait le tri)
- **Placements** : Advantage+ (automatique)
- **Message de bienvenue WhatsApp** : « Bonjour, je veux voir la démo de la boutique »

## Textes des pubs

**A — Paiement**
> Vos clients commandent… puis annulent à la livraison ? 😤
> Avec une boutique Nexovia, ils paient en **Orange Money ou Moov Money** avant que le livreur parte.
> ✅ Boutique en ligne pro ✅ Paiement mobile intégré ✅ Commandes suivies
> 👉 Écrivez « BOUTIQUE » sur WhatsApp, on vous montre la démo.

Titre : *Faites-vous payer avant de livrer*

**B — Image**
> Vos produits sont beaux. Mais sur une photo floue avec « prix en inbox », personne ne le voit.
> Nexovia crée vos **visuels produits**, votre **boutique en ligne** et le **paiement Orange Money et Moov**.
> 👉 Écrivez « BOUTIQUE » sur WhatsApp.

Titre : *Une boutique qui donne envie d'acheter*

## Script WhatsApp (c'est toi qui réponds)

1. **Accueil**
   > Bonjour 👋 Merci pour votre message ! Deux petites questions pour voir si on peut vous aider :
   > 1. Vous vendez quoi, et où ? (Facebook, WhatsApp, boutique physique…)
   > 2. Environ combien de commandes par semaine ?
2. **Contact qualifié** (vend déjà, plus de 10 commandes par semaine) :
   > Parfait. Nos boutiques commencent à **250 000 FCFA**, et la formule avec paiement Orange Money et Moov à partir de **750 000 FCFA**, visuels produits compris. Je vous montre la démo en 15 minutes cette semaine ?
3. **Contact non qualifié** : on le remercie, on lui propose la Vitrine Commande à 250 000 FCFA ou on le garde pour plus tard.

À noter chaque jour : le nombre de conversations, de contacts qualifiés, de démos fixées et l'angle d'origine (A ou B).

## Règle de décision (samedi 12 décembre)

| Résultat | Décision |
|---|---|
| Au moins 2 démos et au moins 20 % de contacts qualifiés | On relance l'angle gagnant pendant 2 semaines |
| Des conversations mais peu de contacts qualifiés | On change de visuel ou de cible, sans augmenter le budget |
| Une conversation coûte plus de 1 000 FCFA, ou presque aucune conversation | On arrête la pub et on passe à la prospection directe |

## Paiement : CinetPay

Bon choix : l'intégration est unique pour Orange Money et Moov Money et prend moins de temps qu'une API par opérateur.
**À vérifier avant de lancer les pubs** : compte marchand ouvert, Mali activé avec Orange Money et Moov, et frais par transaction (à répercuter dans le prix ou la maintenance).
Si le compte n'est pas validé avant le 7 décembre, on lance quand même : la démo montre le parcours et on annonce un délai de mise en place honnête.

## Modifier les créas

Les sources sont dans `boutique/` : `shop.js` (boutique), `video.html` (vidéos), `poster.html` (affiches).
Pour refaire le rendu : `node render.js paiement` / `node render.js image`, puis `python3 audio.py`. Les étapes exactes sont dans l'historique de la session.
