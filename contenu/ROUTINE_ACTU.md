# Mise à jour quotidienne de l'actu

Consigne suivie chaque matin pour ajouter les actus du jour dans `data/news.js`.
Elle peut être modifiée librement : la mise à jour automatique relit ce fichier à chaque fois.

## Ce qu'on cherche

- **D'abord, la une d'Euronews et de l'AFP** (demande de l'auteur, 5 nov. 2026 : « regarde ce que met Euronews, faut s'inspirer d'eux ; aussi l'AFP, leurs news les plus importantes ») : avant de chercher ailleurs, faire la liste des sujets en tête chez **Euronews** (euronews.com/fr : la une « Accueil », le fil « En continu », la rubrique « Business », et « Europe » / « Monde ») et chez **l'AFP** (les dépêches les plus reprises du jour : afp.com/fr, et les articles « avec AFP » de France 24, Le Figaro, Le Point, TV5Monde, La Presse…). **Chaque grand sujet de ces deux listes doit être dans notre fil** (actu principale, brève ou Finance), sauf s'il est déjà traité ou que c'est un fait divers sans portée économique ou géopolitique. Exemple du 5 nov. 2026, sujets qu'on avait ratés : grève nationale en France (600 000 manifestants selon le gouvernement), alertes à la bombe sur 14 vols européens (un avion dérouté vers Évreux), démission du président du Paraguay Santiago Peña dans la faillite d'Ueno Bank, Poutine qui place les activités russes de Japan Tobacco sous tutelle, Rheinmetall −17 % en Bourse, Leonardo au-delà de 60 milliards d'euros de commandes, flambée des prix des produits frais en Europe, chute des valeurs technologiques liée à l'IA. Si leurs sites sont bloqués, chercher leurs titres par la recherche web (« site:euronews.com/fr », « AFP » + date) ; un article d'Euronews ou une dépêche AFP suffit comme source.
- **12 à 15 actus** du jour ou de la veille, **économie et géopolitique** (elles sont liées) (demande de l'auteur, 30 oct. 2026 : « mets-en plus, des intéressantes »). Ne pas s'arrêter à 5 ou 6 : si un sujet n'a ni source fiable ni 2 sources sérieuses, en chercher un autre plutôt que de publier moins.
- **Les grands mouvements aussi, pas seulement les sujets de niche** (demande de l'auteur, 31 oct. 2026) : chaque jour, 3 à 4 actus « larges » qui racontent ce qui secoue un pays ou une région : manifestations et révoltes (en Europe aussi), grèves, crises politiques, gouvernements qui tombent, élections, coups d'État, tensions entre grandes puissances, chocs économiques (krach, crise de la dette, flambée des prix). Même si les grands médias en parlent, on les met, en expliquant le pourquoi (causes, enjeux économiques, ce que ça change).
- **Le côté finance** (demande de l'auteur, 31 oct. 2026 ; le rideau Finance est réservé à Geonomix+, il doit donc être bien rempli) : chaque jour **5 à 6 actus `theme: "fin"`**, en plus des 12 à 15 autres. Chacune **explique le mécanisme** (bloc `deep.explainer` « Comment ça marche » : pourquoi une OPA fait monter l'action, pourquoi les taux font baisser les obligations…) et donne **un maximum d'exemples passés** dans le champ `past` (au moins 2, idéalement 3 ou 4 : krachs, OPA, faillites, chocs pétroliers, crises de change, ce que l'action ou le marché a fait ensuite). Thèmes : les entreprises et les marchés : rachats et fusions, entrées en Bourse, résultats qui surprennent, faillites, krachs ou envolées d'une action, d'une Bourse ou d'une monnaie, fonds souverains, matières premières vues côté marchés. Toujours avec le lien à la géopolitique ou à l'économie (pourquoi ça bouge).
- **L'analyse de chaque actu Finance** (demande de l'auteur, 10 déc. 2026 : « faut faire l'analyse : ce que valait l'action, TRI, VAN etc., regarde les sites de finance ») : chaque actu `theme: "fin"` a un champ `analyse` (rendu « L'analyse Geonomix » sous « Côté marchés »), comme sur Boursorama, Zonebourse ou MarketScreener : **le cours de l'action** avant et après (`cours.points`, chaque point sourcé ; un cours recalculé à partir d'une variation sourcée est dit dans `note`), l'objectif de cours d'une banque en `cours.ref` ; **les chiffres qui font le prix** (`valo` : multiple d'Ebitda payé, prime sur le cours, capitalisation, PER, prix par client ou par foyer, comparaison avec un rachat passé ; un calcul à nous est écrit « calcul Geonomix » et cite les sources de ses chiffres) ; pour un rachat ou un gros investissement, **le calcul VAN / TRI** (`calc` : prix et Ebitda de départ sourcés, réglages de départ = hypothèses Geonomix écrites dans `hyp`, 3 scénarios) ; **l'avis des analystes** (`avis` : banques, objectifs de cours, consensus, sourcés) ; **ce qui peut tout changer** (`risques`). Jamais un chiffre de mémoire ; si une donnée manque, on ne la met pas. Format en fin de fichier (« Format d'une actu »). Exemples : Verizon / Fidium, Samsung / Modexus, BMCI (actus des 5 et 9 déc. 2026).
- **Les gros chocs de Bourse vont aussi dans le fil gratuit, le jour même** (demande de l'auteur, 5 nov. 2026 : « pourquoi t'as pas parlé de la chute d'Alphabet ? C'est important, c'est ce genre d'info qu'il faut ») : quand une très grande entreprise (Alphabet, Apple, Microsoft, Nvidia, Amazon, Meta, Tesla, Aramco, TSMC, LVMH…) bouge de 5 % ou plus en une séance, ou qu'un grand indice (S&P 500, Nasdaq, CAC 40, DAX, Nikkei…) bouge de 2 % ou plus, c'est une **actu principale** visible de tous (`theme: "eco"` ou `"mix"`, pas seulement `"fin"` qui est réservé aux abonnés) : ce qui s'est passé, pourquoi, ce que ça dit de l'économie. On peut ajouter en plus une actu Finance qui détaille le mécanisme. La routine du matin regarde toujours la clôture de Wall Street de la veille au soir (Reuters, AP, CNBC, Yahoo Finance) : la chute d'Alphabet du 29 oct. 2026 (−12,6 %, sa pire séance, ~500 milliards de dollars effacés) n'a été publiée que le 1er nov., et seulement dans le rideau Finance réservé aux abonnés.
- **Le champ `markets` (« Côté marchés »)** sur toute actu, même éco ou géo, quand des entreprises cotées sont directement touchées. Exemple : un pays découvre un gisement de pétrole ou de gaz → quelles compagnies l'exploitent, ce qu'a fait leur action, ce que ça peut leur rapporter. Les variations de cours viennent d'une source (agence, média financier, jamais de mémoire) ; si on ne trouve pas la variation, on écrit seulement pourquoi l'entreprise est concernée, sans `move`. On explique, on ne conseille jamais d'acheter ou de vendre.
- **France et Europe aussi** (demande de l'auteur) : chaque jour **2 à 3 actus sur la France** (économie, budget, entreprises, énergie, diplomatie, faits marquants) et **2 à 3 sur le reste de l'Europe** (UE, voisins, Royaume-Uni, Balkans…), en plus du reste du monde.
- **Partout dans le monde**, pas seulement l'Occident : chaque jour au moins une actu en **Afrique**, une en **Asie**, une en **Amérique latine**, une au **Moyen-Orient** et une en **Europe ou Asie centrale**.
- **De nouveaux pays sur le globe** : au moins **4 actus sur des pays qui n'ont pas eu d'actu depuis 14 jours** (regarder les `geo` des actus existantes). On cherche « sous la surface du glacier » : ce dont les grands médias français parlent peu.
- **Le dimanche** : en plus, un « tour du monde » de 4 à 6 pays rarement traités (Asie centrale, Pacifique, Caraïbes, Afrique australe, Balkans…).
- **Le globe change d'un jour à l'autre** : on évite de remettre les mêmes pays que la veille, sauf fait nouveau important. Les points se placent sur la capitale ou le lieu précis (pas toujours Washington ou Pékin).

## Échelles d'importance : chaque lecteur voit d'abord ce qui le touche (demande de l'auteur, 31 oct. 2026)

L'appli classe les actus selon la zone du lecteur (deviné d'après son fuseau horaire) : **Europe, Amérique du Nord, Amérique latine, Asie, Océanie, Moyen-Orient, Afrique**. À date égale passent d'abord les actus de sa zone, puis celles qui la touchent, celles qui ont un effet mondial, celles des grandes puissances et des grands voisins ; le reste descend. Pour que ça marche :

- **Champ `zones`** : les zones que l'actu touche directement, en plus de l'endroit où elle se passe (ex. le Canada qui se rapproche de l'UE : `["Amérique du Nord", "Europe"]` ; un accord Chine-Brésil : `["Asie", "Amérique latine"]`).
- **Champ `impact: "monde"`** quand l'effet est mondial et direct sur nos économies : Ormuz, le prix du pétrole, la Fed, une guerre commerciale entre grandes puissances, un krach. À réserver à 2 ou 3 actus par jour au plus.
- **Assez d'actus pour chaque zone**, pour qu'un lecteur en Argentine, au Canada ou au Japon ait aussi ses actus en tête : chaque jour au moins **2 actus d'Amérique latine** (peso argentin, relations Argentine-Chili, Brésil, Mexique…), **2 d'Amérique du Nord** (États-Unis, Canada), **2 d'Asie** (Chine d'abord, Japon, Inde, Corée), 1 d'Océanie si possible, en plus de l'Europe, du Moyen-Orient et de l'Afrique.
- **Pour un lecteur européen**, l'ordre d'importance est : Europe (et France), puis Chine et Asie, États-Unis et Amérique du Nord, puis le reste, sauf effet direct sur nos économies (Ormuz, pétrole, gaz) qui remonte avec `impact: "monde"`.
- **Ne jamais rater les grandes actus** qui concernent l'Europe, l'Amérique du Nord ou la Chine, même si les grands médias en parlent beaucoup (ex. le Canada qui veut devenir membre associé de l'UE).
- **Afrique du Nord chaque jour** (demande de l'auteur, 1er nov. 2026 : il n'y avait plus aucun point au Maghreb ni en Égypte sur le globe) : au moins **1 actu principale ou 1 brève par jour** sur le Maroc, l'Algérie, la Tunisie, la Libye ou l'Égypte (Sahara occidental, gaz algérien, FMI et dette égyptienne, canal de Suez, migrations, élections, mouvements sociaux en Tunisie…), avec `region: "Afrique"` (ou « Moyen-Orient » pour l'Égypte si le sujet l'est) ; ne jamais laisser la zone vide plus de 2 jours.

## Les brèves : plus de pays quand on zoome (demande de l'auteur, 31 oct. 2026)

Vu de loin, le globe montre les actus principales ; quand on zoome sur une région (l'Europe par exemple), des **brèves** apparaissent en plus, avec un point plus discret. Chaque jour, en plus des actus principales, **6 à 10 brèves** (`level: 2`) :

- d'abord les **grands pays qui n'ont pas eu d'actu** depuis quelques jours : Allemagne, Espagne, Italie, Portugal, Pays-Bas, Pologne, Suisse, Japon, Corée du Sud, Inde, Brésil, Mexique, Argentine, Canada, Australie… ;
- une brève = un fait du jour ou de la veille, plus courte (150 à 250 mots) mais tout aussi précise : titre, résumé, 3 ou 4 points, 2 paragraphes `why`, `forMe`, 1 ou 2 chiffres ; **mêmes règles de sources** (au moins 2) ;
- elles passent après les actus principales dans les listes.

## À venir : les dates qui comptent (demande de l'auteur, 31 oct. 2026)

Le lecteur doit voir loin : ce qui va se passer demain, dans la semaine, dans le mois. Chaque matin, mettre à jour `data/agenda.js` :

- **Retirer** les rendez-vous passés (`check-content` les signale) et **ajouter les nouveaux** trouvés en cherchant : élections, sommets (G7, G20, UE, OTAN, BRICS, APEC, COP), réunions des banques centrales (Fed, BCE, Banque d'Angleterre, Banque du Japon, banques des pays émergents), réunions de l'OPEP+, votes de budgets et de lois, entrées en vigueur (droits de douane, sanctions, accords, nouvelles règles européennes), fins de trêve ou d'ultimatum, résultats des grandes entreprises (Nvidia, Apple, TotalEnergies, LVMH…), introductions en Bourse, publications attendues (emploi américain, inflation de la zone euro, PIB chinois) quand elles peuvent faire bouger les marchés.
- Viser **15 à 25 rendez-vous** sur les 30 prochains jours, dont **au moins 5 dans les 7 prochains jours**, mélangés entre éco, géo et finance, partout dans le monde (France et Europe compris).
- Chaque rendez-vous : `title` clair, `why` qui dit en une ou deux phrases **ce que ça peut changer** (prix, taux, emploi, rapports de force), sourcé `[n]`, un calendrier officiel (suffit seul) ou 2 sources, sinon `verify`. Si une actu du jour en parle, mettre son id dans `news`.
- Traduire `title`, `why` (et `verify`) en anglais et en espagnol comme les actus (clés `agenda.<id>.…`).

Et sur chaque actu, quand une suite est connue : le champ **`next`** (« Et après ? ») : `[{ when: "5 novembre", what: "La Banque d'Angleterre décide de son taux [3]." }]`, la prochaine étape datée (vote, sommet, échéance, décision attendue). Toujours sourcé.

## Résultats d'entreprises (Geonomix+, demande de l'auteur, 15 nov. 2026 : « les dates à venir, les bilans, les objectifs des entreprises, si c'est mieux que prévu ou moins bien »)

Rubrique payante du rideau Finance (`data/resultats.js`, page `#/resultats`). **Chaque matin** :

- **Calendrier** : tenir à jour les publications des **14 prochains jours** (8 à 15 entreprises) : les grandes valeurs mondiales (Nvidia, Apple, Microsoft, Alphabet, Amazon, Meta, Tesla, TSMC, Samsung…), françaises et européennes (LVMH, TotalEnergies, Airbus, Schneider, ASML, SAP, Nestlé…), canadiennes (banques, CN, Shopify, Cameco…) et celles dont parle l'actu. Pour chacune : date, `time` (`open` avant l'ouverture, `close` après la clôture), `period`, et dans `lines` ce qu'attendent les analystes (`exp` : chiffre d'affaires, bénéfice par action, ou l'indicateur clé du secteur) quand un consensus est publié, plus l'objectif que l'entreprise s'était fixé (`guidance` avec `dir: "attendu"`). `points` = ce qu'on va regarder.
- **Résultats publiés** : dès qu'une entreprise du calendrier a publié, compléter **le même élément** : `act` sur chaque ligne (publié), `prev` si on compare à l'an dernier, `verdict` (`mieux`, `conforme`, `moins`, `mitige` quand un chiffre bat et l'autre rate), `guidance` (`releve`, `maintenu`, `abaisse` : les objectifs de l'entreprise pour la suite, c'est souvent ce qui fait bouger l'action), `move` (réaction de l'action, toujours sourcée), `summary` en une phrase, `points` = 3 à 5 faits précis (chiffres exacts, croissance sur un an, ce qui a tiré ou pesé, ce que dit la direction). Viser **3 à 6 résultats publiés par jour** en saison de résultats.
- Garder les résultats publiés des **30 derniers jours**, retirer les plus anciens.
- **Sources : blinder** (demande de l'auteur, 15 nov. 2026 : « Boursorama, les banques, Wall Street, la Bourse internationale, il faut blinder de sources ») : **au moins 3 sources par fiche publiée, idéalement 5 à 8**, en croisant :
  - **l'officiel** : le communiqué de l'entreprise ou son dépôt à la SEC (8-K, 6-K sur sec.gov), ses relations investisseurs, l'agenda de la Bourse (Euronext, Nasdaq, NYSE, TSX) ;
  - **la presse boursière française** : Boursorama (qui reprend les dépêches Reuters, AFP et AOF), Zonebourse, ABC Bourse, Investir, Fortuneo Bourse ;
  - **la presse financière internationale** : MarketScreener, Bloomberg, BNN Bloomberg et The Globe and Mail (Canada), CNBC, Yahoo Finance, Investing.com, Nikkei Asia (Asie), Handelsblatt (Allemagne) ;
  - **les banques et les analystes** : les avis et objectifs des banques (Goldman Sachs, Morgan Stanley, JPMorgan, Bank of America, RBC, BNP Paribas, Société Générale, Wedbush, Bernstein…), tels que rapportés par ces médias, toujours attribués (« selon RBC ») ;
  - **les consensus** : LSEG, FactSet, Visible Alpha, S&P, Zacks, le consensus compilé par l'entreprise. Quand plusieurs consensus diffèrent, **les donner tous** dans les `points` (ex. TotalEnergies : 8,9 Md$ selon le groupe, 8,73 selon Visible Alpha, 8,3 selon LSEG) et mettre dans `lines` celui de la source la plus citée.
  - Reuters, le Wall Street Journal, Les Échos, MarketWatch, Barron's, BFM Bourse, Capital et Boursier.com ne s'ouvrent pas depuis la recherche web de la session : passer par Boursorama ou Zonebourse, qui reprennent leurs dépêches, et citer le média qui publie (« Boursorama (Reuters) »).
  - Ne jamais écrire un consensus ou un chiffre de mémoire. Attention aux devises (une société canadienne cotée à New York publie en dollars canadiens, le consensus américain est parfois en dollars américains) et aux exercices décalés (« T3 de l'exercice 2027 » de Nvidia = août-octobre 2026). Ces mêmes sources servent pour toutes les actus Finance.
- Quand un résultat fait une actu Finance, mettre l'id de l'actu dans les `points` n'est pas nécessaire : l'actu suffit, la fiche résultats garde les chiffres face aux attentes.
- Traduire `company` (si besoin), `sector`, `period`, `summary`, `points`, `guidance.text`, `move.text`, `move.value` et les `label` en anglais et en espagnol (clés `resultats.<id>.…`).
- `check-content` vérifie les dates, verdicts, nombres et sources, et signale une date passée sans résultat publié.

## Des actus longues et précises (demande de l'auteur, 31 oct. 2026 : « plus de mots et surtout de spécificité »)

Une actu n'est pas une dépêche de trois lignes : le lecteur doit en savoir assez pour l'expliquer à quelqu'un.

- **Longueur** : une actu principale fait **350 à 550 mots** (`summary` + `points` + `why` + `forMe`), sans compter « Pour aller plus loin » ; une brève (`level: 2`) 150 à 250 mots. `check-content` avertit sous 300 mots (120 pour une brève).
- **Spécificité, dans chaque actu** :
  - **qui** : les noms et les fonctions (« Roland Lescure, ministre de l'Économie », pas « le gouvernement ») ; le nom de l'entreprise, de l'institution, du parti ;
  - **combien** : les chiffres exacts avec leur unité et leur période, et un point de comparaison (avant, ailleurs, ce qui était attendu, le record) ;
  - **quand et où** : la date du fait, la ville, le lieu précis ;
  - **comment** : le mécanisme, l'enchaînement des causes, ce qui a déclenché le fait ;
  - **ce qu'ils disent** : une ou deux déclarations attribuées (citation courte entre guillemets, traduite, sourcée), si possible des deux camps ;
  - **le contexte** : ce qui s'est passé avant (dates), les chiffres de fond (part du PIB, population touchée, poids dans le monde) ;
  - **la suite** : `next`, l'échéance datée.
- Pas de remplissage : chaque phrase apporte un fait, un chiffre ou une explication. Mieux vaut chercher un détail précis de plus (deuxième, troisième recherche) qu'allonger avec des généralités.
- Il faut donc **plus de sources** : 3 à 5 par actu principale, dont au moins une officielle ou une agence quand elle existe.

## Dernière minute et mises à jour : 5 passages par jour (demande de l'auteur, 1er nov. 2026, élargie le 27 nov. 2026)

Une info hyper importante qui tombe dans la journée va dans le fil tout de suite, sans attendre le lendemain matin.

- Tâche planifiée « Geonomix : dernière minute », à 9 h 47, 12 h 47, 15 h 47, 18 h 47 et 21 h 47 (heure de Paris ; avant le 27 nov. 2026 : 12 h 47 et 18 h 47 seulement). Elle ne refait pas le fil : elle cherche ce qui est **majeur** depuis le dernier passage, et **met à jour les actus qui évoluent**.
- **Pourquoi c'est élargi** (l'auteur, 27 nov. 2026 : « la France est en récession, pourquoi ce n'est pas marqué sur l'appli ? Il faut vraiment mettre à jour régulièrement, dès que l'actualité change ») : l'Insee avait publié à 8 h 45 un PIB en recul (−0,2 % au 3e trimestre) et plusieurs médias parlaient de récession ; le passage de 12 h 47 n'a rien publié, car un chiffre officiel n'était pas dans la liste du « majeur ».
- **Majeur** = **grand chiffre officiel qui fait la une** pour la France, l'Union européenne, les États-Unis, la Chine ou le Canada (PIB en recul ou récession, inflation ou chômage au plus haut ou au plus bas depuis des années, note de la dette abaissée, prévision du FMI, de la BCE ou de la Banque de France qui change nettement), guerre ou attaque d'ampleur, détroit ou grande route commerciale fermée, décision surprise d'une grande banque centrale, gouvernement qui tombe ou dirigeant qui démissionne, coup d'État, résultat d'une élection nationale importante, krach ou choc de marché (indice, pétrole, monnaie) très fort, catastrophe majeure, sanction ou droits de douane qui changent la donne entre grandes puissances. Pas un fait simplement intéressant : celui-là attend la routine du matin. **S'il n'y a rien de majeur, on ne publie rien** (c'est le cas le plus courant).
- L'actu porte `breaking: "HH:MM"` (heure de Paris de la publication) : pastille rouge « Dernière minute » et point rouge sur le globe pendant environ un jour et demi, en tête du fil.
- **Sources** : une source fiable suffit (agence, Euronews, grand média, officielle), sans `verify` ; on écrit « selon Reuters… » tant que d'autres n'ont pas confirmé. Si la seule source est peu connue, version courte (au moins 150 mots) avec `verify`, complétée au passage suivant.
- Avant de publier : traductions en/es, `check-content`, `build-quiz-data`, `build-duel` ; **pas** de nouvelle lettre PDF (elle reste celle du matin).
- **Mettre à jour ce qui bouge** (à chaque passage, même s'il n'y a rien de majeur) : pour les actus des 3 derniers jours, chercher s'il y a du nouveau (chiffre révisé, décision prise, vote, réaction officielle, bilan qui change, accord signé ou rompu). Si oui, on **complète l'actu existante** au lieu d'en écrire une deuxième : un nouveau point en tête de `points`, commençant par « Mise à jour, HH h MM : » et sourcé [n] (sources ajoutées à la fin de `sources`) ; on corrige `title` et `summary` si l'essentiel a changé ; on ajoute ou change `updated: "HH:MM"` (heure de Paris) → l'appli affiche « Mis à jour à HH h MM » en doré. On retraduit les textes modifiés (en, es).
- **L'agenda aussi** : un rendez-vous passé dont le résultat est connu devient une actu (ou complète celle qui existe) ; un rendez-vous déplacé ou annulé est corrigé dans `data/agenda.js`.
- Si une actu du jour devient périmée (le fait a changé), on la corrige plutôt que d'en ajouter une deuxième.

## Des faits marquants, pas des statistiques (le plus important après la fiabilité)

Une actu, c'est **un fait nouveau qui change quelque chose** : une décision, un accord, une rupture, une crise, une élection, un conflit, un mouvement social, un choc sur les marchés. Pas seulement « le chiffre du mois est sorti ».

- **De l'actualité, pas des anecdotes** (demande de l'auteur, 31 oct. 2026) : pas de « fun fact », de curiosité ou de record insolite pour faire joli ; les anecdotes ont leur place ailleurs dans l'appli. « Varier », c'est varier les pays, les sujets et les catégories de vraies actualités, pas ajouter du léger.

- **Deux actus « chiffres » au plus par jour** : publication d'inflation, décision de taux d'une banque centrale, prévision de croissance (FMI, Banque mondiale…). Et seulement si le chiffre est vraiment frappant (record, retournement, crise) ou qu'il touche un grand pays. « L'inflation de X passe de 5,2 % à 5,6 % » ne suffit pas.
- **Au moins 6 actus « faits »**, en variant les catégories (pas deux fois la même dans la journée si possible) :
  - **diplomatie et alliances** : accords, ruptures, sommets, visites qui changent quelque chose ;
  - **conflits et sécurité**, avec leurs effets économiques (routes, prix, sanctions) ;
  - **ressources et énergie** : mines, pétrole, gaz, eau, terres rares, nationalisations, découvertes ;
  - **routes et infrastructures** : ports, canaux, chemins de fer, câbles sous-marins, oléoducs, barrages ;
  - **technologie et industrie** : puces, IA, voitures électriques, usines, rachats géants ;
  - **société et économie** : élections à enjeu économique, migrations, manifestations, alimentation, chocs climatiques.
- **Le test avant d'ajouter une actu** : « Qu'est-ce qui a changé aujourd'hui, et pourquoi c'est important ? » Si la réponse tient en « un chiffre a un peu bougé », on cherche autre chose.
- **Le titre donne envie de lire** : il dit le fait le plus frappant, sans jargon (« La Guinée exporte son premier fer de Simandou et bouscule l'Australie » plutôt que « Guinée : hausse des exportations »).
- **Une actu sur les taux, l'inflation, les droits de douane, les détroits, les puces, les sanctions ou le dollar** : mettre l'id du cours lié dans `dossiers` (l'appli affiche en haut de l'actu un lien « Le cours pour comprendre »).

## Dossiers géopolitiques à suivre

À vérifier régulièrement, et à traiter dès qu'il y a du nouveau (avec sources) :
- **Amériques** : droits de douane États-Unis–Canada et États-Unis–Mexique, révision de l'accord commercial nord-américain (ACEUM/USMCA), accord UE-Mercosur et tensions au sein du Mercosur, migrations et cartels, canal de Panama, pétrole du Guyana.
- **Europe** : guerre en Ukraine et son économie, réarmement, énergie, Balkans, Caucase.
- **Moyen-Orient** : Ormuz et l'Iran, Gaza et la Cisjordanie, Liban, Syrie, Yémen et la mer Rouge.
- **Afrique** : Sahel, Soudan, Éthiopie-Érythrée, RD Congo, dettes et matières premières.
- **Asie** : Chine et Taïwan, mer de Chine méridionale, Inde-Pakistan, Birmanie, Corée du Nord.
- Priorité aux sujets qui ont un **impact concret** : prix (énergie, alimentation), emploi, monnaies, dettes, matières premières (pétrole, gaz, uranium, cobalt, cuivre, terres rares, nickel, or…), commerce, sanctions, conflits qui touchent l'économie.
- On évite le fait divers et la politique intérieure sans enjeu économique.

## Fiabilité (le plus important)

- Chaque fait chiffré ou rapporté est suivi de `[n]`, qui renvoie à la n-ième source de la liste `sources`.
- Sources de préférence : agences (Reuters, AFP, AP), **Euronews** (l'auteur la trouve très bien, 1er nov. 2026 : à chercher en priorité, en particulier pour l'Europe et la dernière minute, euronews.com/fr), grands médias économiques, institutions (FMI, Banque mondiale, banques centrales, instituts statistiques comme l'Insee ou Eurostat).
- **Jamais de chiffre inventé ni « de mémoire »**. Si un chiffre n'est pas trouvé dans une source, on ne l'écrit pas.
- Si les sources se contredisent, on prend la plus officielle et on reste prudent dans la formulation.
- Les liens doivent être ceux des articles réellement consultés.
- **Une source fiable suffit** (choix de l'auteur, 3 nov. 2026 : « si c'est une source fiable, mets-en qu'une ») : une seule source suffit si c'est une **agence** (Reuters, AFP, AP, Bloomberg), **Euronews**, un **grand média reconnu** (BBC, Le Monde, Financial Times, Les Échos, Wall Street Journal, New York Times, The Economist, France 24, RFI, Al Jazeera, DW, El País, Nikkei…) ou une **source officielle** (gouvernement, banque centrale, Insee, Eurostat, FMI, ONU, OPEP…) ; pas de `verify` dans ce cas. Pour un média moins connu (site spécialisé, blog, agrégateur, média local peu connu), il faut une 2e source sérieuse. Deux sources restent mieux quand on les trouve (plus de détails, les deux camps).
- **Plusieurs sources de qualité par actu, de préférence** (demande de l'auteur, 29 oct. 2026) : au moins 2 sources indépendantes et sérieuses quand la première n'est pas une source fiable de la liste ci-dessus (agences, grands journaux, institutions, médias locaux reconnus), qui confirment les faits et les chiffres principaux. Un communiqué officiel compte comme une source, mais ce qu'il annonce s'écrit comme une annonce (« selon le gouvernement… »).
- **C'est notre métier de trouver les bonnes sources** (demande de l'auteur, 31 oct. 2026 : « on est un journal ») : « ⚠️ Source à vérifier » ne doit presque jamais apparaître. Avant d'écrire une actu, chercher vraiment : plusieurs recherches (en français, en anglais, dans la langue du pays), recherche web en mode « extended », site officiel (gouvernement, banque centrale, entreprise, ONU), agences (Reuters, AFP, AP) et grands médias. Une source unique peu connue ne suffit pas : on en cherche une 2e ; si on ne la trouve pas, **on ne publie pas l'actu** et on prend un autre sujet. Une source unique fiable (agence, grand média, officielle) suffit.
- **Quand les sources ne disent pas la même chose**, ce n'est pas une raison de mettre `verify` : on tranche. Pour un chiffre, on prend la source officielle ou on précise exactement ce qu'on mesure (« le contrat de décembre du Brent a clôturé à 117,64 $ » plutôt que « 112 ou 117 $ ») ; pour une date, on prend celle des agences et grands médias qui concordent ; un détail qu'une seule source donne, on le retire.
- **Une affirmation contestée** (un pays dit, l'autre dément) s'écrit comme telle (« l'Iran affirme… ; Washington dément… »), avec les deux sources : pas de `verify`.
- `verify` reste possible **au plus une fois par jour**, et seulement pour un fait majeur tout juste annoncé, que les sources officielles n'ont pas encore confirmé ; la raison est alors traduite en/es. `check-content` signale toute actu à une seule source peu connue (liste `TRUSTED`) et plus d'un `verify` par jour.
- Si aucune source sérieuse ne confirme un fait, on ne publie pas l'actu.
- **Ne jamais publier zéro actu** (31 oct. 2026 : la routine s'est arrêtée sans rien publier). Si les sites de presse ne s'ouvrent pas (réseau bloqué), **les résultats de la recherche web comptent comme sources** : titre, résumé, date et adresse de chaque article trouvé. Un résultat d'une source fiable (agence, grand média, officielle), ou deux résultats de médias sérieux différents qui disent la même chose, suffisent ; on ne garde que les faits et chiffres présents dans ces résumés, et on met `verify` quand c'est mince (une seule source, résumé flou, date incertaine). Les sujets de la veille (J-1) sont acceptés si ceux du jour manquent.

## Photos (demande de l'auteur, 5 nov. 2026 : « des images de bonne qualité comme Euronews, avec la source »)

**Relancé le 30 nov. 2026** (l'auteur, captures d'Euronews à l'appui : « de l'illustration sur la page d'accueil, des images comme sur franceinfo ou Euronews, les descriptions en dessous ») : jusque-là, aucune actu n'avait de photo. **C'est maintenant une étape obligatoire de chaque passage** : une photo sur **au moins 8 actus principales par jour**, en commençant par les 5 premières (elles forment la grille d'images de l'accueil, comme la une d'Euronews). check-content avertit s'il y en a moins de 5 dans le jour.

- Champ complet : `"image": { "src": "<adresse thumb en 1280 px>", "alt": "ce qu'on voit", "caption": "<légende comme dans la presse : qui ou quoi, où, quand>", "credit": "Photo : Auteur, licence, via Wikimedia Commons" }`. La légende s'affiche en italique sous la photo, suivie du crédit, comme « Des femmes marchent entre des tentes dans le camp d'al-Hol, en Syrie, le 18 février 2026 · Photo : … ». Exemple : `"caption": "Alberto Núñez Feijóo en meeting à Santander, en juin 2023"`. Ne jamais faire croire qu'une photo ancienne date du jour : la date de la photo est dans la légende.
- Les photos de presse d'Euronews, de franceinfo, de l'AFP, d'AP ou de Reuters restent interdites (protégées) : on garde leur **façon de faire** (une vraie photo du sujet, légende précise dessous), pas leurs images.
- Bonnes sources libres sur Commons : photos officielles sous licence ouverte (Commission et Parlement européens « CC BY 4.0 », Kremlin.ru « CC BY 4.0 », Maison-Blanche et armée américaine « domaine public », Moncloa, gouvernements…), lieux et bâtiments (sièges d'institutions, ports, usines, places), manifestations récentes.
- **Ordre de priorité (choix de l'auteur, 30 nov. 2026 : « on les met en dernier recours, automatise ça »)** : 1) une vraie photo libre de Wikimedia Commons qui montre le sujet (personne, lieu, institution, scène du même type) ; 2) **seulement si aucune ne colle**, une peinture Geonomix. On ne remplace jamais une photo pertinente par une peinture. Chacune des 8 premières actus principales du jour doit avoir l'une ou l'autre : check-content signale celles « sans image ».
- **La peinture, en dernier recours** (l'auteur aime « la variation entre photos et dessins ») : quand aucune photo libre ne colle à une des 8 premières actus (manifestation, combats, catastrophe, scène de rue, port bombardé…), dessine la scène toi-même en SVG, **en peinture, en couleurs, pas parfaite** (choix de l'auteur, 30 nov. 2026, après des essais au crayon : « couleur en mode peinture, mais pas parfait »), dans le style de `assets/dessins/2026-11-30-tirana-peinture.svg` (et surtout **`tools/dessins.py`** : la classe `Dessin` avec `blob` (aplat de peinture), `stroke` / `outline` (trait de crayon), `brush` (coup de pinceau), `skyline`, `crowd`, `person`, `smoke` et `svg()` ; exemples de scènes dans `tools/dessins-exemples-2026-11-30.py` : port bombardé la nuit, défilé syndical à Paris, usines chinoises, pétroliers à Ormuz) : 1280 × 800, fond papier crème avec un bord laissé blanc, aplats de couleur qui débordent un peu et se superposent en deux couches (filtre `feTurbulence` + `feDisplacementMap` échelle 12 + léger flou), quelques coups de pinceau visibles dans le ciel, lumière du moment (soir, nuit, jour), quelques traits de crayon foncés par-dessus pour les contours, texture de papier ; couleurs franches mais pas criardes ; silhouettes sans visages reconnaissables, les vrais repères du lieu en silhouette (monument, port, bâtiment officiel) et les éléments décrits par les sources (police, canon à eau, foule, navires, fumée…). **Jamais une copie d'une photo de presse, même redessinée** (c'est toujours protégé) : on dessine à partir des faits. Fichier `assets/dessins/<id de l'actu>.svg` (moins de 200 Ko : hachures en motifs, pas en milliers de traits ; toujours un nom nouveau, jamais un fichier remplacé sous le même nom), champ `image` : `{ "src": "assets/dessins/<id>.svg", "alt": "Dessin : …", "caption": "Dessin Geonomix : <qui ou quoi, où, quand>", "credit": "Dessin : Geonomix (illustration, pas une photo)" }`. Les sources des photos et des dessins ne s'affichent que sur la page de l'actu, sous l'image (pas sur l'accueil ni dans la mosaïque).
- Wikimedia renvoie souvent « 429 » : attendre quelques secondes et réessayer (jusqu'à 6 fois), une requête à la fois.


- **Une photo sur chaque actu principale quand on en trouve une bonne**, dans le champ `image` : `{ "src": "<le thumburl donné par l'API (thumb.wikimedia.org ou upload.wikimedia.org), largeur 1280>", "alt": "ce qu'on voit sur la photo", "credit": "Photo : Auteur, CC BY-SA 4.0, via Wikimedia Commons" }`. Elle s'affiche en grand sur la page de l'actu et sur la carte de la mosaïque (à la place de l'illustration dessinée).
- **Seulement des photos libres de Wikimedia Commons** (licences CC0, domaine public, CC BY, CC BY-SA ; jamais « NC » ni « ND ») : chercher avec l'API (`https://commons.wikimedia.org/w/api.php?action=query&list=search&srnamespace=6&srsearch=…&format=json`, puis `prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1280` pour l'adresse, l'auteur et la licence). **Jamais de photo d'Euronews, de l'AFP, de Reuters, d'AP, de Getty ou d'un autre média** : elles sont protégées et payantes, même avec la source citée. Jamais d'image générée présentée comme une vraie photo.
- **La photo doit montrer le vrai sujet** : le lieu (le détroit d'Ormuz, le siège de la BCE, le Parlement), la personne (portrait officiel), l'entreprise (siège, usine, produit) ou la scène d'un type proche (une manifestation à Paris pour une grève en France). Une photo ancienne est acceptée si elle n'est pas présentée comme celle du jour : l'`alt` dit ce qu'elle montre et quand (« Le siège de la BCE à Francfort, en 2015 »). Si rien de pertinent, pas de photo (l'illustration dessinée reste).
- **Crédit obligatoire et exact** : auteur, licence, « via Wikimedia Commons ». Largeur 1280 px (adresse « thumb »), jamais l'original de plusieurs Mo.
- Envoie un en-tête User-Agent (« GeonomixBot/1.0 (geonomixapp.github.io) ») et au plus une requête par seconde, sinon Wikimedia répond 429. Accès réseau ouvert par l'auteur le 5 nov. 2026.
- Si `commons.wikimedia.org` est quand même bloqué dans la session, ne mets pas de photo et dis-le dans le résumé.

## Format d'une actu

Copier une actu existante de `data/news.js` et remplir :

- `id` : `AAAA-MM-JJ-sujet-court`
- `date` : la date du jour (`AAAA-MM-JJ`)
- `theme` : `eco`, `geo`, `fin` (finance : entreprises, Bourse, marchés) ou `mix` (éco + géo)
- `region` : `Europe`, `Amériques`, `Moyen-Orient`, `Afrique` ou `Asie`
- `title` : titre clair, sans jargon
- `summary` : deux ou trois phrases (40 à 60 mots) qui disent qui, quoi, où, combien
- `geo` : `[{ name: "Nom complet", label: "Pays", coords: [longitude, latitude] }]` (le point sur le globe)
- `points` : 5 à 7 phrases « ce qui s'est passé », avec sources (voir « Des actus longues et précises »)
- `why` : 3 ou 4 paragraphes « pourquoi c'est important », la première phrase doit se lire seule
- `forMe` : « Et moi, dans tout ça ? », l'impact concret pour un lecteur français
- `figures` : 2 ou 3 chiffres clés avec `src`
- `dossiers` : les cours liés (ids de `data/content.js`)
- `sources` : `{ short, name, url }` (au moins 2)
- `markets` (facultatif, voir « Le côté finance ») : `{ text: "phrase sourcée (facultatif)", items: [{ name: "TotalEnergies", ticker: "TTE", move: "+3,1 %", why: "Opère le gisement avec 40 % des parts [2] ; l'action a gagné 3,1 % à Paris le jour de l'annonce [3]." }] }` ; une variation (`move`) doit être sourcée dans `why`
- `analyse` (actus `fin`, voir « L'analyse de chaque actu Finance ») : `{ intro, cours: { name, unit: "$", points: [{ d: "7 déc.", v: 48.72, src: 7 }], ref?: { label: "Objectif HSBC", v: 49, src: 9 }, note? }, valo: [{ value: "9,5 ×", label: "… [1]" }], calc?: { unit: "Md$", price: 6.5, priceLabel, base: 0.684, baseLabel, years: 10, rate: 7, growth: 2, conv: 50, exit: 9.5, text: "… [1]", hyp: ["… hypothèse Geonomix"], scenarios: [{ name, tone: "up|down", what, set: { rate, growth, conv, exit } }] }, avis: [{ who, what: "… [n]" }], risques: ["… [n]"] }` (`rate` = rendement exigé en %, `growth` = croissance de l'Ebitda en %, `conv` = part de l'Ebitda en cash en %, `exit` = multiple de revente)
  - `analyse.graph` (vraies courbes 1 mois / 6 mois / 1 an / 5 ans, avec comparaison à un indice, volatilité et pire baisse) : `[{ sym: "VZ", name: "Verizon", bench: "^GSPC", at: "2026-12-07" }, { sym: "^TNX", kind: "rate", name: "Taux de l'État américain à 10 ans", why: "pourquoi regarder ce taux (lecture Geonomix)" }]`. `sym` = symbole **Yahoo Finance** exact (Paris `.PA`, Francfort `.DE`, Copenhague `.CO`, Varsovie `.WA`, Tokyo `.T`, Séoul `.KS`, Hong Kong `.HK` ; indices `^GSPC`, `^NDX`, `^STOXX`, `^FCHI`, `^GDAXI`, `^N225`, `^KS11` ; taux `^TNX`). Les cours arrivent tout seuls : la GitHub Action « Cours de Bourse » (`tools/build-cours.mjs`, chaque soir de semaine et à chaque push qui touche le script) lit les `graph` des actus et remplit `data/cours.js`. Après avoir ajouté un symbole, lancer l'action à la main (workflow_dispatch) si possible. Ne jamais écrire `data/cours.js` à la main.
  - `analyse.pros` (« Ce qu'en disent les pros », comme sur les sites de finance) : `{ consensus?: { buy, hold, sell, text: "… [n]" }, items: [{ who: "Sam McHugh", role: "BNP Paribas Exane", stance: "achat|neutre|vente", rating?: "objectif 45 $", what: "… [n]", record? }], lecture: "Comment les lire : … [n]" }`. Être large et subtil : les plus confiants **et** les plus prudents (banques, analystes nommés, gérants, presse financière, le marché lui-même), toujours sourcés ; une note `rating` seulement si la source la donne ; dans `lecture`, ce qui départage (l'arbitrage de fusion, la cause d'un incident, un objectif de cours n'est pas une prévision…). Jamais de consensus d'un agrégateur non daté.
- `past` (obligatoire pour une actu `fin`, facultatif ailleurs) : `{ title: "phrase d'introduction (facultatif)", items: [{ when: "2008", what: "Le précédent, daté et chiffré [4].", lesson: "Ce qu'il a donné pour les marchés ou les investisseurs [5]." }] }` ; chaque `what` est sourcé (les chiffres historiques aussi, jamais de mémoire)
- `level: 2` (facultatif) : brève, visible sur le globe seulement quand on zoome (voir « Les brèves »)
- `zones` (facultatif) : zones touchées en plus du lieu (« Europe », « Amérique du Nord », « Amérique latine », « Asie », « Océanie », « Moyen-Orient », « Afrique ») ; `impact: "monde"` (facultatif) si l'effet est mondial et direct
- `next` (facultatif) : `[{ when, what }]`, la prochaine étape datée et sourcée
- `verify` (facultatif) : la raison si la source est unique ou fragile (voir « Fiabilité »)

Les nouvelles actus se placent **en haut** du tableau. Le globe de l'accueil affiche les actus de la date la plus récente.

## Ton

- Tutoiement, phrases courtes, aucun mot technique sans explication.
- Neutre et factuel sur les sujets politiques : on explique, on ne prend pas parti.

## Rubrique Conflits (`data/conflits.js`)

- **Chaque début de mois** (du 1er au 7) : mettre à jour le baromètre avec la dernière édition de CrisisWatch (International Crisis Group) : le mois, le nombre de situations qui s'aggravent, qui s'améliorent et d'alertes, une phrase sourcée par pays, et les couleurs de la carte (`map.countries`).
- **Une fois par an**, quand les nouvelles données sortent : SIPRI ventes d'armes (mars) et dépenses militaires (avril), UCDP (juin), indice et liste à surveiller d'ACLED (décembre). Mettre à jour les chiffres, les graphiques et le tableau de bord (`latest` dans `data/indicators.js`).
- Mêmes règles de fiabilité : chaque chiffre avec sa source, rien de mémoire.

## Avant de publier

1. `node tools/check-content.mjs` doit afficher « Contenu OK ».
2. `node tools/build-lettre.mjs` fabrique la lettre du matin en PDF (`lettres/AAAA-MM-JJ.pdf`) et met à jour `data/lettres.js`. Vérifier qu'elle tient sur une page.
3. Si un chiffre de l'onglet Chiffres (`data/indicators.js`) a été publié officiellement depuis (inflation, chômage), le mettre à jour avec sa date et sa source.
4. On garde les actus des 14 derniers jours ; les plus anciennes peuvent être retirées.
5. `node tools/build-quiz-data.mjs` puis `node tools/build-duel.mjs` : les quiz du Duel (« Les pays de l'actu », classements tirés des Chiffres) suivent les actus du jour.
6. La lettre (demande de l'auteur, 31 oct. 2026) est sobre : 7 actus principales seulement (ni brèves ni Finance), effet mondial puis France et Europe d'abord ; l'ordre des actus dans `data/news.js` compte, mettre les plus importantes en premier.

## Traductions

L'appli s'affiche dans la langue du téléphone (français, anglais, espagnol, allemand, italien, portugais). Les actus sont traduites en **anglais et en espagnol** :

1. `node tools/i18n-build.mjs --missing=en > /tmp/a-traduire.json` liste les textes pas encore traduits (en général, les actus du jour).
2. Traduire chaque valeur (mêmes clés, mêmes [n], ton neutre, « you » / « tú », nombres au format de la langue) et enregistrer le résultat dans `contenu/traductions/en/contenu-AAAA-MM-JJ.json` ; idem pour `es`.
3. `node tools/i18n-build.mjs` régénère `data/i18n/*.js` (les traductions des actus retirées sont écartées automatiquement).
4. Les textes de l'interface sont dans `contenu/traductions/<langue>/ui.json` : en cas de nouveau bouton ou titre, ajouter sa traduction.

Une actu non traduite s'affiche en français : ce n'est pas bloquant, mais `check-content` le signale.

**Les cours et articles aussi** (2 nov. 2026) : la liste `--missing` contient aussi les cours (`dossiers.*`), articles (`culture.*`) et mots du lexique (`glossary.*`) ajoutés à la main dans la journée. Les traduire aussi, chaque matin, en plus des actus : au moins 150 textes par jour s'il en reste beaucoup (commencer par les plus récents), dans `contenu/traductions/<langue>/contenu-AAAA-MM-JJ-cours.json`, jusqu'à ce que `check-content` n'affiche plus « À traduire ».

## Publier l'aperçu

Aperçu privé de l'appli : https://claude.ai/artifact/UxRba3w8oMS1KWe774hciT

1. `python3 tools/build-preview.py` prépare le dossier `.preview/`.
2. Republier ce dossier sur la même adresse (outil Artifact, `url` ci-dessus, `root` = `.preview`, page = `.preview/index.html`, et tous les autres fichiers du dossier dans `files`).
