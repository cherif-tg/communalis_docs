# SCoPE : intégration

- **Équipe** : équipe 3 · Zangafigué Mathias Traoré (chef), Kouagou Rodolphe N'Kouei, Zinhou Fréjus
- **Version du contrat d'API** : v1

## Scénario P0 — S1 Assistant de tri (+ amorce S4)
> Une commerçante veut savoir quoi mettre dans son kit, comment appeler EcoBeep et comment gagner des points convertibles en WOE.

## Faits établis (synthèse projet)
Kits de collecte, EcoBeep (appel téléphonique), kits connectés de 2ᵉ génération avec capteur de remplissage et transmission radio vers une passerelle du WoeLab, points convertibles en WOE, vente aux recycleurs (STADD, Africa Global Recycling, ENPRO), plateforme en bêta.

## À obtenir
- [ ] Relevés réels de capteurs ? Sinon : simulateur étiqueté
- [ ] Règles de points et taux de conversion en WOE
- [ ] Historique agrégé de collecte par zone
- [ ] Chiffres à reconfirmer (nombre d'utilisateurs, poids d'un kit)

## Ce que Communalis fait ici
- Répond sur le tri, EcoBeep, les points, les partenaires.
- (P1) Résume l'état des kits d'une zone à partir des relevés, avec horodatage.
- (P1) Prévoit les remplissages à partir de l'historique, **évalué contre une base simple**.

## Lignes rouges
- Aucune adresse ni identité de ménage dans le corpus ou les réponses.
- Aucune prévision présentée comme fiable sans historique réel.

## Questions types (à compléter)
1. Comment fonctionne EcoBeep ?
2. Quels plastiques puis-je mettre dans mon kit ?
3. Comment gagner des points ?
4. Que devient mon plastique après la collecte ?
5. Les kits connectés préviennent-ils quand ils sont pleins ?
