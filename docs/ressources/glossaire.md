# Glossaire

| Terme | Définition |
|---|---|
| **Communalis** | Intelligence commune (« IA de milieu ») des solutions HubCity : un service local qui répond à partir des connaissances de la communauté, cite ses sources et refuse quand il ne sait pas. |
| **HubCity** | Écosystème de solutions porté par L'Africaine d'Architecture et les WoeLabs à Lomé : SysWoe, SCoPE, Kiosk Kollectif, PLUS. |
| **PLUS** | Réseau social culturel « Lomé Plus » : acteurs, lieux, événements, expositions. |
| **SysWoe** | Système d'échange local et monnaie complémentaire WOE, adossée au FCFA, payée par QR. |
| **WOE** | Monnaie locale de SysWoe. |
| **Fonte** | Principe de SysWoe : la monnaie perd de sa valeur si elle ne circule pas, pour encourager l'échange plutôt que l'épargne. |
| **SCoPE** | Collecte de déchets plastiques : kits de tri, EcoBeep, points convertibles en WOE. |
| **Kiosk Kollectif** | Prêt d'outils en libre-service depuis des conteneurs de quartier. |
| **RAG** | *Retrieval-Augmented Generation* : on cherche d'abord les passages pertinents dans un corpus, puis un modèle rédige la réponse à partir de ces seuls passages. |
| **BM25** | Méthode classique de recherche par mots-clés, pondérée par la rareté des termes. Le moteur par défaut de Communalis. |
| **Embeddings** | Représentation d'un texte par un vecteur de nombres, qui permet une recherche par le sens (ici multilingual-e5-small). |
| **SLM** | *Small Language Model* : petit modèle de langage (1 à 3 milliards de paramètres) qui tourne sur un ordinateur ordinaire. |
| **Ollama** | Logiciel libre pour faire tourner des modèles de langage en local. |
| **Quantification (4 bits)** | Compression d'un modèle pour réduire sa mémoire (≈ 2 Go pour un modèle de 3 milliards de paramètres). |
| **Seuil de pertinence** | Score minimal (0,45) sous lequel Communalis refuse de répondre plutôt que d'inventer. |
| **Recall@4** | Part des questions pour lesquelles la bonne source figure dans les 4 premiers passages retrouvés. |
| **Refus correct** | Part des questions hors corpus pour lesquelles Communalis refuse bien de répondre. |
| **Manifeste** | Registre de chaque document du corpus : provenance, licence, consentement, sensibilité, empreinte. |
| **Ligne rouge** | Ce qu'une solution interdit à Communalis (ex. conseil financier pour SysWoe), appliqué par le serveur. |
| **geo-RAG** | RAG filtré par lieu : on ne cherche que dans les fiches d'un quartier ou d'un rayon donné. |
| **MCP** | *Model Context Protocol* : protocole standard pour exposer des outils à des agents d'IA. |
| **Widget** | Icône flottante et panneau de conversation intégrables dans une solution web en une ligne. |
| **P0 / P1 / P2** | Priorités : prototypé au bootcamp / pilote juste après / moyen terme. |
| **Sous conditions (S.C.)** | Cas possible seulement si la communauté concernée le demande et en fixe les règles. |
| **Jour-personne (j-p)** | Une journée de travail d'une personne. |
| **LowHighTech** | Principe HubCity : la technologie la plus simple qui marche, la plus avancée seulement si elle est utile. |
