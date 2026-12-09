# 01 — Contexte et vision

## 1. Ce qu'est Communalis

**[Source]** Communalis est une « IA de milieu » ou intelligence territoriale : une intelligence ancrée dans des lieux, des communautés et des pratiques concrètes, qui aide à organiser des communs et à coordonner des acteurs, des ressources et des savoir-faire. Elle prolonge HubCity et sa mission de communalisme digital.

Elle se distingue d'une IA généraliste sur trois points :

| IA généraliste | Communalis |
|---|---|
| Répond à toutes les questions, à partir du web | Répond sur **un territoire** : ses acteurs, ses ressources, ses règles |
| Connaissance « fossilisée » dans un modèle distant | Connaissance **vivante**, produite localement, mise à jour en continu |
| Hébergée dans un cloud étranger | **Locale** : sur des machines que la communauté contrôle |
| Un produit | Une **infrastructure** partagée par plusieurs solutions |

## 2. Les trois pistes de recherche et leur statut pour le bootcamp

| Piste | Idée | Statut dans le bootcamp |
|---|---|---|
| **SLM** — Small Language Model | Un petit modèle nourri des connaissances textuelles du territoire | **Dans le périmètre** sous forme de RAG autour d'un SLM local ; entraînement d'un modèle : hors périmètre (voir doc 07) |
| **WM / RWM** — modèle du monde réel | Percevoir le territoire par capteurs et objets connectés (IoT) | **Dans le périmètre, limité** : résumés de capteurs injectés dans les réponses (géo-RAG), prévision simple |
| **IA vivante** — Wet Computing | Calcul sur substrat biologique | **Hors périmètre** : le document la qualifie lui-même d'horizon exploratoire, « non une fonctionnalité actuelle » |

Ne pas promettre en démonstration ce que le document de cadrage exclut lui-même.

## 3. Le rôle d'« intelligence centrale »

**[Source]** Communalis ne doit pas être « un chatbot indépendant » mais une intelligence mobilisable **directement dans les services numériques** de l'écosystème, « une couche d'intelligence commune ». Il **n'a pas vocation à remplacer** les solutions : il enrichit leurs fonctionnalités.

Conséquence de conception, qui structure toute l'étude : **Communalis est un service (une API et des connecteurs), pas une application**. Chaque solution l'appelle depuis son propre écran. Une application « Communalis » autonome n'est qu'une des interfaces possibles (la maquette en montre une).

## 4. Les cinq niveaux d'intelligence visés

**[Source]** Informationnelle, conversationnelle, contextuelle, analytique, opérationnelle. Cette étude les ordonne par **maturité requise** :

| Niveau | Ce que ça demande | Faisable au bootcamp |
|---|---|---|
| Informationnelle | Corpus documenté, recherche, citations | Oui — cœur du prototype |
| Conversationnelle | Interface en langage naturel, dialogue | Oui — interface simple |
| Contextuelle | Filtre par lieu, solution, langue, rôle | Oui — filtres de métadonnées |
| Analytique | Données structurées historisées, modèles prédictifs | Partiel — selon les données réelles disponibles |
| Opérationnelle | Agir dans les plateformes (réserver, créditer…) | Non — risque élevé, à valider solution par solution |

## 5. Ce que Communalis ne doit pas devenir

Tirées des principes de HubCity et des chartes des solutions :

- Un système qui **centralise** les données des communautés dans un cloud extérieur (HubCity défend l'inverse).
- Un système **opaque** : toute réponse doit pouvoir être justifiée par une source.
- Un système qui **décide à la place** des habitants (« augmenter leur capacité collective à décider », pas décider pour eux).
- Un outil de **profilage ou de surveillance** (PLUS le refuse explicitement ; SysWoe affirme le respect des données).

## 6. Critères de réussite du bootcamp (proposés)

**[Recommandation]** Quatre expérimentations, chacune démontrant :

1. Une réponse **appuyée sur des sources locales citées**, vérifiables par l'utilisateur.
2. Un fonctionnement **hors ligne** sur la machine cible du WoeLab.
3. Un **refus honnête** quand l'information n'existe pas.
4. Une **brique réutilisable** par les autres solutions (même contrat d'API, mêmes formats de corpus).
5. Une **documentation** suffisante pour qu'un autre développeur reprenne le travail.
