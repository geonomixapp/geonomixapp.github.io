// Fil d'actu quotidien.
// Une entrée = un événement du jour, expliqué simplement. Les plus récentes en premier.
//
// Sources : chaque fait chiffré ou rapporté est suivi de [n], qui renvoie à la n-ième
// source de la liste `sources` (en partant de 1). L'appli affiche « (Nom court) » dans
// le texte, avec un lien, et la liste complète en bas de page.
//
// `visuals` : cartes ("map") et graphiques ("chart") interactifs, voir viz.js.
// `verify` (facultatif) : actu qui n'a qu'une source, ou une source fragile : la raison, affichée sous le titre
//         avec « Source à vérifier » (badge ⚠️ dans les listes).
// `image` (facultatif) : { src, alt, credit } pour une photo en tête d'article.
// `geo` : lieux [longitude, latitude] où l'actu apparaît sur le globe de l'accueil ;
//         `label` (facultatif) = nom court affiché sur le globe, `name` = nom complet dans la fiche.
// `routes` (facultatif) : arcs tracés sur le globe depuis le premier lieu.
// `region` (facultatif) : Afrique, Asie, Europe, Amériques, Moyen-Orient (filtre de la page Actu).

window.GEOCO = window.GEOCO || {};
window.GEOCO.news = [
 {
  "id": "2026-12-23-iran-koweit-ali-al-salem-ormuz-petroliers",
  "date": "2026-12-23",
  "region": "Moyen-Orient",
  "theme": "mix",
  "zones": [
   "Moyen-Orient",
   "Europe",
   "Asie"
  ],
  "impact": "monde",
  "geo": [
   {
    "name": "Ali Al Salem, Koweït",
    "label": "Koweït",
    "coords": [
     47.5208,
     29.3467
    ]
   },
   {
    "name": "Détroit d'Ormuz",
    "label": "Ormuz",
    "coords": [
     56.45,
     26.57
    ]
   }
  ],
  "title": "L'Iran dit avoir tiré sur une base américaine au Koweït, quatre pétroliers en feu près d'Ormuz : le baril bondit à 93,90 dollars",
  "summary": "Les Gardiens de la révolution iraniens affirment avoir visé une batterie antimissile américaine sur la base d'Ali Al Salem, au Koweït, et disent que quatre pétroliers ont brûlé près d'Ormuz. Washington prévient que les hostilités peuvent « s'intensifier rapidement ». Le Brent a pris 3,6 % en une séance [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Kuwaiti-led_Exercise_Enhances_Combined_Counter-Drone_Capabilities_%289438855%29.jpg/1280px-Kuwaiti-led_Exercise_Enhances_Combined_Counter-Drone_Capabilities_%289438855%29.jpg",
   "alt": "Tir d'un missile Patriot dans le désert",
   "caption": "Tir de missile Patriot par des soldats américains lors de l'exercice Sky Shield, au Koweït, en décembre 2025 (photo d'archives)",
   "credit": "Photo : armée américaine, domaine public, via Wikimedia Commons"
  },
  "points": [
   "L'Iran dit avoir lancé des missiles sol-sol contre un système Patriot, l'arme américaine qui sert à abattre les missiles. L'armée koweïtienne confirme avoir combattu des missiles et des drones hostiles, sans dire d'où ils venaient, ni parler de dégâts ou de victimes [4].",
   "Personne d'indépendant n'a confirmé que le Patriot a été touché [4].",
   "Téhéran présente ces tirs comme une réponse : il accuse les États-Unis d'une frappe de drone en Irak, lundi 21 décembre, qui a tué trois Iraniens et un Irakien [5].",
   "En mer, l'agence maritime britannique UKMTO signale qu'un vraquier et un pétrolier ont été touchés lundi par des projectiles inconnus à Ormuz, et ont pris feu. Les Gardiens de la révolution parlent, eux, de quatre pétroliers en flammes [3].",
   "Mardi 22 décembre, le département d'État américain a appelé ses citoyens dans la région à redoubler de prudence, après des tirs contre des sites liés aux États-Unis au Koweït et à Bahreïn [2].",
   "Le Brent, le pétrole de référence en Europe, a fini à 93,90 dollars, au plus haut depuis près de trois semaines. Le baril américain WTI a clôturé à 84,34 dollars [6].",
   "Seule bonne nouvelle : l'ONU annonce des « progrès clairs » avec Téhéran pour laisser passer des navires d'engrais et d'aide [7]."
  ],
  "why": [
   "Ce qu'il faut retenir : le conflit ne se joue plus seulement en mer. Quand un pays voisin comme le Koweït se retrouve sous les tirs, tout le Golfe devient une zone à risque, avec ses ports, ses raffineries et ses bases.",
   "Environ un cinquième du pétrole mondial passe par Ormuz [6]. Chaque navire touché fait monter deux prix à la fois : celui du baril, et celui du voyage, car assureurs et armateurs demandent plus cher pour prendre le risque.",
   "Le mécanisme préparé par l'ONU vise surtout la nourriture. Des agents maritimes déposeraient des demandes pour les cargaisons d'engrais, et l'ONU préviendrait les armées pour éviter les tirs [7]. Son responsable, Jorge Moreira da Silva, parle de cinq navires par jour, dix jours après un éventuel accord entre l'Iran et les États-Unis [7]. Cet accord politique n'existe pas encore.",
   "Mercredi matin en Asie, le Brent est un peu redescendu, à 93,42 dollars. La raison : Donald Trump a dit n'avoir aucun projet immédiat contre l'Iran [6]. Le prix suit donc deux nouvelles contraires, les tirs d'un côté, la retenue de Washington de l'autre."
  ],
  "forMe": "Un baril plus cher se voit à la pompe en quelques jours, puis dans le prix des livraisons, de l'avion et du chauffage au fioul. Si tu dois voyager dans le Golfe, consulte les conseils du ministère des Affaires étrangères avant de partir.",
  "figures": [
   {
    "value": "93,90 $",
    "label": "le baril de Brent mardi soir, +3,6 % en une séance",
    "src": 6
   },
   {
    "value": "4 pétroliers",
    "label": "en feu près d'Ormuz, selon l'Iran",
    "src": 3
   },
   {
    "value": "4 morts",
    "label": "dans la frappe en Irak que Téhéran attribue à Washington",
    "src": 5
   }
  ],
  "dossiers": [
   "routes-maritimes"
  ],
  "culture": [],
  "next": [
   {
    "when": "Janvier 2027",
    "what": "Donald Trump a dit qu'il déciderait en janvier de la suite à donner face à l'Iran [8]."
   }
  ],
  "sources": [
   {
    "short": "Euronews",
    "name": "Euronews, « US warns hostilities with Iran may escalate rapidly as Iranian attacks and Hormuz clashes intensify » (23 décembre 2026)",
    "url": "https://euronews.com/2026/12/23/us-warns-hostilities-with-iran-may-escalate-rapidly-as-iranian-attacks-and-hormuz-clashes-"
   },
   {
    "short": "Unbiased Headlines",
    "name": "Unbiased Headlines, « US Warns Iran Hostilities Could 'Escalate Rapidly' After Iranian Missile Attacks on Kuwait and Bahrain » (22 décembre 2026)",
    "url": "https://unbiasedheadlines.com/article/us-warns-iran-hostilities-could-escalate-rapidly-after-iranian-missile-attacks"
   },
   {
    "short": "Unbiased Headlines",
    "name": "Unbiased Headlines, « Brent Rises Near 3% to $93 as Houthis Claim New Saudi Strikes and Iran Says Four Tankers Burned in Hormuz » (22 décembre 2026)",
    "url": "https://unbiasedheadlines.com/article/brent-rises-near-3-to-93-as-houthis-claim-new-saudi-strikes-and-iran-says-four"
   },
   {
    "short": "Daily Sabah",
    "name": "Daily Sabah, « Kuwait intercepts attack while Iran takes aim at US Patriot system » (décembre 2026)",
    "url": "https://dailysabah.com/world/mid-east/kuwait-intercepts-attack-while-iran-takes-aim-at-us-patriot-system"
   },
   {
    "short": "Fox News",
    "name": "Fox News, « Iran claims missile and drone attack on US base in Kuwait as sirens sound » (décembre 2026)",
    "url": "https://www.foxnews.com/world/iran-claims-missile-drone-barrage-targeting-us-air-base-patriot-defenses-kuwait"
   },
   {
    "short": "The Nation Thailand",
    "name": "The Nation, « Oil jumps over 3% on Dec 22 as attacks on Gulf tankers mount » (22 décembre 2026)",
    "url": "https://www.nationthailand.com/news/world/40074950"
   },
   {
    "short": "New Straits Times",
    "name": "New Straits Times, « UN reports 'clear progress' in talks with Iran on Strait of Hormuz mechanism » (décembre 2026)",
    "url": "https://www.nst.com.my/world/world/2026/12/1604478/un-reports-clear-progress-talks-iran-strait-hormuz-mechanism"
   },
   {
    "short": "Axios",
    "name": "Axios, « Trump says there's \"no immediate plan\" on Iran after meeting Eisenkot » (23 décembre 2026)",
    "url": "https://www.axios.com/2026/12/23/eisenkot-trump-meeting-iran-strikes"
   }
  ]
 },
 {
  "id": "2026-12-23-trump-eisenkot-pas-de-plan-immediat-iran",
  "date": "2026-12-23",
  "region": "Moyen-Orient",
  "theme": "geo",
  "zones": [
   "Moyen-Orient",
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Mar-a-Lago, Floride, États-Unis",
    "label": "Floride",
    "coords": [
     -80.037,
     26.6771
    ]
   },
   {
    "name": "Jérusalem, Israël",
    "label": "Israël",
    "coords": [
     35.2137,
     31.7683
    ]
   }
  ],
  "title": "« Rien d'immédiat » : après deux heures avec le Premier ministre israélien, Trump écarte pour l'instant de nouvelles frappes sur l'Iran",
  "summary": "Donald Trump a reçu mardi 22 décembre, à Mar-a-Lago, le nouveau Premier ministre israélien Gadi Eisenkot. À la sortie, il assure ne pas avoir de « projet immédiat » contre l'Iran, tout en exigeant que Téhéran « capitule pratiquement ». Et il se moque des accusations de Benjamin Netanyahu contre son successeur [1][2].",
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Gadi_Eisenkot_2.jpg/1280px-Gadi_Eisenkot_2.jpg",
   "alt": "Portrait de Gadi Eisenkot",
   "caption": "Gadi Eisenkot, Premier ministre israélien depuis le 10 décembre, en juin 2026",
   "credit": "Photo : Yahav Trudler (Yahav Studio), CC BY-SA 3.0, via Wikimedia Commons"
  },
  "points": [
   "C'était leur première rencontre. Elle a duré environ deux heures, dans la résidence du président en Floride [1].",
   "« Nous ne cherchons rien d'immédiat », a dit Donald Trump aux journalistes. Il avait annoncé une décision pour janvier : il dit maintenant qu'il choisira la suite si l'Iran ne « capitule pas pratiquement » [1][2].",
   "Gadi Eisenkot, ancien chef de l'armée, ne voit pas de menace assez proche pour justifier une nouvelle vague de frappes [1]. Il a toutefois rappelé que l'Iran peut encore enrichir de l'uranium et fabriquer des missiles balistiques [3].",
   "Benjamin Netanyahu affirme avoir ordonné, le 9 décembre, son dernier jour complet au pouvoir, de préparer une grande attaque contre l'Iran, que le nouveau gouvernement aurait annulée. Eisenkot dément en avoir été informé [2].",
   "Trump a pris parti : il ne croit pas que Netanyahu aurait attaqué sans le feu vert américain [2]. Il l'accuse aussi de vouloir saboter le nouveau gouvernement [2].",
   "Le président américain soutiendrait en revanche une action israélienne contre le Hamas si le mouvement refuse de rendre ses armes [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : pour la première fois depuis des mois, Washington et Jérusalem disent en même temps qu'il n'y a pas d'urgence à frapper l'Iran. Cela ne met pas fin à la guerre, mais éloigne le scénario le plus grave.",
   "Les marchés l'ont compris tout de suite. Le baril, qui venait de bondir de 3,6 %, a reculé dès l'ouverture en Asie mercredi [4]. Une phrase de président vaut parfois plus que plusieurs navires touchés.",
   "Il y a aussi une bataille intérieure israélienne. Netanyahu, battu, se présente comme celui qui voulait agir. Eisenkot, lui, doit prouver qu'il protège le pays sans relancer une guerre. Le soutien public de Trump l'aide, alors que des partisans de l'ancien Premier ministre manifestent contre son gouvernement (lecture Geonomix).",
   "La prudence reste de mise. Le même jour, l'Iran revendiquait des tirs contre une base américaine au Koweït [5]. Si un soldat américain est tué, le « rien d'immédiat » peut changer en quelques heures (lecture Geonomix)."
  ],
  "forMe": "Moins de risque de guerre ouverte, c'est moins de pression sur le pétrole, donc sur ton plein et tes factures. Mais ce répit tient à des paroles : tant qu'aucun accord n'est signé, les prix peuvent repartir du jour au lendemain.",
  "figures": [
   {
    "value": "2 heures",
    "label": "la durée du premier tête-à-tête Trump-Eisenkot",
    "src": 1
   },
   {
    "value": "9 décembre",
    "label": "le jour où Netanyahu dit avoir préparé une frappe, avant de partir",
    "src": 2
   }
  ],
  "dossiers": [
   "routes-maritimes"
  ],
  "culture": [],
  "next": [
   {
    "when": "Janvier 2027",
    "what": "Décision attendue de Donald Trump sur l'Iran [1]."
   }
  ],
  "sources": [
   {
    "short": "Axios",
    "name": "Axios, « Trump says there's \"no immediate plan\" on Iran after meeting Eisenkot » (23 décembre 2026)",
    "url": "https://www.axios.com/2026/12/23/eisenkot-trump-meeting-iran-strikes"
   },
   {
    "short": "The Media Line",
    "name": "The Media Line, « Trump Says No Immediate Plans for Iran Strikes, Accuses Netanyahu of Trying To Sabotage Eisenkot Gov't » (décembre 2026)",
    "url": "https://themedialine.org/headlines/trump-says-no-immediate-plans-for-iran-strikes-accuses-netanyahu-of-trying-to-sabotage-eisenkot-govt/"
   },
   {
    "short": "Israel.com",
    "name": "Israel.com, « Trump says no immediate plan on Iran after first meeting with Eisenkot » (décembre 2026)",
    "url": "https://www.israel.com/news/eisenkot-meets-trump-at-mar-a-lago-12-days-after-taking-office"
   },
   {
    "short": "The Nation Thailand",
    "name": "The Nation, « Oil jumps over 3% on Dec 22 as attacks on Gulf tankers mount » (22 décembre 2026)",
    "url": "https://www.nationthailand.com/news/world/40074950"
   },
   {
    "short": "Daily Sabah",
    "name": "Daily Sabah, « Kuwait intercepts attack while Iran takes aim at US Patriot system » (décembre 2026)",
    "url": "https://dailysabah.com/world/mid-east/kuwait-intercepts-attack-while-iran-takes-aim-at-us-patriot-system"
   },
   {
    "short": "Times of Israel",
    "name": "The Times of Israel, « In first meeting, Trump lauds Eisenkot's 'tremendous victory,' says no immediate plan to attack Iran » (décembre 2026)",
    "url": "https://www.timesofisrael.com/in-first-meeting-trump-lauds-eisenkots-tremendous-victory-says-no-immediate-plan-to-attack-iran"
   }
  ]
 },
 {
  "id": "2026-12-23-stellantis-rennes-arret-fevrier-2027",
  "date": "2026-12-23",
  "region": "Europe",
  "theme": "eco",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Chartres-de-Bretagne, près de Rennes, France",
    "label": "France",
    "coords": [
     -1.715,
     48.048
    ]
   }
  ],
  "title": "Stellantis arrête son usine de Rennes tout le mois de février : une seule voiture à produire, et elle ne se vend pas assez",
  "summary": "La direction de Stellantis a annoncé mardi 22 décembre l'arrêt complet de l'usine de Rennes-La Janais du 1er au 28 février 2027. Le site est déjà fermé depuis la mi-décembre. Il ne fabrique plus qu'un modèle, la Citroën C5 Aircross, dont les stocks débordent [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Usine_PSA_Rennes_-_vue_a%C3%A9rienne_20171027-01.jpg/1280px-Usine_PSA_Rennes_-_vue_a%C3%A9rienne_20171027-01.jpg",
   "alt": "Vue aérienne de l'usine automobile de Rennes-La Janais",
   "caption": "L'usine de Rennes-La Janais, à Chartres-de-Bretagne, vue du ciel le 27 octobre 2017",
   "credit": "Photo : Pymouss, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "points": [
   "L'annonce a été faite aux élus du personnel lors d'une réunion extraordinaire du comité social et économique [1].",
   "Le 15 décembre, la direction avait déjà décidé un mois d'arrêt. La production s'est même arrêtée plus tôt que prévu, à cause de stocks trop élevés [2][4].",
   "La reprise est espérée le 1er mars. Entre début décembre et fin février, les ouvriers n'auront donc travaillé qu'environ un mois [3].",
   "Selon France 3, le site emploie environ 1 500 salariés, dont 900 sont touchés par l'arrêt de la production [5]. D'autres médias parlent de 1 850 personnes [3].",
   "Les intérimaires sont les plus exposés : jusqu'à 250 de leurs 360 postes pourraient disparaître, craignent les syndicats [1].",
   "« Nous sommes très inquiets pour 2027 » : c'est ainsi qu'Ouest-France résume l'humeur dans l'usine [4]. La CFDT demande un calendrier précis et des informations sur le projet avec le chinois Dongfeng [1].",
   "L'usine de Sochaux, dans le Doubs, perd de son côté huit jours de production [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : une usine qui ne fabrique qu'un seul modèle n'a pas de filet. Si ce modèle se vend mal, tout s'arrête, et avec lui les sous-traitants, les transporteurs et les commerces autour.",
   "Pourquoi fermer plutôt que ralentir ? Une chaîne automobile coûte presque aussi cher à moitié vide que pleine : bâtiments, énergie, machines. Il vaut mieux l'arrêter un mois, écouler les voitures déjà produites, puis repartir (lecture Geonomix).",
   "L'espoir s'appelle Dongfeng. En mai 2026, Stellantis et le constructeur chinois ont signé un protocole d'accord pour une société commune en Europe, à 51 % Stellantis et 49 % Dongfeng, avec l'idée de produire à Rennes des voitures électriques ou hybrides de la marque chinoise [7]. Un journal évoque un démarrage en 2028 ; aucune date officielle n'est donnée [8].",
   "C'est un renversement. Hier, les Européens ouvraient des usines en Chine. Demain, des voitures chinoises pourraient sauver une usine bretonne, tout en concurrençant les modèles français dans les concessions (lecture Geonomix)."
  ],
  "forMe": "Si tu cherches une voiture, des stocks élevés donnent un argument pour négocier. Si tu travailles dans l'automobile ou chez un sous-traitant, regarde quels modèles sortent de ton usine : c'est ce qui compte le plus pour ton emploi.",
  "figures": [
   {
    "value": "28 jours",
    "label": "d'arrêt total, du 1er au 28 février 2027",
    "src": 1
   },
   {
    "value": "1 modèle",
    "label": "encore fabriqué à Rennes, la Citroën C5 Aircross",
    "src": 2
   },
   {
    "value": "250 sur 360",
    "label": "postes d'intérimaires menacés, selon les syndicats",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "1er mars 2027",
    "what": "Reprise espérée de la production à Rennes [3]."
   }
  ],
  "markets": {
   "items": [
    {
     "name": "Stellantis",
     "ticker": "STLAP",
     "why": "L'arrêt de Rennes évite d'ajouter des voitures à des stocks déjà élevés, mais une usine fermée coûte de l'argent sans rien rapporter [2]."
    }
   ]
  },
  "sources": [
   {
    "short": "Rennes Infos Autrement",
    "name": "Rennes Infos Autrement, « Stellantis Rennes : l'usine à l'arrêt durant tout le mois de février » (22 décembre 2026)",
    "url": "https://www.rennes-infos-autrement.fr/stellantis-rennes-lusine-a-larret-durant-tout-le-mois-de-fevrier/"
   },
   {
    "short": "Ouest-France",
    "name": "Ouest-France, « Marché au ralenti, stocks, batteries… L'usine automobile du groupe Stellantis à Rennes met sa production à l'arrêt pendant quatre semaines » (décembre 2026)",
    "url": "https://www.ouest-france.fr/economie/entreprises/psa/marche-au-ralenti-stocks-batteries-lusine-automobile-du-groupe-stellantis-a-rennes-met-sa-production-a-larret-pendant-quatre-semaines-eced4ef4-f247-11f1-bc2f-c3f38f7e51a5"
   },
   {
    "short": "Numerama",
    "name": "Numerama (Kiosk News), « Pendant que le gouvernement se veut rassurant, Stellantis ferme son usine de Rennes pour un mois de plus » (décembre 2026)",
    "url": "https://kiosknews.app/article/53f0ff3fa4f0edb6"
   },
   {
    "short": "Ouest-France",
    "name": "Ouest-France, « “Nous sommes très inquiets pour 2027” : l'usine Stellantis de Rennes ferme pour un mois d'arrêt dès ce soir » (décembre 2026)",
    "url": "https://www.ouest-france.fr/economie/entreprises/psa/nous-sommes-tres-inquiets-pour-2027-lusine-stellantis-de-rennes-ferme-pour-un-mois-darret-des-ce-soir-deux-jours-plus-tot-que-prevu-ed95be80-f4c3-11f1-af69-3079f260c458"
   },
   {
    "short": "France 3 (franceinfo)",
    "name": "France 3 Bretagne, « “Ce sera certainement du jamais vu” : l'usine Stellantis de Rennes menacée par de nouvelles semaines de chômage technique » (décembre 2026)",
    "url": "https://france3-regions.franceinfo.fr/bretagne/ille-et-vilaine/rennes/ce-sera-certainement-du-jamais-vu-face-a-l-effondrement-des-ventes-l-usine-stellantis-de-rennes-menacee-par-de-nouvelles-semaines-de-chomage-technique-3469814.html"
   },
   {
    "short": "Stéphane Larue",
    "name": "Stéphane Larue, « Stellantis Rennes s'arrête tout février 2027, Sochaux perd huit jours de production » (décembre 2026)",
    "url": "https://stephanelarue.com/stellantis-rennes-s-arrete-tout-fevrier-2027-sochaux-perd-huit-jours-de-production"
   },
   {
    "short": "Auto Infos",
    "name": "Auto Infos, « Stellantis ouvre en grand les portes de la France au Chinois Dongfeng » (mai 2026)",
    "url": "https://www.auto-infos.fr/article/stellantis-ouvre-en-grand-les-portes-de-la-france-au-chinois-dongfeng.292049"
   },
   {
    "short": "Le Journal des entreprises",
    "name": "Le Journal des entreprises, « L'usine Stellantis de Rennes-La Janais va bien produire un véhicule du chinois Dongfeng » (2026)",
    "url": "https://www.lejournaldesentreprises.com/article/lusine-stellantis-de-rennes-la-janais-va-bien-produire-un-vehicule-du-chinois-dongfeng-2143082"
   }
  ]
 },
 {
  "id": "2026-12-23-ue-asml-loi-match-pays-bas-refusent",
  "date": "2026-12-23",
  "region": "Europe",
  "theme": "mix",
  "zones": [
   "Europe",
   "Asie",
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Veldhoven, Pays-Bas",
    "label": "Pays-Bas",
    "coords": [
     5.4046,
     51.4087
    ]
   },
   {
    "name": "Bruxelles, Belgique",
    "label": "Bruxelles",
    "coords": [
     4.3517,
     50.8503
    ]
   }
  ],
  "title": "Puces : Bruxelles et La Haye se dressent contre la loi américaine qui vise ASML, le champion européen",
  "summary": "Au lendemain du vote du Congrès américain, Ursula von der Leyen « regrette » une loi qui forcerait l'Europe à limiter ses ventes de machines à puces à la Chine. Le gouvernement néerlandais parle d'une « mauvaise nouvelle ». En jeu : ASML, qui réalise environ 30 % de ses ventes en Chine [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/ASML_headquarters_Veldhoven.jpg/1280px-ASML_headquarters_Veldhoven.jpg",
   "alt": "Le siège d'ASML à Veldhoven",
   "caption": "Le siège d'ASML à Veldhoven, aux Pays-Bas, en mai 2008",
   "credit": "Photo : A ansems, domaine public, via Wikimedia Commons"
  },
  "points": [
   "La loi, appelée MATCH Act, a été adoptée lundi 21 décembre par 331 voix contre 0 à la Chambre des représentants. Il ne manque que la signature de Donald Trump [3][4].",
   "Elle donne 150 jours aux alliés, dont les Pays-Bas et le Japon, pour copier les règles américaines sur les machines qui gravent les puces les plus avancées [3].",
   "La Commission européenne y voit une loi « extraterritoriale » : des élus américains décideraient de ce qu'une entreprise européenne peut vendre depuis l'Europe [1].",
   "Ursula von der Leyen espère encore un compromis avant l'entrée en vigueur [1]. António Costa, président du Conseil européen, promet de s'opposer à toute application qui nuirait à l'Union [3].",
   "Aux Pays-Bas, le gouvernement de Rob Jetten juge le texte inutile et peu judicieux [2]. Son ministre du Commerce, Sjoerd Sjoerdsma, avait prévenu : « On ne dictera pas aux Pays-Bas ce qu'ils doivent faire » [5].",
   "ASML craint de ne plus pouvoir bien entretenir ses machines déjà installées en Chine. Le groupe garde toutefois son plan pour 2027 : augmenter de 30 % sa capacité de production de machines dites DUV [6].",
   "L'action ASML a perdu jusqu'à 4,5 % en Bourse après le vote [7]."
  ],
  "why": [
   "Ce qu'il faut retenir : les États-Unis et la Chine se battent pour les puces, mais c'est une entreprise européenne qui pourrait payer l'addition.",
   "ASML fabrique les machines qui dessinent les circuits sur le silicium. Vendre une machine n'est que le début : il faut ensuite la régler, la réparer, changer ses pièces. Couper l'entretien reviendrait donc à éteindre peu à peu des usines chinoises déjà équipées (lecture Geonomix).",
   "L'Europe est coincée. Si elle obéit, elle perd des ventes et risque la colère de Pékin, qui a promis des contre-mesures. Si elle refuse, Washington peut imposer ses règles aux machines qui contiennent des pièces américaines (lecture Geonomix).",
   "Tout dépend maintenant de Donald Trump, qui a exprimé des réserves sur ces limites [3]. Il négocie en même temps avec Pékin : leur trêve commerciale expire le 10 janvier [8]. La loi peut devenir une arme, ou une monnaie d'échange."
  ],
  "forMe": "Il y a des puces dans ton téléphone, ta voiture et ta console. Si les échanges se bloquent, les usines tournent moins bien et les prix montent, comme lors de la pénurie qui a suivi le Covid. Et ASML pèse dans beaucoup de fonds européens, donc peut-être dans ton épargne.",
  "figures": [
   {
    "value": "150 jours",
    "label": "laissés aux alliés pour s'aligner sur les règles américaines",
    "src": 3
   },
   {
    "value": "30 %",
    "label": "environ, la part de la Chine dans les ventes d'ASML",
    "src": 3
   },
   {
    "value": "331 contre 0",
    "label": "le vote à la Chambre des représentants",
    "src": 4
   }
  ],
  "dossiers": [
   "semi-conducteurs",
   "sanctions"
  ],
  "culture": [],
  "next": [
   {
    "when": "10 janvier 2027",
    "what": "Fin de la trêve commerciale entre les États-Unis et la Chine [8]."
   }
  ],
  "markets": {
   "items": [
    {
     "name": "ASML",
     "ticker": "ASML",
     "move": "−4,5 %",
     "why": "L'action a reculé de 4,5 % après le vote de la loi, qui menace ses ventes et son entretien de machines en Chine [7]."
    }
   ]
  },
  "sources": [
   {
    "short": "Euronews",
    "name": "Euronews, « EU 'regrets' US adoption of chip export restrictions as von der Leyen urges rethink » (22 décembre 2026)",
    "url": "https://www.euronews.com/2026/12/22/eu-regrets-us-adoption-of-chip-export-restrictions-as-von-der-leyen-urges-rethink"
   },
   {
    "short": "NL Times",
    "name": "NL Times, « U.S. Congress passes MATCH Act microchip regulations that will impact ASML » (22 décembre 2026)",
    "url": "https://nltimes.nl/2026/12/22/us-congress-passes-match-act-microchip-regulations-will-impact-asml"
   },
   {
    "short": "The Korea Times",
    "name": "The Korea Times, « European Union and the Netherlands push back on new US chip restrictions in latest trade dispute » (23 décembre 2026)",
    "url": "https://www.koreatimes.co.kr/world/20261223/european-union-and-the-netherlands-push-back-on-new-us-chip-restrictions-in-latest-trade-dispute"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Chip stocks fall after House passes bill tightening AI export controls » (22 décembre 2026)",
    "url": "https://cnbc.com/2026/12/22/asml-us-export-chip-rules-match-act-china.html"
   },
   {
    "short": "NL Times",
    "name": "NL Times, « Netherlands draws line over U.S. plan to restrict ASML exports to China » (26 novembre 2026)",
    "url": "https://nltimes.nl/2026/11/26/netherlands-draws-line-us-plan-restrict-asml-exports-china"
   },
   {
    "short": "Tech Times",
    "name": "Tech Times, « ASML Warns MATCH Act Could Weaken China Servicing, Keeps 30% DUV Chip Tool Capacity Plan » (22 décembre 2026)",
    "url": "https://www.techtimes.com/articles/332876/20261222/asml-warns-match-act-could-weaken-china-servicing-keeps-30-duv-chip-tool-capacity-plan.htm"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Von der Leyen Pushes Back as Match Act Sends ASML Stock Down 4.5% » (décembre 2026)",
    "url": "https://finance.yahoo.com/technology/articles/von-der-leyen-pushes-back-112555479.html"
   },
   {
    "short": "AP (ABC News)",
    "name": "AP (ABC News), « China's trade surplus edges closer to last year's record » (décembre 2026)",
    "url": "https://abcnews.com/Business/wireStory/chinas-trade-surplus-edges-closer-years-record-november-138743615"
   }
  ]
 },
 {
  "id": "2026-12-23-perou-puno-coulee-de-boue-interoceanique",
  "date": "2026-12-23",
  "region": "Amériques",
  "theme": "mix",
  "zones": [
   "Amérique latine"
  ],
  "geo": [
   {
    "name": "San Gabán, Puno, Pérou",
    "label": "Pérou",
    "coords": [
     -70.4,
     -13.44
    ]
   }
  ],
  "title": "Pérou : une coulée de boue emporte deux autocars sur la route de l'Amazonie, au moins 23 morts",
  "summary": "Dans la nuit de lundi à mardi, une coulée de boue a balayé la route Interocéanique à San Gabán, dans le sud du Pérou. Au moins 23 personnes sont mortes, dont cinq enfants. C'est le deuxième drame du genre en deux semaines, dans un pays frappé par un El Niño exceptionnel [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Puerto_Maldonado_New_Interoceanic_Highway_Bridge.jpg/1280px-Puerto_Maldonado_New_Interoceanic_Highway_Bridge.jpg",
   "alt": "Le pont de la route Interocéanique à Puerto Maldonado",
   "caption": "Le pont de la route Interocéanique à Puerto Maldonado, ville d'où venaient les autocars, en octobre 2012",
   "credit": "Photo : USDA Forest Service Alaska Region, CC BY 2.0, via Wikimedia Commons"
  },
  "points": [
   "La coulée est tombée lundi 21 décembre au soir, près du village de Chacaneque, dans la province de Carabaya, région de Puno [1].",
   "Elle a emporté deux autocars, trois minibus et une voiture, selon le représentant local de l'État. Les cars reliaient Puerto Maldonado, en Amazonie, à Juliaca, sur les hauts plateaux [1][4].",
   "Le bilan des blessés varie : environ 120 selon l'agence publique Andina, une centaine selon d'autres médias [2][3].",
   "Le ministre des Transports, José Tangherlini, explique que la boue a d'abord couvert deux tronçons d'environ 500 mètres, puis s'est étalée sur 2,4 kilomètres [2].",
   "Le ministre Marco Vinelli, qui préside la commission chargée d'El Niño, a confirmé le bilan. Des hélicoptères participent aux recherches [3][1].",
   "Quelques jours plus tôt, un autre glissement de terrain avait tué au moins 25 personnes à Huancavelica, dont huit mineurs [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : au Pérou, El Niño n'est plus un mot de météo. C'est une facture qui se compte en vies, en routes coupées et en croissance perdue.",
   "El Niño est un réchauffement du Pacifique qui change les pluies sur toute la planète. L'épisode actuel serait le plus fort depuis le début des mesures, en 1950 [5]. Sur les pentes des Andes, des pluies très fortes transforment la terre en boue, qui dévale les vallées avec les rochers.",
   "La route touchée n'est pas n'importe laquelle. L'Interocéanique Sud relie la côte péruvienne à l'Amazonie et au Brésil. Quand elle ferme, les camions, le carburant et les marchandises n'arrivent plus dans la région (lecture Geonomix).",
   "L'économie suit. En décembre, la banque centrale a abaissé sa prévision de croissance pour 2026 de 3,2 % à 3 %, en citant El Niño [6]. La banque BBVA estime que le phénomène coûtera environ 0,9 point de croissance en 2026 et 1,3 point en 2027 [7]. L'agriculture et la pêche, qui dépendent du climat, souffrent d'abord."
  ],
  "forMe": "Le Pérou envoie en Europe des avocats, des myrtilles, du raisin et des asperges. De mauvaises récoltes peuvent se voir sur les étals cet hiver. Si tu voyages dans les Andes pendant la saison des pluies, évite les trajets de nuit en montagne.",
  "figures": [
   {
    "value": "23 morts",
    "label": "au moins, dont 5 enfants",
    "src": 1
   },
   {
    "value": "2,4 km",
    "label": "de route recouverts par la boue",
    "src": 2
   },
   {
    "value": "1,3 point",
    "label": "de croissance en moins en 2027 à cause d'El Niño, selon BBVA",
    "src": 7
   }
  ],
  "dossiers": [],
  "culture": [],
  "sources": [
   {
    "short": "RPP",
    "name": "RPP, « Puno: al menos 23 muertos y más de 100 heridos por huaico en vía Interoceánica » (22 décembre 2026)",
    "url": "https://rpp.pe/peru/puno/puno-al-menos-23-personas-murieron-y-mas-de-30-resultaron-heridas-por-huaico-en-via-interoceanica-noticia-1723902"
   },
   {
    "short": "Andina",
    "name": "Andina (agence publique), « Puno: huaico en San Gabán deja 23 fallecidos, 120 heridos y afecta 2.4 km de carretera » (22 décembre 2026)",
    "url": "https://andina.pe/agencia/noticia-puno-huaico-san-gaban-deja-23-fallecidos-120-heridos-y-afecta-24-km-carretera-1104685.aspx"
   },
   {
    "short": "Yahoo News",
    "name": "Yahoo News, « At least 23 killed in second deadly mudslide in Peru » (22 décembre 2026)",
    "url": "https://www.yahoo.com/news/world/articles/least-23-killed-second-deadly-174715836.html"
   },
   {
    "short": "Gestión",
    "name": "Gestión, « Puno: huaico arrastra buses y otros vehículos en la Interoceánica y deja fallecidos y desaparecidos » (décembre 2026)",
    "url": "https://gestion.pe/peru/puno-huaico-arrastra-buses-y-otros-vehiculos-en-la-interoceanica-y-deja-fallecidos-y-desaparecidos-noticia/"
   },
   {
    "short": "The Korea Times",
    "name": "The Korea Times, « Latest landslide in southern Peru kills at least 23 people » (23 décembre 2026)",
    "url": "https://www.koreatimes.co.kr/world/20261223/latest-landslide-in-southern-peru-kills-at-least-23-people"
   },
   {
    "short": "Particle",
    "name": "Particle, « BCRP Cuts 2026 Growth Forecast to 3.0% Citing Extraordinary El Niño Costero » (décembre 2026)",
    "url": "https://particle.news/story/bcrp-cuts-2026-growth-forecast-to-30-citing-extraordinary-el-nio-costero"
   },
   {
    "short": "BBVA Research",
    "name": "BBVA Research, « El Niño: Impacts in Peru » (2026)",
    "url": "https://www.bbvaresearch.com/en/publicaciones/el-nino-impacts-in-peru/"
   }
  ]
 },
 {
  "id": "2026-12-23-ukraine-missile-fp7-treve-prisonniers",
  "date": "2026-12-23",
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Kiev, Ukraine",
    "label": "Ukraine",
    "coords": [
     30.5234,
     50.4501
    ]
   }
  ],
  "title": "Ukraine : Zelensky annonce la première frappe réussie d'un missile balistique maison, à trois jours de la trêve de Noël",
  "summary": "Volodymyr Zelensky affirme qu'un FP-7, missile balistique fabriqué en Ukraine, a atteint une cible militaire russe. L'annonce tombe mardi 22 décembre, le jour d'un appel avec Donald Trump et juste avant des pauses négociées pour Noël. Aucune vérification indépendante n'est disponible [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/NYCW_2026_-_Volodymyr_Zelenskyy_01.jpg/1280px-NYCW_2026_-_Volodymyr_Zelenskyy_01.jpg",
   "alt": "Volodymyr Zelensky lors d'un entretien public",
   "caption": "Volodymyr Zelensky lors d'un entretien à New York, le 22 septembre 2026",
   "credit": "Photo : Xuthoria, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "points": [
   "Le président parle de la première frappe pleinement réussie de cette arme [2]. Son fabricant, l'entreprise ukrainienne Fire Point, confirme que la cible a été touchée [3].",
   "Le FP-7 peut porter une charge de 200 kilos jusqu'à 250 kilomètres, selon Fire Point [2].",
   "Le point faible, c'est le nombre : l'entreprise en produit deux ou trois par mois et veut accélérer [2].",
   "Zelensky dit avoir parlé à Donald Trump mardi [3]. Des pauses soutenues par Washington sont prévues le 25 décembre, au Nouvel An, puis au Noël orthodoxe, en janvier [1].",
   "Kiev espère aussi libérer 700 prisonniers de guerre de plus « dans un avenir proche » [1].",
   "Les trêves précédentes ont fait baisser les attaques aériennes, mais chaque camp a accusé l'autre de les violer [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'Ukraine veut arriver aux négociations avec ses propres armes, sans dépendre d'un feu vert étranger pour s'en servir.",
   "Un missile balistique monte très haut, puis retombe à grande vitesse. Il laisse très peu de temps pour réagir et il est bien plus difficile à arrêter qu'un drone ou un missile de croisière. Jusqu'ici, c'est surtout la Russie qui en tirait sur les villes ukrainiennes.",
   "Les missiles livrés par les alliés viennent souvent avec des conditions sur les cibles. Une arme fabriquée sur place n'en a pas. Mais à deux ou trois exemplaires par mois, elle pèse d'abord comme un signal : elle montre à Moscou que ses bases proches du front ne sont plus à l'abri (lecture Geonomix).",
   "Montrer sa force et accepter une trêve ne sont pas contradictoires. Avant de négocier, chaque camp cherche à prouver qu'il peut tenir encore. La vraie question viendra après les fêtes : ces pauses de quelques jours peuvent-elles devenir un cessez-le-feu durable ? (lecture Geonomix)"
  ],
  "forMe": "La France et l'Union européenne aident à financer l'armée ukrainienne. Plus Kiev produit elle-même, plus cet argent peut aller à des usines sur place. Et une trêve durable ferait baisser une partie de la tension sur le gaz et les céréales.",
  "figures": [
   {
    "value": "250 km",
    "label": "la portée du missile FP-7, selon son fabricant",
    "src": 2
   },
   {
    "value": "2 à 3",
    "label": "missiles FP-7 produits par mois aujourd'hui",
    "src": 2
   },
   {
    "value": "700",
    "label": "prisonniers que Kiev espère échanger bientôt",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "25 décembre",
    "what": "Pause des combats annoncée pour Noël [1]."
   }
  ],
  "sources": [
   {
    "short": "The Storm Media",
    "name": "The Storm Media, « Ukraine Claims First Homegrown Missile Hit Days Before Russia Truce » (décembre 2026)",
    "url": "https://world.storm.mg/articles/1193585"
   },
   {
    "short": "Kyiv Independent",
    "name": "The Kyiv Independent, « Ukraine successfully uses domestically produced ballistic missile against Russian military target for 1st time, Zelensky says » (22 décembre 2026)",
    "url": "https://kyivindependent.com/ukraine-successfully-uses-domestically-produced-ballistic-missile-against-russia-for-1st-time-zelensky-says/"
   },
   {
    "short": "The Irish Times",
    "name": "The Irish Times, « Zelenskiy claims first successful strike using Ukrainian-made ballistic missile » (22 décembre 2026)",
    "url": "https://www.irishtimes.com/world/europe/2026/12/22/zelenskiy-claims-first-successful-strike-using-ukrainian-made-ballistic-missile/"
   }
  ]
 },
 {
  "id": "2026-12-23-france-gazole-prix-coutant-fin-fevrier",
  "date": "2026-12-23",
  "region": "Europe",
  "theme": "eco",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Paris (Bercy), France",
    "label": "France",
    "coords": [
     2.3789,
     48.84
    ]
   }
  ],
  "title": "Gazole : Lecornu veut prolonger jusqu'à fin février la vente à prix coûtant, grâce aux réserves stratégiques",
  "summary": "Le Premier ministre Sébastien Lecornu veut garder un mois de plus le gazole vendu sans marge à la pompe. L'opération, qui puise dans les stocks stratégiques français, devait s'arrêter fin janvier. Le litre est passé de 2,374 euros fin octobre à 1,946 euro mi-décembre. Les conditions restent à fixer [1][2].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Bar-sur-Seine_%28bei_G%C3%A9raudot%29_Tankstelle_5.jpg/1280px-Bar-sur-Seine_%28bei_G%C3%A9raudot%29_Tankstelle_5.jpg",
   "alt": "Une pompe à gazole dans une station-service française",
   "caption": "Une station-service à Bar-sur-Seine, dans l'Aube, en septembre 2022",
   "credit": "Photo : IgorCalzone1, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "points": [
   "L'annonce date de lundi 21 décembre, sur le réseau X, avant une réunion à Bercy avec les distributeurs de carburant [1].",
   "C'est une intention, pas encore une décision : le gouvernement doit obtenir l'accord des distributeurs, et promet un point complet à la rentrée [1][2].",
   "Depuis le 1er novembre, l'État vend dix millions de barils de gazole tirés des stocks stratégiques. En échange, les stations les revendent à prix coûtant, c'est-à-dire sans marge [3].",
   "L'objectif était une baisse de 12 à 18 centimes par litre pendant trois mois [3][2].",
   "En réalité, le prix a baissé bien plus : environ 43 centimes entre fin octobre et le 16 décembre [2]. Une partie vient donc du recul du pétrole lui-même.",
   "Ce recul s'est arrêté net : mardi 22 décembre, le baril de Brent est remonté à 93,90 dollars, en hausse de 3,6 % en une journée [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'État ne fait pas un chèque aux automobilistes, il vend une partie de sa réserve de secours. C'est moins cher pour le budget, mais cela ne peut pas durer toujours.",
   "Les stocks stratégiques servent à tenir si les livraisons s'arrêtent. Les utiliser pour calmer les prix, c'est parier que la crise d'Ormuz n'ira pas plus loin. Il faudra ensuite racheter ce gazole, au prix du moment (lecture Geonomix).",
   "Vendre à prix coûtant profite surtout à ceux qui roulent beaucoup : artisans, infirmières libérales, habitants des campagnes. Mais la baisse va à tout le monde, y compris à ceux qui pourraient payer plus. C'est la limite de toute aide qui n'est pas ciblée (lecture Geonomix).",
   "Les grandes surfaces vivent bien sans marge sur le carburant, car il attire des clients dans leurs rayons. Une petite station de village, elle, n'a souvent que la pompe pour vivre. Voilà pourquoi la discussion avec les distributeurs compte autant."
  ],
  "forMe": "Si tu roules au diesel, tu devrais garder un prix réduit au moins jusqu'à fin janvier, et peut-être un mois de plus. Compare les stations sur le site public prix-carburants.gouv.fr : l'écart entre deux pompes voisines dépasse parfois l'effet de la mesure.",
  "figures": [
   {
    "value": "1,946 €",
    "label": "le litre de gazole au 16 décembre, contre 2,374 € fin octobre",
    "src": 2
   },
   {
    "value": "10 millions",
    "label": "de barils tirés des stocks stratégiques",
    "src": 3
   },
   {
    "value": "12 à 18 centimes",
    "label": "la baisse par litre visée au départ",
    "src": 3
   }
  ],
  "dossiers": [
   "role-etat",
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "Janvier 2027",
    "what": "Point complet du gouvernement sur les carburants à la rentrée [1]."
   },
   {
    "when": "Fin janvier 2027",
    "what": "Fin de l'opération si elle n'est pas prolongée [2]."
   }
  ],
  "sources": [
   {
    "short": "12actu",
    "name": "12actu, « Prix du gazole : Lecornu veut prolonger la baisse à la pompe jusqu'à fin février » (21 décembre 2026)",
    "url": "https://www.12actu.com/2026/12/21/prix-du-gazole-lecornu-veut-prolonger-la-baisse-a-la-pompe-jusqua-fin-fevrier"
   },
   {
    "short": "Echos Plus",
    "name": "Echos Plus, « Carburants : vers une prolongation de la baisse des prix jusqu'à fin février » (21 décembre 2026)",
    "url": "https://echosplus.com/2026/12/21/carburants-vers-une-prolongation-de-la-baisse-des-prix-jusqua-fin-fevrier/"
   },
   {
    "short": "Médiaterranée",
    "name": "Médiaterranée, « Le gouvernement veut prolonger d'un mois la baisse du gazole à la pompe » (21 décembre 2026)",
    "url": "https://www.mediaterranee.com/2112026-le-gouvernement-veut-prolonger-dun-mois-la-baisse-du-gazole-la-pompe.html"
   },
   {
    "short": "The Nation Thailand",
    "name": "The Nation, « Oil jumps over 3% on Dec 22 as attacks on Gulf tankers mount » (22 décembre 2026)",
    "url": "https://www.nationthailand.com/news/world/40074950"
   }
  ]
 },
 {
  "id": "2026-12-23-coree-du-sud-croissance-3-9-puces-kospi",
  "date": "2026-12-23",
  "region": "Asie",
  "theme": "eco",
  "zones": [
   "Asie"
  ],
  "geo": [
   {
    "name": "Séoul, Corée du Sud",
    "label": "Corée du Sud",
    "coords": [
     126.978,
     37.5665
    ]
   }
  ],
  "title": "Corée du Sud : Séoul promet 3,9 % de croissance grâce aux puces de l'IA, la Bourse plonge le même jour à cause des puces",
  "summary": "Le gouvernement sud-coréen prévoit 3,9 % de croissance en 2027, après 3,8 % cette année, porté par les semi-conducteurs. Mais mardi 22 décembre, jour de l'annonce, la Bourse de Séoul a perdu 2,21 % : la nouvelle loi américaine contre les puces chinoises inquiète Samsung et SK Hynix [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Samsung_headquarters.jpg/1280px-Samsung_headquarters.jpg",
   "alt": "Le siège de Samsung à Séoul",
   "caption": "Le siège de Samsung, dans le quartier de Gangnam à Séoul, en juin 2009",
   "credit": "Photo : Oskar Alexanderson, CC BY-SA 2.0, via Wikimedia Commons"
  },
  "points": [
   "La prévision figure dans la feuille de route économique 2027, présentée mardi en conseil des ministres [1].",
   "Séoul compte sur trois moteurs : les exportations de puces, l'investissement lié à l'intelligence artificielle et les grosses primes versées par les géants du secteur, qui doivent relancer les achats des ménages [1][4].",
   "Les investissements en machines et usines augmenteraient de 7 % [4].",
   "Tout le monde n'en profite pas. Le gouvernement reconnaît que les petits commerces, la construction en région et la consommation vont mal [1].",
   "L'emploi déçoit : 120 000 postes créés en 2026, contre 160 000 espérés au départ [1].",
   "À la Bourse, l'indice Kospi a fini à 5 173 points. Samsung Electronics a perdu 3,61 % et SK Hynix 5,21 % [2].",
   "Les investisseurs étrangers ont vendu pour 1 130 milliards de wons d'actions de plus qu'ils n'en ont acheté [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : la Corée du Sud est un pays très riche… d'un seul filon. Quand les puces vont bien, tout le pays accélère. Quand elles toussent, la Bourse décroche en quelques heures.",
   "Samsung et SK Hynix fabriquent les mémoires dont l'intelligence artificielle a un besoin énorme. Elles possèdent aussi des usines en Chine. La loi votée lundi à Washington serre les règles sur les machines envoyées là-bas, et les investisseurs se demandent si ces usines auront droit à une dérogation [5].",
   "Les économistes parlent de reprise « à deux vitesses ». Une usine de puces ultramoderne rapporte beaucoup mais emploie peu de monde. Le chiffre de croissance peut donc être excellent pendant qu'un restaurateur de province ferme (lecture Geonomix).",
   "Il y a un second danger : Donald Trump lie la présence des soldats américains au déficit commercial avec la Corée. Séoul dépend donc de Washington pour sa défense, ses ventes et ses règles technologiques, tout à la fois."
  ],
  "forMe": "Les mémoires coréennes sont dans la plupart des ordinateurs et des téléphones. Une forte demande de l'IA fait monter leur prix pour tout le monde : si tu dois changer d'ordinateur, compare maintenant plutôt que d'espérer une grosse baisse.",
  "figures": [
   {
    "value": "3,9 %",
    "label": "la croissance prévue par Séoul en 2027",
    "src": 1
   },
   {
    "value": "−5,21 %",
    "label": "la chute de SK Hynix mardi",
    "src": 2
   },
   {
    "value": "120 000",
    "label": "emplois créés en 2026, contre 160 000 espérés",
    "src": 1
   }
  ],
  "dossiers": [
   "semi-conducteurs"
  ],
  "culture": [],
  "markets": {
   "items": [
    {
     "name": "SK Hynix",
     "ticker": "000660",
     "move": "−5,21 %",
     "why": "Le fabricant de mémoires a chuté de 5,21 % sur la crainte de nouvelles limites pour ses usines en Chine [2]."
    },
    {
     "name": "Samsung Electronics",
     "ticker": "005930",
     "move": "−3,61 %",
     "why": "Le numéro un du pays a perdu 3,61 % dans la même séance [2]."
    }
   ]
  },
  "sources": [
   {
    "short": "Asia Daily",
    "name": "Asia Daily, « South Korea Forecasts 3.9% Growth in 2027 as Chip Boom Fuels Recovery and Raises Divide Concerns » (décembre 2026)",
    "url": "https://asiadaily.org/news/23538/"
   },
   {
    "short": "PIQ Markets (Yonhap)",
    "name": "PIQ Markets, d'après Yonhap, « KOSPI ends 2.21% lower as Samsung, SK hynix fall » (22 décembre 2026)",
    "url": "https://piqmarkets.com/story/kospi-ends-2-21-lower-as-samsung-sk-hynix-fall"
   },
   {
    "short": "TokenPost",
    "name": "TokenPost, « South Korea's KOSPI Falls 2.21% as Chip Shares Lead Decline » (22 décembre 2026)",
    "url": "https://www.tokenpost.com/news/investing/80223"
   },
   {
    "short": "Mangalorean",
    "name": "Mangalorean, « S. Korean economy to grow 3.9 pc in 2027 on chip boom, consumption rebound » (décembre 2026)",
    "url": "https://www.mangalorean.com/s-korean-economy-to-grow-3-9-pc-in-2027-on-chip-boom-consumption-rebound/"
   },
   {
    "short": "VLSI.kr",
    "name": "VLSI.kr, « Why Samsung and SK hynix Stocks Are Falling: KOSPI and US Export Controls » (décembre 2026)",
    "url": "https://www.vlsi.kr/en/samsung-sk-hynix-stock-falling-kospi-export-controls-en/"
   },
   {
    "short": "AJU Press",
    "name": "AJU Press, « Kospi drops 1.8% on US chip export curbs » (22 décembre 2026)",
    "url": "https://www.ajupress.com/view/20261222101708360"
   }
  ]
 },
 {
  "id": "2026-12-23-niger-expulse-arabes-mahamid-nigeria-ferme-frontiere",
  "date": "2026-12-23",
  "region": "Afrique",
  "theme": "geo",
  "zones": [
   "Afrique"
  ],
  "geo": [
   {
    "name": "Diffa, Niger",
    "label": "Niger",
    "coords": [
     12.6113,
     13.3154
    ]
   },
   {
    "name": "Damaturu, État de Yobe, Nigeria",
    "label": "Nigeria",
    "coords": [
     11.9608,
     11.747
    ]
   }
  ],
  "title": "Le Niger expulse toute une minorité arabe avant le 31 décembre, le Nigeria ferme des postes-frontières",
  "summary": "Le pouvoir militaire nigérien a ordonné aux Arabes Mahamid, des éleveurs installés depuis des générations, de quitter le pays avant le 31 décembre. Au moins 14 759 personnes ont déjà fui, surtout vers le Nigeria. Lundi, le Nigeria a fermé plusieurs passages à la frontière [1][2][3].",
  "points": [
   "L'ordre a été transmis entre le 14 et le 21 novembre aux représentants de la communauté, dans les régions de Diffa et de Zinder, dans le sud-est du pays, selon Human Rights Watch [1].",
   "« Chacun de vous doit faire ses bagages et quitter le Niger », a déclaré le général Abdourahamane Tiani, chef du régime [4].",
   "Niamey accuse des membres du groupe d'aider les djihadistes de Boko Haram et de l'État islamique en Afrique de l'Ouest. Le régime rejette l'idée d'une punition collective [1][3].",
   "Beaucoup de Mahamid ont pourtant la nationalité nigérienne [1]. L'agence de l'ONU pour les réfugiés craint qu'ils deviennent apatrides, donc sans aucun pays ni papiers [5].",
   "Près de 13 000 personnes sont arrivées dans l'État nigérian de Yobe, déjà fragile [2].",
   "Le président nigérian Bola Tinubu a ordonné lundi 21 décembre la fermeture « immédiate » de certains passages. Son ministre de l'Intérieur, Olubunmi Tunji-Ojo, dit que des groupes armés cherchent à profiter de cet afflux [3].",
   "Le Nigeria demande au Niger d'arrêter les expulsions et sollicite l'ONU et l'Union africaine [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : un pays pauvre et en guerre renvoie une partie de ses propres habitants chez des voisins qui le sont aussi. La crise change de pays, elle ne disparaît pas.",
   "Autour du lac Tchad, quatre pays se partagent une zone où les groupes djihadistes recrutent parmi les gens sans travail et sans protection. Chasser des milliers de familles risque de produire l'effet contraire de celui recherché : des hommes en colère, sans troupeaux ni papiers (lecture Geonomix).",
   "L'économie locale en souffre aussi. Les Mahamid sont des éleveurs. Sans eux, le commerce du bétail s'arrête, et la fermeture de la frontière coupe des marchés dont vivent les deux côtés (lecture Geonomix).",
   "Pour le régime de Tiani, arrivé au pouvoir par un coup d'État en 2023, désigner un groupe comme coupable permet de montrer qu'il agit. L'agence de l'ONU pour les réfugiés, elle, a prévenu Niamey qu'une telle expulsion violerait le droit international [5]."
  ],
  "forMe": "Le Niger a longtemps fourni de l'uranium aux centrales françaises et reste une route des migrants vers la Méditerranée. Quand la région se déstabilise, l'Europe le ressent sur sa sécurité, ses budgets d'aide et ses frontières.",
  "figures": [
   {
    "value": "14 759",
    "label": "personnes au moins ont déjà fui, selon l'ONU",
    "src": 1
   },
   {
    "value": "31 décembre",
    "label": "la date limite fixée par le régime",
    "src": 1
   },
   {
    "value": "13 000",
    "label": "arrivées dans le seul État nigérian de Yobe",
    "src": 2
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "31 décembre",
    "what": "Date limite donnée aux Mahamid pour quitter le Niger [1]."
   }
  ],
  "sources": [
   {
    "short": "Human Rights Watch",
    "name": "Human Rights Watch, « Niger : Une communauté arabe fait l'objet d'une expulsion massive » (22 décembre 2026)",
    "url": "https://hrw.org/fr/news/2026/12/22/niger-une-communaute-arabe-fait-lobjet-dune-expulsion-massive"
   },
   {
    "short": "AP (Washington Post)",
    "name": "The Washington Post (AP), « Nigeria closes border crossings with Niger after an influx of Arab nomads » (21 décembre 2026)",
    "url": "https://www.washingtonpost.com/world/2026/12/21/nigeria-niger-border-closure-nomads-sahel-security/83cd8838-fd84-11f1-80de-af242cb53285_story.html"
   },
   {
    "short": "Reuters (US News)",
    "name": "US News (Reuters), « Nigeria Shuts Some Niger Border Crossings Over Refugee Influx » (22 décembre 2026)",
    "url": "https://www.usnews.com/news/world/articles/2026-12-22/nigeria-shuts-some-niger-border-crossings-over-refugee-influx"
   },
   {
    "short": "The News Chronicle",
    "name": "The News Chronicle, « Mahamid Arabs Were Expelled Over Drugs And Illegal Arms - Niger President » (décembre 2026)",
    "url": "https://thenews-chronicle.com/mahamid-arabs-were-expelled-over-drugs-and-illegal-arms-niger-president/"
   },
   {
    "short": "Arab News",
    "name": "Arab News, « Niger risks making expelled Mahamid Arabs stateless: UN » (décembre 2026)",
    "url": "https://www.arabnews.com/world/niger-risks-making-expelled-mahamid-arabs-stateless-un-3016845"
   }
  ]
 },
 {
  "id": "2026-12-23-argentine-milei-muraille-120-milliards",
  "date": "2026-12-23",
  "region": "Amériques",
  "theme": "eco",
  "zones": [
   "Amérique latine"
  ],
  "geo": [
   {
    "name": "Buenos Aires, Argentine",
    "label": "Argentine",
    "coords": [
     -58.3816,
     -34.6037
    ]
   }
  ],
  "title": "Argentine : Milei promet une « muraille » de 120 milliards de dollars pour défendre le peso avant les élections de 2027",
  "summary": "Dans un discours télévisé de plus de 17 minutes, mardi 22 décembre, Javier Milei a annoncé que l'Argentine disposera de 120 milliards de dollars pour résister à toute attaque contre sa monnaie en 2027, année d'élections. Il accuse l'opposition d'avoir fait fuir les investisseurs [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Javier_Milei_in_2026.jpg/1280px-Javier_Milei_in_2026.jpg",
   "alt": "Portrait de Javier Milei",
   "caption": "Javier Milei, président de l'Argentine, le 21 mars 2026",
   "credit": "Photo : Elekes Andor, CC BY 4.0, via Wikimedia Commons"
  },
  "points": [
   "Le total additionne des choses très différentes : réserves de la banque centrale, échanges de devises avec la Chine et les États-Unis, exportations attendues et grands investissements [2][3].",
   "On y trouve 20 milliards de dollars de réserves achetées par la banque centrale depuis les élections de 2025 [2].",
   "S'y ajoutent 15 milliards de marge sur le marché à terme, où la banque centrale parie sur le prix futur du dollar [2].",
   "Quelques jours plus tôt, le président parlait plutôt de 125 milliards de « puissance de feu », rappelle le quotidien La Nación [1].",
   "Milei explique les difficultés de 2026 par deux chocs : l'un politique, l'autre lié à la guerre au Moyen-Orient. Il reproche au Congrès 40 lois contre l'équilibre budgétaire et sept tentatives de le destituer [3][4].",
   "Il défend aussi la nouvelle charte de la banque centrale, qui lui interdit de prêter à l'État, aux provinces et aux communes [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : une monnaie tient d'abord par la confiance. Avec ce chiffre géant, Milei veut convaincre les Argentins qu'il est inutile de se ruer sur le dollar.",
   "Le pays connaît trop bien ce scénario. Avant une élection, les épargnants craignent une dévaluation et achètent des dollars. Le peso baisse, les prix montent, et la peur se réalise toute seule. Montrer beaucoup de réserves sert à casser ce cercle (lecture Geonomix).",
   "Mais tout n'est pas du dollar disponible. Une ligne d'échange avec Pékin est un crédit, pas une épargne. Des exportations futures ne sont pas encore vendues. Les prêteurs regardent surtout ce que la banque centrale possède vraiment (lecture Geonomix).",
   "Le marché reste prudent. Fin novembre, le « risque pays », le supplément d'intérêt demandé à l'Argentine, était monté à 1 131 points, son plus haut depuis octobre 2025 [6]. Et le premier test arrive vite : 4,4 milliards de dollars à rembourser le 9 janvier."
  ],
  "forMe": "L'Argentine est le laboratoire d'une idée discutée partout : couper fort dans les dépenses pour tuer l'inflation. Et si tu y voyages, garde un œil sur le taux de change : il peut bouger vite pendant une année électorale.",
  "figures": [
   {
    "value": "120 milliards $",
    "label": "la « muraille » promise pour 2027",
    "src": 2
   },
   {
    "value": "20 milliards $",
    "label": "de réserves vraiment achetées depuis les élections de 2025",
    "src": 2
   },
   {
    "value": "1 131 points",
    "label": "le pic du risque pays, fin novembre",
    "src": 6
   }
  ],
  "dossiers": [
   "dollar",
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "9 janvier 2027",
    "what": "L'Argentine doit rembourser 4,4 milliards de dollars [7]."
   }
  ],
  "sources": [
   {
    "short": "La Nación",
    "name": "La Nación, « Cadena nacional: el discurso completo de Javier Milei y el sentido de sus principales afirmaciones » (22 décembre 2026)",
    "url": "https://www.lanacion.com.ar/politica/cadena-nacional-el-discurso-completo-de-javier-milei-y-el-sentido-de-sus-principales-afirmaciones-nid22122026/"
   },
   {
    "short": "Noticias de Bariloche",
    "name": "Noticias de Bariloche, « Milei anunció un “muro” de USD 120.000 millones para evitar turbulencias con el dólar en 2027: los seis pilares que lo componen » (décembre 2026)",
    "url": "https://www.noticiasdebariloche.com.ar/milei-anuncio-un-muro-de-usd-120-000-millones-para-evitar-turbulencias-con-el-dolar-en-2027-los-seis-pilares-que-lo-componen/"
   },
   {
    "short": "CFIN",
    "name": "CFIN, « Milei anunció un respaldo de USD 120.000 millones para enfrentar una posible corrida cambiaria en 2027 » (décembre 2026)",
    "url": "https://www.cfin.com.ar/destacados/milei-muro-120000-millones-dolar-2027/"
   },
   {
    "short": "El Esquiú",
    "name": "El Esquiú, « Milei cerró el 2026 con un balance económico, defendió las reformas y proyectó un 2027 de crecimiento » (22 décembre 2026)",
    "url": "https://www.elesquiu.com/politica/2026/12/22/milei-cerro-el-2026-con-un-balance-economico-defendio-las-reformas-y-proyecto-un-2027-de-crecimiento-608246.html"
   },
   {
    "short": "El Diario de La Pampa",
    "name": "El Diario de La Pampa, « Milei celebró la reforma del BCRA y advirtió que habrá “nuevas tempestades” » (décembre 2026)",
    "url": "https://www.eldiariodelapampa.com.ar/pais/84310/milei-celebro-la-reforma-del-bcra-y-advirtio-que-habra-nuevas-tempestades"
   },
   {
    "short": "Infobae",
    "name": "Infobae, « El Gobierno busca mostrar fortaleza política en el Congreso para aliviar la presión de los mercados financieros » (25 novembre 2026)",
    "url": "https://www.infobae.com/politica/2026/11/25/el-gobierno-busca-mostrar-fortaleza-politica-en-el-congreso-para-aliviar-la-presion-de-los-mercados-financieros/"
   },
   {
    "short": "Río Negro",
    "name": "Diario Río Negro, « Swap chino, FMI y reservas » (décembre 2026)",
    "url": "https://www.rionegro.com.ar/economia/swap-chino-fmi-y-reservas-como-se-arma-el-pago-de-deuda-del-9-de-enero-de-2027-4843555/"
   }
  ]
 },
 {
  "id": "2026-12-23-algerie-six-otages-chinois-sahel",
  "date": "2026-12-23",
  "region": "Afrique",
  "theme": "geo",
  "zones": [
   "Afrique",
   "Asie"
  ],
  "geo": [
   {
    "name": "Alger, Algérie",
    "label": "Algérie",
    "coords": [
     3.0588,
     36.7538
    ]
   },
   {
    "name": "Nord du Mali",
    "label": "Mali",
    "coords": [
     0.99,
     20.2
    ]
   }
  ],
  "title": "L'Algérie récupère six otages chinois détenus plus d'un an par le groupe État islamique au Sahel",
  "summary": "L'armée algérienne a récupéré dimanche 20 décembre six Chinois retenus depuis plus d'un an par un groupe lié à l'État islamique au Sahel. Alger parle d'une opération de renseignement. Les six hommes, en bonne santé, doivent être remis à leur ambassade. Personne ne dit si une rançon a été versée [1][2][3].",
  "points": [
   "Le ministère algérien de la Défense évoque une opération « de qualité », menée par les services de sécurité de l'armée [2]. Il ne donne ni le lieu exact ni le déroulé [3].",
   "Selon plusieurs médias, les otages étaient détenus au Mali, pays voisin où des groupes djihadistes tiennent de vastes zones rurales [2][4].",
   "Ils ont été transportés par avion de Bordj Badji Mokhtar, à la frontière malienne, jusqu'à la base de Boufarik, près d'Alger, où des médecins les ont examinés [5].",
   "Le ministre des Affaires étrangères, Ahmed Attaf, a annoncé la nouvelle à l'ambassadeur de Chine, Dong Guangli, qui a remercié les autorités algériennes [2][3].",
   "L'affaire n'est pas isolée. Le 16 décembre, l'armée malienne a annoncé avoir libéré 18 autres Chinois, enlevés le 11 décembre sur des sites miniers de Yanfolila, près de la Guinée [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : les Chinois sont devenus une cible au Sahel, parce que ce sont eux qui y travaillent encore, dans les mines et sur les chantiers.",
   "Le modèle des groupes armés est simple et cruel. Enlever des étrangers rapporte de l'argent, fait fuir les entreprises et prouve que l'État ne contrôle plus son territoire. Quand une mine ferme, le pays perd des emplois et des impôts (lecture Geonomix).",
   "Pour Alger, c'est un succès diplomatique. Ses relations avec la junte malienne ont été très tendues ces dernières années. En rendant ses citoyens à Pékin, son grand partenaire, elle rappelle qu'elle reste un acteur incontournable de la région (lecture Geonomix).",
   "Pékin est face à un choix. Il investit beaucoup en Afrique, mais refuse en général d'envoyer des soldats protéger ses ouvriers. Plus les enlèvements augmentent, plus cette position devient difficile à tenir (lecture Geonomix)."
  ],
  "forMe": "Le Mali est un grand producteur d'or, et sa région compte pour l'uranium et le lithium. L'insécurité rend ces métaux plus chers et plus rares. Elle pousse aussi des familles sur les routes, vers l'Algérie, puis parfois vers l'Europe.",
  "figures": [
   {
    "value": "6 otages",
    "label": "chinois récupérés par l'armée algérienne",
    "src": 1
   },
   {
    "value": "Plus d'un an",
    "label": "de captivité au Sahel",
    "src": 1
   },
   {
    "value": "18 ouvriers",
    "label": "chinois libérés au Mali quelques jours plus tôt",
    "src": 6
   }
  ],
  "dossiers": [],
  "culture": [],
  "sources": [
   {
    "short": "Agence Anadolu",
    "name": "Agence Anadolu, « Algeria says 6 Chinese nationals kidnapped by ISIS-linked group in Sahel rescued » (décembre 2026)",
    "url": "https://aa.com.tr/en/middle-east/algeria-says-6-chinese-nationals-kidnapped-by-isis-linked-group-in-sahel-rescued/4166688"
   },
   {
    "short": "El Watan",
    "name": "El Watan, « Sahel : Alger obtient la libération de six otages chinois détenus au Mali » (décembre 2026)",
    "url": "https://elwatan.dz/sahel-alger-obtient-la-liberation-de-six-otages-chinois-detenus-au-mali/"
   },
   {
    "short": "Algérie360",
    "name": "Algérie360, « Six otages chinois libérés au Sahel : l'armée algérienne réussit une opération délicate » (décembre 2026)",
    "url": "https://www.algerie360.com/otages-chinois-liberes-sahel-armee-algerienne/"
   },
   {
    "short": "Modern Ghana",
    "name": "Modern Ghana, « Algeria Frees Six Chinese Nationals Held Hostage for More Than a Year in Mali » (décembre 2026)",
    "url": "https://www.modernghana.com/news/1555799/algeria-frees-six-chinese-nationals-held-hostage.html"
   },
   {
    "short": "Daily News Egypt",
    "name": "Daily News Egypt, « Chinese hostages: Algeria says it recovered 6 from Mali » (décembre 2026)",
    "url": "https://africa.dailynewsegypt.com/algeria-chinese-hostages-mali/"
   },
   {
    "short": "Africa Radio",
    "name": "Africa Radio, « Mali : 18 Chinois enlevés sur des sites miniers libérés par l'armée, selon Bamako » (décembre 2026)",
    "url": "https://www.africaradio.com/actualite-117896-mali-18-chinois-enleves-sur-des-sites-miniers-liberes-par-l-armee-selon-bamako"
   }
  ]
 },
 {
  "id": "2026-12-23-royaume-uni-croissance-revisee-pouvoir-achat-a-l-arret",
  "date": "2026-12-23",
  "region": "Europe",
  "theme": "eco",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Londres, Royaume-Uni",
    "label": "Royaume-Uni",
    "coords": [
     -0.1276,
     51.5072
    ]
   }
  ],
  "title": "Royaume-Uni : l'économie avance, pas le portefeuille des ménages, et la facture d'énergie va bondir en janvier",
  "summary": "L'office statistique britannique a revu à la baisse la croissance de l'été, de 0,7 % à 0,6 %. Surtout, le revenu réel par habitant n'a pas augmenté du tout. Et en janvier, les tarifs de l'énergie des ménages doivent monter de plus de 25 % [1][2][3].",
  "points": [
   "Le chiffre a été publié mardi 22 décembre. Les économistes interrogés par Reuters s'attendaient à ce qu'il reste à 0,7 % [2].",
   "Sur un an, l'économie britannique a grandi de 1,8 %, au lieu de 1,9 % annoncé d'abord [2].",
   "Les services tirent le pays, avec 0,8 % de hausse. La construction, elle, recule de 1,3 %, presque deux fois plus que la première estimation [2].",
   "Le logement neuf s'effondre : l'activité privée y baisse de 7 % en un trimestre [1].",
   "Les ménages puisent dans leurs économies : la part du revenu mise de côté est tombée à 7,9 % [2].",
   "« Le tableau d'ensemble reste à peu près le même », tempère Liz McKeon, directrice à l'office statistique [2].",
   "Bonne surprise pour l'État : il n'a emprunté que 8,7 milliards de livres en novembre, contre 10,5 milliards attendus [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : un pays peut s'enrichir sans que ses habitants le sentent. La croissance compte ce qui est produit ; le pouvoir d'achat dépend de ce qui reste une fois les prix payés.",
   "Le trou de l'été s'explique ainsi : les salaires montent, mais les prix aussi, et le résultat est nul. Pour continuer à consommer, les familles épargnent moins. Cela marche un trimestre ou deux, pas des années (lecture Geonomix).",
   "Janvier sera difficile. L'énergie va prendre plus de 25 % d'un coup [3]. Le Royaume-Uni importe beaucoup de gaz, et le conflit autour d'Ormuz a renchéri le gaz liquéfié. Chaque livre de chauffage en plus est une livre en moins pour les commerces (lecture Geonomix).",
   "La banque centrale est coincée. Baisser les taux aiderait le bâtiment et les emprunteurs. Mais si l'énergie fait repartir l'inflation, elle devra attendre. Sa prochaine réunion est prévue le 4 février [4]."
  ],
  "forMe": "La France vit une histoire proche : des chiffres corrects, mais l'impression que tout coûte plus cher. Pour savoir où tu en es, compare la hausse de ton salaire à celle des prix, pas à la croissance. Et si tu vas à Londres, l'hiver y sera cher.",
  "figures": [
   {
    "value": "0,6 %",
    "label": "de croissance au 3e trimestre, au lieu de 0,7 %",
    "src": 2
   },
   {
    "value": "0 %",
    "label": "de hausse du revenu réel par habitant",
    "src": 1
   },
   {
    "value": "+25 %",
    "label": "au moins sur les tarifs de l'énergie en janvier",
    "src": 3
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "4 février 2027",
    "what": "Première décision de taux de la Banque d'Angleterre en 2027 [4]."
   }
  ],
  "sources": [
   {
    "short": "Investing.com",
    "name": "Investing.com, « UK Q3 GDP growth revised down to 0.6%, misses forecast as living standards stall » (22 décembre 2026)",
    "url": "https://investing.com/news/economy-news/uk-q3-gdp-growth-revised-down-to-06-misses-forecast-as-living-standards-stall-5099583"
   },
   {
    "short": "PIQ Markets",
    "name": "PIQ Markets, « UK third-quarter GDP growth revised down to 0.6%, ONS says » (22 décembre 2026)",
    "url": "https://piqmarkets.com/story/uk-third-quarter-gdp-growth-revised-down-to-0-6-ons-says"
   },
   {
    "short": "RTÉ",
    "name": "RTÉ, « UK economic growth revised down in third quarter » (22 décembre 2026)",
    "url": "https://www.rte.ie/news/business/2026/1222/1603737-uk-third-quarter-gdp-figures/"
   },
   {
    "short": "Macrosetup",
    "name": "Macrosetup, « Central bank meeting dates 2027: FOMC, ECB, BoE MPC, RBA »",
    "url": "https://www.macrosetup.com/central-bank-meeting-dates-2027"
   }
  ]
 },
 {
  "id": "2026-12-23-nvidia-note-abaissee-sp-aa-moins",
  "date": "2026-12-23",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord",
   "Asie"
  ],
  "geo": [
   {
    "name": "Santa Clara, Californie, États-Unis",
    "label": "États-Unis",
    "coords": [
     -121.9552,
     37.3541
    ]
   }
  ],
  "title": "Nvidia puni par S&P : la note du roi des puces est abaissée, non pour ses comptes, mais pour sa façon de se surveiller",
  "summary": "L'agence S&P Global a abaissé d'un cran la note de crédit de Nvidia, de AA à AA-, mardi 22 décembre. Elle critique des contrôles internes défaillants, alors que l'entreprise est visée par des enquêtes sur des puces parties en Chine. L'action a perdu environ 4,5 % dans la journée [1][2][3].",
  "points": [
   "S&P ajoute une perspective « négative » : une nouvelle baisse reste possible, surtout si des enquêteurs jugent que Nvidia a mal informé sur son activité en Chine [2][3].",
   "L'agence ne critique pas l'argent : elle juge les finances « solides ». Ce qui l'inquiète, ce sont « de possibles violations des contrôles à l'exportation » et les enquêtes en cours [4].",
   "Nvidia a reconnu que des signalements visant un ancien dirigeant ne sont jamais arrivés aux bons responsables [4].",
   "Des cadres n'ont pas non plus déclaré des relations personnelles, comme l'exige le règlement interne. L'entreprise assure que ses comptes n'en sont pas faussés [4].",
   "La note de court terme ne bouge pas, à A-1+, la meilleure possible [3]. L'agence concurrente Moody's garde Aa1, mais avait déjà retiré sa perspective positive en novembre [3].",
   "L'action baissait déjà avant l'annonce, à cause de la loi votée lundi pour couper la Chine des puces d'IA les plus puissantes [2]. Le Nasdaq a fini en recul de 1,1 % [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : une entreprise peut crouler sous l'argent et perdre malgré tout la confiance. S&P ne dit pas « Nvidia ne pourra pas payer », mais « nous ne sommes pas sûrs qu'elle nous dise tout ».",
   "Pourquoi un seul cran compte-t-il ? Parce que Nvidia prête aussi sa bonne réputation. Elle garantit jusqu'à 118 milliards de dollars d'engagements pour des partenaires, surtout pour un campus d'OpenAI dans l'Ohio [3]. Si le garant paraît moins sûr, les prêteurs de ces projets demandent plus cher.",
   "Les premières garanties de l'Ohio ne commencent qu'à l'exercice 2029, et Nvidia n'a encore rien eu à payer [3]. Le risque n'est donc pas immédiat. Mais il montre combien les géants de l'IA dépendent les uns des autres : le vendeur de puces se porte garant de ses propres clients (lecture Geonomix).",
   "Reste la géopolitique. Washington veut empêcher la Chine d'obtenir ces puces, et Pékin promet de répliquer. Nvidia se retrouve au milieu, surveillée par la justice américaine et suspecte aux yeux des deux capitales (lecture Geonomix)."
  ],
  "forMe": "Nvidia pèse lourd dans les fonds « Monde » et « États-Unis » vendus par les banques françaises. Si tu as une assurance-vie ou un PEA investi en actions, tu en as sans doute un morceau. Regarde quelle part de ton épargne dépend de quelques géants.",
  "figures": [
   {
    "value": "AA → AA-",
    "label": "la note de Nvidia chez S&P, un cran de moins",
    "src": 1
   },
   {
    "value": "118 Md$",
    "label": "de garanties accordées par Nvidia à des partenaires",
    "src": 3
   },
   {
    "value": "−4,5 %",
    "label": "l'action Nvidia mardi, environ",
    "src": 3
   }
  ],
  "dossiers": [
   "semi-conducteurs",
   "sanctions"
  ],
  "culture": [],
  "next": [
   {
    "when": "10 janvier 2027",
    "what": "Fin de la trêve commerciale entre Washington et Pékin, dont dépend une partie des ventes de puces [6]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : une note de crédit",
    "text": "Quand une entreprise emprunte, les prêteurs veulent savoir si elle remboursera. Des agences comme S&P, Moody's et Fitch leur donnent une note, comme à l'école. AAA est la meilleure. Viennent ensuite AA+, AA, AA-, puis A, BBB, et ainsi de suite. Plus la note baisse, plus le taux demandé monte, car le risque semble plus grand. La « perspective » dit dans quel sens la note pourrait bouger. Nvidia, à AA-, reste dans le haut du tableau : elle passe de très bonne élève à bonne élève surveillée."
   }
  },
  "past": {
   "title": "Quand des géants perdent leur note",
   "items": [
    {
     "when": "12 mars 2009",
     "what": "S&P retire à General Electric son AAA, la meilleure note, pour AA+, en pleine crise financière [7].",
     "lesson": "L'action a gagné 12,7 % ce jour-là : les investisseurs craignaient une baisse bien plus forte [8]. Une mauvaise nouvelle attendue peut soulager."
    },
    {
     "when": "Mars 2009",
     "what": "Fitch abaisse à son tour Berkshire Hathaway, l'entreprise de Warren Buffett, de AAA à AA+ [9].",
     "lesson": "Même la meilleure réputation ne protège pas : les agences regardaient les pertes possibles sur ses placements (lecture Geonomix)."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Nvidia",
     "ticker": "NVDA",
     "move": "−4,5 %",
     "why": "Baisse d'environ 4,5 % mardi, entre la loi sur les puces et la note abaissée [3]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : non pas la dette de Nvidia, mais les promesses qu'elle a faites pour les autres.",
   "graph": [
    {
     "sym": "NVDA",
     "name": "Nvidia",
     "bench": "^NDX",
     "at": "2026-12-22"
    },
    {
     "sym": "^TNX",
     "kind": "rate",
     "name": "Taux de l'État américain à 10 ans",
     "why": "Le point de départ de tous les emprunts d'entreprises : à plus de 5 %, chaque cran de note coûte plus cher (lecture Geonomix)."
    }
   ],
   "valo": [
    {
     "value": "AA-",
     "label": "la note chez S&P, avec perspective négative [2]"
    },
    {
     "value": "Aa1",
     "label": "la note chez Moody's, plus généreuse de deux crans : comparaison Geonomix [3]"
    },
    {
     "value": "118 Md$",
     "label": "de garanties possibles pour des partenaires [3]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "S&P Global",
      "role": "agence de notation",
      "stance": "vente",
      "what": "abaisse la note et garde une perspective négative, à cause des contrôles internes et des enquêtes [1][2]."
     },
     {
      "who": "Moody's",
      "role": "agence de notation",
      "stance": "neutre",
      "what": "conserve Aa1, avec une perspective passée de positive à stable en novembre [3]."
     }
    ],
    "lecture": "Une note juge la capacité à rembourser, pas le prix de l'action. S&P et Moody's voient la même trésorerie, mais ne donnent pas le même poids aux fautes de gouvernance (lecture Geonomix) [3]."
   },
   "risques": [
    "Une nouvelle baisse si les enquêtes concluent que Nvidia a mal informé sur la Chine [2].",
    "Une seule affaire de livraisons à Taïwan, encore examinée par l'entreprise [4]."
   ]
  },
  "sources": [
   {
    "short": "Reuters (Investing.com)",
    "name": "Investing.com (Reuters), « S&P downgrades Nvidia by one notch amid governance concerns, export scrutiny » (22 décembre 2026)",
    "url": "https://www.investing.com/news/stock-market-news/sp-downgrades-nvidia-by-one-notch-amid-governance-concerns-export-scrutiny-5100827"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Nvidia stock sinks 4% as S&P cuts chip giant's credit rating » (22 décembre 2026)",
    "url": "https://finance.yahoo.com/markets/article/nvidia-stock-extends-losses-as-sp-cuts-chip-giants-credit-rating-175130150.html"
   },
   {
    "short": "investingLive",
    "name": "investingLive, « S&P cuts Nvidia's credit rating, why it matters for $118 billion of AI guarantees » (décembre 2026)",
    "url": "https://investinglive.com/stocks/icymi-s-p-cuts-nvidia-s-credit-rating-why-it-matters-for-118-billion-of-ai-guarantees/"
   },
   {
    "short": "The Korea Times",
    "name": "The Korea Times, « S&P downgrades Nvidia by one notch amid governance concerns, export scrutiny » (23 décembre 2026)",
    "url": "https://www.koreatimes.co.kr/world/20261223/sp-downgrades-nvidia-by-one-notch-amid-governance-concerns-export-scrutiny"
   },
   {
    "short": "Eurasia Business News",
    "name": "Eurasia Business News, « Wall Street Falls as Tech Stocks and Nvidia Slide » (23 décembre 2026)",
    "url": "https://eurasiabusinessnews.com/2026/12/23/stock-market-today-december-22-2026-chip-export-curbs-and-nvidia-downgrade-end-wall-streets-winning-streak/"
   },
   {
    "short": "AP (ABC News)",
    "name": "AP (ABC News), « China's trade surplus edges closer to last year's record » (décembre 2026)",
    "url": "https://abcnews.com/Business/wireStory/chinas-trade-surplus-edges-closer-years-record-november-138743615"
   },
   {
    "short": "General Electric",
    "name": "General Electric, « GE Statement on S&P Ratings Action » (mars 2009)",
    "url": "https://www.ge.com/news/press-releases/ge-statement-sp-ratings-action"
   },
   {
    "short": "CNN Money",
    "name": "CNN Money, « GE loses top rating in downgrade » (12 mars 2009)",
    "url": "https://money.cnn.com/2009/03/12/news/companies/ge_credit_downgrade/index.htm"
   },
   {
    "short": "Insurance Journal",
    "name": "Insurance Journal, « Fitch Lowers Berkshire Hathaway's ‘AAA' Rating to ‘AA+' » (13 mars 2009)",
    "url": "https://www.insurancejournal.com/news/international/2009/03/13/98668.htm"
   }
  ]
 },
 {
  "id": "2026-12-23-sap-pigment-licorne-francaise-3-milliards",
  "date": "2026-12-23",
  "region": "Europe",
  "theme": "fin",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Paris, France",
    "label": "France",
    "coords": [
     2.3522,
     48.8566
    ]
   },
   {
    "name": "Walldorf, Allemagne",
    "label": "Allemagne",
    "coords": [
     8.643,
     49.3064
    ]
   }
  ],
  "title": "Une nouvelle pépite française de l'IA part à l'étranger : l'allemand SAP veut acheter Pigment pour environ 3 milliards de dollars",
  "summary": "SAP, premier éditeur de logiciels d'Europe, est entré mardi 22 décembre en négociations exclusives pour racheter Pigment. Cette entreprise parisienne aide les groupes à prévoir leurs budgets avec l'intelligence artificielle. Le prix n'est pas officiel : environ 3 milliards de dollars, selon la chaîne CNBC [1][2][3].",
  "points": [
   "CNBC cite une personne proche du dossier. Le Financial Times parle plutôt de 3 milliards d'euros, soit 3,2 milliards de dollars [4].",
   "C'est environ 30 % de plus que la valeur de Pigment lors de sa dernière levée de fonds, en octobre : 2,3 milliards de dollars [5].",
   "Les cofondateurs, Éléonore Crespo et Romain Niccoli, resteraient à la tête de l'activité [1].",
   "SAP veut faire de Pigment son outil principal de planification et le relier à Joule, son assistant d'IA [1].",
   "Rien n'est signé pour de bon : il faut consulter les représentants du personnel et obtenir l'accord des autorités. La fin de l'opération est espérée au premier semestre 2027 [2].",
   "Le fonds Scaleup Europe, dernier investisseur entré au capital, soutient la vente [5].",
   "L'action SAP cotait 201,36 dollars à New York. Elle a perdu environ 9 % depuis janvier [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : en deux jours, deux entreprises d'IA nées de Français trouvent un acheteur étranger. Après Hugging Face, courtisée par l'américain Nvidia, voici Pigment. Mais cette fois, l'acheteur est européen.",
   "Pigment remplace les immenses tableaux Excel des directions financières. Une entreprise y teste des scénarios : que se passe-t-il si le pétrole monte, si un client part, si on embauche ? SAP, lui, gère déjà la comptabilité et les stocks de milliers de grands groupes. Réunir les deux, c'est passer de « ce qui s'est passé » à « ce qui va se passer » (lecture Geonomix).",
   "SAP a aussi besoin de rassurer. Beaucoup d'investisseurs craignent que l'IA rende les logiciels classiques inutiles. Acheter une jeune entreprise qui l'utilise déjà est plus rapide que tout inventer soi-même (lecture Geonomix).",
   "Pour la France, le bilan est partagé. Les fondateurs et salariés actionnaires gagnent beaucoup, et réinvestissent souvent ailleurs. Mais une entreprise de plus ne deviendra pas un géant indépendant coté à Paris (lecture Geonomix)."
  ],
  "forMe": "Si tu étudies la finance ou l'informatique, retiens ces outils : prévoir un budget avec l'IA devient un vrai métier. Et si une jeune entreprise te propose des actions en plus du salaire, un rachat comme celui-ci est le moment où elles prennent de la valeur.",
  "figures": [
   {
    "value": "3 Md$",
    "label": "environ, le prix évoqué par la presse",
    "src": 3
   },
   {
    "value": "+30 %",
    "label": "par rapport à la valeur d'octobre, 2,3 milliards",
    "src": 5
   },
   {
    "value": "−9 %",
    "label": "l'action SAP depuis le début de 2026, environ",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "1er semestre 2027",
    "what": "Fin prévue de l'opération, si les autorités l'acceptent [2]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : les négociations exclusives",
    "text": "Quand un vendeur a choisi son acheteur favori, il accepte de ne plus parler à personne d'autre pendant un temps : c'est l'exclusivité. L'acheteur peut alors vérifier les comptes, les contrats et les brevets sans craindre une surenchère. En France, cette étape est presque obligatoire : la loi impose de consulter le comité social et économique, qui représente les salariés, avant de signer un contrat définitif. L'annonce n'est donc pas encore une vente. Mais il est assez rare qu'un projet s'arrête à ce stade (lecture Geonomix)."
   }
  },
  "past": {
   "title": "SAP et ses gros achats",
   "items": [
    {
     "when": "Novembre 2018",
     "what": "SAP rachète l'américain Qualtrics, spécialiste des sondages de clients, pour 8 milliards de dollars [6].",
     "lesson": "Le groupe l'a mis en Bourse un peu plus de deux ans plus tard : le mariage n'avait pas vraiment pris (lecture Geonomix)."
    },
    {
     "when": "28 juin 2023",
     "what": "SAP vend ses parts de Qualtrics au fonds Silver Lake et à un fonds de pension canadien, dans une opération qui valorise l'entreprise à 12,5 milliards de dollars [7].",
     "lesson": "SAP récupère environ 7,7 milliards, à peu près sa mise de départ [6]. Acheter cher ne garantit pas de grandir."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "SAP",
     "ticker": "SAP",
     "move": "+1 %",
     "why": "Le titre coté à New York gagnait environ 1 % avant l'ouverture, le jour de l'annonce [3]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : la prime payée en deux mois, et ce que SAP a fait de ses achats passés.",
   "graph": [
    {
     "sym": "SAP.DE",
     "name": "SAP",
     "bench": "^GDAXI",
     "at": "2026-12-22"
    }
   ],
   "valo": [
    {
     "value": "≈ 30 %",
     "label": "de plus que la valeur d'octobre [5]"
    },
    {
     "value": "3 à 3,2 Md$",
     "label": "selon CNBC et le Financial Times, non confirmé [4]"
    },
    {
     "value": "≈ 37 %",
     "label": "du prix payé pour Qualtrics en 2018 (3 milliards contre 8) : calcul Geonomix [3][6]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "SAP",
      "role": "l'acheteur",
      "stance": "achat",
      "what": "veut proposer une planification d'entreprise « autonome », pilotée par l'IA [1]."
     },
     {
      "who": "Le marché",
      "stance": "neutre",
      "what": "réagit peu, avec environ 1 % de hausse avant l'ouverture à New York [3]."
     }
    ],
    "lecture": "Pour un groupe de la taille de SAP, 3 milliards restent digestes. Le marché attend surtout de voir si l'IA fait vendre plus de logiciels (lecture Geonomix) [3]."
   },
   "risques": [
    "L'accord n'est pas définitif : consultation du personnel et feu vert des autorités [2].",
    "Les fondateurs restent aux commandes, mais leur départ ferait perdre une partie de ce qui est acheté (lecture Geonomix) [1]."
   ]
  },
  "sources": [
   {
    "short": "SAP",
    "name": "SAP, « SAP to Acquire Pigment to Deliver Autonomous Enterprise Planning » (22 décembre 2026)",
    "url": "https://news.sap.com/2026/12/sap-to-acquire-pigment-deliver-autonomous-enterprise-planning/"
   },
   {
    "short": "Tech.eu",
    "name": "Tech.eu, « SAP enters exclusive talks to acquire French enterprise planning company Pigment » (22 décembre 2026)",
    "url": "https://tech.eu/2026/12/22/sap-enters-exclusive-talks-to-acquire-french-enterprise-planning-company-pigment/"
   },
   {
    "short": "StockAnalysis",
    "name": "StockAnalysis, « SAP in exclusive talks to buy AI planning startup Pigment at reported $3B price » (décembre 2026)",
    "url": "https://stockanalysis.com/news/sap-pigment-exclusive-talks-acquisition/"
   },
   {
    "short": "The Next Web",
    "name": "The Next Web, « SAP moves to buy French AI planning startup Pigment in a reported €3bn deal » (décembre 2026)",
    "url": "https://thenextweb.com/news/sap-pigment-acquisition-exclusive-talks-3bn"
   },
   {
    "short": "TFN",
    "name": "Tech Funding News, « SAP in exclusive talks to buy French AI planning startup Pigment, valued at $2.3B in October » (décembre 2026)",
    "url": "https://techfundingnews.com/sap-in-exclusive-talks-to-buy-french-ai-planning-startup-pigment-valued-at-2-3b-in-october/"
   },
   {
    "short": "TechTarget",
    "name": "TechTarget, « SAP agrees to sell Qualtrics stake for $7.7B » (2023)",
    "url": "https://www.techtarget.com/enterprise-software/news/365532612/SAP-agrees-to-sell-Qualtrics-stake-for-77B?amp=1"
   },
   {
    "short": "SAP",
    "name": "SAP, « SAP Completes Sale of Its Stake in Qualtrics » (28 juin 2023)",
    "url": "https://news.sap.com/2023/06/sap-completes-sale-of-its-stake-in-qualtrics-as-silver-lake-and-cpp-investments-complete-qualtrics-acquisition/"
   }
  ]
 },
 {
  "id": "2026-12-23-sfr-vendu-20-35-milliards-bouygues-free-orange",
  "date": "2026-12-23",
  "region": "Europe",
  "theme": "fin",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Paris, France",
    "label": "France",
    "coords": [
     2.28,
     48.833
    ]
   }
  ],
  "title": "SFR : le contrat est signé à 20,35 milliards d'euros, la France se prépare à passer de quatre opérateurs à trois",
  "summary": "Bouygues Telecom, Free et Orange ont signé samedi 19 décembre l'accord ferme pour racheter SFR à Altice, le groupe de Patrick Drahi, et le découper entre eux. Ils versent 750 millions d'euros tout de suite. Mais le gendarme de la concurrence peut encore tout bloquer, et sa réponse prendra du temps [1][2].",
  "points": [
   "Bouygues paiera environ 42 % du total, Free 31 % et Orange 27 % [2].",
   "Les 750 millions servent d'acompte sur le prix, ou d'indemnité si l'opération échoue dans certains cas [1].",
   "La veille, un accord social a été signé avec les syndicats Unsa, CFDT et CFTC [3]. Un emploi est promis aux 8 000 salariés concernés, et 5 000 recevront une offre de CDI chez l'un des trois acheteurs [4][1].",
   "Les clients de la marque RED iraient chez Free, ceux de Prixtel chez Bouygues Telecom, si les autorités acceptent [5].",
   "Bruxelles a confié le dossier à l'Autorité de la concurrence française, qui prévoit au moins 18 mois d'examen à partir de juillet 2026 [6].",
   "La vente n'aboutirait donc pas avant fin 2027. Il faudrait ensuite 30 mois pour déplacer tous les abonnés, soit jusqu'en 2030 [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : c'est la fin annoncée d'une époque. Depuis l'arrivée de Free dans le mobile, en 2012, la France a quatre opérateurs et des forfaits parmi les moins chers d'Europe. Il en resterait trois.",
   "Pourquoi SFR est-il à vendre ? Son propriétaire, Altice, a grandi en empruntant énormément. Quand les taux ont monté, cette dette est devenue trop lourde. Vendre SFR est le moyen de rembourser les prêteurs (lecture Geonomix).",
   "D'où vient l'argent ? Des trois rivaux, chacun payant pour la part qu'il récupère : clients, antennes ou fréquences. Aucun n'aurait eu le droit d'acheter SFR seul, car il serait devenu trop dominant. Se le partager est leur réponse au problème (lecture Geonomix).",
   "Le gendarme de la concurrence devra choisir entre deux risques. Avec trois opérateurs, chacun a moins de raisons de baisser ses prix. Avec un quatrième trop endetté, le réseau de millions de clients pourrait vieillir faute d'investissement. Il peut accepter en imposant des conditions (lecture Geonomix)."
  ],
  "forMe": "Si tu es chez SFR, rien ne change pour l'instant : ton contrat, ton numéro et ton prix restent les mêmes. Tu n'as aucune démarche à faire. Méfie-toi surtout des appels qui te demandent de « transférer ta ligne » en urgence : ce sont des arnaques.",
  "figures": [
   {
    "value": "20,35 Md€",
    "label": "la valeur de SFR dans le contrat signé",
    "src": 2
   },
   {
    "value": "42 %, 31 %, 27 %",
    "label": "la part de Bouygues, de Free et d'Orange",
    "src": 2
   },
   {
    "value": "750 M€",
    "label": "versés dès la signature",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "Fin 2027 au plus tôt",
    "what": "Décision de l'Autorité de la concurrence et fin possible de la vente [6]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : la valeur d'entreprise",
    "text": "« 20,35 milliards de valeur d'entreprise » ne veut pas dire que le vendeur touchera cette somme. La valeur d'entreprise, c'est le prix de l'activité entière, dettes comprises. Imagine une maison vendue 300 000 euros, avec un crédit de 200 000 euros encore à rembourser : le propriétaire ne garde que 100 000 euros. Ici, c'est pareil : on prend le prix, on enlève les dettes, on ajoute l'argent en caisse. De plus, le contrat prévoit des ajustements. Si SFR perd beaucoup de clients d'ici à 2027, la somme finale pourra changer (lecture Geonomix)."
   }
  },
  "past": {
   "title": "SFR et les mariages des télécoms français",
   "items": [
    {
     "when": "Avril 2014",
     "what": "Vivendi vend SFR à Numericable, la filiale câble d'Altice, dans une offre d'environ 17 milliards d'euros, dont 13,5 milliards en argent et 20 % du nouveau groupe [7].",
     "lesson": "Bouygues Telecom était déjà candidat et avait perdu. Douze ans plus tard, il récupère la plus grosse part (lecture Geonomix)."
    },
    {
     "when": "1er avril 2016",
     "what": "Orange et Bouygues Telecom abandonnent leur projet de mariage après des mois de discussions [8].",
     "lesson": "Le lundi suivant, les actions des télécoms ont chuté à Paris : le marché craignait une nouvelle guerre des prix [8]."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Bouygues",
     "ticker": "EN",
     "why": "Il prend la plus grosse part, environ 42 %, soit près de 8,5 milliards d'euros (calcul Geonomix) [2]."
    },
    {
     "name": "Orange",
     "ticker": "ORA",
     "why": "Il prend environ 27 %, soit près de 5,5 milliards (calcul Geonomix) [2]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : la facture de chacun, et le temps que l'argent restera bloqué avant de rapporter.",
   "graph": [
    {
     "sym": "EN.PA",
     "name": "Bouygues",
     "bench": "^FCHI",
     "at": "2026-12-21"
    },
    {
     "sym": "ORA.PA",
     "name": "Orange",
     "bench": "^FCHI",
     "at": "2026-12-21"
    }
   ],
   "valo": [
    {
     "value": "≈ 8,5 Md€",
     "label": "la part de Bouygues (42 % de 20,35 milliards) : calcul Geonomix [2]"
    },
    {
     "value": "≈ 6,3 Md€",
     "label": "celle de Free (31 %) : calcul Geonomix [2]"
    },
    {
     "value": "≈ 5,5 Md€",
     "label": "celle d'Orange (27 %) : calcul Geonomix [2]"
    },
    {
     "value": "+20 %",
     "label": "environ, par rapport aux 17 milliards de 2014, sans compter l'inflation : calcul Geonomix [2][7]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Les trois acheteurs",
      "role": "Bouygues, Free, Orange",
      "stance": "achat",
      "what": "s'engagent fermement et versent 750 millions sans attendre les autorités [1]."
     },
     {
      "who": "XTB",
      "role": "courtier",
      "stance": "neutre",
      "what": "rappelle qu'il faut encore l'accord des autorités de la concurrence [2]."
     }
    ],
    "lecture": "Le marché aime les secteurs avec moins de concurrents, car les prix y résistent mieux. Le gendarme de la concurrence existe précisément pour l'empêcher (lecture Geonomix) [6]."
   },
   "risques": [
    "Un refus, ou des conditions trop dures, de l'Autorité de la concurrence [6].",
    "La fuite des abonnés de SFR pendant deux ans d'attente (lecture Geonomix) [6]."
   ]
  },
  "sources": [
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance France, « Bouygues, Free et Orange signent un accord pour racheter SFR pour 20,35 milliards € » (19 décembre 2026)",
    "url": "https://fr.finance.yahoo.com/actualites/bouygues-free-orange-signent-accord-120933652.html"
   },
   {
    "short": "XTB",
    "name": "XTB, « Action Bouygues : rachat de SFR à 20,35 Md€ signé avec Orange et Free » (décembre 2026)",
    "url": "https://www.xtb.com/fr/analyses-marches/action-bouygues-rachat-sfr-20-milliards"
   },
   {
    "short": "TechPi",
    "name": "TechPi, « Rachat de SFR signé : ce qui change pour les abonnés » (décembre 2026)",
    "url": "https://techpi.fr/rachat-sfr-bouygues-free-orange-signature-abonnes/"
   },
   {
    "short": "Clubic",
    "name": "Clubic, « Orange, Free et Bouygues Telecom signent enfin pour racheter SFR, et promettent un emploi à 8 000 salariés » (décembre 2026)",
    "url": "https://www.clubic.com/actualite-645181-orange-free-et-bouygues-telecom-signent-enfin-pour-racheter-sfr-et-promettent-un-emploi-a-8-000-salaries.html"
   },
   {
    "short": "Journal du Geek",
    "name": "Journal du Geek, « Rachat de SFR : la vente est officiellement signée, mais les abonnés vont devoir patienter » (21 décembre 2026)",
    "url": "https://journaldugeek.com/2026/12/21/rachat-de-sfr-la-vente-est-officiellement-signee-mais-les-abonnes-vont-devoir-patienter"
   },
   {
    "short": "JeChange",
    "name": "JeChange, « Rachat de SFR : fin 2027 au plus tôt, puis 30 mois de transition, la migration des abonnés pourrait durer jusqu'en 2030 » (2026)",
    "url": "https://www.jechange.fr/telecom/mobile/news/rachat-sfr-fin-2027-30-mois-transition-migration-abonnes-2030"
   },
   {
    "short": "Telecoms.com",
    "name": "Telecoms.com, « Vivendi accepts Altice's offer for SFR » (avril 2014)",
    "url": "https://www.telecoms.com/enterprise-telecoms/vivendi-accepts-altice-s-offer-for-sfr"
   },
   {
    "short": "Mobile World Live",
    "name": "Mobile World Live, « Orange et Bouygues renoncent à l'union » (avril 2016)",
    "url": "https://www.mobileworldlive.com/french/orange-et-bouygues-renoncent-a-lunion/"
   }
  ]
 },
 {
  "id": "2026-12-23-amgen-souffle-7-1-milliards-arn",
  "date": "2026-12-23",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Thousand Oaks, Californie, États-Unis",
    "label": "États-Unis",
    "coords": [
     -118.8376,
     34.1706
    ]
   }
  ],
  "title": "« 7,1 milliards de dollars » pour des médicaments qui n'existent pas encore : l'accord Amgen-Soufflé décortiqué",
  "summary": "Le géant américain Amgen s'allie à Soufflé Therapeutics, une jeune société qui veut éteindre les gènes malades, cellule par cellule. L'accord est présenté comme valant 7,1 milliards de dollars. En réalité, seuls 500 millions sont versés tout de suite : le reste dépend de découvertes à venir [1][2].",
  "points": [
   "L'annonce date de lundi 21 décembre. Elle porte sur plusieurs années de recherche commune [1].",
   "Amgen verse 500 millions de dollars à la signature. Il promet aussi d'acheter pour 150 à 200 millions d'actions de Soufflé, sous conditions [1].",
   "Le plus gros morceau, jusqu'à 6,35 milliards, ne sera payé que si des étapes sont franchies : essais réussis, autorisations, ventes [1].",
   "Amgen peut quitter l'accord avec un préavis de 90 jours, relève le site The Inference, qui a lu le document remis aux autorités boursières [2].",
   "La technique s'appelle ARN interférent. Aujourd'hui, elle atteint surtout le foie. Soufflé affirme savoir viser d'autres cellules du corps [3].",
   "Soufflé garde pour elle ses recherches sur le cœur et les muscles, exclues de l'accord [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : dans la pharmacie, le chiffre du titre est un maximum, rarement un chèque. Ici, l'argent presque certain représente moins d'un dixième du total.",
   "Pourquoi payer 500 millions sans médicament ? Parce que les brevets ne durent pas. Un traitement vedette perd ses ventes quand les copies arrivent. Un laboratoire doit donc acheter en permanence les idées qui le feront vivre dans dix ans (lecture Geonomix).",
   "L'ARN interférent est prometteur : au lieu de corriger une protéine déjà fabriquée, il détruit le message qui ordonne de la fabriquer. Le problème, c'est l'adresse. Le foie filtre le sang et capte ces molécules facilement. Atteindre un autre organe, sans toucher le reste, est bien plus difficile (lecture Geonomix).",
   "La formule répartit le risque. Soufflé reçoit de quoi travailler longtemps sans se vendre. Amgen limite sa perte si la science échoue. Le vrai verdict viendra des premiers essais chez l'humain, dans plusieurs années (lecture Geonomix)."
  ],
  "forMe": "Quand tu lis « accord à 7 milliards » en biotechnologie, cherche le mot « upfront », le paiement initial : c'est le seul argent sûr. Et ne prends pas cette annonce pour un traitement proche : entre le laboratoire et la pharmacie, il faut souvent plus de dix ans.",
  "figures": [
   {
    "value": "500 M$",
    "label": "versés tout de suite, sur 7,1 milliards annoncés",
    "src": 1
   },
   {
    "value": "6,35 Md$",
    "label": "qui dépendent de succès futurs",
    "src": 1
   },
   {
    "value": "90 jours",
    "label": "de préavis suffisent à Amgen pour partir",
    "src": 2
   }
  ],
  "dossiers": [],
  "culture": [],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : le paiement par étapes",
    "text": "Un accord de recherche ressemble à un chantier payé par morceaux. Il y a d'abord l'acompte, versé à la signature. Viennent ensuite les « étapes » : une somme si un candidat médicament entre en essai, une autre s'il est autorisé, d'autres encore si les ventes dépassent un seuil. Enfin, une part des ventes, appelée redevance. On additionne tous les paiements possibles pour obtenir le chiffre du titre. Comme la plupart des projets échouent en route, le total n'est presque jamais atteint (lecture Geonomix)."
   }
  },
  "past": {
   "title": "Quand les laboratoires misent sur l'ARN",
   "items": [
    {
     "when": "18 novembre 2021",
     "what": "Le danois Novo Nordisk rachète Dicerna pour 3,3 milliards de dollars, 80 % au-dessus de son cours de Bourse [4].",
     "lesson": "Les deux travaillaient ensemble depuis 2019 [4]. Un partenariat est souvent un essai avant le mariage."
    },
    {
     "when": "26 octobre 2025",
     "what": "Novartis achète Avidity environ 12 milliards de dollars, pour amener l'ARN dans les muscles, avec une prime de 46 % [5].",
     "lesson": "Le titre d'Avidity s'est envolé, celui de Novartis a un peu baissé [6] : c'est l'acheteur qui prend le risque."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Amgen",
     "ticker": "AMGN",
     "move": "−0,8 %",
     "why": "L'action a cédé 0,78 % le jour de l'annonce [7]. Un acompte de 500 millions pèse peu pour un groupe de cette taille."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : la différence entre l'argent sûr et l'argent promis.",
   "graph": [
    {
     "sym": "AMGN",
     "name": "Amgen",
     "bench": "^GSPC",
     "at": "2026-12-21"
    }
   ],
   "valo": [
    {
     "value": "≈ 7 %",
     "label": "du total est versé à la signature (500 millions sur 7,1 milliards) : calcul Geonomix [1]"
    },
    {
     "value": "650 à 700 M$",
     "label": "en comptant l'achat prévu d'actions : calcul Geonomix [1]"
    },
    {
     "value": "≈ 89 %",
     "label": "dépend d'étapes futures (6,35 sur 7,1 milliards) : calcul Geonomix [1]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Amgen",
      "role": "l'acheteur",
      "stance": "achat",
      "what": "présente un accord stratégique large, sur plusieurs années [1]."
     },
     {
      "who": "The Inference",
      "role": "site d'analyse",
      "stance": "neutre",
      "what": "estime que seuls 650 millions environ sont presque certains [2]."
     },
     {
      "who": "FirstWord Pharma",
      "role": "presse spécialisée",
      "stance": "neutre",
      "what": "rappelle que l'expérience d'Amgen dans l'ARN interférent reste limitée [8]."
     }
    ],
    "lecture": "Les avis portent sur la même question : la technique de Soufflé marchera-t-elle hors du foie ? Personne ne le sait encore (lecture Geonomix) [2][8]."
   },
   "risques": [
    "L'échec scientifique, le plus fréquent dans ce métier (lecture Geonomix) [2].",
    "Le droit d'Amgen d'arrêter en 90 jours, qui fragilise surtout Soufflé [2]."
   ]
  },
  "sources": [
   {
    "short": "Amgen",
    "name": "Amgen, « Amgen and Soufflé Therapeutics Announce Broad Strategic Collaboration to Advance siRNA Medicines » (21 décembre 2026)",
    "url": "https://www.amgen.com/newsroom/press-releases/2026/12/amgen-and-souffl-therapeutics-announce-broad-strategic-collaboration-to-advance-sirna-medicines"
   },
   {
    "short": "The Inference",
    "name": "The Inference, « Amgen signed a $7.1 billion RNAi deal. The filing says only about $650 million is close to certain » (décembre 2026)",
    "url": "https://theinference.org/article/amgen-signed-a-7-1-billion-rnai-deal-the-filing-says-only-about-650-million-is-close-to-certain"
   },
   {
    "short": "Pharmaphorum",
    "name": "Pharmaphorum, « Amgen mixes up a $7.1bn R&D alliance with Soufflé » (décembre 2026)",
    "url": "https://pharmaphorum.com/news/amgen-mixes-71bn-rd-alliance-souffle"
   },
   {
    "short": "BioPharma Dive",
    "name": "BioPharma Dive, « Novo Nordisk to acquire Dicerna » (18 novembre 2021)",
    "url": "https://www.biopharmadive.com/news/novo-dicerna-rnai-acquire-deal/610254/"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Novartis Agrees to Buy Avidity in $12 Billion Biotech Deal » (26 octobre 2025)",
    "url": "https://www.bloomberg.com/news/articles/2025-10-26/novartis-agrees-to-buy-avidity-biosciences-for-72-per-share"
   },
   {
    "short": "CTV News",
    "name": "CTV News, « Novartis shares slip, Avidity soars after $12 billion biotech deal » (octobre 2025)",
    "url": "https://www.ctvnews.ca/business/article/novartis-shares-slip-avidity-soars-after-12-billion-biotech-deal/"
   },
   {
    "short": "HDFC Sky",
    "name": "HDFC Sky, « Amgen Falls 0.78% on $7.1B Deal » (22 décembre 2026)",
    "url": "https://hdfcsky.com/news/amgen-falls-0-78percent-on-7-1b-deal-trane-dupont-decline-after-acquisitions-sana-surges-30-65percent-dec-22-2026"
   },
   {
    "short": "FirstWord Pharma",
    "name": "FirstWord Pharma, « Amgen bets up to $7.1B on Soufflé's cell-targeted siRNAs » (décembre 2026)",
    "url": "https://firstwordpharma.com/story/8593144"
   }
  ]
 },
 {
  "id": "2026-12-23-chubb-assa-panama-assurance-1-2-milliard",
  "date": "2026-12-23",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique latine"
  ],
  "geo": [
   {
    "name": "Panama, Panama",
    "label": "Panama",
    "coords": [
     -79.5199,
     8.9824
    ]
   }
  ],
  "title": "L'assureur Chubb s'offre l'Amérique centrale : 1,2 milliard de dollars en liquide pour le panaméen ASSA",
  "summary": "Chubb, l'un des plus grands assureurs du monde, rachète ASSA Seguros, premier assureur privé d'Amérique centrale, pour 1,2 milliard de dollars en liquide. D'un seul coup, il s'installe dans six pays, du Guatemala au Panama. L'opération, annoncée mardi 22 décembre, doit se terminer en 2027 [1][2][3].",
  "points": [
   "ASSA Seguros a été fondée en 1937 à Panama. Elle travaille aussi au Costa Rica, au Nicaragua, au Guatemala, au Honduras et au Salvador [1].",
   "Elle encaisse environ 1 milliard de dollars de primes par an, soit 11,8 % du marché de la région [2].",
   "Le lot comprend aussi deux sociétés de réassurance, aux Bermudes et aux îles Caïmans, et un courtier [3].",
   "Le vendeur, Grupo ASSA, garde ses autres investissements [1].",
   "Evan Greenberg, patron de Chubb, parle d'un « prolongement naturel » de sa stratégie en Amérique latine [2].",
   "Chubb affirme que l'achat augmentera tout de suite son bénéfice par action [2]. Son titre n'a pris qu'environ 1 % [4].",
   "Il faut encore l'accord des autorités de chaque pays [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : pour un assureur, la croissance se trouve là où les gens s'assurent encore peu. L'Amérique centrale en fait partie.",
   "Un assureur vit de deux choses : les primes encaissées, et l'argent gagné en les plaçant avant de payer les sinistres. Avec des taux américains autour de 5 %, ces placements rapportent bien. Chaque milliard de primes en plus devient donc plus intéressant (lecture Geonomix).",
   "Pourquoi acheter plutôt que s'installer ? Il faut des licences dans six pays, des agences, des courtiers et une réputation. ASSA a mis près de 90 ans à construire tout cela (lecture Geonomix).",
   "Le revers, c'est le climat et la terre. La région connaît ouragans, séismes et inondations. Chubb parie que sa taille mondiale lui permet d'absorber ces chocs mieux qu'un acteur local : une mauvaise année au Honduras est compensée par une bonne ailleurs. C'est le principe même de l'assurance (lecture Geonomix)."
  ],
  "forMe": "Ton assurance habitation suit la même logique : ta prime dépend des risques de toute une région, pas seulement de ta maison. Quand les catastrophes coûtent plus cher, tout le monde paie un peu plus. Compare les contrats une fois par an.",
  "figures": [
   {
    "value": "1,2 Md$",
    "label": "payés en liquide par Chubb",
    "src": 1
   },
   {
    "value": "11,8 %",
    "label": "la part de marché d'ASSA en Amérique centrale",
    "src": 2
   },
   {
    "value": "6 pays",
    "label": "gagnés d'un seul coup",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "2027",
    "what": "Fin prévue de l'opération, après l'accord des autorités [2]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : un achat « relutif »",
    "text": "Chubb dit que l'achat augmentera tout de suite son bénéfice par action. Les financiers appellent cela une opération « relutive ». Le calcul est simple. On prend ce que l'entreprise achetée gagne chaque année. On enlève ce que l'argent dépensé aurait rapporté s'il était resté placé. Si le résultat est positif, chaque actionnaire de Chubb a droit à une part de bénéfice un peu plus grosse. Comme Chubb paie en liquide, il ne crée pas de nouvelles actions : le gâteau grossit, mais le nombre de parts ne change pas. Cela ne dit pas si le prix payé est bon (lecture Geonomix)."
   }
  },
  "past": {
   "title": "Chubb s'est construit en rachetant",
   "items": [
    {
     "when": "1er juillet 2015",
     "what": "L'assureur ACE achète Chubb pour 28,3 milliards de dollars, 30 % au-dessus de son cours de Bourse, puis prend son nom [5].",
     "lesson": "L'acheteur a gardé le nom de l'acheté, plus connu : dans l'assurance, la réputation est un actif (lecture Geonomix)."
    },
    {
     "when": "1er juillet 2022",
     "what": "Chubb boucle l'achat des activités asiatiques de Cigna, dans six marchés dont la Corée et Taïwan, pour 5,36 milliards de dollars [6].",
     "lesson": "Même recette qu'aujourd'hui : acheter d'un coup une présence dans toute une région. Le prix final avait baissé, à cause des taux et des monnaies [7]."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Chubb",
     "ticker": "CB",
     "move": "+1 %",
     "why": "L'action a gagné environ 1 % après l'annonce : l'achat est petit à l'échelle du groupe [4]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : le prix comparé aux primes encaissées.",
   "graph": [
    {
     "sym": "CB",
     "name": "Chubb",
     "bench": "^GSPC",
     "at": "2026-12-22"
    }
   ],
   "valo": [
    {
     "value": "≈ 1,2 ×",
     "label": "le prix rapporté aux primes annuelles (1,2 milliard pour 1 milliard) : calcul Geonomix [2]"
    },
    {
     "value": "11,8 %",
     "label": "de part de marché régionale [2]"
    },
    {
     "value": "≈ 4 %",
     "label": "du prix payé pour Chubb en 2015 (1,2 contre 28,3 milliards) : calcul Geonomix [1][5]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Evan Greenberg",
      "role": "patron de Chubb",
      "stance": "achat",
      "what": "y voit un prolongement naturel de sa stratégie en Amérique latine [2]."
     },
     {
      "who": "Le marché",
      "stance": "neutre",
      "what": "a peu réagi, avec environ 1 % de hausse [4]."
     }
    ],
    "lecture": "Une petite réaction est logique : l'achat élargit la carte de Chubb plus que ses bénéfices (lecture Geonomix) [4]."
   },
   "risques": [
    "Les catastrophes naturelles, fréquentes dans la région (lecture Geonomix) [2].",
    "Six pays, donc six autorités à convaincre (lecture Geonomix) [2]."
   ]
  },
  "sources": [
   {
    "short": "Reuters (MarketScreener)",
    "name": "MarketScreener (Reuters), « Chubb to Buy Central American Insurer ASSA Seguros for $1.2 Billion » (22 décembre 2026)",
    "url": "https://www.marketscreener.com/news/chubb-to-buy-central-american-insurer-assa-seguros-for-1-2-billion-ce7850d3d081f226"
   },
   {
    "short": "Insurance Journal",
    "name": "Insurance Journal, « Chubb to Acquire Top Privately Held Central American Insurer for $1.2 Billion » (22 décembre 2026)",
    "url": "https://www.insurancejournal.com/news/international/2026/12/22/896814.htm"
   },
   {
    "short": "LatinFinance",
    "name": "LatinFinance, « Chubb to buy ASSA Seguros » (22 décembre 2026)",
    "url": "https://latinfinance.com/daily-brief/2026/12/22/chubb-to-buy-assa-seguros"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Chubb to buy ASSA Seguros for $1.2B to grow in C. America » (22 décembre 2026)",
    "url": "https://www.investing.com/news/company-news/chubb-to-buy-assa-seguros-for-12b-to-grow-in-c-america-93CH-5100673"
   },
   {
    "short": "Insurance Journal",
    "name": "Insurance Journal, « ACE to Acquire Chubb in $28.3 Billion Deal » (1er juillet 2015)",
    "url": "https://www.insurancejournal.com/news/national/2015/07/01/373637.htm"
   },
   {
    "short": "Chubb",
    "name": "Chubb, « Chubb Completes Acquisition of Cigna's Personal Accident, Supplemental Health and Life Insurance Business in Asia Pacific » (1er juillet 2022)",
    "url": "https://news.chubb.com/2022-07-01-Chubb-Completes-Acquisition-of-Cignas-Personal-Accident,-Supplemental-Health-and-Life-Insurance-Business-in-Asia-Pacific"
   },
   {
    "short": "Chubb (SEC)",
    "name": "Chubb, rapport trimestriel 10-Q déposé à la SEC (30 septembre 2022)",
    "url": "https://www.sec.gov/Archives/edgar/data/896159/000089615922000014/cb-20220930.htm"
   }
  ]
 },
 {
  "id": "2026-12-23-shell-vend-solaire-silicon-ranch-apollo",
  "date": "2026-12-23",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord",
   "Europe"
  ],
  "geo": [
   {
    "name": "Nashville, Tennessee, États-Unis",
    "label": "États-Unis",
    "coords": [
     -86.7816,
     36.1627
    ]
   },
   {
    "name": "Londres, Royaume-Uni",
    "label": "Royaume-Uni",
    "coords": [
     -0.12,
     51.503
    ]
   }
  ],
  "title": "Shell tourne le dos au soleil : le géant pétrolier vend ses fermes solaires américaines au fonds Apollo pour 1,46 milliard de dollars",
  "summary": "Shell cède toute sa part dans Silicon Ranch, un grand exploitant de fermes solaires aux États-Unis, à des fonds gérés par Apollo. Le prix : 1,46 milliard de dollars. L'annonce, mardi 22 décembre, suit de trois semaines la vente de ses parcs européens à TotalEnergies [1][2][3].",
  "points": [
   "Shell était entré au capital en 2018 [1]. Sa part était d'environ 31 % fin 2025, selon la presse spécialisée [3].",
   "Le groupe espère encaisser environ 1,28 milliard de dollars net, une fois les ajustements déduits [1].",
   "Silicon Ranch exploite 4,5 gigawatts de panneaux solaires, et 4 autres gigawatts sont signés ou en chantier [1].",
   "Apollo, géant américain de l'investissement, deviendra le premier actionnaire [1].",
   "Shell parle d'une « gestion active » de ses activités : l'argent ira là où il pense avoir un avantage sur ses concurrents [2].",
   "La vente doit se conclure au premier semestre 2027, si les autorités l'acceptent [2].",
   "Le 1er décembre, Shell avait déjà cédé à TotalEnergies ses énergies renouvelables terrestres en Europe : environ 500 mégawatts, plus 3,5 gigawatts de projets [3][4]."
  ],
  "why": [
   "Ce qu'il faut retenir : le soleil intéresse toujours les investisseurs, mais plus les mêmes. Les pétroliers se retirent, les fonds et TotalEnergies achètent.",
   "La raison est une affaire de rendement. Une ferme solaire rapporte peu, mais de façon régulière pendant des décennies. Un gisement de pétrole rapporte bien plus, avec plus de risques. Avec un baril à plus de 90 dollars, les actionnaires de Shell préfèrent le pétrole et le gaz (lecture Geonomix).",
   "Apollo raisonne à l'envers. Il gère l'argent de retraités et d'assureurs, qui cherchent des revenus stables et prévisibles. Vendre de l'électricité pendant vingt ans, avec des contrats signés, lui convient parfaitement. Et les centres de données de l'IA en réclament toujours plus (lecture Geonomix).",
   "Shell ne quitte pas tout : il garde le négoce d'électricité, les centrales souples et le stockage [4]. Mais son passage par les renouvelables lui a coûté cher, à commencer par un parc éolien en mer abandonné au large du New Jersey."
  ],
  "forMe": "Ce choix des pétroliers ne veut pas dire que le solaire est un échec : d'autres rachètent aussitôt. Si un placement « vert » t'intéresse, regarde ce qu'il contient vraiment : certains fonds climat détiennent encore de grandes compagnies pétrolières.",
  "figures": [
   {
    "value": "1,46 Md$",
    "label": "le prix payé par les fonds d'Apollo",
    "src": 1
   },
   {
    "value": "4,5 GW",
    "label": "de panneaux solaires en service chez Silicon Ranch",
    "src": 1
   },
   {
    "value": "31 %",
    "label": "environ, la part vendue par Shell",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "1er semestre 2027",
    "what": "Fin prévue de la vente [2]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : pourquoi vendre une activité qui gagne de l'argent",
    "text": "Une grande entreprise ne demande pas seulement « est-ce rentable ? », mais « est-ce plus rentable que mes autres idées ? ». C'est ce qu'on appelle allouer son capital. Imagine que tu aies 100 euros : un livret à 3 % est une bonne chose, sauf si tu connais un placement à 12 %. Shell applique ce calcul. Il vend l'activité à ceux qui se contentent d'un gain plus faible mais plus sûr, puis place l'argent ailleurs ou le rend à ses actionnaires. Les deux camps peuvent y gagner, car ils ne cherchent pas la même chose (lecture Geonomix)."
   }
  },
  "past": {
   "title": "Shell et les énergies vertes, une histoire coûteuse",
   "items": [
    {
     "when": "Janvier 2025",
     "what": "Shell se retire d'Atlantic Shores, un projet d'éoliennes en mer près du New Jersey, et inscrit une perte de 996 millions de dollars [4].",
     "lesson": "Son associé EDF a perdu à son tour environ 980 millions de dollars sur le même projet [5] : l'éolien en mer américain a déçu tout le monde."
    },
    {
     "when": "Décembre 2026",
     "what": "Shell finalise la vente de ses renouvelables terrestres européens à TotalEnergies [3].",
     "lesson": "Deux pétroliers, deux paris opposés : le français achète ce que le britannique vend (lecture Geonomix)."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Shell",
     "ticker": "SHEL",
     "why": "Le groupe attend environ 1,28 milliard de dollars net de la vente [1]."
    },
    {
     "name": "TotalEnergies",
     "ticker": "TTE",
     "why": "Il vient d'acheter les renouvelables terrestres européens de Shell [3]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : ce que vaut vraiment un gigawatt de soleil.",
   "graph": [
    {
     "sym": "SHEL.L",
     "name": "Shell",
     "bench": "^STOXX",
     "at": "2026-12-22"
    },
    {
     "sym": "APO",
     "name": "Apollo",
     "bench": "^GSPC",
     "at": "2026-12-22"
    }
   ],
   "valo": [
    {
     "value": "≈ 4,7 Md$",
     "label": "la valeur implicite de toute l'entreprise (1,46 milliard pour 31 %) : calcul Geonomix, hors dette [1][3]"
    },
    {
     "value": "≈ 1 Md$",
     "label": "par gigawatt en service (4,7 milliards pour 4,5 GW), hors dette : calcul Geonomix [1][3]"
    },
    {
     "value": "88 %",
     "label": "du prix reste à Shell après ajustements (1,28 sur 1,46 milliard) : calcul Geonomix [1]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Shell",
      "role": "le vendeur",
      "stance": "vente",
      "what": "préfère placer l'argent là où il pense avoir un avantage [2]."
     },
     {
      "who": "Apollo",
      "role": "l'acheteur",
      "stance": "achat",
      "what": "devient le premier actionnaire de Silicon Ranch [1]."
     }
    ],
    "lecture": "Vendeur et acheteur peuvent avoir raison tous les deux : l'un cherche un rendement élevé, l'autre un revenu régulier (lecture Geonomix) [1][2]."
   },
   "risques": [
    "Le feu vert des autorités, attendu en 2027 [2].",
    "Pour Shell, dépendre davantage du pétrole si les prix retombent (lecture Geonomix) [4]."
   ]
  },
  "sources": [
   {
    "short": "The Company Chronicle",
    "name": "The Company Chronicle, « Shell sells its stake in solar developer Silicon Ranch to Apollo for $1.46 billion » (22 décembre 2026)",
    "url": "https://thecompanychronicle.com/story/shell-silicon-ranch-stake-apollo-1-46-billion-december-22-2026"
   },
   {
    "short": "Quartz",
    "name": "Quartz, « Shell to sell Silicon Ranch stake to Apollo for $1.46 billion » (22 décembre 2026)",
    "url": "https://qz.com/shell-silicon-ranch-stake-apollo-sale-122226"
   },
   {
    "short": "OilPrice",
    "name": "OilPrice, « Shell Ditches More Renewable Energy Assets » (décembre 2026)",
    "url": "https://oilprice.com/Latest-Energy-News/World-News/Shell-Ditches-More-Renewable-Energy-Assets.html"
   },
   {
    "short": "Enki AI",
    "name": "Enki AI, « Shell Wind 2026, $1B Charge and TotalEnergies Deal » (2026)",
    "url": "https://enkiai.com/shell-offshore-wind-initiatives-for-2025-key-projects-strategies-and-partnerships/"
   },
   {
    "short": "Utility Dive",
    "name": "Utility Dive, « EDF Renewables books $980M impairment from Atlantic Shores Offshore Wind » (2025)",
    "url": "https://www.utilitydive.com/news/edf-renewables-impairment-shell-atlantic-shores-offshore-wind/740861/"
   }
  ]
 },
 {
  "id": "2026-12-23-italie-budget-2027-chambre-210-voix",
  "date": "2026-12-23",
  "region": "Europe",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Rome, Italie",
    "label": "Italie",
    "coords": [
     12.4964,
     41.9028
    ]
   }
  ],
  "title": "Italie : les députés adoptent le budget 2027, avec moins d'impôt sur le revenu et la fin de la vignette auto",
  "summary": "La Chambre des députés italienne a adopté mardi 22 décembre le budget 2027 du gouvernement de Giorgia Meloni, par 210 voix contre 139. Il pèse environ 26 milliards d'euros. Le Sénat doit le voter avant la fin de l'année [1][2].",
  "points": [
   "La veille, le gouvernement avait posé la question de confiance, pour éviter tout changement : 216 voix pour, 134 contre et 4 abstentions [3].",
   "Le texte étend la baisse de l'impôt sur le revenu et supprime la taxe annuelle sur les voitures. En échange, les pensions augmenteront moins vite que prévu [2].",
   "Les entreprises reçoivent 10,5 milliards d'euros, entre énergie, aides au Sud et déductions pour leurs machines. La santé gagne 2,4 milliards [2].",
   "Elly Schlein, cheffe du Parti démocrate, dénonce 10 milliards de mesures sans lendemain [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : Rome boucle son budget sans crise, avec une majorité stable, pendant que Paris a dû passer par le 49.3. Il y a dix ans, c'était l'inverse.",
   "L'Italie porte pourtant l'une des plus lourdes dettes d'Europe. Baisser les impôts plaît aux électeurs, mais chaque milliard perdu devra être trouvé ailleurs si la croissance faiblit (lecture Geonomix)."
  ],
  "forMe": "L'Italie est l'un des premiers clients de la France, et partage sa monnaie. Quand ses comptes tiennent, les taux d'intérêt de toute la zone restent plus calmes, y compris celui de ton futur crédit.",
  "figures": [
   {
    "value": "210 contre 139",
    "label": "le vote final des députés",
    "src": 1
   },
   {
    "value": "26 Md€",
    "label": "le poids du budget 2027, environ",
    "src": 1
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [
   {
    "when": "28 au 30 décembre",
    "what": "Vote définitif attendu au Sénat [4]."
   }
  ],
  "sources": [
   {
    "short": "QuiFinanza",
    "name": "QuiFinanza, « La Manovra 2027 è stata approvata alla Camera » (22 décembre 2026)",
    "url": "https://quifinanza.it/politica/manovra-2027-voto-finale-camera/1029061/"
   },
   {
    "short": "TGCom24",
    "name": "TGCom24, « Manovra 2027, via libera della Camera: ecco tutte le norme » (décembre 2026)",
    "url": "https://www.tgcom24.mediaset.it/scheda/manovra-2027-via-libera-camera-misure_120415868-202602k.shtml"
   },
   {
    "short": "Sky TG24",
    "name": "Sky TG24, « Manovra 2027, la Camera dei Deputati approva la fiducia: 216 sì » (21 décembre 2026)",
    "url": "https://tg24.sky.it/politica/2026/12/21/manovra-camera-fiducia-ultime-notizie"
   },
   {
    "short": "Il Politico Web",
    "name": "Il Politico Web, « Manovra 2027, fiducia il 21 e voto finale il 22 dicembre » (décembre 2026)",
    "url": "https://www.ilpoliticoweb.it/manovra-2027-camera-fiducia-voto-finale-22-dicembre/"
   }
  ]
 },
 {
  "id": "2026-12-23-pologne-veto-nawrocki-sanctions-russie",
  "date": "2026-12-23",
  "region": "Europe",
  "theme": "geo",
  "level": 2,
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Varsovie, Pologne",
    "label": "Pologne",
    "coords": [
     21.0122,
     52.2297
    ]
   }
  ],
  "title": "Pologne : le président bloque une loi qui punissait plus durement ceux qui contournent les sanctions contre la Russie",
  "summary": "Le président polonais Karol Nawrocki a mis son veto, mardi 22 décembre, à une loi prévoyant jusqu'à 12 ans de prison pour les contournements de sanctions contre la Russie. Il y voit une menace pour la liberté d'expression. Le Premier ministre Donald Tusk dénonce un cadeau à Moscou [1][2].",
  "points": [
   "Le texte avait été voté par les députés le 3 décembre [1].",
   "Le président refuse surtout un point : le ministre de l'Intérieur aurait pu punir financièrement des organisations qui diffusent des informations, avant tout passage devant un juge [1].",
   "Selon lui, seuls 13 des 95 articles appliquaient vraiment le droit européen [1].",
   "Pour le ministre de l'Intérieur, Marcin Kierwiński, le président s'est rangé du côté de « ceux qui soutiennent illégalement la Russie » [1].",
   "C'est son 59e veto depuis août 2025, plus qu'aucun président avant lui depuis la fin du communisme [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : la Pologne a deux têtes. Un gouvernement pro-européen vote des lois, un président conservateur les bloque. Même face à la Russie, ils ne s'entendent plus.",
   "Les sanctions déjà en place restent valables. Mais sans peines claires, il est plus facile de faire passer des marchandises interdites par la frontière biélorusse (lecture Geonomix)."
  ],
  "forMe": "Les sanctions européennes ne valent que par leur maillon le plus faible. Si un pays punit mal la fraude, tout le système fuit, et l'effort payé par les Européens depuis 2022 sert moins.",
  "figures": [
   {
    "value": "59 vetos",
    "label": "du président Nawrocki depuis août 2025",
    "src": 2
   },
   {
    "value": "12 ans",
    "label": "de prison au maximum prévus par la loi bloquée",
    "src": 1
   }
  ],
  "dossiers": [
   "sanctions"
  ],
  "culture": [],
  "sources": [
   {
    "short": "Notes from Poland",
    "name": "Notes from Poland, « Polish president vetoes bill on Russia sanctions citing threat to free speech » (22 décembre 2026)",
    "url": "https://notesfrompoland.com/2026/12/22/polish-president-vetoes-bill-on-russia-sanctions-citing-threat-to-free-speech/"
   },
   {
    "short": "The Insider",
    "name": "The Insider, « Poland's president vetoes bill to toughen penalties for evading Russia sanctions over free speech concerns » (décembre 2026)",
    "url": "https://theins.press/en/news/300970"
   }
  ]
 },
 {
  "id": "2026-12-23-turquie-salaire-minimum-30-pour-cent",
  "date": "2026-12-23",
  "region": "Moyen-Orient",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Moyen-Orient",
   "Europe"
  ],
  "geo": [
   {
    "name": "Ankara, Turquie",
    "label": "Turquie",
    "coords": [
     32.8597,
     39.9334
    ]
   }
  ],
  "title": "Turquie : le salaire minimum augmente de 30 % en 2027, tout juste de quoi suivre les prix",
  "summary": "Le ministre turc du Travail, Vedat Işıkhan, a annoncé mardi 22 décembre un salaire minimum net de 36 521 livres par mois à partir du 1er janvier, soit environ 710 dollars. La hausse atteint 30 %, à peu près autant que l'inflation officielle [1][2].",
  "points": [
   "Le salaire actuel est de 28 075 livres [2]. L'an dernier, la hausse avait été de 27 % [2].",
   "La décision est tombée à la troisième réunion de la commission qui réunit l'État, les patrons et les syndicats, à Ankara [2].",
   "Pour aider les entreprises, l'aide versée par l'État pour chaque salarié passe de 24,70 à 44,10 dollars par mois, soit près de 79 % de plus [2].",
   "Environ 5 millions de personnes touchent ce salaire, plus de 40 % des employés déclarés [3]. En France, c'est une minorité."
  ],
  "why": [
   "Ce qu'il faut retenir : une hausse de 30 % paraît énorme, mais elle rattrape le passé. Si les prix ont monté de 30 % aussi, on n'achète rien de plus.",
   "Le gouvernement marche sur un fil. Trop peu, et les ménages s'appauvrissent. Trop, et les entreprises augmentent leurs prix pour payer les salaires. La banque centrale espère ramener l'inflation à 21 % fin 2027 [4] : cette hausse, versée en une fois, sera grignotée au fil de l'année (lecture Geonomix)."
  ],
  "forMe": "La Turquie fabrique une partie des vêtements, de l'électroménager et des voitures vendus en France. Des salaires plus élevés peuvent renchérir ces produits, sauf si la livre turque baisse encore. Pour tes vacances, les prix sur place vont continuer à grimper.",
  "figures": [
   {
    "value": "+30 %",
    "label": "la hausse du salaire minimum au 1er janvier",
    "src": 1
   },
   {
    "value": "5 millions",
    "label": "de Turcs payés au minimum, environ",
    "src": 3
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "1er janvier 2027",
    "what": "Entrée en vigueur du nouveau salaire minimum [1]."
   }
  ],
  "sources": [
   {
    "short": "Reuters (MarketScreener)",
    "name": "MarketScreener (Reuters), « Turkey raises monthly minimum wage by 30% for 2027 » (décembre 2026)",
    "url": "https://www.marketscreener.com/news/turkey-raises-monthly-minimum-wage-by-30-for-2027-ce7959dad981f620"
   },
   {
    "short": "Trend",
    "name": "Trend, « Türkiye to increase minimum wage by 30% from January 2027 » (décembre 2026)",
    "url": "https://www.trend.az/world/turkey/4260650.html"
   },
   {
    "short": "Qazinform",
    "name": "Qazinform, « Türkiye announces 30% minimum wage increase for 2027 » (décembre 2026)",
    "url": "https://qazinform.com/news/trkiye-announces-30-minimum-wage-increase-for-2027-c47bc4"
   },
   {
    "short": "Business Upturn",
    "name": "Business Upturn, « Turkey announces 30% hike in 2027 minimum wage amid cost-of-living pressures » (décembre 2026)",
    "url": "https://businessupturn.com/asia/middle-east-asia/turkey/turkey-announces-30-hike-in-2027-minimum-wage-amid-cost-of-living-pressures/"
   }
  ]
 },
 {
  "id": "2026-12-23-serbie-maire-belgrade-sapic-villa-trieste",
  "date": "2026-12-23",
  "region": "Europe",
  "theme": "geo",
  "level": 2,
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Belgrade, Serbie",
    "label": "Serbie",
    "coords": [
     20.4489,
     44.7866
    ]
   }
  ],
  "title": "Serbie : après l'ex-Premier ministre, le maire de Belgrade arrêté pour une villa en Italie jamais déclarée",
  "summary": "Le maire de Belgrade, Aleksandar Šapić, a été placé en garde à vue mardi 22 décembre. Il est soupçonné d'avoir caché une partie de son patrimoine, dont une villa à Trieste. C'est la deuxième figure de l'ancien pouvoir arrêtée en deux jours, avant la présidentielle de dimanche [1][2].",
  "points": [
   "La villa fait 399 mètres carrés et a coûté 820 000 euros. Dans sa déclaration de 2022, le maire n'aurait mentionné qu'un appartement de 150 mètres carrés [2].",
   "Il aurait aussi oublié un garage, des parts dans un chemin et un bois, de l'argent liquide et des comptes en banque, en Serbie et à l'étranger [2].",
   "Il peut être retenu 48 heures. Il conteste les accusations [2].",
   "La veille, l'ancien Premier ministre Miloš Vučević avait été arrêté dans une autre affaire [1].",
   "Plusieurs partis réclament la démission du maire et de nouvelles élections à Belgrade [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : depuis le changement de majorité d'octobre, la justice serbe s'attaque à des intouchables d'hier. À cinq jours d'un vote, chaque arrestation devient aussi un argument de campagne.",
   "Les deux camps ont intérêt à la prudence. Si les dossiers sont solides, la Serbie se rapproche des règles européennes. S'ils s'effondrent après l'élection, l'idée d'une justice aux ordres s'installera (lecture Geonomix)."
  ],
  "forMe": "La Serbie est candidate à l'Union européenne, qui la finance déjà. Des élus obligés de déclarer honnêtement leurs biens, c'est aussi une garantie sur l'usage de cet argent.",
  "figures": [
   {
    "value": "820 000 €",
    "label": "le prix de la villa de Trieste non déclarée",
    "src": 2
   },
   {
    "value": "2 arrestations",
    "label": "de figures de l'ancien pouvoir en deux jours",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "27 décembre",
    "what": "Élection présidentielle anticipée en Serbie [3]."
   }
  ],
  "sources": [
   {
    "short": "Euronews (Newswav)",
    "name": "Euronews (Newswav), « Belgrade mayor Aleksandar Šapić detained over undeclared assets, prosecutors say » (décembre 2026)",
    "url": "https://newswav.com/article/belgrade-mayor-aleksandar-%C5%A0api%C4%87-detained-over-undeclared-assets-prosecutors-A2612_nVlYc2"
   },
   {
    "short": "Balkan Insight",
    "name": "Balkan Insight, « Serbian Capital's Mayor Detained Over Undeclared Assets » (22 décembre 2026)",
    "url": "https://balkaninsight.com/2026/12/22/serbian-capitals-mayor-detained-over-undeclared-assets/bi/"
   },
   {
    "short": "AP (Washington Post)",
    "name": "The Washington Post (AP), « Serbia sets presidential election for Dec. 27 after students won parliamentary vote » (26 novembre 2026)",
    "url": "https://www.washingtonpost.com/world/2026/11/26/serbia-presidential-election-students-vucic/8ef5a16c-e990-11f1-8db0-6f1e3c389e7c_story.html"
   }
  ]
 },
 {
  "id": "2026-12-23-soudan-mine-or-karkara-35-morts",
  "date": "2026-12-23",
  "region": "Afrique",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Afrique"
  ],
  "geo": [
   {
    "name": "Nahr Atbara, État de Kassala, Soudan",
    "label": "Soudan",
    "coords": [
     35.6,
     15.8
    ]
   }
  ],
  "title": "Soudan : 35 morts dans l'effondrement d'une mine d'or artisanale, l'autre visage de l'or à prix élevé",
  "summary": "Un puits s'est effondré lundi 21 décembre dans la mine d'or de Karkara, dans l'État de Kassala, à l'est du Soudan. Au moins 35 mineurs sont morts et neuf ont été blessés, selon la compagnie minière soudanaise. C'est le deuxième accident mortel en moins de deux mois dans la région [1][2].",
  "points": [
   "D'après la compagnie, une échelle s'est cassée à l'intérieur du puits, ce qui a provoqué l'effondrement [1].",
   "Deux responsables avaient d'abord parlé à Reuters de plus de 30 morts [3].",
   "Un témoin explique que le bilan est difficile à établir : des dizaines d'hommes étaient au fond [2].",
   "En octobre, une autre mine s'était effondrée dans l'État voisin de Gedaref [2].",
   "La Turquie a présenté ses condoléances mardi [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : ces hommes ne sont pas employés par une grande entreprise. Ils creusent à la main, sans casque ni étais, parce que la guerre a détruit les autres métiers.",
   "Le Soudan est l'un des grands producteurs d'or d'Afrique [3]. Depuis avril 2023, l'armée et les paramilitaires se battent, et l'or aide à payer les armes. Personne n'a donc intérêt à fermer les puits dangereux (lecture Geonomix)."
  ],
  "forMe": "L'or des bijoux et des téléphones peut venir de mines comme celle-ci, après être passé par plusieurs pays. Demander un or recyclé ou certifié reste le geste le plus simple pour ne pas y participer.",
  "figures": [
   {
    "value": "35 morts",
    "label": "et 9 blessés dans la mine de Karkara",
    "src": 1
   },
   {
    "value": "2 accidents",
    "label": "mortels en moins de deux mois dans l'est du pays",
    "src": 2
   }
  ],
  "dossiers": [],
  "culture": [],
  "sources": [
   {
    "short": "Sudan Tribune",
    "name": "Sudan Tribune, « 35 miners killed in Kassala gold mine collapse » (décembre 2026)",
    "url": "https://sudantribune.com/article/322603"
   },
   {
    "short": "The Sudan Times",
    "name": "The Sudan Times, « Dozens killed in Kassala gold mine collapse, company says » (décembre 2026)",
    "url": "https://thesudantimes.com/sudan/at-least-35-miners-killed-in-kassala-gold-mine-collapse/"
   },
   {
    "short": "Reuters (US News)",
    "name": "US News (Reuters), « More Than 30 Gold Miners Killed by Collapse in Eastern Sudan » (21 décembre 2026)",
    "url": "https://www.usnews.com/news/world/articles/2026-12-21/more-than-30-killed-in-gold-mine-collapse-in-sudan-two-government-officials-say"
   },
   {
    "short": "Agence Anadolu",
    "name": "Agence Anadolu, « Türkiye offers condolences after deadly mine collapse in Sudan » (décembre 2026)",
    "url": "https://aa.com.tr/en/turkiye/turkiye-offers-condolences-after-deadly-mine-collapse-in-sudan/4167808"
   }
  ]
 },
 {
  "id": "2026-12-23-allemagne-merz-retraites-reforme-2027",
  "date": "2026-12-23",
  "region": "Europe",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Berlin, Allemagne",
    "label": "Allemagne",
    "coords": [
     13.405,
     52.52
    ]
   }
  ],
  "title": "Allemagne : Merz reconnaît avoir « perdu trop de temps » sur les retraites, la grande réforme glisse à 2027",
  "summary": "Le chancelier Friedrich Merz admet que son gouvernement a trop attendu pour réformer les retraites. Il voulait un projet de loi avant Noël ; sa coalition l'a repoussé à 2027. Deux sujets explosifs sont sur la table : l'âge de départ et une retraite par capitalisation [1][2].",
  "points": [
   "Dans le podcast « Machtwechsel », le chancelier regrette de ne pas avoir profité de l'élan de l'été, quand une commission d'experts a rendu ses propositions [1].",
   "Il parle du dossier intérieur le plus important de son gouvernement [1].",
   "La commission propose de lier l'âge de la retraite à l'espérance de vie et de supprimer le départ sans perte après 45 ans de cotisations [3].",
   "Le retard vient de la partie placée en Bourse, jugée « compliquée » par Matthias Miersch, chef des députés sociaux-démocrates [4]. Elle doit démarrer le 1er janvier 2028 [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'Allemagne a le même problème que la France. De moins en moins d'actifs paient pour de plus en plus de retraités, et aucun parti ne veut porter seul la mauvaise nouvelle.",
   "Placer une partie des cotisations en Bourse peut rapporter plus à long terme, mais expose aux krachs et prend des décennies. Cela ne règle donc pas le trou des prochaines années (lecture Geonomix)."
  ],
  "forMe": "À quelques mois de la présidentielle, les retraites reviendront aussi dans le débat français. Ce que décide Berlin servira d'argument aux deux camps. Regarde-le de près si on te parle de « capitalisation ».",
  "figures": [
   {
    "value": "45 ans",
    "label": "de cotisations : le départ sans perte que des experts veulent supprimer",
    "src": 3
   },
   {
    "value": "2028",
    "label": "l'année où doit démarrer la retraite par capitalisation",
    "src": 3
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "sources": [
   {
    "short": "Reuters (MarketScreener)",
    "name": "MarketScreener (Reuters), « Merz: Haben nach Vorschlägen der Rentenkommission zu viel Zeit verloren » (décembre 2026)",
    "url": "https://de.marketscreener.com/boerse-nachrichten/merz-haben-nach-vorschlaegen-der-rentenkommission-zu-viel-zeit-verloren-ce7850d3de8ef123"
   },
   {
    "short": "ZDF",
    "name": "ZDFheute, « Rente: Schwarz-rote Koalition verschiebt Rentenreform auf 2027 » (décembre 2026)",
    "url": "https://www.zdfheute.de/politik/deutschland/rente-reform-verschoben-schwarz-rote-koalition-100.html"
   },
   {
    "short": "Berliner Zeitung",
    "name": "Berliner Zeitung, « Rentenreform auf 2027 verschoben: Merz scheitert mit Zeitplan » (décembre 2026)",
    "url": "https://www.berliner-zeitung.de/article/rentenreform-2027-merz-kapitalrente-rente-mit-63-10677561"
   },
   {
    "short": "dpa-AFX (Investing.com)",
    "name": "Investing.com (dpa-AFX), « Koalition kippt Merz-Zeitplan zur Rente - Reform erst 2027 » (décembre 2026)",
    "url": "https://de.investing.com/news/general-news/roundup-koalition-kippt-merzzeitplan-zur-rente--reform-erst-2027-3803001"
   }
  ]
 },
 {
  "id": "2026-12-23-canada-voitures-constructeurs-dans-le-flou",
  "date": "2026-12-23",
  "region": "Amériques",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Windsor, Ontario, Canada",
    "label": "Canada",
    "coords": [
     -83.0364,
     42.3149
    ]
   },
   {
    "name": "Detroit, États-Unis",
    "label": "Detroit",
    "coords": [
     -83.0458,
     42.3314
    ]
   }
  ],
  "title": "Voitures canadiennes : à neuf jours des droits de douane de 50 %, les constructeurs n'ont reçu aucune consigne",
  "summary": "La menace de Donald Trump de taxer à 50 % les voitures canadiennes doit devenir réalité le 1er janvier. Pourtant, quatre grands constructeurs disent n'avoir reçu aucun texte de Washington. L'ambassadeur américain à Ottawa évoque un possible report [1][2].",
  "points": [
   "La menace remonte à un message publié le 24 août sur un réseau social. Aucun décret n'a été signé depuis [1].",
   "Sans règle écrite à neuf jours de l'échéance, les constructeurs espèrent un report ou un abandon [1].",
   "L'ambassadeur Pete Hoekstra juge un délai possible si les négociations avancent, mais demande au Canada de prendre la menace au sérieux. « La décision finale reviendra au président », dit-il [2].",
   "Le Premier ministre Mark Carney affirme que l'accord est « presque là » [3]. Aujourd'hui, les voitures canadiennes paient en moyenne environ 7 % à la frontière [1].",
   "27 000 emplois canadiens seraient menacés [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'incertitude coûte déjà de l'argent. Une usine ne sait pas s'il faut produire, stocker ou s'arrêter.",
   "Les usines de Windsor et de Detroit se font face, séparées par une rivière. Une même pièce peut passer la frontière plusieurs fois avant de finir dans une voiture. Une taxe de 50 % frapperait donc aussi les constructeurs américains (lecture Geonomix)."
  ],
  "forMe": "Si le Canada est taxé, ses pièces et ses voitures chercheront d'autres clients, dont l'Europe. Et la méthode vaut leçon : l'Union européenne peut recevoir le même genre de menace, par un simple message.",
  "figures": [
   {
    "value": "50 %",
    "label": "la taxe annoncée au 1er janvier, contre environ 7 % aujourd'hui",
    "src": 1
   },
   {
    "value": "27 000",
    "label": "emplois canadiens menacés",
    "src": 3
   }
  ],
  "dossiers": [
   "droits-de-douane"
  ],
  "culture": [],
  "next": [
   {
    "when": "1er janvier 2027",
    "what": "Entrée en vigueur prévue des droits de 50 % [1]."
   }
  ],
  "sources": [
   {
    "short": "CPA Practice Advisor",
    "name": "CPA Practice Advisor (The Detroit News), « Autos in the Dark on Potential 50% Tariffs on Canada, Hoping for Delay » (22 décembre 2026)",
    "url": "https://www.cpapracticeadvisor.com/2026/12/22/autos-in-the-dark-on-potential-50-tariffs-on-canada-hoping-for-delay/196601/"
   },
   {
    "short": "AP (ABC News)",
    "name": "AP (ABC News), « Trump could delay 50% tariffs on Canadian vehicles, US ambassador says » (décembre 2026)",
    "url": "https://abcnews.com/US/wireStory/trump-delay-50-tariffs-canadian-vehicles-us-ambassador-139018826"
   },
   {
    "short": "Yahoo Finance Canada",
    "name": "Yahoo Finance Canada, « Carney says Canada-U.S. trade deal is 'almost there' as Trump's 50% auto tariff threatens 27,000 Canadian jobs » (décembre 2026)",
    "url": "https://ca.finance.yahoo.com/news/carney-says-canada-u-trade-113000492.html"
   }
  ]
 },
 {
  "id": "2026-12-23-australie-immobilier-500-milliards-envoles",
  "date": "2026-12-23",
  "region": "Asie",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Océanie"
  ],
  "geo": [
   {
    "name": "Sydney, Australie",
    "label": "Australie",
    "coords": [
     151.2093,
     -33.8688
    ]
   }
  ],
  "title": "Australie : 500 milliards de dollars australiens envolés, l'immobilier vit sa plus forte chute mensuelle en 40 ans",
  "summary": "Les logements australiens ont perdu ensemble environ 500 milliards de dollars australiens de valeur en un an, selon la société Cotality. Les prix ont reculé de 1,7 % rien qu'en novembre, la plus forte baisse mensuelle depuis au moins 40 ans. Sydney est la ville la plus touchée [1][2].",
  "points": [
   "Le parc immobilier vaut 11 700 milliards de dollars australiens, contre 12 200 milliards un an plus tôt [1].",
   "Les prix sont 8,5 % sous leur sommet, et 5,8 % plus bas qu'il y a un an [1]. À Sydney, la chute atteint 11,7 % en un an [1].",
   "Ce n'est pas fini : une baisse supplémentaire de 5 à 9 % est possible dans les prochains mois [2].",
   "La banque centrale a relevé ses taux cinq fois en un an, jusqu'à 4,85 %, avant une pause début décembre [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : quand le crédit devient cher, les acheteurs peuvent emprunter moins, donc offrir moins. Les prix finissent par suivre.",
   "En Australie, beaucoup de prêts ont un taux variable. La mensualité grimpe donc très vite après chaque hausse, et certains propriétaires doivent vendre. S'ils se sentent plus pauvres, les ménages dépensent moins, et toute l'économie ralentit (lecture Geonomix)."
  ],
  "forMe": "En France, la plupart des crédits immobiliers sont à taux fixe : ta mensualité ne bouge pas si les taux montent. C'est une protection précieuse. Vérifie toujours ce point avant de signer un prêt.",
  "figures": [
   {
    "value": "−1,7 %",
    "label": "en novembre, la plus forte baisse en un mois depuis 40 ans",
    "src": 1
   },
   {
    "value": "−11,7 %",
    "label": "à Sydney en un an",
    "src": 1
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "9 février 2027",
    "what": "Prochaine décision de la banque centrale australienne [4]."
   }
  ],
  "sources": [
   {
    "short": "Cotality",
    "name": "Cotality, « Monthly Housing Chart Pack - December 2026 » (décembre 2026)",
    "url": "https://www.cotality.com/au/insights/articles/monthly-housing-chart-pack-december-2026"
   },
   {
    "short": "ABC News (Australie)",
    "name": "ABC News, « House prices see biggest slide in at least 40 years, with further falls ahead » (1er décembre 2026)",
    "url": "https://www.abc.net.au/news/2026-12-01/house-prices-fall-biggest-slide-in-40-years/107436194"
   },
   {
    "short": "RBA",
    "name": "Reserve Bank of Australia, « Statement by the Monetary Policy Board: Monetary Policy Decision » (8 décembre 2026)",
    "url": "https://www.rba.gov.au/media-releases/2026/mr-26-33.html"
   },
   {
    "short": "Macrosetup",
    "name": "Macrosetup, « Central bank meeting dates 2027: FOMC, ECB, BoE MPC, RBA »",
    "url": "https://www.macrosetup.com/central-bank-meeting-dates-2027"
   }
  ]
 },
 {
  "id": "2026-12-22-etats-unis-congres-puces-ia-chine-331-0",
  "updated": "21:55",
  "date": "2026-12-22",
  "region": "Amériques",
  "theme": "mix",
  "zones": [
   "Asie",
   "Europe"
  ],
  "impact": "monde",
  "geo": [
   {
    "name": "Washington, États-Unis",
    "label": "États-Unis",
    "coords": [
     -77.0091,
     38.8899
    ]
   },
   {
    "name": "Pékin, Chine",
    "label": "Chine",
    "coords": [
     116.4074,
     39.9042
    ]
   }
  ],
  "title": "Puces d'IA : le Congrès américain vote à 331 voix contre 0 pour couper la Chine des processeurs Nvidia les plus puissants",
  "summary": "Lundi 21 décembre, la Chambre des représentants a adopté à l'unanimité, 331 voix contre 0, une loi qui interdit pendant au moins 18 mois de vendre à la Chine des puces d'intelligence artificielle du niveau des Blackwell de Nvidia. Le Sénat l'avait votée la veille. Il ne manque que la signature de Donald Trump [1][2][3].",
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/9/90/United_States_House_of_Representatives_chamber.jpg",
   "alt": "La salle vide de la Chambre des représentants, avec ses rangées de sièges en arc de cercle",
   "caption": "La salle de la Chambre des représentants, au Capitole de Washington, en février 2017",
   "credit": "Photo : Chambre des représentants des États-Unis, domaine public, via Wikimedia Commons"
  },
  "points": [
   "Mise à jour, 21 h 55 : mardi 22 décembre, le ministère chinois du Commerce a promis des contre-mesures si Washington va au bout, sans dire lesquelles. Il accuse les États-Unis d'étirer la notion de « sécurité nationale » et prévient que la loi pénalisera aussi les entreprises américaines de puces, de cloud et de logiciels [11][12]. À Wall Street, l'action Nvidia perdait environ 4 % à la mi-séance, et celle de Marvell environ 9 % [13]. Donald Trump n'a pas encore dit s'il signerait [11].",
   "Le texte, l'Export Controls Modernization Act, a passé le Sénat sans opposition dans la nuit de samedi à dimanche 20 décembre, puis la Chambre lundi après-midi [1][2].",
   "Il réunit trois lois. L'AI Overwatch Act bloque les puces d'IA les plus avancées, celles de Nvidia comme celles de son rival AMD, vers la Chine et d'autres pays jugés dangereux, pour au moins 18 mois [2][3].",
   "Le Chip Security Act impose un système de localisation dans les puces, pour repérer celles qui seraient revendues en cachette à des pays interdits [1][2].",
   "Le MATCH Act vise les machines qui fabriquent les puces : les entreprises étrangères devront réduire leurs ventes à la Chine, ou subir à leur tour les contrôles américains [2][6].",
   "Pékin a réagi le jour même. Guo Jiakun, porte-parole du ministère chinois des Affaires étrangères, dénonce une notion de sécurité nationale « trop étirée » et un « abus » des contrôles à l'exportation. La Chine promet des contre-mesures, sans dire lesquelles [4][5].",
   "La Maison-Blanche n'a pas dit si Donald Trump signerait [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : le Congrès, d'habitude coupé en deux, vient de se mettre d'accord sans une seule voix contre. C'est un signal fort : les puces d'IA sont désormais traitées comme des armes.",
   "Le déclic vient du 3 décembre. Devant le Sénat, le patron de Nvidia, Jensen Huang, a reconnu que des ordinateurs équipés de ses puces avaient été introduits en contrebande en Chine, tout en niant que son entreprise ait violé les règles sciemment [7]. Les élus ont alors repris des textes qui traînaient depuis des mois.",
   "L'Europe est touchée aussi. Le MATCH Act vise les fabricants étrangers de machines à graver les puces, et des alliés européens s'y opposent [6]. Le néerlandais ASML, leader mondial de ces machines, est en première ligne : l'Union européenne avait déjà pris sa défense début décembre.",
   "Le moment est délicat. La trêve commerciale entre Washington et Pékin expire le 10 janvier. Donald Trump a promis de la prolonger, et la Chine confirmait le 18 décembre y travailler [8]. Cette trêve garde aussi en suspens les restrictions chinoises sur les terres rares, ces métaux présents dans les moteurs électriques et les éoliennes [9]."
  ],
  "forMe": "Les puces d'IA font tourner les assistants, les moteurs de recherche et les logiciels que tu utilises. Si la Chine répond en bloquant ses terres rares, ce sont les voitures électriques, les téléphones et les éoliennes fabriqués en Europe qui pourraient coûter plus cher ou manquer de pièces.",
  "figures": [
   {
    "value": "331 voix contre 0",
    "label": "le vote de la Chambre des représentants, le 21 décembre",
    "src": 1
   },
   {
    "value": "18 mois",
    "label": "au moins sans puces d'IA de niveau Blackwell pour la Chine",
    "src": 3
   },
   {
    "value": "10 janvier",
    "label": "la fin prévue de la trêve commerciale entre Washington et Pékin",
    "src": 8
   }
  ],
  "dossiers": [
   "semi-conducteurs",
   "sanctions"
  ],
  "culture": [],
  "next": [
   {
    "when": "Dans les prochains jours",
    "what": "Donald Trump signe ou bloque la loi ; la Maison-Blanche n'a pas répondu sur ses intentions [1]."
   },
   {
    "when": "10 janvier 2027",
    "what": "Fin de la trêve commerciale avec la Chine, sauf prolongation, que les deux pays disent préparer [8]."
   }
  ],
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Nvidia",
     "ticker": "NVDA",
     "why": "La loi lui ferme la Chine pour ses meilleures puces [3]. L'action avait fini à 141,22 dollars vendredi et s'échangeait un peu plus haut lundi en séance, vers 142,82 dollars [10]."
    },
    {
     "name": "AMD",
     "ticker": "AMD",
     "why": "Son concurrent est soumis à la même interdiction [3]."
    },
    {
     "name": "ASML",
     "ticker": "ASML",
     "why": "Le fabricant néerlandais de machines à graver les puces fait partie des entreprises étrangères que le MATCH Act veut contraindre à moins vendre à la Chine [2][6]."
    }
   ]
  },
  "sources": [
   {
    "short": "ABC News",
    "name": "ABC News, « House unanimously passes chip export control package after Nvidia chip-smuggling hearings » (21 décembre 2026)",
    "url": "https://abcnews.com/Politics/house-vote-senate-passed-chip-export-control-package/story?id=139093252"
   },
   {
    "short": "Yahoo News",
    "name": "Yahoo News, « House passes AI chip export restrictions, sending bill to Trump's desk » (21 décembre 2026)",
    "url": "https://www.yahoo.com/news/politics/articles/house-passes-ai-chip-export-213435422.html"
   },
   {
    "short": "CBS News",
    "name": "CBS News, « Congress approves legislation tightening AI export controls in wake of Nvidia scandal » (21 décembre 2026)",
    "url": "https://www.cbsnews.com/news/ai-export-controls-nvidia-congress/"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « China accuses US of 'abusing export controls' in response to new chip restrictions » (21 décembre 2026)",
    "url": "https://finance.yahoo.com/markets/article/china-accuses-us-of-abusing-export-controls-in-response-to-new-chip-restrictions-220146618.html"
   },
   {
    "short": "UPI",
    "name": "UPI, « China threat to retaliate against tighter U.S. chip export restrictions » (21 décembre 2026)",
    "url": "https://www.upi.com/Top_News/World-News/2026/12/21/threatens-retaliations-against-US-chip-export-restrictions/1911797860392/"
   },
   {
    "short": "Courthouse News",
    "name": "Courthouse News, « China vows 'resolute measures' after US Senate passes chip restriction bills » (décembre 2026)",
    "url": "https://www.courthousenews.com/china-vows-resolute-measures-after-us-senate-passes-chip-restriction-bills/"
   },
   {
    "short": "Euronews",
    "name": "Euronews, « Nvidia CEO admits chip smuggling overseas during US Senate hearing » (3 décembre 2026)",
    "url": "https://www.euronews.com/2026/12/03/nvidia-ceo-admits-chip-smuggling-overseas-during-us-senate-hearing"
   },
   {
    "short": "Fortune",
    "name": "Fortune, « China confirms U.S. trade truce extension talks ahead of Jan. 10 tariff deadline » (18 décembre 2026)",
    "url": "https://fortune.com/2026/12/18/china-confirms-its-working-with-the-u-s-to-extend-fragile-trade-truce-ahead-of-jan-10-deadline/"
   },
   {
    "short": "Nacionale",
    "name": "Nacionale, « Will Trump and Xi extend the trade truce? » (décembre 2026), qui cite Al Jazeera sur les terres rares",
    "url": "https://www.nacionale.com/en/articles/is-us-china-trade-truce-extended-trump-january-10-deadline-what-it-covers"
   },
   {
    "short": "MoneyCheck",
    "name": "MoneyCheck, « Nvidia (NVDA) Stock Holds Near $142 as House Votes on Senate Chip Curbs » (21 décembre 2026)",
    "url": "https://moneycheck.com/nvidia-nvda-stock-holds-near-142-as-house-votes-on-senate-chip-curbs/"
   },
   {
    "short": "Quartz",
    "name": "Quartz, « China threatens countermeasures after Congress passes AI chip export bill » (22 décembre 2026)",
    "url": "https://qz.com/china-countermeasures-ai-chip-export-bill-congress-122226"
   },
   {
    "short": "StockAnalysis",
    "name": "StockAnalysis, « China threatens countermeasures over US chip export bill as trade truce nears January 10 expiry » (22 décembre 2026)",
    "url": "https://stockanalysis.com/news/china-countermeasures-us-chip-export-bill/"
   },
   {
    "short": "Motley Fool",
    "name": "The Motley Fool, « Stock Market Midday, Dec. 22: Nvidia Drops 4%, Marvell Plunges 9% as New China Chip Restrictions Rattle Wall Street » (22 décembre 2026)",
    "url": "https://www.fool.com/coverage/stock-market-today/2026/12/22/stock-market-midday-dec-22-nvidia-drops-4-marvell-plunges-9-as-new-china-chip-restrictions-rattle-wall-street/"
   }
  ]
 },
 {
  "id": "2026-12-22-trump-eisenkot-mar-a-lago-iran-ormuz",
  "date": "2026-12-22",
  "region": "Moyen-Orient",
  "theme": "mix",
  "zones": [
   "Amérique du Nord",
   "Europe",
   "Asie"
  ],
  "impact": "monde",
  "geo": [
   {
    "name": "Détroit d'Ormuz",
    "label": "Ormuz",
    "coords": [
     56.4,
     26.6
    ]
   },
   {
    "name": "Palm Beach, États-Unis",
    "label": "Floride",
    "coords": [
     -80.0364,
     26.6771
    ]
   }
  ],
  "title": "Trump reçoit le nouveau Premier ministre israélien : frapper l'Iran ou non, une décision à 90 dollars le baril",
  "summary": "Gadi Eisenkot, chef du gouvernement israélien depuis le 10 décembre, rencontre Donald Trump pour la première fois ce mardi 22 décembre à Mar-a-Lago, en Floride. Au menu : de possibles frappes contre l'Iran, alors que deux navires ont encore été touchés dimanche dans le détroit d'Ormuz [1][2][4].",
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Gadi_Eisenkot_2.jpg/1280px-Gadi_Eisenkot_2.jpg",
   "alt": "Portrait de Gadi Eisenkot",
   "caption": "Gadi Eisenkot, devenu Premier ministre israélien le 10 décembre, en juin 2026",
   "credit": "Photo : Yahav Trudler (Yahav Studio), CC BY-SA 3.0, via Wikimedia Commons"
  },
  "points": [
   "La rencontre doit durer environ 75 minutes, avec un tête-à-tête. Eisenkot repart aussitôt après, son bureau parle d'une réunion de travail pour faire connaissance [2][3].",
   "Selon Axios, Trump étudie encore de grandes opérations contre l'Iran pour début 2027, avec peut-être un site nucléaire enterré parmi les cibles [1]. Il a déjà dit que de nouvelles frappes « auraient du sens » [1].",
   "Eisenkot, ancien chef d'état-major, se montre plus prudent que Benyamin Netanyahou : son équipe compte expliquer que l'aviation seule ne fera pas tomber le régime iranien [1].",
   "Dimanche 20 décembre, un pétrolier et un vraquier ont pris feu à Ormuz après des tirs de projectiles, à moins de 90 minutes d'écart, sans blessé. L'agence maritime britannique UKMTO n'a pas désigné de coupable [4][5].",
   "L'armée américaine, qui bloque les ports iraniens, dit avoir détourné 174 navires et mis hors d'usage sept autres [5].",
   "Le trafic vérifié est tombé à 174 passages entre le 10 et le 16 décembre, environ 80 % de moins qu'avant la guerre [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : cette première rencontre peut faire pencher la balance entre une nouvelle guerre ouverte et un hiver de pression économique. Et la facture se lit déjà, maillon par maillon.",
   "Le baril d'abord : le Brent, le pétrole de référence en Europe, a fini à 90,61 dollars lundi, après +6,2 % la semaine dernière. Il était tombé à 83,17 dollars le 15 décembre [7][8]. L'assurance ensuite : couvrir un seul passage à Ormuz coûte environ 7 % de la valeur du navire, contre 5 % avant la dernière vague d'attaques, selon le courtier McGill and Partners [5].",
   "Le prix ne s'envole pourtant pas. L'Agence internationale de l'énergie prévoit que le monde produira 2,5 millions de barils par jour de trop en 2027 [7]. Les acheteurs parient donc que la crise ne videra pas les cuves.",
   "Gaza sera l'autre sujet. Eisenkot aurait dit vouloir désarmer le Hamas en quelques mois, et non plus en 18, tout en laissant une chance au plan en 20 points de Trump [9]."
  ],
  "forMe": "Le lien avec ta vie, c'est la pompe. Le gazole coûte en moyenne 1,93 euro le litre en France, et le SP95-E10 1,88 euro [10], en baisse depuis début décembre. De nouvelles frappes sur l'Iran feraient sans doute repartir le baril, donc ton plein.",
  "figures": [
   {
    "value": "90,61 $",
    "label": "le baril de Brent lundi 21 décembre, contre 83,17 $ le 15",
    "src": 8
   },
   {
    "value": "−80 %",
    "label": "de passages de navires à Ormuz par rapport à l'avant-guerre",
    "src": 6
   },
   {
    "value": "7 %",
    "label": "de la valeur du navire pour assurer un seul passage, contre 5 % avant",
    "src": 5
   }
  ],
  "dossiers": [
   "routes-maritimes",
   "sanctions"
  ],
  "culture": [],
  "next": [
   {
    "when": "22 décembre",
    "what": "Rencontre Trump-Eisenkot à Mar-a-Lago, à 16 heures en Floride, 22 heures à Paris [2]."
   },
   {
    "when": "1er janvier 2027",
    "what": "L'Iran veut fermer Ormuz pendant 24 mois aux navires passés par des ports israéliens [11]."
   }
  ],
  "sources": [
   {
    "short": "Axios",
    "name": "Axios, « Trump to meet Israel's Gadi Eisenkot at Mar-a-Lago as he weighs Iran strikes » (13 décembre 2026)",
    "url": "https://www.axios.com/2026/12/13/trump-eisenkot-israel-mar-a-lago-iran"
   },
   {
    "short": "Reuters (US News)",
    "name": "Reuters (US News), « Israeli PM Eisenkot to Meet Trump on December 22, His Office Says » (17 décembre 2026)",
    "url": "https://www.usnews.com/news/world/articles/2026-12-17/israeli-pm-eisenkot-to-meet-trump-on-december-22-his-office-says"
   },
   {
    "short": "Jerusalem Post",
    "name": "The Jerusalem Post, « Gadi Eisenkot to discuss Iran, Gaza with Donald Trump at Mar-a-Lago » (décembre 2026)",
    "url": "https://www.jpost.com/israel-news/politics-and-diplomacy/article-918905"
   },
   {
    "short": "Arab News",
    "name": "Arab News, « Two vessels struck, set ablaze in Hormuz: maritime agency » (décembre 2026)",
    "url": "https://www.arabnews.com/middle-east/two-vessels-struck-set-ablaze-in-hormuz-maritime-agency-3017218"
   },
   {
    "short": "FinanceFeeds",
    "name": "FinanceFeeds, « Strait of Hormuz: Two Ships Hit as Brent Holds Near $90 » (décembre 2026)",
    "url": "https://financefeeds.com/strait-of-hormuz-strikes-set-two-ships-on-fire/"
   },
   {
    "short": "Straits Daily Brief",
    "name": "Straits.live, « Strait of Hormuz News, December 22, 2026 », d'après l'agence britannique UKMTO",
    "url": "https://straits.live/briefs/2026-12-22"
   },
   {
    "short": "Idéal Investisseur",
    "name": "Idéal Investisseur, « Pétrole : le Brent oscille autour de 90 dollars entre tensions au Moyen-Orient et risque d'excédent en 2027 » (décembre 2026)",
    "url": "https://www.ideal-investisseur.fr/eco-politique/petrole-le-brent-oscille-autour-de-90-dollars-entre-tensions-au-moyen-orient-et-risque-dexcedent-en-2027-34306.html"
   },
   {
    "short": "Prix du baril",
    "name": "Prixdubaril.com, cours du pétrole (clôture du 21 décembre 2026)",
    "url": "https://prixdubaril.com/"
   },
   {
    "short": "Israel.com",
    "name": "Israel.com, « Eisenkot takes off for Mar-a-Lago talks with Trump on Iran and US aid » (décembre 2026)",
    "url": "https://www.israel.com/news/eisenkot-flies-to-meet-trump-with-iran-and-us-military-aid-on-the-agenda"
   },
   {
    "short": "Carbu.fr",
    "name": "Carbu.fr, prix moyens des carburants en France (décembre 2026)",
    "url": "https://carbu.fr/"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Iran's 24-month Hormuz ban on ships visiting Israeli ports: What we know » (11 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/11/irans-24-month-hormuz-ban-on-ships-visiting-israeli-ports-what-we-know"
   }
  ]
 },
 {
  "id": "2026-12-22-france-allemagne-knds-50-50-conseil",
  "date": "2026-12-22",
  "region": "Europe",
  "theme": "mix",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Paris, France",
    "label": "France",
    "coords": [
     2.3522,
     48.8566
    ]
   },
   {
    "name": "Munich, Allemagne",
    "label": "Allemagne",
    "coords": [
     11.4594,
     48.1977
    ]
   }
  ],
  "title": "Chars Leclerc et Leopard : l'Allemagne prend la moitié de KNDS, à égalité avec la France",
  "summary": "L'État allemand est devenu actionnaire à 50 % de KNDS, le géant franco-allemand des chars et des canons, à égalité avec la France. Il rachète les parts des familles de Wegmann, présentes depuis plus de 140 ans. Lundi 21 décembre, le groupe a refait son conseil d'administration pour accueillir Berlin [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Kampfpanzer_Leopard_2_A6.jpg/1280px-Kampfpanzer_Leopard_2_A6.jpg",
   "alt": "Un char Leopard 2 tire, une boule de feu sort du canon",
   "caption": "Un char Leopard 2 A6 de l'armée allemande lors d'un exercice de tir (photo d'archives, publiée en 2010)",
   "credit": "Photo : Bundeswehr-Fotos, CC BY 2.0, via Wikimedia Commons"
  },
  "points": [
   "La banque publique allemande KfW a finalisé l'achat le 18 décembre, au nom du gouvernement fédéral [1]. Le prix n'a pas été rendu public ; il serait de 6,6 milliards d'euros, selon des informations de Reuters reprises par la presse spécialisée [4].",
   "Selon Bercy, c'est la première fois depuis la création de KNDS, en 2015, que les deux États portent ensemble et à parts égales l'avenir de l'entreprise [1].",
   "Le conseil compte désormais 12 membres, dont cinq nouveaux. Adrienne Brotons, dirigeante de Dassault Systèmes, représente la France ; Alexander Götz, Jutta Dönges et Andreas Feicht représentent l'Allemagne [2].",
   "Tom Enders, ancien patron d'Airbus, reste président. Il juge cette clarté nécessaire avant une entrée en Bourse [3]. Paris et Berlin la prévoient en 2027, si les marchés le permettent [1].",
   "KNDS emploie près de 11 000 personnes. Son chiffre d'affaires a atteint 4,4 milliards d'euros en 2025, et son carnet de commandes 33,1 milliards, contre environ 23,5 milliards un an plus tôt [3][5]."
  ],
  "why": [
   "Ce qu'il faut retenir : deux États, et plus aucune famille ni aucun fonds, tiennent maintenant l'un des grands fabricants européens de chars. C'est un choix politique, à l'heure où l'Europe se réarme.",
   "KNDS est né en 2015 du mariage du français Nexter, qui fabrique le char Leclerc, et de l'allemand Krauss-Maffei Wegmann, père du Leopard 2 [5]. Côté français, l'État possédait déjà sa moitié. Côté allemand, les familles vendent toute la leur, et Berlin prend leur place [1][5].",
   "D'où vient l'argent ? De la KfW, une banque qui appartient à l'État allemand [1]. L'Allemagne avait d'abord étudié un partage à 40 % chacun, avec 20 % en Bourse. Elle a finalement pris toute la part des familles [6].",
   "L'égalité a un revers : à 50-50, personne ne peut trancher seul. Si Paris et Berlin se fâchent, sur l'export d'armes ou sur le futur char commun, l'entreprise peut se retrouver bloquée (lecture Geonomix)."
  ],
  "forMe": "L'État français, donc toi en tant que contribuable, reste copropriétaire d'un groupe dont le carnet de commandes représente plus de sept ans de ventes (calcul Geonomix à partir de [3]). Et si tu cherches un métier dans l'industrie, la défense terrestre est l'un des secteurs qui se développent le plus.",
  "figures": [
   {
    "value": "50 % contre 50 %",
    "label": "la part de chaque État dans KNDS",
    "src": 1
   },
   {
    "value": "33,1 Md€",
    "label": "de commandes à livrer fin 2025, contre environ 23,5 un an plus tôt",
    "src": 3
   },
   {
    "value": "6,6 Md€",
    "label": "le prix payé par Berlin, selon Reuters",
    "src": 4
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [
   {
    "when": "2027",
    "what": "Entrée en Bourse de KNDS, à une date que les deux États fixeront ensemble [1]."
   }
  ],
  "sources": [
   {
    "short": "Ministère de l'Économie",
    "name": "Ministère français de l'Économie, « La France et l'Allemagne deviennent actionnaires à parité de KNDS » (18 décembre 2026)",
    "url": "https://presse.economie.gouv.fr/la-france-et-lallemagne-deviennent-actionnaires-a-parite-de-knds/"
   },
   {
    "short": "Boursorama",
    "name": "Boursorama, « KNDS renouvelle son conseil d'administration après l'arrivée de Berlin au capital » (21 décembre 2026)",
    "url": "https://www.boursorama.com/bourse/actualites/knds-renouvelle-son-conseil-d-administration-apres-l-arrivee-de-berlin-au-capital-314b9ac3ee6616f7d583c9f3b036e052"
   },
   {
    "short": "KNDS",
    "name": "KNDS (communiqué), « KNDS welcomes Germany as a shareholder » (19 décembre 2026)",
    "url": "https://www.finanzwire.com/press-release/knds-nv-etr-knds-welcomes-germany-as-a-shareholder-a-milestone-in-building-a-stronger-european-defense-industry-6uGKmse8TDJ"
   },
   {
    "short": "Aerospace and Defence",
    "name": "Aerospace and Defence, « Germany Buys 50% Stake in KNDS for €6.6B, Finalizing Deal » (décembre 2026), d'après Reuters",
    "url": "https://www.aerospace-and-defence.com/germany-acquires-50-percent-stake-knds-a-d44133ff4fea98e624db0761a521cd82/"
   },
   {
    "short": "The Defense Post",
    "name": "The Defense Post, « Germany Becomes Equal Co-Owner of Tank Maker KNDS With France » (19 décembre 2026)",
    "url": "https://thedefensepost.com/2026/12/19/germany-becomes-equal-co-owner-of-tank-maker-knds-with-france/"
   },
   {
    "short": "Opex360",
    "name": "Zone militaire (Opex360), « Berlin officialise l'acquisition de 50 % du groupe franco-allemand KNDS » (19 décembre 2026)",
    "url": "https://www.opex360.com/2026/12/19/berlin-officialise-lacquisition-de-50-du-groupe-franco-allemand-knds/"
   }
  ]
 },
 {
  "id": "2026-12-22-france-barrot-gaza-kerem-shalom",
  "date": "2026-12-22",
  "region": "Moyen-Orient",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Kerem Shalom, bande de Gaza",
    "label": "Gaza",
    "coords": [
     34.2847,
     31.2283
    ]
   }
  ],
  "title": "« La porte de Gaza s'est ouverte » : Jean-Noël Barrot, premier ministre des Affaires étrangères à entrer dans l'enclave depuis la guerre",
  "summary": "Lundi 21 décembre, le ministre français des Affaires étrangères, Jean-Noël Barrot, est entré quelques minutes dans la bande de Gaza par le point de passage de Kerem Shalom, avec sept camions de tentes. Aucun chef de la diplomatie étrangère ne l'avait fait depuis le début de la guerre [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Jean-No%C3%ABl_Barrot_-_2024.jpg/1280px-Jean-No%C3%ABl_Barrot_-_2024.jpg",
   "alt": "Jean-Noël Barrot, assis à une table, devant le drapeau européen",
   "caption": "Jean-Noël Barrot lors d'une réunion européenne, le 20 février 2024",
   "credit": "Photo : Aurore Martignoni / Union européenne, 2024, CC BY 4.0, via Wikimedia Commons"
  },
  "points": [
   "« La porte de Gaza s'est ouverte aujourd'hui. Elle ne doit plus jamais se refermer », a déclaré le ministre au point de passage [1][4].",
   "Il demande que l'accès reste ouvert à l'aide humanitaire, aux journalistes et aux diplomates [1].",
   "Près de 90 tonnes d'aide française et des ambulances doivent suivre dans les prochains jours [2][3].",
   "Des Palestiniens ayant des liens avec la France ont été évacués dans la matinée, avec l'aide de Paris [3].",
   "La visite est restée symbolique : le ministre n'a passé que quelques minutes dans l'enclave, entouré de soldats israéliens [2].",
   "Il a aussi jugé « insupportables » les bombardements israéliens qui continuent, et dénoncé les obstacles à l'aide [2]. Des obus ont touché dimanche un centre de l'ONU, faisant trois morts dont un enfant, selon Reuters [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : ce passage de quelques minutes marque surtout un changement de climat entre Paris et le nouveau gouvernement israélien de Gadi Eisenkot, en place depuis le 10 décembre [4].",
   "Sous Benyamin Netanyahou, les relations étaient glaciales. Selon Jean-Noël Barrot, c'est la première fois en trois ans que le blocus imposé par ce gouvernement, et dénoncé par la France, est levé pour une telle visite [1]. Euronews parle d'un « dégel malgré les divergences » [4].",
   "Le calendrier compte aussi. La visite a lieu la veille de la rencontre entre Eisenkot et Donald Trump, où l'avenir de Gaza sera discuté [6]. Paris veut garder une place dans la suite, alors que Washington mène le jeu.",
   "Reste l'essentiel : sept camions ne changent pas le quotidien des habitants. La vraie mesure sera le nombre de camions qui entreront chaque jour dans les semaines à venir."
  ],
  "forMe": "La France finance une partie de cette aide avec de l'argent public. Et sa place dans les discussions sur Gaza pèse sur des sujets qui te touchent de plus loin : la sécurité, les tensions en France autour du conflit et la stabilité d'une région qui fournit une partie de l'énergie mondiale.",
  "figures": [
   {
    "value": "7 camions",
    "label": "de tentes entrés avec le ministre",
    "src": 2
   },
   {
    "value": "90 tonnes",
    "label": "d'aide française annoncées pour les prochains jours",
    "src": 3
   },
   {
    "value": "1re visite",
    "label": "d'un chef de la diplomatie étrangère à Gaza depuis le début de la guerre",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "22 décembre",
    "what": "Donald Trump et Gadi Eisenkot parlent de Gaza à Mar-a-Lago [6]."
   }
  ],
  "sources": [
   {
    "short": "France 24",
    "name": "France 24, « Jean-Noël Barrot entre brièvement dans Gaza pour y acheminer de l'aide humanitaire » (21 décembre 2026)",
    "url": "https://www.france24.com/fr/moyen-orient/20261221-jean-no%C3%ABl-barrot-entre-bri%C3%A8vement-dans-gaza-pour-acheminer-aide-humanitaire"
   },
   {
    "short": "Blick",
    "name": "Blick, « Gaza : Jean-Noël Barrot entre avec de l'aide humanitaire » (21 décembre 2026)",
    "url": "https://www.blick.ch/fr/monde/gaza-jean-noel-barrot-entre-avec-de-laide-humanitaire/n9b4392"
   },
   {
    "short": "AFP (SANA)",
    "name": "SANA, « Barrot entre brièvement dans Gaza pour y acheminer de l'aide humanitaire » (21 décembre 2026), d'après l'AFP",
    "url": "https://sana.sy/fr/international/2349941/"
   },
   {
    "short": "Euronews",
    "name": "Euronews, « Jean-Noël Barrot en visite en Israël : un dégel malgré les divergences » (21 décembre 2026)",
    "url": "https://fr.euronews.com/2026/12/21/jean-noel-barrot-en-visite-en-israel-un-degel-malgre-les-divergences"
   },
   {
    "short": "Reuters (US News)",
    "name": "US News, fil « World News » de Reuters (21 décembre 2026)",
    "url": "https://www.usnews.com/news/world"
   },
   {
    "short": "Semafor",
    "name": "Semafor, « Trump officials prep for Eisenkot meeting » (21 décembre 2026)",
    "url": "https://www.semafor.com/article/12/21/2026/trump-officials-prep-for-eisenkot-meeting"
   }
  ]
 },
 {
  "id": "2026-12-22-serbie-vucevic-ancien-premier-ministre-arrete",
  "date": "2026-12-22",
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Novi Sad, Serbie",
    "label": "Serbie",
    "coords": [
     19.8335,
     45.2671
    ]
   }
  ],
  "title": "Serbie : l'ex-Premier ministre Miloš Vučević arrêté pour une route jamais construite, à six jours de la présidentielle",
  "summary": "L'ancien Premier ministre serbe Miloš Vučević a été arrêté lundi 21 décembre avec huit autres personnes. Le parquet de Novi Sad le soupçonne d'avoir, quand il était maire de la ville, fait acheter des terrains à prix gonflé pour une route qui n'a jamais vu le jour [1][2].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Milo%C5%A1_Vu%C4%8Devi%C4%87.jpg/1280px-Milo%C5%A1_Vu%C4%8Devi%C4%87.jpg",
   "alt": "Portrait officiel de Miloš Vučević",
   "caption": "Miloš Vučević, alors maire de Novi Sad, en avril 2022",
   "credit": "Photo : Miloš Vučević, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "points": [
   "Les neuf suspects sont visés pour abus de fonction, blanchiment d'argent et fraude fiscale. Ils peuvent être retenus 48 heures avant d'être présentés au parquet [1][3].",
   "Selon l'accusation, l'expropriation a été organisée hors des règles et aurait rapporté plus de 38 millions de dinars à une société privée, Kapitel Light Team [3][4].",
   "Un suspect est aussi accusé d'avoir échappé à 52,5 millions de dinars d'impôt sur les sociétés [4].",
   "Aleksandar Vučić, ancien président et figure du même parti, dénonce une « persécution politique ». Il affirme que le domicile de Vučević a été perquisitionné [2].",
   "L'affaire n'est pas neuve : une plainte avait été déposée en 2019, et Vučević parlait alors d'accusations fabriquées [4].",
   "Il a dirigé le gouvernement de mai 2024 à janvier 2025. Aujourd'hui député, il n'a pas fait valoir son immunité [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : pour la première fois, l'ancien pouvoir serbe voit l'un de ses chefs menotté. C'est l'effet direct du changement de majorité d'octobre.",
   "Tout part de Novi Sad. L'auvent de la gare y a fait 15 morts en s'effondrant en novembre 2024, et la colère contre la corruption a poussé Vučević à démissionner en janvier 2025 [2]. Le mouvement étudiant né de ce drame a ensuite battu le Parti progressiste serbe aux législatives anticipées du 25 octobre 2026 [2].",
   "Deux récits s'affrontent. Pour le nouveau pouvoir, la justice travaille enfin librement. Pour l'ancien camp présidentiel, elle sert à écarter des rivaux, à quelques jours d'un vote. Le nombre de preuves rendues publiques et le respect des droits de la défense diront lequel est le plus juste.",
   "L'Union européenne regarde de près : la Serbie est candidate à l'adhésion, et la lutte contre la corruption fait partie des conditions pour avancer."
  ],
  "forMe": "La Serbie est voisine de l'Union et veut y entrer. Si elle y parvient, l'argent européen, donc une part de tes impôts, financera ses routes. Savoir si ses marchés publics sont honnêtes te concerne directement.",
  "figures": [
   {
    "value": "9 arrestations",
    "label": "dont celle de l'ancien Premier ministre",
    "src": 1
   },
   {
    "value": "38 millions",
    "label": "de dinars de gains présumés pour une société privée",
    "src": 4
   },
   {
    "value": "48 heures",
    "label": "de garde à vue au maximum avant une décision du parquet",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "27 décembre",
    "what": "Élection présidentielle anticipée en Serbie, après la démission d'Aleksandar Vučić en septembre [5]."
   }
  ],
  "sources": [
   {
    "short": "Euronews",
    "name": "Euronews, « Serbia's former PM Miloš Vučević arrested for alleged corruption, officials say » (21 décembre 2026)",
    "url": "https://www.euronews.com/2026/12/21/serbias-former-pm-milos-vucevic-arrested-for-alleged-corruption-officials-say"
   },
   {
    "short": "AP (ABC News)",
    "name": "AP (ABC News), « Former Serbian prime minister and others arrested for alleged corruption » (21 décembre 2026)",
    "url": "https://abcnews.com/International/wireStory/former-serbian-prime-minister-arrested-alleged-corruption-139085245"
   },
   {
    "short": "Yahoo News",
    "name": "Yahoo News, « Serbia arrests former prime minister Vučević in corruption probe » (21 décembre 2026)",
    "url": "https://www.yahoo.com/news/world/articles/serbia-arrests-former-prime-minister-150626570.html"
   },
   {
    "short": "UNN",
    "name": "UNN, « Former Prime Minister Miloš Vučević arrested in Serbia — what is he suspected of » (21 décembre 2026)",
    "url": "https://unn.ua/en/news/former-prime-minister-milos-vucevic-arrested-in-serbia-what-is-he-suspected-of"
   },
   {
    "short": "AP (Washington Post)",
    "name": "The Washington Post (AP), « Serbia sets presidential election for Dec. 27 after students won parliamentary vote » (26 novembre 2026)",
    "url": "https://www.washingtonpost.com/world/2026/11/26/serbia-presidential-election-students-vucic/8ef5a16c-e990-11f1-8db0-6f1e3c389e7c_story.html"
   }
  ]
 },
 {
  "id": "2026-12-22-nvidia-hugging-face-bruxelles-examine",
  "date": "2026-12-22",
  "region": "Europe",
  "theme": "eco",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Bruxelles, Belgique",
    "label": "Belgique",
    "coords": [
     4.3517,
     50.8503
    ]
   },
   {
    "name": "New York, États-Unis",
    "label": "États-Unis",
    "coords": [
     -74.006,
     40.7128
    ]
   }
  ],
  "title": "Bruxelles va examiner le rachat de Hugging Face, la pépite d'IA fondée par trois Français, par Nvidia pour 12,9 milliards de dollars",
  "summary": "La Commission européenne a annoncé lundi 21 décembre qu'elle examinerait le rachat de Hugging Face par Nvidia, estimé à 12,93 milliards de dollars. Tant qu'elle n'a pas tranché, l'opération est gelée. Hugging Face est la grande bibliothèque mondiale où l'on partage des modèles d'intelligence artificielle ouverts [1][2].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/NVIDIA_Headquarters.jpg/1280px-NVIDIA_Headquarters.jpg",
   "alt": "Le bâtiment du siège de Nvidia, avec son logo à l'entrée",
   "caption": "Le siège de Nvidia à Santa Clara, en Californie, en août 2018",
   "credit": "Photo : Coolcaesar, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "points": [
   "C'est Nvidia lui-même qui a demandé cet examen. L'opération est trop petite, en chiffre d'affaires, pour passer automatiquement devant Bruxelles [1][3].",
   "L'Allemagne, l'Irlande et l'Italie pouvaient chacune ouvrir leur propre enquête. Nvidia préfère un seul arbitre à trois [2][3].",
   "La Commission a consulté tous les pays de l'Union le 27 novembre. Aucun ne s'est opposé dans le délai de 15 jours ouvrés [3].",
   "Prochaine étape : Nvidia doit déposer un dossier officiel. Une première phase dure en général 25 jours ouvrés à partir de ce dépôt [3]. À ce stade, Bruxelles n'a exprimé aucun reproche [2].",
   "Aux États-Unis, quatre sénateurs démocrates veulent que le ministère de la Justice s'en mêle [4]. Clément Delangue, cofondateur français et patron de Hugging Face, juge cette demande être « une erreur » [5].",
   "Nvidia promet de garder la plateforme ouverte aux puces, aux nuages et aux modèles de ses rivaux [3], et vise une conclusion au premier semestre 2027 [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : celui qui vend les puces de l'IA veut acheter l'endroit où tout le monde vient chercher ses modèles. La question est de savoir s'il favorisera ses propres produits.",
   "Imagine un fabricant de fours qui rachète le plus grand site de recettes du monde. Il peut promettre de publier toutes les recettes, mais rien ne l'empêche de mieux ranger celles qui marchent avec ses fours. C'est ce que craignent des élus américains : que Nvidia renforce encore sa domination [3].",
   "Clément Delangue répond que le vrai danger est ailleurs : que le pouvoir se concentre entre quelques grands laboratoires d'IA fermés. Et que toucher à l'ouverture du site détruirait une bonne partie de ce que Nvidia achète [4].",
   "Pour la France, l'histoire est douce-amère. Hugging Face a été fondée en 2016 par Clément Delangue, Julien Chaumond et Thomas Wolf, mais son siège est à New York [6]. Une réussite née de Français passerait sous contrôle américain, et c'est Bruxelles qui a le dernier mot en Europe."
  ],
  "forMe": "Beaucoup d'applis que tu utilises, y compris en France, s'appuient sur des modèles gratuits téléchargés sur Hugging Face. Si la plateforme reste ouverte, les petites entreprises continuent d'innover sans payer les géants. Si elle se ferme, l'IA pourrait devenir plus chère et moins variée.",
  "figures": [
   {
    "value": "12,93 Md$",
    "label": "le prix du rachat de Hugging Face par Nvidia",
    "src": 1
   },
   {
    "value": "25 jours",
    "label": "ouvrés pour la première phase de l'examen européen",
    "src": 3
   },
   {
    "value": "3 pays",
    "label": "pouvaient enquêter chacun de leur côté : Allemagne, Irlande, Italie",
    "src": 2
   }
  ],
  "dossiers": [
   "semi-conducteurs"
  ],
  "culture": [],
  "next": [
   {
    "when": "1er semestre 2027",
    "what": "Conclusion visée par Nvidia, si Bruxelles donne son feu vert [4]."
   }
  ],
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Nvidia",
     "ticker": "NVDA",
     "why": "L'acheteur ne peut pas boucler l'opération avant la décision européenne [2]."
    }
   ]
  },
  "sources": [
   {
    "short": "GuruFocus",
    "name": "GuruFocus, « Nvidia Seeks EU Review of Hugging Face Acquisition » (21 décembre 2026)",
    "url": "https://www.gurufocus.com/news/9265624/nvda-nvidia-seeks-eu-review-of-hugging-face-acquisition"
   },
   {
    "short": "Brussels Times",
    "name": "The Brussels Times, « EU Commission takes control of NVIDIA's AI deal with Hugging Face » (21 décembre 2026)",
    "url": "https://www.brusselstimes.com/eu-affairs/2459809/eu-commission-takes-control-of-nvidias-ai-deal-with-hugging-face"
   },
   {
    "short": "StockAnalysis",
    "name": "StockAnalysis, « Nvidia's $12.9B Hugging Face deal moves to single EU review after no country objects » (21 décembre 2026)",
    "url": "https://stockanalysis.com/news/eu-to-review-nvidia-hugging-face-deal/"
   },
   {
    "short": "The Neuron",
    "name": "The Neuron, « Senators Target Nvidia's $13B Hugging Face Acquisition » (décembre 2026)",
    "url": "https://www.theneuron.ai/news/hugging-face-ceo-pushes-back-as-democrats-take-aim-at-nvidia-acquisition/"
   },
   {
    "short": "Hugging News",
    "name": "Hugging News, « Hugging Face CEO Says Warren's Call for DOJ Probe of Nvidia Deal Is a Mistake » (décembre 2026)",
    "url": "https://huggingnews.com/business/hugging-face-ceo-says-warrens-call-for-doj-probe-of-nvidia-deal-is-a-mis-9380cb5c"
   },
   {
    "short": "Wikipédia",
    "name": "Wikipedia (en), « Hugging Face »",
    "url": "https://en.wikipedia.org/wiki/Hugging_Face"
   }
  ]
 },
 {
  "id": "2026-12-22-macron-liban-casques-bleus-apres-finul",
  "date": "2026-12-22",
  "region": "Moyen-Orient",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Deir Kifa, Liban",
    "label": "Liban",
    "coords": [
     35.4169,
     33.2633
    ]
   }
  ],
  "title": "Liban : à dix jours du retrait des Casques bleus, Macron veut une nouvelle force internationale",
  "summary": "Emmanuel Macron passe son dernier Noël de président avec les soldats français du Liban. Depuis la base de Deir Kifa, lundi 21 décembre, il a proposé une « nouvelle mission multinationale » pour remplacer la Finul, la force de l'ONU, dont le retrait commence le 31 décembre [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Emmanuel_Macron%2C_President_of_France%2C_at_the_World_Economic_Forum_Annual_Meeting_2026.jpg/1280px-Emmanuel_Macron%2C_President_of_France%2C_at_the_World_Economic_Forum_Annual_Meeting_2026.jpg",
   "alt": "Emmanuel Macron parle sur une scène",
   "caption": "Emmanuel Macron au Forum économique mondial de Davos (photo d'archives)",
   "credit": "Photo : World Economic Forum, CC BY 4.0, via Wikimedia Commons"
  },
  "points": [
   "Environ 700 soldats français servent dans la Finul, chargée de surveiller le sud du Liban, face à Israël [1].",
   "Le président craint un « vide sécuritaire » : l'ONU part alors que ni le Hezbollah ni Israël n'ont cédé sur l'essentiel [2][4].",
   "Il a appelé « au retrait de l'armée israélienne du territoire libanais » et demandé au Hezbollah de rendre ses armes [4][5].",
   "Des Casques bleus pourront encore assurer certaines missions en 2027, mais ce n'est qu'une solution provisoire [3].",
   "Ce mardi 22 décembre, il est attendu à Beyrouth pour soutenir le président libanais Joseph Aoun, sous pression du Hezbollah, qui refuse d'être désarmé [5].",
   "Le 18 avril 2026, une patrouille française avait été attaquée : un soldat tué, trois blessés. Paris accuse le Hezbollah, qui nie [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : une page se tourne au Liban, et la France, ancienne puissance mandataire, ne veut pas que le sud du pays redevienne un champ de bataille sans témoin.",
   "Le blocage est circulaire. Israël dit qu'il partira de ses positions dans le sud quand le Hezbollah sera désarmé [5]. Le Hezbollah, lui, refuse d'être désarmé [5]. L'armée libanaise se retrouve seule entre les deux (lecture Geonomix).",
   "La force voulue par Paris viendrait en appui de cette armée. Mais sa forme n'est pas fixée : qui enverrait des soldats, avec quel mandat, et qui paierait ? Aucune réponse n'a été donnée lundi [4].",
   "L'enjeu est aussi économique. Sans sécurité dans le sud, pas de reconstruction ni de retour des investisseurs, dans un pays déjà ruiné par des années de crise."
  ],
  "forMe": "Des soldats français risquent leur vie dans cette zone, et une nouvelle mission coûterait de l'argent public. Une nouvelle guerre au Liban, elle, pousserait des familles à fuir, dont une partie vers l'Europe et la France, où vit une grande communauté libanaise.",
  "figures": [
   {
    "value": "700",
    "label": "soldats français environ dans la Finul",
    "src": 1
   },
   {
    "value": "31 décembre",
    "label": "le début du retrait des Casques bleus",
    "src": 3
   },
   {
    "value": "10 jours",
    "label": "entre le discours de Macron et ce départ",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "31 décembre",
    "what": "Début du retrait progressif de la Finul [3]."
   }
  ],
  "sources": [
   {
    "short": "CNews",
    "name": "CNews, « Emmanuel Macron est arrivé au Liban pour fêter Noël avec les Casques bleus français de la Finul » (21 décembre 2026)",
    "url": "https://www.cnews.fr/monde/2026-12-21/pourquoi-emmanuel-macron-se-rend-il-aupres-des-troupes-francaises-ce-lundi-au"
   },
   {
    "short": "Franceinfo",
    "name": "Franceinfo, « Au Liban, Emmanuel Macron appelle au déploiement d'une \"nouvelle mission multinationale\" après la Finul » (21 décembre 2026)",
    "url": "https://www.franceinfo.fr/politique/emmanuel-macron/au-liban-emmanuel-macron-appelle-au-deploiement-d-une-nouvelle-mission-multinationale-apres-la-finul_8339099.html"
   },
   {
    "short": "Franceinfo",
    "name": "Franceinfo, « Pourquoi Emmanuel Macron se rend-il au Liban à la rencontre des soldats français de la Finul ? » (21 décembre 2026)",
    "url": "https://www.franceinfo.fr/monde/proche-orient/liban/pourquoi-emmanuel-macron-se-rend-il-au-liban-a-la-rencontre-des-soldats-francais-de-la-finul_8338254.html"
   },
   {
    "short": "Franceinfo",
    "name": "Franceinfo, « Emmanuel Macron appelle \"au retrait de l'armée israélienne du territoire libanais\" » (21 décembre 2026)",
    "url": "https://www.franceinfo.fr/politique/emmanuel-macron/direct-emmanuel-macron-est-arrive-au-liban-pour-feter-noel-avec-les-casques-bleus-francais-de-la-finul_8338544.html"
   },
   {
    "short": "Imaz Press",
    "name": "Imaz Press, « Macron attendu à Beyrouth pour soutenir le président libanais, sous pression » (décembre 2026)",
    "url": "https://imazpress.com/france-monde/macron-attendu-a-beyrouth-pour-soutenir-le-president-libanais-sous-pression"
   },
   {
    "short": "Wikipédia",
    "name": "Wikipedia (en), « April 2026 attack on French UNIFIL peacekeepers in Lebanon »",
    "url": "https://en.wikipedia.org/wiki/April_2026_attack_on_French_UNIFIL_peacekeepers_in_Lebanon"
   }
  ]
 },
 {
  "id": "2026-12-22-japon-strategie-defense-410-milliards-chine",
  "date": "2026-12-22",
  "region": "Asie",
  "theme": "mix",
  "zones": [
   "Asie",
   "Océanie"
  ],
  "geo": [
   {
    "name": "Tokyo, Japon",
    "label": "Japon",
    "coords": [
     139.7454,
     35.6762
    ]
   }
  ],
  "title": "Le Japon lance un réarmement record : 66 300 milliards de yens sur cinq ans, la Chine et la Russie protestent",
  "summary": "Le gouvernement de Sanae Takaichi a adopté le 18 décembre une nouvelle stratégie de défense : 66 300 milliards de yens sur cinq ans à partir de 2027, environ 410 milliards de dollars, 54 % de plus que le plan précédent. Ce week-end, Washington a applaudi ; Pékin et Moscou ont protesté [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Sanae_Takaichi_2nd_cabinet_formation_07.jpg/1280px-Sanae_Takaichi_2nd_cabinet_formation_07.jpg",
   "alt": "Sanae Takaichi à un pupitre, devant le drapeau japonais",
   "caption": "La Première ministre japonaise Sanae Takaichi en conférence de presse à Tokyo, le 18 février 2026",
   "credit": "Photo : Cabinet Public Affairs Office (Japon), CC BY 4.0, via Wikimedia Commons"
  },
  "points": [
   "Trois textes ont été révisés avec un an d'avance sur le calendrier : la stratégie de sécurité nationale, la stratégie de défense et le programme d'équipement [2].",
   "Le document garde la Chine comme « plus grand défi stratégique » jamais rencontré par le pays [2].",
   "Priorité aux frappes à longue portée, aux drones et à l'intelligence artificielle, plus des sous-marins capables de lancer des missiles à la verticale [2][3].",
   "Avec les dépenses liées, l'effort annuel atteindrait environ 20 000 milliards de yens, soit 3 % du PIB actuel, d'ici l'exercice 2031 [3].",
   "Pékin a protesté officiellement et dénonce une « violation flagrante » de la politique japonaise, censée être purement défensive [1][4]. Les Philippines, elles, ont salué la décision lundi [5].",
   "Au Japon aussi, on doute : la chercheuse Seiko Mimaki, de l'université Doshisha, regrette une hausse décidée « sans réparer les liens avec la Chine par la diplomatie » [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : le pays qui avait renoncé à la guerre dans sa Constitution de 1947 se dote d'armes capables de frapper loin. C'est un tournant pour toute l'Asie.",
   "Pourquoi maintenant ? Tokyo cite un « sentiment aigu de crise » [2]. La Chine augmente sa pression autour de Taïwan, la Corée du Nord s'arme, et Donald Trump demande à ses alliés de payer davantage. Lundi, il liait encore la présence de ses soldats en Corée du Sud au déficit commercial.",
   "L'argent est la grande question. Le Japon est déjà l'un des États les plus endettés du monde, et sa banque centrale vient de porter son taux à 1,5 %, du jamais vu depuis 1995. Emprunter pour s'armer coûte donc plus cher qu'avant.",
   "Pour l'industrie, c'est une aubaine. La stratégie ouvre plus largement la porte aux exportations d'armes japonaises [3], ce qui fera de Tokyo un concurrent, ou un partenaire, des fabricants européens."
  ],
  "forMe": "Une tension entre la Chine et le Japon touche les routes par où passent les puces, les voitures et l'électronique que tu achètes. Et la course aux armements se retrouve partout, y compris dans le budget français : chaque milliard pour la défense est un milliard à trouver ailleurs.",
  "figures": [
   {
    "value": "66 300 Md¥",
    "label": "pour la défense sur cinq ans, à partir de 2027",
    "src": 2
   },
   {
    "value": "+54 %",
    "label": "par rapport au plan précédent de 43 000 milliards de yens",
    "src": 2
   },
   {
    "value": "3 %",
    "label": "du PIB actuel par an, l'effort visé en 2031",
    "src": 3
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Euronews",
    "name": "Euronews, « Japan's $410bn defence overhaul wins US and European support as China and Russia object » (20 décembre 2026)",
    "url": "https://www.euronews.com/2026/12/20/japans-410bn-defence-overhaul-wins-us-and-european-support-as-china-and-russia-object"
   },
   {
    "short": "Kyiv Post",
    "name": "Kyiv Post, « Japan Overhauls Defense Strategy Citing 'Strong Sense of Crisis' » (décembre 2026)",
    "url": "https://www.kyivpost.com/post/93414"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Drones, arms exports: What's in Japan's new national security strategy? » (18 décembre 2026)",
    "url": "https://www.aljazeera.com/news-analysis/2026/12/18/drones-arms-exports-whats-in-japans-new-national-security-strategy"
   },
   {
    "short": "CGTN",
    "name": "CGTN, « Japan rewrites its security blueprint as critics at home and abroad push back » (19 décembre 2026)",
    "url": "https://news.cgtn.com/news/2026-12-19/Japan-s-security-overhaul-draws-fire-at-home-and-abroad-1T0cBDYdNnO/p.html"
   },
   {
    "short": "X-Files News",
    "name": "X-Files News, « PH welcomes Japan's new security strategy, eyes stronger maritime ties » (21 décembre 2026)",
    "url": "https://x-files-news.com/2026/12/21/ph-welcomes-japans-new-security-strategy-eyes-stronger-maritime-ties"
   }
  ]
 },
 {
  "id": "2026-12-22-malaisie-umno-quitte-anwar-ringgit",
  "updated": "21:55",
  "date": "2026-12-22",
  "region": "Asie",
  "theme": "mix",
  "zones": [
   "Asie"
  ],
  "geo": [
   {
    "name": "Kuala Lumpur, Malaisie",
    "label": "Malaisie",
    "coords": [
     101.6869,
     3.139
    ]
   }
  ],
  "title": "Malaisie : le parti historique claque la porte du gouvernement, la monnaie au plus bas depuis plus d'un an",
  "summary": "La coalition Barisan Nasional, menée par l'UMNO, a retiré lundi 21 décembre son soutien au Premier ministre malaisien Anwar Ibrahim, et tous ses ministres démissionnent. Anwar affirme garder une « confortable majorité », avec environ 126 députés sur 222. Le ringgit et la Bourse ont plongé [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Anwar_Ibrahim_and_Sanae_Takaichi_June_2026.jpg/1280px-Anwar_Ibrahim_and_Sanae_Takaichi_June_2026.jpg",
   "alt": "Anwar Ibrahim et Sanae Takaichi lors d'une rencontre officielle",
   "caption": "Le Premier ministre malaisien Anwar Ibrahim avec la Première ministre japonaise Sanae Takaichi, le 10 juin 2026",
   "credit": "Photo : Cabinet Public Relations Office (Japon), CC BY 4.0, via Wikimedia Commons"
  },
  "points": [
   "Mise à jour, 21 h 55 : mardi 22 décembre, Anwar Ibrahim a refusé de dissoudre le Parlement, comme le réclame l'UMNO, et dit vouloir gouverner jusqu'au bout de son mandat de cinq ans [9][10].",
   "L'étincelle : Anwar a remplacé son vice-Premier ministre Ahmad Zahid Hamidi, président de l'UMNO, par Mohamed Khaled Nordin, un autre dirigeant du même parti [4][5].",
   "Dans la nuit, le conseil suprême de l'UMNO a confirmé la rupture à l'unanimité et refusé tous les postes offerts, y compris celui de Khaled [5]. Le parti veut des élections anticipées.",
   "Anwar a déjà refait son équipe : il prend l'Intérieur et confie les Finances, qu'il gérait lui-même, à Johan Mahmood Merican, haut fonctionnaire du Trésor [4].",
   "Tout dépend maintenant du GPS, le bloc de l'État de Sarawak, et de ses 23 sièges. Il reste avec Anwar au nom de la « stabilité politique et économique » [6].",
   "La monnaie a touché 4,194 ringgits pour un dollar, au plus bas depuis début novembre 2025 [7].",
   "La Bourse de Kuala Lumpur a perdu jusqu'à 0,9 %, au plus bas depuis juin 2025 [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : Anwar peut encore gouverner, mais il ne tient plus qu'à un seul allié. Si les 23 élus du Sarawak partent, il tombe à 103 députés, en dessous de la majorité.",
   "L'alliance était étrange dès le départ. En 2022, faute de vainqueur, Anwar s'était uni avec l'UMNO, le parti qu'il avait combattu pendant des années. La coalition accuse aujourd'hui le Premier ministre d'avoir violé cet accord de 2022 [6].",
   "Pourquoi la monnaie chute ? Quand un pays devient imprévisible, les investisseurs étrangers vendent leurs actions et leurs obligations, puis changent leurs ringgits en dollars. Les étrangers détenaient environ 20 % des obligations malaisiennes en 2024 [8] : leur départ pèse vite.",
   "La Malaisie n'est pas un petit pays pour nous. Elle assemble et teste des puces électroniques et accueille de nombreux centres de données. Une longue crise politique ferait hésiter les industriels qui y investissent."
  ],
  "forMe": "Une partie des composants de ton téléphone ou de ton ordinateur passe par la Malaisie. La crise ne les fait pas manquer pour l'instant. Et si tu prévois un voyage là-bas, un ringgit faible rend le séjour un peu moins cher.",
  "figures": [
   {
    "value": "126 sur 222",
    "label": "députés soutiendraient encore Anwar",
    "src": 2
   },
   {
    "value": "4,194",
    "label": "ringgits pour un dollar, au plus bas depuis plus d'un an",
    "src": 7
   },
   {
    "value": "23 sièges",
    "label": "du Sarawak : le bloc qui peut faire tomber le gouvernement",
    "src": 6
   }
  ],
  "dossiers": [
   "dollar"
  ],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "ABC News Australia",
    "name": "ABC News (Australie), « 'Political crisis' unfolds in Malaysia after coalition partner withdraws support for Anwar Ibrahim » (21 décembre 2026)",
    "url": "https://www.abc.net.au/news/2026-12-21/malaysia-governing-coalition-withdraws-anwar-ibrahim-support/107526054"
   },
   {
    "short": "Reuters (Dawn)",
    "name": "Dawn (Reuters), « Key bloc in Malaysia's ruling alliance pulls support from PM Anwar Ibrahim » (21 décembre 2026)",
    "url": "https://www.dawn.com/news/2052774/key-bloc-in-malaysias-ruling-alliance-pulls-support-from-pm-anwar-ibrahim"
   },
   {
    "short": "Business Recorder",
    "name": "Business Recorder (Reuters), « Malaysian stocks, ringgit hit over 1-year lows » (21 décembre 2026)",
    "url": "https://www.brecorder.com/news/40454666/malaysian-stocks-ringgit-hit-over-1-year-lows"
   },
   {
    "short": "BusinessToday",
    "name": "BusinessToday, « PM Anwar Reshuffles Cabinet, Takes On Home Minister Role And Appoints New Finance Minister » (21 décembre 2026)",
    "url": "https://www.businesstoday.com.my/2026/12/21/pm-anwar-reshuffles-cabinet-takes-on-home-minister-role-and-appoints-new-finance-minister/"
   },
   {
    "short": "BusinessToday",
    "name": "BusinessToday, « UMNO, BN Maintain Decision To Withdraw Support From Anwar » (22 décembre 2026)",
    "url": "https://www.businesstoday.com.my/2026/12/22/umno-bn-maintain-decision-to-withdraw-support-from-anwar/"
   },
   {
    "short": "Malaysiakini",
    "name": "Malaysiakini, « GPS stands by Anwar's govt after BN pullout » (21 décembre 2026)",
    "url": "https://www.malaysiakini.com/news/916961-gps-stands-by-anwars-govt-after-bn-pullout"
   },
   {
    "short": "New Straits Times",
    "name": "New Straits Times, « Political uncertainty weighs on ringgit, stocks » (21 décembre 2026)",
    "url": "https://www.nst.com.my/business/economy/2026/12/1603809/political-uncertainty-weighs-ringgit-stocks"
   },
   {
    "short": "Reuters (Malay Mail)",
    "name": "Malay Mail (Reuters), « Suddenly, Malaysia turns investment safe haven » (22 août 2024)",
    "url": "https://www.malaymail.com/amp/news/money/2024/08/22/suddenly-malaysia-turns-investment-safe-haven-as-thailand-indonesia-in-political-flux/147882"
   },
   {
    "short": "GMA News",
    "name": "GMA News, « Malaysia PM Anwar rejects calls to dissolve parliament » (22 décembre 2026)",
    "url": "https://www.gmanetwork.com/news/topstories/world/1013423/malaysia-pm-anwar-rejects-calls-to-dissolve-parliament/story/"
   },
   {
    "short": "The Daily Star",
    "name": "The Daily Star, « Malaysia PM Anwar rejects calls to dissolve parliament » (22 décembre 2026)",
    "url": "https://www.thedailystar.net/business/global-economy/south-east-asia/news/malaysia-pm-anwar-rejects-calls-dissolve-parliament-4367071"
   }
  ]
 },
 {
  "id": "2026-12-22-colombie-loi-de-sauvetage-adoptee-moodys",
  "date": "2026-12-22",
  "region": "Amériques",
  "theme": "eco",
  "zones": [
   "Amérique latine"
  ],
  "geo": [
   {
    "name": "Bogotá, Colombie",
    "label": "Colombie",
    "coords": [
     -74.0721,
     4.711
    ]
   }
  ],
  "title": "Colombie : impôts en hausse, budget du personnel coupé de 20 %, le Congrès adopte en pleine nuit la loi censée éviter la crise de la dette",
  "summary": "Dans la nuit du 20 au 21 décembre, le Congrès colombien a adopté la « loi de sauvetage économique » du président Abelardo de la Espriella. Elle doit rapporter environ 52,8 billions de pesos d'ici 2028, loin des 76,1 billions espérés. L'agence Moody's menace d'abaisser la note du pays [1][2][3].",
  "points": [
   "Le Sénat a voté pour par 55 voix contre 36, la Chambre par 111 contre 42. Il ne manque que la signature du président [1].",
   "Sur les 52,8 billions de pesos attendus (un billion vaut mille milliards), 36,4 viennent d'impôts et 12 de coupes dans les dépenses [2].",
   "Davantage de Colombiens devront déclarer leurs revenus : le seuil descend de 1 400 à 1 040 « UVT », l'unité fiscale du pays, soit environ 54 millions de pesos par an [2].",
   "L'État devra réduire de 20 % ses dépenses de personnel en 2028, avec des exceptions [2].",
   "L'impôt sur la fortune, un temps voté par les députés, a disparu du texte final [1][2].",
   "La loi donne aussi au président des pouvoirs exceptionnels pendant six mois [2]. L'opposition prépare des recours devant la Cour constitutionnelle [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : la Colombie se serre la ceinture pour garder la confiance de ceux qui lui prêtent de l'argent. Mais le Congrès a retiré près d'un tiers de l'effort demandé.",
   "L'urgence est réelle. Selon l'agence Fitch, le déficit de l'État passera de 6,4 % du PIB en 2025 à 7,8 % en 2026, et il aurait atteint 9,4 % en 2027 sans aucune mesure [5]. La France, souvent montrée du doigt, est attendue à 5,4 % en 2026 [7].",
   "Le 17 décembre, Moody's a fait passer la perspective du pays de stable à négative. Elle garde la note à Baa3, le dernier échelon avant la catégorie dite « spéculative » [3]. C'est un seuil qui compte : en dessous, certains fonds n'ont plus le droit d'acheter la dette du pays, et l'État emprunte plus cher.",
   "Fitch, qui note déjà la Colombie BB, prévient que ces mesures ne suffiront pas à stabiliser la dette [5]. Le gouvernement devra sans doute revenir devant le Congrès, avec un président dont la popularité s'effrite déjà après ses cent premiers jours [6]."
  ],
  "forMe": "Le débat ressemble à celui de la France : qui paie quand l'État dépense trop, les impôts ou les services publics ? La Colombie montre aussi ce qui se passe quand les agences de notation menacent : le Parlement vote vite, la nuit, avant Noël.",
  "figures": [
   {
    "value": "52,8 billions",
    "label": "de pesos attendus de la loi, contre 76,1 demandés au départ",
    "src": 2
   },
   {
    "value": "7,8 %",
    "label": "du PIB : le déficit de l'État prévu en 2026 par Fitch",
    "src": 5
   },
   {
    "value": "−20 %",
    "label": "de dépenses de personnel de l'État en 2028",
    "src": 2
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [
   {
    "when": "Dans les prochains jours",
    "what": "Signature du président, puis recours annoncés devant la Cour constitutionnelle [1][4]."
   }
  ],
  "sources": [
   {
    "short": "Infobae",
    "name": "Infobae, « Ley de Rescate Económico fue aprobada en el Congreso y quedó lista para sanción presidencial » (21 décembre 2026)",
    "url": "https://www.infobae.com/colombia/2026/12/21/congreso-aprobo-la-ley-de-rescate-economico-y-ahora-pasa-a-sancion-presidencial-estos-son-los-cambios-que-contempla/"
   },
   {
    "short": "Infobae",
    "name": "Infobae, « Congreso aprobó la Ley de Rescate Económico: qué quedó aprobado, qué cambió y qué medidas se eliminaron » (21 décembre 2026)",
    "url": "https://www.infobae.com/colombia/2026/12/21/congreso-aprobo-la-ley-de-rescate-economico-que-quedo-aprobado-que-cambio-y-que-medidas-se-eliminaron/"
   },
   {
    "short": "Radio Hoy",
    "name": "Radio Hoy, « Moody's baja perspectiva de la calificación crediticia de Colombia » (18 décembre 2026)",
    "url": "https://www.radiohoy.com/2026/12/18/moodys-baja-perspectiva-de-la-calificacion-crediticia-de-colombia-e-insta-a-aprobar-ley-de-rescate-economico/841954/"
   },
   {
    "short": "Red+",
    "name": "Red+ Noticias, suivi du vote de la loi de sauvetage (décembre 2026)",
    "url": "https://redmas.com.co/se-definen-nuevos-impuestos-de-la-ley-de-rescate-economico-o-reforma-tributaria-en-vivo--senado-y-camara-votan-conciliacion-hoy-lb202612200002.html"
   },
   {
    "short": "Portafolio",
    "name": "Portafolio, « Ley de Rescate: Fitch calcula que el paquete fiscal aportaría 2,2% del PIB » (décembre 2026)",
    "url": "https://www.portafolio.co/economia/ley-de-rescate-fitch-calcula-que-el-paquete-fiscal-aportaria-2-2-del-pib-y-advierte-dificultades-para-ejecutarlo-508095"
   },
   {
    "short": "El Debate",
    "name": "El Debate, « Entre el desgaste prematuro y la resiliencia: así cierran 2026 los gobiernos de derecha en Iberoamérica » (21 décembre 2026)",
    "url": "https://www.eldebate.com/internacional/iberoamerica/20261221/entre-desgaste-prematuro-resiliencia-asi-cierran-2026-gobiernos-derecha-iberoamerica_493601.html"
   },
   {
    "short": "ABC Bourse",
    "name": "ABC Bourse, « La France en récession technique, le gouvernement divise par cinq sa prévision initiale de croissance pour 2026 » (décembre 2026)",
    "url": "https://www.abcbourse.com/marches/la-france-en-recession-technique-le-gouvernement-divise-par-cinq-sa-prevision-i_707333"
   }
  ]
 },
 {
  "id": "2026-12-22-libye-saddam-haftar-succede-pere",
  "date": "2026-12-22",
  "region": "Afrique",
  "theme": "mix",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Benghazi, Libye",
    "label": "Libye",
    "coords": [
     20.0686,
     32.1167
    ]
   }
  ],
  "title": "Libye : à 83 ans, le maréchal Haftar cède son armée à son fils Saddam, dans un pays qui n'avait plus pompé autant de pétrole depuis 2013",
  "summary": "Lundi 21 décembre, à Benghazi, le Parlement de l'Est libyen a nommé Saddam Haftar à la tête de l'Armée nationale libyenne. Il remplace son père Khalifa, 83 ans, qui avait proposé son nom. La famille garde ainsi la main sur la moitié d'un pays riche en pétrole et coupé en deux depuis 12 ans [1][2][3].",
  "points": [
   "Le vote a eu lieu à huis clos, puis un porte-parole du Parlement l'a confirmé sur X. Le poste de commandant adjoint, que Saddam occupait depuis août 2025, est supprimé [2][3].",
   "Son frère aîné Khaled est chef d'état-major : la succession se préparait depuis plus d'un an, alors que la santé du maréchal déclinait [3].",
   "Les États-Unis ont salué la décision et appelé à la réconciliation nationale [1].",
   "Depuis avril, Washington négocie un partage du pouvoir entre Tripoli et Benghazi. Saddam Haftar pourrait y prendre la tête du Conseil présidentiel, l'équivalent de la présidence [1].",
   "Massad Boulos, conseiller de Donald Trump pour l'Afrique, mène ces discussions. Le secrétaire d'État Marco Rubio avait reçu Saddam Haftar en juin [1].",
   "La Libye a produit environ 1,44 million de barils de brut par jour en juin 2026, un sommet depuis 2013 [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : la Libye de l'Est passe du père au fils, comme une monarchie. Pour l'Europe et les marchés du pétrole, la question est simple : le robinet restera-t-il ouvert ?",
   "Le clan Haftar a déjà fermé ce robinet pour peser. Selon l'agence spécialisée S&P Global, c'est Saddam lui-même qui avait fait arrêter le grand champ de Sharara, 300 000 barils par jour, en août 2024. L'arrêt a été relié à un mandat d'arrêt européen qui le visait [5].",
   "Cette fois, le contexte pousse au calme. Avec Ormuz presque bloqué, chaque baril libyen, à quelques jours de mer de l'Italie, vaut plus cher. La compagnie nationale vise plus de 1,5 million de barils par jour d'ici mi-2027 [6].",
   "Rien n'est garanti pour autant. Des analystes s'attendent à des rivalités internes à Benghazi [2], et le gouvernement de Tripoli, reconnu par l'ONU, garde ses propres milices."
  ],
  "forMe": "La Libye est l'un des fournisseurs de pétrole les plus proches de l'Europe, et le point de départ de nombreux bateaux de migrants vers l'Italie. Un pouvoir stable à Benghazi peut aider sur les deux plans ; une lutte de succession ferait l'inverse.",
  "figures": [
   {
    "value": "83 ans",
    "label": "l'âge de Khalifa Haftar, qui passe la main",
    "src": 3
   },
   {
    "value": "1,44 million",
    "label": "de barils de brut par jour en juin 2026, record depuis 2013",
    "src": 4
   },
   {
    "value": "12 ans",
    "label": "que le pays est coupé en deux",
    "src": 1
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Who is Saddam Haftar, eastern Libya's new military commander? » (21 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/21/who-is-saddam-haftar-the-new-military-commander-of-east-libya"
   },
   {
    "short": "Reuters (Yahoo)",
    "name": "Yahoo News (Reuters), « Saddam Haftar to take over as Libya's eastern military chief, cementing family hold on power, official says » (21 décembre 2026)",
    "url": "https://www.yahoo.com/news/world/articles/saddam-haftar-over-father-libyas-133612813.html"
   },
   {
    "short": "Yahoo News",
    "name": "Yahoo News, « Saddam Haftar succeeds father as eastern Libya's army chief » (21 décembre 2026)",
    "url": "https://www.yahoo.com/news/world/articles/saddam-haftar-succeeds-father-eastern-153331378.html"
   },
   {
    "short": "Libya Herald",
    "name": "Libya Herald, « Libyan Oil Production Hits 1.44M Barrels Daily, Highest Since 2013 » (juin 2026), d'après la compagnie nationale NOC",
    "url": "https://libyaherald.com/2026/06/libyan-oil-production-reaches-1438560-million-barrels-per-day-the-highest-since-2013-noc"
   },
   {
    "short": "S&P Global",
    "name": "S&P Global, « Output halted at Libya's 300,000 b/d Sharara Field on orders of warlord's son: sources » (5 août 2024)",
    "url": "https://www.spglobal.com/commodity-insights/en/news-research/latest-news/crude-oil/080524-output-halted-at-libyas-300000-bd-sharara-field-on-orders-of-warlords-son-sources"
   },
   {
    "short": "Libya Economic Review",
    "name": "Libya Economic Review, « Libya Oil Production: How Much Does It Produce and How Much Could It Reach? » (2026)",
    "url": "https://libyaeconomicreview.com/libya-oil-production-how-much-does-it-produce-and-how-much-could-it-reach/"
   }
  ]
 },
 {
  "id": "2026-12-22-senegal-fmi-approuve-pret-dette-cachee",
  "date": "2026-12-22",
  "region": "Afrique",
  "theme": "eco",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Dakar, Sénégal",
    "label": "Sénégal",
    "coords": [
     -17.4677,
     14.7167
    ]
   }
  ],
  "title": "Sénégal : le FMI prête 2 milliards de dollars et passe l'éponge sur la dette cachée, « délibérée » selon lui",
  "summary": "Lundi 21 décembre, le Fonds monétaire international a approuvé un prêt de 2 milliards de dollars sur trois ans au Sénégal, dont 365,6 millions tout de suite. Il renonce aussi à réclamer environ 882 millions versés sur la base de faux chiffres, une tromperie qu'il juge « délibérée et coordonnée » [1][2].",
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/1/15/Bassirou_Diomaye_Faye_4_avrile_2026_Thi%C3%A8s_1_%28cropped%29.jpg",
   "alt": "Le président sénégalais Bassirou Diomaye Faye lors d'un défilé",
   "caption": "Bassirou Diomaye Faye à la fête de l'indépendance, à Thiès, le 4 avril 2026",
   "credit": "Photo : Brühl (recadrage), CC BY-SA 4.0, via Wikimedia Commons"
  },
  "points": [
   "Le programme atteint 1,537 milliard de droits de tirage spéciaux, la monnaie de compte du FMI, comme prévu dans l'accord technique du 1er septembre [1][3].",
   "Sans cette dispense, Dakar aurait dû rembourser les 882 millions de dollars en avance [1].",
   "Le FMI décrit des fausses déclarations « exceptionnelles par leur ampleur et leur durée », qui touchent des programmes lancés en 2020, 2021 et 2023 [1][2].",
   "Son aide était gelée depuis mai 2024, à cause de la découverte de ces dettes non déclarées [3].",
   "Le comité des créanciers du pays, présidé par la France et la Chine, a été créé le 3 décembre. Il a soutenu le prêt le 18 [3].",
   "Le Sénégal a demandé un traitement de sa dette dans le « cadre commun » du G20, qui réunit les pays prêteurs autour d'une même table [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : le Sénégal respire. Le feu vert du FMI sert de tampon officiel : il rassure les autres prêteurs, qui attendaient ce signal pour négocier.",
   "Le trou est énorme. La dette publique approche 129 % du PIB selon une estimation [4], après avoir été révisée à la hausse avec les emprunts cachés. L'ancien pouvoir est mis en cause, et l'actuel président, Bassirou Diomaye Faye, a hérité de la facture.",
   "Pourquoi le FMI pardonne-t-il ? Parce qu'exiger l'argent aurait étranglé un pays déjà à sec, et donc diminué les chances d'être remboursé. En échange, il demande des budgets 2026 et 2027 plus stricts et de nouveaux contrôles sur les chiffres [2][3].",
   "La suite sera plus dure. Traiter la dette veut dire repousser des échéances ou effacer une partie des sommes. La France et la Chine, qui prêtent au Sénégal, devront se mettre d'accord sur l'effort de chacun."
  ],
  "forMe": "La France copréside le groupe des créanciers : une partie de l'argent en jeu est public, donc un peu le tien. Et le Sénégal est l'un des principaux points de départ vers les Canaries ; une économie qui s'effondre pousserait davantage de jeunes à prendre la mer.",
  "figures": [
   {
    "value": "2 Md$",
    "label": "le prêt du FMI sur trois ans",
    "src": 1
   },
   {
    "value": "882 M$",
    "label": "que Dakar n'aura pas à rembourser en avance",
    "src": 1
   },
   {
    "value": "365,6 M$",
    "label": "versés immédiatement",
    "src": 1
   }
  ],
  "dossiers": [
   "dollar"
  ],
  "culture": [],
  "next": [
   {
    "when": "Début 2027",
    "what": "Négociations avec les pays créanciers sur le traitement de la dette dans le cadre commun du G20 [2]."
   }
  ],
  "sources": [
   {
    "short": "Reuters (Yahoo Finance)",
    "name": "Yahoo Finance (Reuters), « IMF approves $2 billion Senegal programme, waives 'deliberate' misreporting » (21 décembre 2026)",
    "url": "https://finance.yahoo.com/economy/policy/articles/imf-approves-2-billion-senegal-030006849.html"
   },
   {
    "short": "Securities.io",
    "name": "Securities.io, « IMF Grants Senegal Waivers After SDR 663 Million Misreporting Case » (décembre 2026)",
    "url": "https://www.securities.io/imf-grants-senegal-waivers-after-sdr-663-million-misreporting-case/"
   },
   {
    "short": "Senego",
    "name": "Senego, « FMI : le programme du Sénégal approuvé, 275 millions de DTS débloqués » (décembre 2026)",
    "url": "https://senego.com/fmi-le-programme-du-senegal-approuve-275-millions-de-dts-debloques_2037244.html"
   },
   {
    "short": "Rio Times",
    "name": "The Rio Times, « Senegal Debt Crisis and IMF Talks Explained » (2026)",
    "url": "https://www.riotimesonline.com/senegal-debt-crisis-imf-talks-explained-2026/"
   }
  ]
 },
 {
  "id": "2026-12-22-rdc-ebola-oms-treves-vaccin",
  "date": "2026-12-22",
  "region": "Afrique",
  "theme": "mix",
  "zones": [
   "Afrique"
  ],
  "geo": [
   {
    "name": "Bunia, République démocratique du Congo",
    "label": "RD Congo",
    "coords": [
     30.25,
     1.5667
    ]
   }
  ],
  "title": "RD Congo : 13 500 cas, 6 800 morts, l'épidémie d'Ebola la plus rapide jamais vue avance là où l'on se bat",
  "summary": "Le patron de l'Organisation mondiale de la santé, Tedros Adhanom Ghebreyesus, prévient que l'épidémie d'Ebola dans l'est du Congo pourrait durer au moins jusqu'à l'arrivée d'un vaccin. Au 18 décembre, le pays comptait 13 566 cas confirmés et 6 800 morts depuis mai. En cause : les combats [1][2].",
  "points": [
   "C'est l'épidémie d'Ebola à la croissance la plus rapide jamais enregistrée, et la violence en est la première raison, dit Tedros à l'agence AP [1].",
   "Plus de 90 % des nouveaux cas se concentrent dans deux provinces en guerre, l'Ituri et le Nord-Kivu [3].",
   "La preuve par la carte : la transmission s'est arrêtée dans quatre provinces en paix, et continue dans les quatre où l'on se bat [3].",
   "L'OMS a compté 138 attaques contre la riposte sanitaire depuis mai, menées par des foules en colère ou par des rebelles [1].",
   "Tedros réclame des trêves humanitaires : « Là où la violence empêche l'accès, le virus continue de se propager » [2].",
   "Les premiers résultats d'efficacité d'un vaccin sont attendus début 2027. Un nouveau site d'essai vient d'ouvrir à Rwampara, en Ituri [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : ce n'est pas la médecine qui manque le plus, c'est la sécurité. Quand les équipes peuvent travailler, l'épidémie recule ; quand les tirs les arrêtent, elle repart.",
   "Arrêter Ebola demande un travail de fourmi : trouver chaque malade, l'isoler, puis suivre pendant des semaines tous ceux qu'il a approchés. Un village inaccessible quelques jours suffit à casser la chaîne et à perdre la trace du virus.",
   "Le virus en cause, Bundibugyo, est une souche rare [4]. Des vaccins existent contre une autre souche d'Ebola, mais pas encore contre celle-ci, d'où les essais en cours. L'OMS dit ne pas compter sur une extinction naturelle avant l'arrivée de ces outils [3].",
   "L'est du Congo est aussi une grande région minière, d'où sortent l'or et le coltan, un minerai utilisé en électronique. Une épidémie longue, ajoutée à la guerre, fait fuir les habitants, ferme des marchés et complique tout le commerce local."
  ],
  "forMe": "Le risque pour toi en Europe reste très faible : Ebola se transmet par contact direct avec les fluides d'un malade, pas par l'air. Mais l'épidémie reste classée urgence de santé publique internationale par l'OMS [2], et plus elle dure, plus elle coûte cher à contenir.",
  "figures": [
   {
    "value": "13 566",
    "label": "cas confirmés au 18 décembre",
    "src": 2
   },
   {
    "value": "6 800",
    "label": "morts, soit environ un malade sur deux",
    "src": 2
   },
   {
    "value": "138",
    "label": "attaques contre la riposte sanitaire depuis mai",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "Début 2027",
    "what": "Premiers résultats sur l'efficacité d'un vaccin [3]."
   }
  ],
  "sources": [
   {
    "short": "AP (Washington Times)",
    "name": "The Washington Times (AP), « WHO chief tells AP violence means Congo's Ebola outbreak could last at least until vaccine is ready » (21 décembre 2026)",
    "url": "https://www.washingtontimes.com/news/2026/dec/21/who-chief-tells-ap-violence-means-ebola-outbreak-congo-could-last/"
   },
   {
    "short": "ONU Info",
    "name": "ONU Info, « 'We need peace to stop Ebola': WHO chief warns of violence in DR Congo » (décembre 2026)",
    "url": "https://news.un.org/en/story/2026/12/1169037"
   },
   {
    "short": "AP (Washington Post)",
    "name": "The Washington Post (AP), entretien écrit avec Tedros Adhanom Ghebreyesus (21 décembre 2026)",
    "url": "https://www.washingtonpost.com/world/2026/12/21/congo-ebola-disease-outbreak-tedros-who/bc64781c-fd0e-11f1-80de-af242cb53285_story.html"
   },
   {
    "short": "OMS",
    "name": "Organisation mondiale de la santé, « Ebola disease caused by Bundibugyo virus – Democratic Republic of the Congo » (2026)",
    "url": "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON632"
   }
  ]
 },
 {
  "id": "2026-12-22-bangladesh-hasina-retour-affrontements-gopalganj",
  "date": "2026-12-22",
  "region": "Asie",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Gopalganj, Bangladesh",
    "label": "Bangladesh",
    "coords": [
     89.8266,
     23.005
    ]
   }
  ],
  "title": "Bangladesh : au moins sept morts, l'armée déployée, le pays se tend avant le retour promis de l'ex-Première ministre condamnée à mort",
  "summary": "Au moins sept personnes ont été tuées samedi 19 décembre dans des heurts entre la police et des partisans de Sheikh Hasina, à Gopalganj et Madaripur. L'ancienne Première ministre, condamnée à mort par contumace et réfugiée en Inde, jure de rentrer avant le 31 décembre. Dacca renforce encore la sécurité [1][2][3].",
  "points": [
   "Les partisans de son parti, la Ligue Awami, bloquaient des routes pour soutenir son retour. Les forces de l'ordre ont tiré pour les disperser [1][2].",
   "Le bilan varie : trois morts à Gopalganj et quatre à Madaripur pour Al Jazeera [1], six pour Reuters [2]. La Ligue Awami en revendique une douzaine et a publié une liste de noms.",
   "Des soldats gardent le plus grand pont du pays, qui relie la capitale à une vingtaine de districts du sud-ouest [2].",
   "Lundi 21 décembre, le gouvernement a élargi les pouvoirs de police des officiers de l'armée servant dans les gardes-frontières, selon une dépêche Reuters [4].",
   "« Si la mort est le prix à payer pour rentrer chez moi, je suis prête », avait dit Hasina à l'AFP en novembre [5].",
   "Le Premier ministre Tarique Rahman, au pouvoir depuis février, met en garde contre une « force sinistre » qui veut déstabiliser le pays [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : si Hasina passe la frontière, le gouvernement devra soit l'arrêter et risquer l'embrasement, soit la laisser libre et perdre la face.",
   "Elle a dirigé le pays jusqu'à sa fuite vers l'Inde en août 2024, chassée par un soulèvement étudiant. Un tribunal l'a ensuite condamnée à mort pour crimes contre l'humanité, en son absence [5]. Elle avait déjà annoncé un retour le 16 décembre, sans le faire.",
   "L'Inde est dans l'embarras. Elle l'héberge depuis plus de deux ans, alors que Dacca la réclame. La laisser partir vers le Bangladesh reviendrait à l'envoyer vers une exécution possible ; la garder abîme les relations avec un voisin de plus de 170 millions d'habitants.",
   "L'économie est fragile aussi. Le pays vit de ses usines textiles, déjà secouées en novembre par la colère des ouvriers sur les salaires. Des routes bloquées, ce sont des conteneurs de vêtements qui n'arrivent pas au port."
  ],
  "forMe": "Regarde l'étiquette de tes T-shirts : beaucoup viennent du Bangladesh, l'un des plus gros exportateurs de vêtements au monde. Si les blocages durent, les marques européennes risquent des retards sur leurs collections de printemps.",
  "figures": [
   {
    "value": "7 morts",
    "label": "au moins dans les heurts du 19 décembre",
    "src": 1
   },
   {
    "value": "31 décembre",
    "label": "la date avant laquelle Hasina promet de rentrer",
    "src": 2
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "D'ici le 31 décembre",
    "what": "Retour au pays promis par Sheikh Hasina [2]."
   }
  ],
  "sources": [
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Seven killed as Hasina's supporters clash with Bangladeshi security forces » (19 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/19/seven-killed-as-hasinas-supporters-clash-with-bangladeshi-security-forces"
   },
   {
    "short": "Reuters (US News)",
    "name": "US News (Reuters), « Six Killed in Bangladesh as Supporters of Former PM Hasina Clash With Security Forces » (19 décembre 2026)",
    "url": "https://www.usnews.com/news/world/articles/2026-12-19/five-people-killed-scores-hurt-in-bangladesh-clashes-ap-reports"
   },
   {
    "short": "The Star",
    "name": "The Star, « Clashes rise over Hasina » (21 décembre 2026)",
    "url": "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/21/clashes-rise-over-hasina"
   },
   {
    "short": "Rio Times",
    "name": "The Rio Times, « Asia Intelligence Brief for Monday, December 21, 2026 », qui reprend Reuters",
    "url": "https://www.riotimesonline.com/asia-intelligence-brief-monday-december-21-2026"
   },
   {
    "short": "AFP (Manila Times)",
    "name": "The Manila Times (AFP), « Bangladesh PM warns of 'sinister force' as Hasina vows return » (1er décembre 2026)",
    "url": "https://www.manilatimes.net/2026/12/01/world/asia-oceania/bangladesh-pm-warns-of-sinister-force-as-hasina-vows-return/2481127"
   }
  ]
 },
 {
  "id": "2026-12-22-imperial-brands-quatrieme-offre-altria-japan-tobacco",
  "date": "2026-12-22",
  "region": "Europe",
  "theme": "fin",
  "zones": [
   "Amérique du Nord",
   "Asie"
  ],
  "geo": [
   {
    "name": "Bristol, Royaume-Uni",
    "label": "Royaume-Uni",
    "coords": [
     -2.5879,
     51.4545
    ]
   },
   {
    "name": "Tokyo, Japon",
    "label": "Japon",
    "coords": [
     139.6917,
     35.6895
    ]
   }
  ],
  "title": "Gauloises et Winston : Imperial Brands refuse une 4e offre, 29 milliards de livres ne suffisent toujours pas",
  "summary": "Le cigarettier britannique Imperial Brands a rejeté lundi 21 décembre une quatrième offre de l'américain Altria et de Japan Tobacco, à 38,50 livres par action, soit environ 29 milliards de livres. Les deux acheteurs ont jusqu'au jeudi 24 décembre, 17 heures à Londres, pour déposer une offre ferme ou renoncer [1][2][3].",
  "points": [
   "Les offres montent par petites marches : 36,40 livres le 12 décembre, 37,40 le 15, 38 le 16, puis 38,50 lundi, toutes en liquide [3].",
   "Avec le dividende promis, l'offre vaudrait jusqu'à 39,77 livres, soit 31 % de plus que le cours du 25 novembre, avant les premières rumeurs [2]. Imperial conteste ce calcul : ses actionnaires toucheraient ce dividende de toute façon [2].",
   "Le président du conseil, John Rishton, estime que l'offre « ne reflète pas la valeur d'Imperial Brands » [2]. Le conseil a voté contre à l'unanimité, mais reste prêt à discuter d'un meilleur prix [1].",
   "Les acheteurs se partageraient l'entreprise : Japan Tobacco prendrait les États-Unis (Winston, Kool), Altria, le fabricant de Marlboro, tout le reste [1][2].",
   "Ils préviennent que leur alliance ne tiendra sans doute pas longtemps sans accord rapide [1].",
   "À la Bourse de Londres, l'action valait 35,79 livres vendredi soir [4]. À New York, le titre coté a perdu 4,64 % lundi [5] : le marché doute."
  ],
  "why": [
   "Ce qu'il faut retenir : l'action reste nettement sous le prix proposé. Cela veut dire que beaucoup d'investisseurs craignent que l'affaire capote d'ici jeudi.",
   "D'où vient l'argent ? De deux groupes très rentables mais coincés. Altria vend presque uniquement aux États-Unis, où l'on fume de moins en moins. Japan Tobacco possède déjà Winston en Europe et en Asie, et veut récupérer la marque sur le marché américain [2].",
   "La règle britannique dite « put up or shut up » (dépose ton offre ou tais-toi) protège l'entreprise visée : elle évite qu'un acheteur la laisse des mois dans l'incertitude. Seul le gendarme des offres, le Takeover Panel, peut accorder un délai [3].",
   "Le tabac recule en volume dans les pays riches, mais il rapporte beaucoup d'argent. Quand un marché ne grandit plus, les géants cherchent à grossir en rachetant leurs voisins (lecture Geonomix)."
  ],
  "forMe": "Imperial possède des marques vendues en France, dont Gauloises. Un rachat ne changerait pas le prix du paquet, surtout fait de taxes. Mais moins de concurrents mondiaux, c'est plus de pouvoir sur les prix et plus de poids face aux États qui veulent réduire le tabagisme.",
  "figures": [
   {
    "value": "38,50 £",
    "label": "par action : la 4e offre, refusée",
    "src": 2
   },
   {
    "value": "24 décembre",
    "label": "à 17 heures : la date limite à Londres",
    "src": 3
   },
   {
    "value": "+31 %",
    "label": "par rapport au cours d'avant les rumeurs, dividende compris",
    "src": 2
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "24 décembre, 17 heures à Londres",
    "what": "Altria doit faire une offre ferme ou renoncer, sauf délai accordé par le Takeover Panel [3]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : pourquoi l'action reste sous le prix de l'offre",
    "text": "Quand une entreprise reçoit une offre à 38,50 livres, son action devrait valoir presque autant. Or Imperial cotait 35,79 livres vendredi [4]. L'écart mesure le risque : si l'offre aboutit, l'actionnaire gagne la différence ; si elle échoue, l'action peut retomber vers son niveau d'avant. Plus l'écart est grand, plus le marché doute. Des fonds spécialisés, dits « d'arbitrage », achètent justement ces actions en pariant que l'opération ira au bout. Et le conseil d'administration, lui, dit non pour faire monter le prix : c'est ce qui s'est passé trois fois en dix jours [3]."
   }
  },
  "past": {
   "title": "Les grands rachats du tabac",
   "items": [
    {
     "when": "2016-2017",
     "what": "British American Tobacco propose 47 milliards de dollars en octobre 2016 pour les 57,8 % de Reynolds qu'il n'a pas, puis monte à 49,4 milliards en janvier 2017 [6][7].",
     "lesson": "L'accord est signé après une hausse de plus de 2 milliards, et bouclé en juillet 2017 : dire non une première fois avait payé [6]."
    },
    {
     "when": "2022",
     "what": "Philip Morris offre 106 couronnes par action pour Swedish Match, soit 16 milliards de dollars, puis 116 couronnes, parce que des actionnaires jugent le prix trop bas [8][9].",
     "lesson": "Le fonds Elliott avait pris 10,5 % du capital, assez pour bloquer l'opération, avant de s'y rallier [8]."
    },
    {
     "when": "2007",
     "what": "Japan Tobacco paie environ 15 milliards de dollars pour le britannique Gallaher [10].",
     "lesson": "Le groupe japonais, présent dans l'offre d'aujourd'hui, a donc déjà avalé un cigarettier britannique."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Imperial Brands",
     "ticker": "IMB",
     "move": "−4,64 %",
     "why": "C'est la baisse du titre coté à New York lundi, à 43,57 dollars [5]."
    },
    {
     "name": "Altria",
     "ticker": "MO",
     "why": "Le fabricant américain de Marlboro reprendrait les activités hors des États-Unis [1]."
    },
    {
     "name": "Japan Tobacco",
     "ticker": "2914",
     "why": "Il reprendrait les marques américaines d'Imperial, dont Winston [2]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : l'écart entre le prix proposé et le cours. Il résume ce que les investisseurs pensent des chances d'un accord avant jeudi.",
   "graph": [
    {
     "sym": "IMB.L",
     "name": "Imperial Brands",
     "bench": "^FTSE",
     "at": "2026-12-21"
    },
    {
     "sym": "MO",
     "name": "Altria",
     "bench": "^GSPC",
     "at": "2026-12-21"
    }
   ],
   "valo": [
    {
     "value": "29 Md£",
     "label": "environ : la valeur d'Imperial à 38,50 livres par action [2]"
    },
    {
     "value": "7,6 %",
     "label": "l'écart entre l'offre (38,50 livres) et le cours de vendredi (35,79 livres) : calcul Geonomix [2][4]"
    },
    {
     "value": "+42 %",
     "label": "la prime sur le cours moyen des trois derniers mois, selon les acheteurs [4]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Altria et Japan Tobacco",
      "stance": "achat",
      "rating": "38,50 £ par action",
      "what": "mettent en avant une prime de 42 % sur la moyenne de trois mois [4]."
     },
     {
      "who": "John Rishton",
      "role": "président d'Imperial Brands",
      "stance": "neutre",
      "what": "juge que le prix ignore la valeur du groupe et une stratégie « qui donne des résultats » [2]."
     },
     {
      "who": "Le marché",
      "stance": "neutre",
      "what": "laisse l'action sous l'offre : il ne croit pas l'accord acquis [4][5]."
     }
    ],
    "lecture": "Chacun défend son intérêt : l'acheteur dit que son prix est généreux, le vendeur qu'il est trop bas. Le cours de l'action est l'arbitre le plus neutre, mais il peut se tromper (lecture Geonomix)."
   },
   "risques": [
    "Sans offre ferme jeudi à 17 heures, les acheteurs doivent renoncer, sauf délai du Takeover Panel [3].",
    "Les acheteurs disent eux-mêmes qu'aucune offre ferme n'est certaine [3].",
    "L'alliance entre Altria et Japan Tobacco peut se défaire [1]."
   ]
  },
  "sources": [
   {
    "short": "Japan Times",
    "name": "The Japan Times, « Imperial Brands rejects latest bid by Altria Group and Japan Tobacco » (22 décembre 2026)",
    "url": "https://www.japantimes.co.jp/business/2026/12/22/companies/imperial-rejects-jt-fourth-takeover-offer/"
   },
   {
    "short": "AOL",
    "name": "AOL, « Tobacco firm Imperial Brands rejects fresh £29bn bid from US and Japanese rivals » (21 décembre 2026)",
    "url": "https://www.aol.com/articles/tobacco-firm-imperial-brands-receives-091613000.html"
   },
   {
    "short": "Altria",
    "name": "Altria (communiqué), « Altria Announces Further Improved Possible Offer for Imperial Brands plc » (21 décembre 2026)",
    "url": "https://finance.yahoo.com/markets/stocks/articles/altria-announces-further-improved-possible-071100097.html"
   },
   {
    "short": "Morningstar",
    "name": "Morningstar, cours d'Imperial Brands à Londres (21 décembre 2026)",
    "url": "https://global.morningstar.com/en-eu/investments/stocks/0P00007OGF/quote"
   },
   {
    "short": "Seeking Alpha",
    "name": "Seeking Alpha, cours d'Imperial Brands à New York (IMBBY, 21 décembre 2026)",
    "url": "https://seekingalpha.com/symbol/IMBBY"
   },
   {
    "short": "The Week",
    "name": "The Week, « BAT signs $49bn merger deal to create tobacco giant » (janvier 2017)",
    "url": "https://theweek.com/80593/bat-signs-49bn-merger-deal-to-create-tobacco-giant"
   },
   {
    "short": "Fortune",
    "name": "Fortune, « BAT Reynolds American deal » (17 janvier 2017)",
    "url": "https://fortune.com/2017/01/17/bat-reynolds-american-deal/"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Elliott Lifts Swedish Match Stake as PMI Holds Firm on Terms » (28 octobre 2022)",
    "url": "https://www.bloomberg.com/news/articles/2022-10-28/hedge-fund-elliott-boosts-swedish-match-stake-hampering-pmi-bid"
   },
   {
    "short": "Reuters (Yahoo Finance)",
    "name": "Yahoo Finance (Reuters), « Philip Morris bets on cigarette alternatives with $16 billion Swedish Match bid » (mai 2022)",
    "url": "https://uk.finance.yahoo.com/news/philip-morris-launches-16-billion-055022754.html"
   },
   {
    "short": "Caslon Analytics",
    "name": "Caslon Analytics, note sur les grandes fusions et acquisitions",
    "url": "https://www.caslon.com.au/benchmarknote20.html"
   }
  ]
 },
 {
  "id": "2026-12-22-nasdaq-100-general-motors-anthropic-premier-jour",
  "date": "2026-12-22",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Detroit, États-Unis",
    "label": "États-Unis",
    "coords": [
     -83.0458,
     42.3314
    ]
   }
  ],
  "title": "Premier jour au Nasdaq-100 : General Motors bondit de 7,4 %, Anthropic recule de 4,2 %",
  "summary": "General Motors a gagné 7,44 % lundi 21 décembre, à 91,43 dollars, sa meilleure séance depuis fin janvier, pour son premier jour dans l'indice Nasdaq-100. Anthropic, entré le même jour, a perdu 4,24 %, à 148,50 dollars, après un record vendredi. Même porte d'entrée, deux réactions opposées [1][2][3].",
  "points": [
   "Cinq entreprises ont rejoint l'indice lundi : GM, Anthropic, Hilton, Kimberly-Clark et Medline [1].",
   "GM a aussi profité de Goldman Sachs, qui prévoit une hausse de 20 % des profits des 23 constructeurs qu'elle suit en 2027 [1].",
   "La banque HSBC était passée à l'achat le 16 décembre, avec un objectif de cours relevé de 75 à 105 dollars [2].",
   "Sa filiale de défense a décroché un contrat de Raytheon pour des pièces du missile Tomahawk [2].",
   "Anthropic avait bondi de 12,78 % vendredi, à un record de 155,07 dollars : les fonds devaient acheter avant lundi [3]. JPMorgan estimait ces achats automatiques à 19 milliards de dollars [4].",
   "Lundi, l'action a oscillé entre 136,66 et 150,71 dollars [3]. Elle a remplacé CoreWeave, qui a perdu la moitié de sa valeur en six mois [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : entrer dans un indice fait acheter une action par obligation, pas par conviction. Une fois ces achats passés, seules les vraies nouvelles comptent.",
   "Pour Anthropic, l'essentiel des achats a eu lieu vendredi soir. Lundi, ceux qui avaient acheté avant les fonds ont revendu avec un bénéfice. Les professionnels ont une formule pour ça : acheter la rumeur, vendre la nouvelle [6].",
   "GM a suivi le chemin inverse parce que de bonnes nouvelles sont tombées en même temps : l'avis de Goldman Sachs, celui de HSBC, le contrat militaire [1][2].",
   "L'entrée d'un constructeur né en 1908 dans l'indice des valeurs technologiques dit aussi quelque chose de l'époque : l'indice regroupe les 100 plus grandes sociétés non financières cotées au Nasdaq, pas seulement la tech."
  ],
  "forMe": "Si tu as un placement qui suit le Nasdaq-100, tu possèdes depuis lundi un petit bout de ces cinq entreprises, sans l'avoir décidé. C'est le principe des fonds indiciels : tu achètes le panier entier, avec les gagnants et les perdants.",
  "figures": [
   {
    "value": "+7,44 %",
    "label": "pour General Motors, à 91,43 dollars",
    "src": 2
   },
   {
    "value": "−4,24 %",
    "label": "pour Anthropic, après +12,78 % vendredi",
    "src": 3
   },
   {
    "value": "19 Md$",
    "label": "d'achats automatiques d'actions Anthropic, selon JPMorgan",
    "src": 4
   }
  ],
  "dossiers": [
   "morale-marches"
  ],
  "culture": [],
  "next": [],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : l'effet « entrée dans l'indice »",
    "text": "Un fonds indiciel copie un indice. Quand une entreprise entre au Nasdaq-100, tous ces fonds doivent acheter son action au même moment, quel que soit le prix. L'annonce étant publique plusieurs jours avant, d'autres investisseurs achètent d'abord, pour leur revendre plus cher. L'action monte donc avant l'entrée, puis souffle souvent après. Les chercheurs de la société de gestion Dimensional l'ont mesuré : les actions ajoutées à un indice font mieux que lui avant l'entrée [7]. Une fois les achats obligés terminés, ce soutien disparaît."
   }
  },
  "past": {
   "title": "Les précédents",
   "items": [
    {
     "when": "18 décembre 2020",
     "what": "Tesla entre au S&P 500 : près de 60 milliards de dollars d'actions changent de mains à 695 dollars, surtout dans les dernières secondes de la séance [8].",
     "lesson": "L'action avait pris 13,9 % sur les cinq jours précédant l'entrée, puis a perdu 4,8 % la semaine suivante [7]."
    },
    {
     "when": "18 décembre 2026",
     "what": "Anthropic gagne 12,78 % la veille du week-end de son entrée au Nasdaq-100 [3].",
     "lesson": "Elle en a rendu une partie dès la première séance dans l'indice, avec −4,24 % [3]."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "General Motors",
     "ticker": "GM",
     "move": "+7,44 %",
     "why": "Entrée dans l'indice, avis favorables et contrat militaire : l'action finit à 91,43 dollars [2]."
    },
    {
     "name": "Anthropic",
     "ticker": "ANT",
     "move": "−4,24 %",
     "why": "Prises de bénéfices après le record de vendredi : clôture à 148,50 dollars [3]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : ce qui reste de la hausse une fois les achats obligatoires terminés.",
   "cours": {
    "name": "Anthropic (ANT), en dollars",
    "unit": "$",
    "points": [
     {
      "d": "17 déc.",
      "v": 137.5,
      "src": 3
     },
     {
      "d": "18 déc.",
      "v": 155.07,
      "src": 3
     },
     {
      "d": "21 déc.",
      "v": 148.5,
      "src": 3
     }
    ],
    "note": "Le cours du 17 décembre est recalculé à partir de la hausse de 12,78 % du lendemain [3]. Malgré la baisse de lundi, l'action reste au-dessus de ce niveau."
   },
   "graph": [
    {
     "sym": "GM",
     "name": "General Motors",
     "bench": "^NDX",
     "at": "2026-12-21"
    },
    {
     "sym": "ANT",
     "name": "Anthropic",
     "bench": "^NDX",
     "at": "2026-12-21"
    }
   ],
   "valo": [
    {
     "value": "105 $",
     "label": "l'objectif de cours de HSBC pour GM, contre 75 auparavant [2]"
    },
    {
     "value": "≈ 15 %",
     "label": "l'écart entre cet objectif et le cours de clôture de 91,43 dollars : calcul Geonomix [2]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Mike Tyndall",
      "role": "HSBC",
      "stance": "achat",
      "rating": "objectif 105 $",
      "what": "est passé à l'achat sur GM le 16 décembre [2]."
     },
     {
      "who": "Goldman Sachs",
      "stance": "achat",
      "what": "voit les profits des constructeurs suivis grimper de 20 % en 2027 [1]."
     },
     {
      "who": "The Motley Fool",
      "stance": "neutre",
      "what": "attribue la baisse d'Anthropic à un simple mouvement de vente après la nouvelle [6]."
     }
    ],
    "lecture": "Un objectif de cours est un avis à environ un an, pas une promesse. Et une seule séance ne dit rien de la santé d'une entreprise (lecture Geonomix)."
   },
   "risques": [
    "Pour GM : les droits de douane sur les voitures venues du Canada doivent passer à 50 % le 1er janvier [9].",
    "Pour Anthropic : une action qui bouge de plus de 10 % en une séance peut baisser aussi vite qu'elle monte [3]."
   ]
  },
  "sources": [
   {
    "short": "Benzinga",
    "name": "Benzinga, « GM Stock Jumps On Goldman's Auto Profit Call And Nasdaq-100 Debut » (21 décembre 2026)",
    "url": "https://www.benzinga.com/trading-ideas/movers/26/12/64357589/gm-stock-jumps-on-goldmans-auto-profit-call-and-nasdaq-100-debut-whats-going-on"
   },
   {
    "short": "Aktiencheck",
    "name": "Aktiencheck, « S&P 500 of the Day: Auto Stocks Outperform the Market » (21 décembre 2026)",
    "url": "https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, historique des cours d'Anthropic (ANT)",
    "url": "https://finance.yahoo.com/quote/ANT/history/"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Anthropic shares fall on Nasdaq-100 debut as $19 billion buying boost fades » (21 décembre 2026)",
    "url": "https://finance.yahoo.com/markets/stocks/articles/anthropic-shares-fall-nasdaq-100-133700599.html"
   },
   {
    "short": "Reuters (KELO)",
    "name": "KELO (Reuters), « Anthropic poised to fall on first day in Nasdaq 100 as index-driven support put to test » (21 décembre 2026)",
    "url": "https://kelo.com/2026/12/21/anthropic-poised-to-fall-on-first-day-in-nasdaq-100-as-index-driven-support-put-to-test/"
   },
   {
    "short": "The Motley Fool",
    "name": "The Motley Fool, « Why Anthropic Stock Is Down Today » (21 décembre 2026)",
    "url": "https://www.fool.com/investing/2026/12/21/why-anthropic-stock-is-down-today/"
   },
   {
    "short": "Dimensional",
    "name": "Dimensional, « Tesla's Charge Reveals Weak Points of Indexing »",
    "url": "https://www.dimensional.com/fr-en/insights/teslas-charge-reveals-weak-points-of-indexing"
   },
   {
    "short": "Fortune",
    "name": "Fortune, premier jour de Tesla au S&P 500 (21 décembre 2020)",
    "url": "https://fortune.com/2020/12/21/tesla-shares-trading-on-sp-500-index/"
   },
   {
    "short": "CNBC",
    "name": "CNBC, article sur la hausse des droits de douane visant l'automobile canadienne (24 août 2026)",
    "url": "https://www.cnbc.com/2026/08/24/trump-canada-auto-tariffs-trade-war.html"
   }
  ]
 },
 {
  "id": "2026-12-22-capital-one-rachete-cars-com-prime-32",
  "date": "2026-12-22",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Chicago, États-Unis",
    "label": "États-Unis",
    "coords": [
     -87.6298,
     41.8781
    ]
   }
  ],
  "title": "Une banque achète un site de petites annonces auto : Capital One paie 993 millions de dollars pour Cars.com, l'action bondit de 32 %",
  "summary": "Capital One, grande banque américaine de cartes et de crédit auto, rachète le site d'annonces Cars.com pour 17 dollars par action, soit 993 millions de dollars en liquide. C'est 32,5 % de plus que le cours de vendredi. L'action a presque rejoint ce prix dès lundi 21 décembre [1][2][3].",
  "points": [
   "L'accord a été signé dimanche 20 décembre et annoncé lundi matin [2].",
   "En ajoutant la dette de Cars.com et en retirant sa trésorerie, l'opération valorise l'entreprise à environ 1,37 milliard de dollars [4].",
   "Cars.com attire plus de 24 millions de visiteurs par mois et travaille avec près de 20 000 concessionnaires [1][4].",
   "Le patron de Capital One, Richard Fairbank, veut « transformer la façon dont on achète une voiture » [1].",
   "L'offre d'achat doit démarrer sous 15 jours ouvrés et rester ouverte au moins jusqu'au 29 janvier [4]. Il faut la majorité des actions et l'accord des autorités de la concurrence aux États-Unis et au Canada [1].",
   "Cars.com gardera son site et son patron, Tobi Hartmann [1]. La fin de l'opération est attendue au premier trimestre 2027 [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : une banque n'achète pas des annonces, elle achète le moment où tu choisis ta voiture. C'est là que se décide le crédit.",
   "Aux États-Unis, la plupart des voitures se paient à crédit. Aujourd'hui, l'acheteur trouve son véhicule, puis cherche un prêt. Capital One veut inverser l'ordre : proposer le financement dès la recherche, sur le site où l'on compare les modèles (lecture Geonomix).",
   "D'où vient l'argent ? De la trésorerie de la banque, qui paie tout en liquide [1]. À son échelle, c'est petit : elle a déboursé 35,3 milliards pour Discover en 2025 [5].",
   "Il y a un risque de conflit d'intérêts. Les concessionnaires de Cars.com travaillent aussi avec d'autres banques. Ils pourraient craindre que le site mette en avant les prêts de son propriétaire."
  ],
  "forMe": "En France, la frontière est la même : les sites d'annonces auto proposent déjà des crédits. Avant de signer, compare toujours avec ta banque : le prêt affiché à côté de l'annonce n'est pas forcément le moins cher.",
  "figures": [
   {
    "value": "993 M$",
    "label": "le prix des actions de Cars.com, payé en liquide",
    "src": 3
   },
   {
    "value": "+32,5 %",
    "label": "par rapport au cours de vendredi, 12,83 dollars",
    "src": 3
   },
   {
    "value": "24 millions",
    "label": "de visiteurs par mois sur Cars.com",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "29 janvier 2027",
    "what": "Date avant laquelle l'offre ne peut pas se refermer [4]."
   },
   {
    "when": "1er trimestre 2027",
    "what": "Fin prévue de l'opération [3]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : pourquoi l'action saute d'un coup au prix de l'offre",
    "text": "Vendredi, une action Cars.com valait 12,83 dollars [3]. Lundi, un acheteur promet 17 dollars en liquide. Personne n'a donc plus de raison de vendre à 13. Le cours saute aussitôt près de 17 dollars, sans les atteindre tout à fait. Le petit écart restant paie deux choses : l'attente de quelques mois et le risque que l'opération échoue. La prime de 32,5 %, elle, sert à convaincre : sans elle, les actionnaires garderaient leurs titres. Quand l'offre obtient la majorité, les actions restantes sont converties au même prix, dans une seconde étape [2]."
   }
  },
  "past": {
   "title": "Les achats de Capital One",
   "items": [
    {
     "when": "Mai 2025",
     "what": "Capital One boucle le rachat de Discover, pour 35,3 milliards de dollars [5].",
     "lesson": "La banque y gagnait un réseau de paiement à elle, pour dépendre moins de Visa et Mastercard : déjà l'idée de contrôler toute la chaîne (lecture Geonomix)."
    },
    {
     "when": "7 avril 2026",
     "what": "Elle achève l'achat de Brex, spécialiste des cartes pour entreprises, annoncé à 5,15 milliards de dollars [6].",
     "lesson": "La valeur finale inscrite dans ses comptes est plus basse, environ 4,5 milliards : une partie était payée en actions, dont le prix bouge [7]."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Cars.com",
     "ticker": "CARS",
     "move": "+32 %",
     "why": "L'action a fini près des 17 dollars proposés, en hausse de près de 32 % [3]."
    },
    {
     "name": "Capital One",
     "ticker": "COF",
     "why": "L'acheteur paie en liquide, sans créer de nouvelles actions [1]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : la prime payée, et ce que la banque peut gagner en plus grâce au crédit.",
   "graph": [
    {
     "sym": "CARS",
     "name": "Cars.com",
     "bench": "^GSPC",
     "at": "2026-12-21"
    },
    {
     "sym": "COF",
     "name": "Capital One",
     "bench": "^GSPC",
     "at": "2026-12-21"
    }
   ],
   "valo": [
    {
     "value": "32,5 %",
     "label": "la prime sur le cours de vendredi [3]"
    },
    {
     "value": "1,37 Md$",
     "label": "la valeur de l'entreprise, dette comprise [4]"
    },
    {
     "value": "≈ 57 $",
     "label": "payés par visiteur mensuel (1,37 milliard pour 24 millions) : calcul Geonomix [1][4]"
    },
    {
     "value": "≈ 2,8 %",
     "label": "du prix payé pour Discover (993 millions contre 35,3 milliards) : calcul Geonomix [3][5]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Richard Fairbank",
      "role": "patron de Capital One",
      "stance": "achat",
      "what": "parle d'une avancée majeure pour son activité auto [1]."
     },
     {
      "who": "Le marché",
      "stance": "neutre",
      "what": "a porté l'action presque au prix proposé : il croit que l'opération ira au bout [3]."
     }
    ],
    "lecture": "Un cours collé au prix de l'offre est le signe que les investisseurs voient peu d'obstacles (lecture Geonomix)."
   },
   "risques": [
    "Le feu vert des autorités de la concurrence, aux États-Unis et au Canada [1].",
    "Il faut que plus de la moitié des actions soient apportées à l'offre [1]."
   ]
  },
  "sources": [
   {
    "short": "Capital One (SEC)",
    "name": "Capital One, communiqué déposé à la SEC (21 décembre 2026)",
    "url": "https://www.sec.gov/Archives/edgar/data/0000927628/000119312526504393/d193636dex991.htm"
   },
   {
    "short": "Capital One (SEC)",
    "name": "Capital One, formulaire 8-K déposé à la SEC (21 décembre 2026)",
    "url": "https://www.sec.gov/Archives/edgar/data/0000927628/000119312526504393/d193636d8k.htm"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Capital One to buy Cars.com for about $993 million » (21 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/21/capital-one-cars-dot-com-acquisition.html"
   },
   {
    "short": "StockAnalysis",
    "name": "StockAnalysis, « Capital One to pay $993M in cash for Cars.com, a 32.5% premium, to expand auto business » (21 décembre 2026)",
    "url": "https://stockanalysis.com/news/capital-one-cars-com-acquisition"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Capital One Redefines Its Role With Discover And Brex Platform Shift »",
    "url": "https://finance.yahoo.com/news/capital-one-redefines-role-discover-043019147.html"
   },
   {
    "short": "Capital One",
    "name": "Capital One, « Capital One Completes Acquisition of Brex » (7 avril 2026)",
    "url": "https://www.capitalone.com/about/newsroom/capital-one-completes-acquisition-of-brex/"
   },
   {
    "short": "Capital One (SEC)",
    "name": "Capital One, rapport trimestriel 10-Q déposé à la SEC (30 juin 2026)",
    "url": "https://www.sec.gov/Archives/edgar/data/0000927628/000092762826000089/cof-20260630.htm"
   }
  ]
 },
 {
  "id": "2026-12-22-trane-baltimore-aircoil-refroidir-centres-de-donnees",
  "date": "2026-12-22",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord",
   "Europe"
  ],
  "geo": [
   {
    "name": "Baltimore, États-Unis",
    "label": "États-Unis",
    "coords": [
     -76.6122,
     39.2904
    ]
   },
   {
    "name": "Swords, Irlande",
    "label": "Irlande",
    "coords": [
     -6.2181,
     53.4597
    ]
   }
  ],
  "title": "Refroidir l'IA vaut de l'or : Trane paie 6,75 milliards de dollars pour les tours de Baltimore Aircoil",
  "summary": "Le géant de la climatisation Trane Technologies rachète Baltimore Aircoil pour 6,75 milliards de dollars, a-t-il annoncé lundi 21 décembre. L'entreprise fabrique les tours qui évacuent la chaleur des usines et des centres de données ; ces derniers pèsent déjà 61 % de ses ventes [1][2].",
  "points": [
   "Grâce à un avantage fiscal, le prix net tombe à 6,23 milliards de dollars, soit 16,3 fois le bénéfice brut d'exploitation attendu en 2027 [1][3].",
   "Le vendeur, Amsted Industries, cède plus de 3 500 salariés et une activité présente dans le monde entier [1][3].",
   "Baltimore Aircoil prévoit environ 1,8 milliard de dollars de ventes sur son exercice 2027 [2].",
   "Trane paiera avec sa trésorerie et de la dette [1]. Il n'avait que 1,23 milliard de dollars en caisse fin septembre [3] : l'emprunt fera donc le gros du travail.",
   "Le directeur général, Dave Regnery, veut offrir toute la chaîne du froid à ses clients, dont les géants de l'internet [4].",
   "L'opération doit se conclure à la fin du deuxième trimestre 2027. L'action Trane a très peu bougé : −0,23 % en séance, à 395,40 dollars [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : la ruée vers l'IA ne profite pas qu'aux fabricants de puces. Chaque puce chauffe, et quelqu'un doit évacuer cette chaleur.",
   "Un centre de données, c'est des milliers de serveurs qui tournent jour et nuit. Sans refroidissement, ils s'arrêtent en quelques minutes. Les tours de Baltimore Aircoil rejettent cette chaleur dehors, à l'air ou avec de l'eau [4].",
   "Trane estime que ce marché pourrait représenter pour lui 7 milliards de dollars d'ici 2031 [2]. D'où un prix élevé : l'entreprise paie aujourd'hui des profits qu'elle espère demain.",
   "C'est aussi un pari. Depuis novembre, les investisseurs doutent du rythme des dépenses dans l'IA. Si les géants de l'internet freinent leurs chantiers, 6,75 milliards pour des tours de refroidissement paraîtront chers."
  ],
  "forMe": "Les centres de données consomment beaucoup d'électricité et parfois d'eau, y compris en France, où plusieurs grands projets sont en cours. La façon de les refroidir compte pour ta facture d'énergie et pour les ressources en eau des communes voisines.",
  "figures": [
   {
    "value": "6,75 Md$",
    "label": "le prix de Baltimore Aircoil",
    "src": 1
   },
   {
    "value": "61 %",
    "label": "de ses ventes viennent des centres de données",
    "src": 2
   },
   {
    "value": "16,3 ×",
    "label": "le bénéfice brut d'exploitation attendu en 2027",
    "src": 3
   }
  ],
  "dossiers": [
   "semi-conducteurs"
  ],
  "culture": [],
  "next": [
   {
    "when": "Fin du 2e trimestre 2027",
    "what": "Conclusion prévue du rachat, après l'accord des autorités [1]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : payer 16,3 fois l'Ebitda, c'est cher ?",
    "text": "L'Ebitda, c'est ce que l'activité rapporte avant de payer les intérêts, les impôts et l'usure des machines. Trane paie 6,23 milliards nets pour une entreprise dont l'Ebitda attendu est d'environ 0,38 milliard en 2027 : 16,3 fois [1][3]. Si ce chiffre ne bougeait jamais, il faudrait plus de 16 ans pour retrouver sa mise, avant impôts. L'acheteur parie donc sur la croissance. Avec 10 % de hausse par an, l'Ebitda double en un peu plus de sept ans. Sans croissance, le prix devient très lourd à justifier."
   }
  },
  "past": {
   "title": "La course au froid des centres de données",
   "items": [
    {
     "when": "Novembre 2025",
     "what": "Eaton achète Boyd Thermal, spécialiste du refroidissement liquide, pour 9,5 milliards de dollars [6].",
     "lesson": "L'opération a été bouclée en mars 2026 : Boyd visait 1,7 milliard de ventes en 2026, un prix de plus de cinq fois ses ventes [7][8]."
    },
    {
     "when": "Novembre 2025",
     "what": "La même semaine, Vertiv dépense environ 1 milliard de dollars pour PurgeRite, qui nettoie les circuits de refroidissement [6].",
     "lesson": "Même les services d'entretien se vendent cher quand l'IA tire la demande."
    },
    {
     "when": "2024",
     "what": "Le français Schneider Electric prend le contrôle de Motivair, spécialiste du froid liquide, pour 850 millions de dollars [6].",
     "lesson": "Les Européens sont aussi dans la course, et ils étaient partis plus tôt."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Trane Technologies",
     "ticker": "TT",
     "move": "−0,23 %",
     "why": "L'action cotait 395,40 dollars en séance lundi, en très légère baisse [5]."
    },
    {
     "name": "Schneider Electric",
     "ticker": "SU",
     "why": "Le groupe français est présent sur le même marché depuis le rachat de Motivair [6]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : à 16,3 fois l'Ebitda, tout dépend de la croissance. Fais varier les réglages pour voir à quel rythme Trane s'y retrouve.",
   "graph": [
    {
     "sym": "TT",
     "name": "Trane Technologies",
     "bench": "^GSPC",
     "at": "2026-12-21"
    }
   ],
   "valo": [
    {
     "value": "16,3 ×",
     "label": "l'Ebitda 2027 estimé, sur le prix net de 6,23 milliards [1][3]"
    },
    {
     "value": "≈ 3,5 ×",
     "label": "les ventes attendues (6,23 pour 1,8 milliard) : calcul Geonomix [1][2]"
    },
    {
     "value": "≈ 5,6 ×",
     "label": "les ventes attendues, payées par Eaton pour Boyd (9,5 pour 1,7 milliard) : calcul Geonomix [6][8]"
    }
   ],
   "calc": {
    "unit": "Md$",
    "price": 6.23,
    "priceLabel": "Prix net payé pour Baltimore Aircoil",
    "base": 0.382,
    "baseLabel": "Ebitda 2027 estimé (prix ÷ 16,3)",
    "years": 10,
    "rate": 8,
    "growth": 8,
    "conv": 60,
    "exit": 14,
    "text": "On suppose que Trane garde l'entreprise dix ans, puis la revend. Le point de départ, environ 382 millions de dollars d'Ebitda, se déduit du prix net et du multiple annoncés [1][3].",
    "hyp": [
     "Rendement exigé de 8 % par an : hypothèse Geonomix pour un industriel solide.",
     "Croissance de 8 % par an, 60 % de l'Ebitda en cash : hypothèses Geonomix, à faire varier.",
     "Revente au bout de dix ans à 14 fois l'Ebitda : hypothèse Geonomix, un peu moins cher qu'à l'achat."
    ],
    "scenarios": [
     {
      "name": "Prudent",
      "tone": "down",
      "what": "L'IA ralentit, revente moins chère",
      "set": {
       "rate": 8,
       "growth": 3,
       "conv": 50,
       "exit": 10
      }
     },
     {
      "name": "Central",
      "what": "Hypothèses de départ",
      "set": {
       "rate": 8,
       "growth": 8,
       "conv": 60,
       "exit": 14
      }
     },
     {
      "name": "Optimiste",
      "tone": "up",
      "what": "Les centres de données se multiplient",
      "set": {
       "rate": 8,
       "growth": 12,
       "conv": 65,
       "exit": 16
      }
     }
    ]
   },
   "pros": {
    "items": [
     {
      "who": "Dave Regnery",
      "role": "directeur général de Trane",
      "stance": "achat",
      "what": "voit un renfort pour toute son offre de froid, du bâtiment au serveur [4]."
     },
     {
      "who": "Le marché",
      "stance": "neutre",
      "what": "n'a presque pas réagi : ni enthousiasme ni sanction [5]."
     }
    ],
    "lecture": "Une action qui ne bouge pas après un achat de 6,75 milliards indique que les investisseurs jugent le prix élevé mais logique, en attendant les résultats (lecture Geonomix)."
   },
   "risques": [
    "La dette : la trésorerie de Trane ne couvre qu'une petite partie du prix [3].",
    "La dépendance : 61 % des ventes viennent des centres de données, donc de l'appétit pour l'IA [2].",
    "Le feu vert des autorités de la concurrence [1]."
   ]
  },
  "sources": [
   {
    "short": "Trane (SEC)",
    "name": "Trane Technologies, communiqué déposé à la SEC (21 décembre 2026)",
    "url": "https://www.sec.gov/Archives/edgar/data/1466258/000162828026080525/tttoacquirebacpressrelease.htm"
   },
   {
    "short": "AI Stock Wire",
    "name": "AI Stock Wire, « Trane (TT) to buy Baltimore Aircoil for $6.75 billion » (décembre 2026)",
    "url": "https://aistockwire.com/blog/trane-tt-baltimore-aircoil-6-75-billion-data-center-cooling-december-2026"
   },
   {
    "short": "Benzinga",
    "name": "Benzinga, « Trane Tech's $6.75 Billion Acquisition Deal Targets Data Center Cooling Demand » (21 décembre 2026)",
    "url": "https://www.benzinga.com/markets/large-cap/26/12/64334919/trane-techs-6-75-billion-acquisition-deal-targets-data-center-cooling-demand"
   },
   {
    "short": "Cooling Post",
    "name": "Cooling Post, « Trane Technologies to buy BAC for $6.75bn » (décembre 2026)",
    "url": "https://www.coolingpost.com/world-news/trane-technologies-to-buy-bac-for-6-75bn/"
   },
   {
    "short": "Mugglehead",
    "name": "Mugglehead, « Trane Technologies to buy Baltimore Aircoil for US$6.75B » (21 décembre 2026)",
    "url": "https://mugglehead.com/trane-technologies-baltimore-aircoil-acquisition-agreement/"
   },
   {
    "short": "The Register",
    "name": "The Register, « $10B + spent on liquid cooling this week – it's only Tuesday » (4 novembre 2025)",
    "url": "https://www.theregister.com/2025/11/04/eaton_and_vertiv_both_acquire"
   },
   {
    "short": "Dealroom",
    "name": "Dealroom, « Eaton's $9.55B Boyd Thermal buy powers AI data centre push »",
    "url": "https://dealroom.co/news/145424-eaton-s-9-55b-boyd-thermal-buy-powers-ai-data-centre-push/"
   },
   {
    "short": "IndustryWeek",
    "name": "IndustryWeek, « Eaton To Buy Boyd Thermal in Bid To Meet Growing Data Center Demand » (novembre 2025)",
    "url": "https://industryweek.com/leadership/companies-executives/news/55327899/eaton-to-buy-boyd-thermal-in-bid-to-meet-growing-data-center-demand"
   }
  ]
 },
 {
  "id": "2026-12-22-ormuz-assurance-guerre-petroliers-7-pour-cent",
  "date": "2026-12-22",
  "region": "Moyen-Orient",
  "theme": "fin",
  "zones": [
   "Europe",
   "Asie"
  ],
  "geo": [
   {
    "name": "Fujaïrah, Émirats arabes unis",
    "label": "Émirats arabes unis",
    "coords": [
     56.3269,
     25.1288
    ]
   },
   {
    "name": "Londres, Royaume-Uni",
    "label": "Londres",
    "coords": [
     -0.0824,
     51.5129
    ]
   }
  ],
  "title": "Ormuz : assurer un pétrolier pour une seule traversée coûte jusqu'à 10 millions de dollars",
  "summary": "Après l'incendie de deux navires dimanche 20 décembre, l'assurance « risque de guerre » pour franchir le détroit d'Ormuz atteint environ 7 % de la valeur du bateau, contre 5 % avant, selon le courtier McGill and Partners. D'autres parlent de 6 à 10 %. Avant la guerre : 0,15 à 0,25 % [1][2][3].",
  "points": [
   "Pour un pétrolier de 100 millions de dollars, cela fait 6 à 10 millions pour un seul passage. Un rabais de 50 % est possible si le navire sort indemne [3].",
   "Le cabinet EOS Risk Group parle de primes jusqu'à 40 fois plus élevées qu'avant la guerre [2].",
   "Louer un très grand pétrolier entre le Golfe et la Chine coûtait 1 048 523 dollars par jour le 4 décembre, selon la Baltic Exchange de Londres [4].",
   "21 navires marchands ont été attaqués en sept jours, contre 12 la semaine précédente ; l'Iran serait derrière 15 de ces attaques [5].",
   "Le détroit n'a vu que 174 passages vérifiés entre le 10 et le 16 décembre, 80 % de moins qu'avant la guerre [6].",
   "Malgré tout, le Brent a fini lundi à 90,61 dollars, sous son plus haut de décembre, 95,33 dollars le 2 [7]."
  ],
  "why": [
   "Ce qu'il faut retenir : le détroit n'est pas fermé par un mur, il l'est par le prix. Quand l'assurance coûte des millions, beaucoup d'armateurs préfèrent ne pas y aller.",
   "L'assureur fait un calcul simple. S'il pense qu'un navire sur vingt sera touché, il demande au moins 5 % de sa valeur. Chaque attaque lui fait revoir ce pari, et les contrats ne valent que pour quelques heures ou quelques jours.",
   "Qui paie ? L'armateur d'abord, puis celui qui loue le navire, puis l'acheteur du pétrole. Au bout de la chaîne, les raffineurs asiatiques sont les plus exposés, car l'essentiel du brut du Golfe part vers l'Asie.",
   "Qui gagne ? Ceux qui acceptent le risque, à condition d'arriver entiers. Un million de dollars par jour de location, c'est énorme. Les producteurs hors du Golfe vendent aussi leur baril plus cher, sans payer cette assurance."
  ],
  "forMe": "Une petite part du prix de ton plein paie ces assurances et ces locations de navires. Pour l'instant, l'abondance de pétrole attendue en 2027 compense : le gazole est redescendu à environ 1,93 euro le litre en France [8].",
  "figures": [
   {
    "value": "7 %",
    "label": "de la valeur du navire pour une traversée, contre 5 % avant les dernières attaques",
    "src": 1
   },
   {
    "value": "1,05 M$",
    "label": "par jour pour louer un très grand pétrolier vers la Chine, le 4 décembre",
    "src": 4
   },
   {
    "value": "40 fois",
    "label": "plus cher qu'avant la guerre, au maximum, selon EOS Risk",
    "src": 2
   }
  ],
  "dossiers": [
   "routes-maritimes"
  ],
  "culture": [],
  "next": [
   {
    "when": "1er janvier 2027",
    "what": "L'Iran veut interdire Ormuz aux navires passés par des ports israéliens [9]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : l'assurance « risque de guerre »",
    "text": "Un navire a une assurance normale, à l'année, qui couvre les tempêtes ou les collisions. Mais elle exclut la guerre. Pour entrer dans une zone jugée dangereuse, l'armateur achète donc une couverture à part, valable pour un seul passage. Le prix est un pourcentage de la valeur du bateau : 7 % pour un navire de 100 millions, c'est 7 millions. Avant la guerre, la même traversée coûtait 150 000 à 250 000 dollars [3]. Une partie est rendue si tout se passe bien. Le marché mondial de ces contrats se tient surtout à Londres."
   }
  },
  "past": {
   "title": "Quand la mer devient chère à assurer",
   "items": [
    {
     "when": "Décembre 2023 à mars 2024",
     "what": "Les attaques des Houthis en mer Rouge font passer la prime d'environ 0,01 % de la valeur du navire début décembre à près de 1 % en mars [10][11].",
     "lesson": "Les grands armateurs ont préféré contourner l'Afrique : une prime de 1 % suffisait déjà à vider une route."
    },
    {
     "when": "Juillet 2025",
     "what": "Après de nouvelles attaques, il faut de nouveau payer environ 1 % pour traverser la mer Rouge [12].",
     "lesson": "Une prime baisse avec le calme, mais remonte en quelques jours."
    },
    {
     "when": "Juillet 2026",
     "what": "Les Houthis annoncent un embargo sur les navires saoudiens : la prime en mer Rouge passe de 0,3 % à plus de 1 % en une semaine [13].",
     "lesson": "À 7 %, Ormuz coûte aujourd'hui sept fois plus que ce pic-là."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Armateurs de pétroliers",
     "why": "La location d'un très grand pétrolier vers la Chine a dépassé un million de dollars par jour début décembre [4], mais leurs navires et leurs équipages prennent le risque."
    },
    {
     "name": "TotalEnergies",
     "ticker": "TTE",
     "why": "Un Brent à 90,61 dollars [7] soutient les ventes des compagnies qui produisent hors du Golfe (lecture Geonomix)."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : le prix de l'assurance bouge avant celui du pétrole. C'est un bon thermomètre du danger réel dans le détroit.",
   "graph": [
    {
     "sym": "BZ=F",
     "name": "Pétrole Brent",
     "at": "2026-12-20"
    },
    {
     "sym": "FRO",
     "name": "Frontline (pétroliers)",
     "bench": "^GSPC",
     "at": "2026-12-20"
    }
   ],
   "valo": [
    {
     "value": "0,15 à 0,25 %",
     "label": "la prime avant la guerre [3]"
    },
    {
     "value": "5 à 10 %",
     "label": "en octobre et novembre 2026 [3]"
    },
    {
     "value": "6 à 10 %",
     "label": "en décembre, selon l'agence Argus [3]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "David Smith",
      "role": "McGill and Partners",
      "stance": "neutre",
      "what": "situe la prime à environ 7 %, après un pic à 10 % plus tôt dans la guerre [1]."
     },
     {
      "who": "EOS Risk Group",
      "stance": "vente",
      "what": "voit des coûts jusqu'à 40 fois supérieurs à l'avant-guerre [2]."
     },
     {
      "who": "Agence internationale de l'énergie",
      "stance": "neutre",
      "what": "prévoit 2,5 millions de barils par jour de trop en 2027, ce qui calme les prix [14]."
     }
    ],
    "lecture": "Les chiffres diffèrent parce que chaque navire se négocie à part : âge, pavillon, cargaison, propriétaire. Retiens l'ordre de grandeur, pas la décimale (lecture Geonomix)."
   },
   "risques": [
    "De nouvelles frappes sur l'Iran, dont parlent Donald Trump et Gadi Eisenkot ce mardi, feraient remonter les primes.",
    "À l'inverse, une escorte plus efficace des navires les ferait baisser (lecture Geonomix)."
   ]
  },
  "sources": [
   {
    "short": "Antigua News",
    "name": "Antigua News, « Two ships hit in Strait of Hormuz as insurance costs rise » (21 décembre 2026)",
    "url": "https://antigua.news/2026/12/21/strait-hormuz-tanker-bulk-carrier-fires-war-insurance-costs"
   },
   {
    "short": "Procurement Institute",
    "name": "Procurement Institute, « Hormuz Strikes: War Risk Costs Hit Tanker Operators » (décembre 2026)",
    "url": "https://procurementinstitute.io/intel/hormuz-projectile-strikes-detonate-war-risk-premium-across-vlcc-operators"
   },
   {
    "short": "Warbrief",
    "name": "Warbrief, « How War-Risk Insurance for Tankers Works — and Why It Now Costs Millions » (décembre 2026), d'après l'agence Argus",
    "url": "https://warbrief.live/war-risk-insurance-tankers-explained-december-2026/"
   },
   {
    "short": "CTOL Digital",
    "name": "CTOL Digital Solutions, « Oil jumps over 3% as tanker attacks reach the transfer hubs keeping Gulf crude moving » (décembre 2026), d'après la Baltic Exchange",
    "url": "https://www.ctol.digital/news/strait-of-hormuz-tanker-attacks-gulf-oil-exports-freight-insurance-december-2026/"
   },
   {
    "short": "Haverell",
    "name": "Haverell, « Priced like a rumour » (19 décembre 2026)",
    "url": "https://haverell.substack.com/p/priced-like-a-rumour"
   },
   {
    "short": "Straits Daily Brief",
    "name": "Straits.live, « Strait of Hormuz News, December 22, 2026 », d'après l'agence britannique UKMTO",
    "url": "https://straits.live/briefs/2026-12-22"
   },
   {
    "short": "Prix du baril",
    "name": "Prixdubaril.com, cours du pétrole (clôture du 21 décembre 2026)",
    "url": "https://prixdubaril.com/"
   },
   {
    "short": "Carbu.fr",
    "name": "Carbu.fr, prix moyens des carburants en France (décembre 2026)",
    "url": "https://carbu.fr/"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Iran's 24-month Hormuz ban on ships visiting Israeli ports: What we know » (11 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/11/irans-24-month-hormuz-ban-on-ships-visiting-israeli-ports-what-we-know"
   },
   {
    "short": "Hellenic Shipping News",
    "name": "Hellenic Shipping News, « Shipping insurance rates soar on Red Sea missile attacks » (2023-2024)",
    "url": "https://www.hellenicshippingnews.com/shipping-insurance-rates-soar-on-red-sea-missile-attacks/"
   },
   {
    "short": "Insurance Journal",
    "name": "Insurance Journal, primes en mer Rouge (4 mars 2024)",
    "url": "https://www.insurancejournal.com/news/international/2024/03/04/763375.htm"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Red Sea Insurance Premium Spikes as Houthi Risks Return » (11 juillet 2025)",
    "url": "https://www.bloomberg.com/news/articles/2025-07-11/red-sea-insurance-premium-spikes-as-houthi-risks-return"
   },
   {
    "short": "Insurance Journal",
    "name": "Insurance Journal, primes en mer Rouge après l'embargo houthi (23 juillet 2026)",
    "url": "https://www.insurancejournal.com/news/international/2026/07/23/878788.htm"
   },
   {
    "short": "Idéal Investisseur",
    "name": "Idéal Investisseur, « Pétrole : le Brent oscille autour de 90 dollars » (décembre 2026), d'après l'AIE",
    "url": "https://www.ideal-investisseur.fr/eco-politique/petrole-le-brent-oscille-autour-de-90-dollars-entre-tensions-au-moyen-orient-et-risque-dexcedent-en-2027-34306.html"
   }
  ]
 },
 {
  "id": "2026-12-22-wall-street-quatrieme-hausse-taux-5-pour-cent",
  "date": "2026-12-22",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord",
   "Europe"
  ],
  "geo": [
   {
    "name": "New York, États-Unis",
    "label": "États-Unis",
    "coords": [
     -74.0113,
     40.7069
    ]
   }
  ],
  "title": "Wall Street enchaîne une 4e hausse, alors que l'État américain emprunte de nouveau à plus de 5 %",
  "summary": "Le S&P 500 a gagné 0,66 % lundi 21 décembre, à 7 349,16 points, sa quatrième hausse de suite, du jamais vu depuis début octobre. Le même jour, le taux américain à 10 ans est repassé au-dessus de 5 %. Deux signaux qui, d'habitude, ne vont pas ensemble [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/New_York_Stock_Exchange_June_2024_002.jpg/1280px-New_York_Stock_Exchange_June_2024_002.jpg",
   "alt": "La façade à colonnes de la Bourse de New York",
   "caption": "La Bourse de New York, à Manhattan, en juin 2024",
   "credit": "Photo : Kidfly182, CC BY 4.0, via Wikimedia Commons"
  },
  "points": [
   "Le Nasdaq a pris 0,52 %, à 25 017,28 points, et le Dow Jones 0,45 %, à 49 799,83 [1][4].",
   "Alphabet, la maison mère de Google, a gagné 2,72 % et General Motors 7,44 % [2].",
   "Le S&P 500 avait perdu près de 12 % depuis son sommet avant la semaine dernière. Il n'en est plus qu'à 6 % [5].",
   "Le taux à 10 ans a fini autour de 5,01 à 5,02 % [3][6]. En dehors d'un bref passage en 2023, il n'avait plus atteint 5 % depuis 2007 avant cette fin d'année [7].",
   "En Europe aussi, l'ambiance est au rallye de Noël : le CAC 40 a pris 0,82 %, à 8 221,56 points, avec Stellantis en tête [8][9].",
   "Deutsche Bank rappelle un mauvais souvenir : en 2018, Wall Street avait perdu plus de 7 % sur les quatre séances d'avant Noël [10]."
  ],
  "why": [
   "Ce qu'il faut retenir : les investisseurs achètent les actions malgré des taux très hauts. Ils parient que les profits de l'IA pèseront plus lourd que le prix de l'argent.",
   "Pourquoi c'est inhabituel ? À 5 %, prêter à l'État américain rapporte bien, presque sans risque. Beaucoup préfèrent alors les obligations aux actions. Et les entreprises paient plus cher leurs emprunts, donc gagnent moins.",
   "Les taux montent parce que l'inflation résiste. La Fed, la banque centrale américaine, a relevé son taux en décembre, et son président Kevin Warsh juge l'inflation encore « trop élevée » [11]. Les marchés voient 83 % de chances d'une nouvelle hausse en janvier [6].",
   "Le volume d'échanges est faible avant les fêtes : quelques gros ordres suffisent à faire bouger les cours. Il ne faut donc pas trop lire dans ces quatre jours."
  ],
  "forMe": "Le taux américain à 10 ans tire tous les autres vers le haut, y compris ceux de la France. À la clé : des crédits immobiliers plus chers, et un État français qui paie plus d'intérêts sur sa dette. Ton assurance-vie en fonds euros, elle, peut en profiter doucement.",
  "figures": [
   {
    "value": "7 349,16",
    "label": "points pour le S&P 500, 4e hausse de suite",
    "src": 1
   },
   {
    "value": "5,02 %",
    "label": "le taux de l'État américain à 10 ans, lundi soir",
    "src": 6
   },
   {
    "value": "83 %",
    "label": "de chances d'une hausse de la Fed en janvier, selon les marchés",
    "src": 6
   }
  ],
  "dossiers": [
   "inflation-taux",
   "morale-marches"
  ],
  "culture": [],
  "next": [
   {
    "when": "23 décembre",
    "what": "Inflation américaine de novembre (indice PCE), attendue à 3,7 % sur un an [11]."
   },
   {
    "when": "27 janvier 2027",
    "what": "Décision de la Fed sur son taux [12]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : pourquoi un taux à 5 % gêne la Bourse",
    "text": "Une action vaut ce que l'entreprise gagnera plus tard. Mais 100 dollars reçus dans dix ans valent moins que 100 dollars aujourd'hui, car l'argent d'aujourd'hui peut être placé. Avec un taux de 2 %, ces 100 dollars futurs valent 82 dollars. Avec un taux de 5 %, plus que 61 (calcul Geonomix). Plus les profits sont lointains, plus la baisse est forte : c'est pourquoi les valeurs technologiques souffrent en premier. Si elles montent quand même, c'est que les investisseurs attendent des profits bien plus gros."
   }
  },
  "past": {
   "title": "Taux hauts et fins d'année agitées",
   "items": [
    {
     "when": "Octobre 2023",
     "what": "Le taux à 10 ans touche brièvement 5 %, pour la première fois depuis 2007 [7].",
     "lesson": "Le passage avait été bref : le taux était ensuite redescendu [7]."
    },
    {
     "when": "Décembre 2018",
     "what": "Wall Street perd plus de 7 % sur les quatre séances qui précèdent Noël [10].",
     "lesson": "Un mois de décembre n'est pas toujours calme : peu d'acheteurs, donc des chutes plus rapides."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Alphabet",
     "ticker": "GOOGL",
     "move": "+2,72 %",
     "why": "L'une des locomotives de la séance [2]."
    },
    {
     "name": "S&P 500",
     "move": "+0,66 %",
     "why": "L'indice des 500 grandes entreprises américaines finit à 7 349,16 points [1]."
    },
    {
     "name": "CAC 40",
     "move": "+0,82 %",
     "why": "L'indice parisien repasse au-dessus de 8 200 points [8]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : la course entre les taux et les profits. Le chiffre d'inflation de mercredi peut la faire basculer.",
   "cours": {
    "name": "S&P 500, en points",
    "unit": "",
    "points": [
     {
      "d": "18 déc.",
      "v": 7301.33,
      "src": 4
     },
     {
      "d": "21 déc.",
      "v": 7349.16,
      "src": 1
     }
    ],
    "note": "Clôture de vendredi et de lundi. L'indice gagne 7,4 % depuis le début de l'année [1]."
   },
   "graph": [
    {
     "sym": "^GSPC",
     "name": "S&P 500",
     "at": "2026-12-21"
    },
    {
     "sym": "^TNX",
     "kind": "rate",
     "name": "Taux de l'État américain à 10 ans",
     "why": "Au-dessus de 5 %, prêter à l'État devient un vrai concurrent des actions (lecture Geonomix)."
    }
   ],
   "valo": [
    {
     "value": "+7,4 %",
     "label": "la hausse du S&P 500 depuis le 1er janvier [1]"
    },
    {
     "value": "−6 %",
     "label": "la distance qui le sépare encore de son record [5]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Deutsche Bank",
      "stance": "neutre",
      "what": "rappelle la chute d'avant Noël 2018, quand tout le monde attendait un rallye [10]."
     },
     {
      "who": "Le marché obligataire",
      "stance": "vente",
      "what": "demande plus de 5 % pour prêter dix ans à Washington : il craint l'inflation [3]."
     }
    ],
    "lecture": "Actions et obligations racontent deux histoires différentes. L'une des deux devra s'ajuster (lecture Geonomix)."
   },
   "risques": [
    "Une inflation plus forte que prévu mercredi ferait encore monter les taux [11].",
    "Le doute sur les dépenses dans l'IA, qui avait fait chuter les Bourses en novembre."
   ]
  },
  "sources": [
   {
    "short": "AP (Seattle Times)",
    "name": "The Seattle Times (AP), « How major US stock indexes fared Monday 12/21/2026 »",
    "url": "https://www.seattletimes.com/business/how-major-us-stock-indexes-fared-monday-12-21-2026/"
   },
   {
    "short": "Swingfolio",
    "name": "Swingfolio, « US Close 21 Dec 2026: S&P 500 +0.66%, GM +7.44% »",
    "url": "https://swingfolio.com/daily/us/2026-12-21/afternoon"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « 10-year Treasury yield retakes 5%. Why it's rising before the holidays » (21 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/21/treasury-yields-holiday-shortened-week.html"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Stock Market News for Dec 21, 2026 », et StockMarketWatch pour le Dow Jones",
    "url": "https://ca.finance.yahoo.com/news/stock-market-news-dec-21-083200828.html"
   },
   {
    "short": "The Motley Fool",
    "name": "The Motley Fool, « Stock Market Midday, Dec. 21: Markets Edge Higher » (21 décembre 2026)",
    "url": "https://www.fool.com/coverage/stock-market-today/2026/12/21/stock-market-midday-dec-21-markets-edge-higher-google-s-gemini-helium-lifts-alphabet/"
   },
   {
    "short": "Daily Letter",
    "name": "The Daily Letter, « 10 Year Treasury Yield Closes at 5.02 Percent […] and January Hike Odds Hold at 83 Percent » (21 décembre 2026)",
    "url": "https://dailyletter.us/story/10-year-treasury-yield-closes-5-02-percent-chicago-fed-index-falls-minus-0"
   },
   {
    "short": "Quartz",
    "name": "Quartz, « The 10-year Treasury yield climbed back above 5% in December 2026 »",
    "url": "https://qz.com/how-the-10-year-treasury-yield-rose-from-4-15-to-back-above-5"
   },
   {
    "short": "BFM Bourse",
    "name": "BFM Bourse, « Le CAC 40 repasse au-dessus des 8.200 points » (21 décembre 2026)",
    "url": "https://www.tradingsat.com/cac-40-FR0003500008/actualites/cac-40-dans-une-journee-peu-fournie-en-actualites-le-cac-40-repasse-au-dessus-des-8200-points-1176075.html"
   },
   {
    "short": "Idéal Investisseur",
    "name": "Idéal Investisseur, « Le CAC 40 clôture en légère hausse : l'automobile et la défense tirent la cote parisienne » (21 décembre 2026)",
    "url": "https://www.ideal-investisseur.fr/bourse-cryptos/le-cac-40-cloture-en-legere-hausse-lautomobile-et-la-defense-tirent-la-cote-parisienne-34309.html"
   },
   {
    "short": "BFM Bourse",
    "name": "BFM Bourse, « Une semaine de Noël sous haute tension en Bourse ? Deutsche Bank rappelle le terrible exemple de 2018 » (décembre 2026)",
    "url": "https://www.tradingsat.com/actualites/marches-financiers/une-semaine-de-noel-sous-haute-tension-en-bourse-deutsche-bank-rappelle-le-terrible-exemple-de-2018-wall-street-avait-perdu-plus-de-7-sur-les-quatre-seances-precedant-le-25-decembre-1176057.html"
   },
   {
    "short": "Plus500",
    "name": "Plus500, « 21 Dec Week Ahead: PCE Inflation, US GDP & a Near-5% Treasury Yield » (décembre 2026)",
    "url": "https://us.plus500.com/en/newsandmarketinsights/21-dec-week-ahead-pce-inflation-gdp-yields"
   },
   {
    "short": "YX Insights",
    "name": "YX Insights, calendrier 2027 des réunions de la Fed",
    "url": "https://www.yxinsights.com/p/fomc-january-2027"
   }
  ]
 },
 {
  "id": "2026-12-22-allemagne-gaz-45-pour-cent-dgb-triage",
  "date": "2026-12-22",
  "region": "Europe",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Berlin, Allemagne",
    "label": "Allemagne",
    "coords": [
     13.405,
     52.52
    ]
   }
  ],
  "title": "Allemagne : réserves de gaz à 45 %, le grand syndicat DGB craint un « tri » entre les usines",
  "summary": "Les réserves allemandes de gaz ne sont plus remplies qu'à environ 45 % au début de l'hiver. Stefan Körzell, vice-président de la confédération syndicale DGB, a averti lundi 21 décembre qu'un grand froid pourrait forcer des usines à s'arrêter [1][2].",
  "points": [
   "« Si nous avons un hiver très froid, un tri menace : il faudra décider qui coupe en premier », prévient-il. Il vise surtout la chimie, l'acier ou le verre, gros consommateurs de gaz [1].",
   "Il s'en prend à la ministre de l'Économie, Katherina Reiche, et rappelle qu'une machine arrêtée ne redémarre pas toujours [1][2].",
   "Klaus Müller, patron de l'agence fédérale des réseaux, répond : « Non, je ne suis pas inquiet. » Il reconnaît une situation lourde pour les entreprises et les ménages [3].",
   "Le climat est déjà morose : l'indicateur d'emploi de l'institut Ifo recule pour le deuxième mois de suite, à 93,4 points en décembre contre 94,7 [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : le gaz n'a pas disparu, mais la marge de sécurité a fondu. Depuis la crise d'Ormuz, chaque cargaison de gaz liquéfié se dispute entre l'Europe et l'Asie, et remplir les cuves cet été a coûté cher.",
   "L'Allemagne est la première économie d'Europe. Si ses usines tournent au ralenti, leurs fournisseurs français, italiens ou polonais perdent aussi des commandes."
  ],
  "forMe": "Le prix du gaz se fixe à l'échelle de l'Europe : un hiver tendu en Allemagne peut faire monter ta facture. Et l'industrie allemande achète beaucoup à la France.",
  "figures": [
   {
    "value": "45 %",
    "label": "le niveau des réserves de gaz allemandes",
    "src": 2
   },
   {
    "value": "93,4",
    "label": "points : l'indicateur d'emploi Ifo, en baisse",
    "src": 4
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Finanzen.net (dpa-AFX)",
    "name": "Finanzen.net (dpa-AFX), « DGB-Vize: Gasmangel könnte Industrie treffen » (21 décembre 2026)",
    "url": "https://www.finanzen.net/nachricht/rohstoffe/dgb-vize-gasmangel-koennte-industrie-treffen-16127304"
   },
   {
    "short": "Ad-hoc-news",
    "name": "Ad-hoc-news, « Gasspeicher bei 45 Prozent: DGB warnt vor Industrietriage » (décembre 2026)",
    "url": "https://www.ad-hoc-news.de/wirtschaft/gasspeicher-bei-45-prozent-dgb-warnt-vor-industrietriage/70692680"
   },
   {
    "short": "Ariva (dpa-AFX)",
    "name": "Ariva (dpa-AFX), « DGB-Vize: Gasmangel könnte Industrie treffen » (21 décembre 2026)",
    "url": "https://www.ariva.de/news/dgb-vize-gasmangel-koennte-industrie-treffen-12248259"
   },
   {
    "short": "dpa-AFX (Ariva)",
    "name": "Ariva (dpa-AFX), « Überblick: Konjunktur vom 21.12.2026 »",
    "url": "https://www.ariva.de/news/dpa-afx-ueberblick-konjunktur-vom-21-12-2026-17-00-uhr-12248634"
   }
  ]
 },
 {
  "id": "2026-12-22-roumanie-budget-2027-gouvernement-engage-sa-responsabilite",
  "updated": "21:55",
  "date": "2026-12-22",
  "region": "Europe",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Bucarest, Roumanie",
    "label": "Roumanie",
    "coords": [
     26.1025,
     44.4268
    ]
   }
  ],
  "title": "Roumanie : le gouvernement joue sa survie pour faire passer le budget 2027 avant Noël",
  "summary": "Le Premier ministre roumain Luca Niculescu veut engager la responsabilité de son gouvernement sur le budget 2027, mercredi 23 décembre. Le texte passerait sans vote, mais l'opposition pourrait déposer une motion de censure dans les trois jours ; mardi soir, elle n'avait pas les signatures [1][2][6][7].",
  "points": [
   "Mise à jour, 21 h 55 : le rendez-vous est fixé à mercredi 23 décembre [6]. La menace s'éloigne : mardi, le parti d'extrême droite AUR a reconnu ne pas avoir réuni assez de signatures pour déposer une motion de censure [7]. Les libéraux du PNL jugent le budget « médiocre », mais ne comptent pas soutenir une motion [8].",
   "Le budget vise un déficit de 5,3 % du PIB en 2027, contre environ 5,8 % cette année, et une croissance de 1,9 % [4].",
   "Le gouvernement promet de ne pas créer de nouveaux impôts [5].",
   "Sorin Grindeanu, chef du Parti social-démocrate, veut commencer l'année avec un budget adopté, et non provisoire comme en 2026 [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : c'est la version roumaine du 49.3 français, utilisé lui aussi ce mois-ci à Paris pour le budget. On gagne du temps, mais on met son poste en jeu.",
   "La Roumanie a longtemps eu l'un des plus gros déficits de l'Union européenne. Un budget voté tard ou rejeté inquiéterait les prêteurs et ferait monter les taux d'un pays qui borde l'Ukraine et la mer Noire."
  ],
  "forMe": "La Roumanie reçoit beaucoup de fonds européens et accueille des soldats français sur son sol. Sa stabilité compte pour la sécurité de l'Europe, donc pour la tienne.",
  "figures": [
   {
    "value": "5,3 %",
    "label": "du PIB : le déficit visé en 2027",
    "src": 4
   },
   {
    "value": "3 jours",
    "label": "pour déposer une motion de censure",
    "src": 1
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [
   {
    "when": "23 décembre",
    "what": "Le Premier ministre engage la responsabilité du gouvernement devant le Parlement [2][6]."
   }
  ],
  "sources": [
   {
    "short": "Toute l'Europe",
    "name": "Toute l'Europe, « L'agenda européen : les principaux événements prévus du 21 au 27 décembre 2026 »",
    "url": "https://www.touteleurope.eu/vie-politique-des-etats-membres/l-agenda-europeen-les-principaux-evenements-prevus-du-21-au-27-decembre-2026/"
   },
   {
    "short": "Romania Journal",
    "name": "The Romania Journal, « Grindeanu: Cabinet to Assume Responsibility for 2027 Budget! » (décembre 2026)",
    "url": "https://www.romaniajournal.ro/politics/grindeanu-cabinet-to-assume-responsibility-for-2027-budget/"
   },
   {
    "short": "Romania Insider",
    "name": "Romania Insider, « Romanian government to submit 2027 budget to Parliament early next week » (décembre 2026)",
    "url": "https://www.romania-insider.com/business/romanian-government-submit-2027-budget-parliament-early-next"
   },
   {
    "short": "SeeNews",
    "name": "SeeNews, « Romania's draft 2027 budget targets 1.9% growth, 5.3% deficit » (décembre 2026)",
    "url": "https://seenews.com/news/romanias-draft-2027-budget-targets-1-9-percent-growth-5-3-percent-deficit-1307106"
   },
   {
    "short": "Universul.net",
    "name": "Universul.net, « Romania's Government Approves 2027 Budget, Pledges No New Taxes and Continued Deficit Reduction » (décembre 2026)",
    "url": "https://universul.net/romanias-government-approves-2027-budget-pledges-no-new-taxes-and-continued-deficit-reduction/"
   },
   {
    "short": "Atlas News",
    "name": "Atlas News, « Guvernul își angajează miercuri răspunderea în Parlament pentru bugetul pe 2027 » (décembre 2026)",
    "url": "https://www.atlasnews.ro/bugetul-pe-2027-angajarea-raspunderii-motiune-aur/"
   },
   {
    "short": "Gazeta de Sud",
    "name": "Gazeta de Sud, « AUR nu a reușit să strângă semnăturile necesare pentru o moțiune de cenzură împotriva bugetului pe 2027 » (22 décembre 2026)",
    "url": "https://www.gds.ro/politica/2026-12-22/aur-nu-a-reusit-sa-stranga-semnaturile-necesare-pentru-o-motiune-de-cenzura-impotriva-bugetului-pe-2027/"
   },
   {
    "short": "HotNews",
    "name": "HotNews.ro, « „Buget mediocru, de avarie”. Decizia PNL în privința susținerii moțiunii de cenzură… » (décembre 2026)",
    "url": "https://hotnews.ro/buget-mediocru-de-avarie-decizia-pnl-in-privinta-sustinerii-motiunii-de-cenzura-impotriva-guvernului-niculescu-dupa-asumarea-raspunderii-pe-buget-2439314"
   }
  ]
 },
 {
  "id": "2026-12-22-portugal-banque-centrale-croissance-excedent-puis-deficit",
  "date": "2026-12-22",
  "region": "Europe",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Lisbonne, Portugal",
    "label": "Portugal",
    "coords": [
     -9.1393,
     38.7223
    ]
   }
  ],
  "title": "Portugal : la croissance surprend, mais la banque centrale voit revenir le déficit en 2027",
  "summary": "La Banque du Portugal a relevé sa prévision de croissance pour 2026 à 2,4 %, selon son bulletin de décembre. Le pays finirait l'année avec un petit excédent budgétaire de 0,1 % du PIB, avant de repasser en déficit, de 0,1 %, en 2027 [1][2][3].",
  "points": [
   "Le gouvernement est un peu plus prudent sur 2026 : il table sur 2,3 %, puis 2,1 % en 2027 [4].",
   "L'inflation atteindrait 3,1 % en 2026 et 2,6 % en 2027 [2].",
   "Le Premier ministre Luís Montenegro promet un quatrième excédent d'affilée et une croissance meilleure que prévu [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : le Portugal dépense moins qu'il ne gagne, quand la France vise encore 5 % de déficit en 2027. Il y a quinze ans, c'était l'un des pays les plus fragiles de la zone euro, sauvé par un prêt international en 2011.",
   "Le retour annoncé du déficit reste minuscule, mais il montre que les marges se réduisent : l'énergie chère pèse sur les ménages, et l'opposition réclame plus de dépenses."
  ],
  "forMe": "Le Portugal attire des étudiants, des retraités et des vacanciers français. Une économie solide y soutient aussi les loyers et les prix, qui ne sont plus aussi bas qu'avant.",
  "figures": [
   {
    "value": "2,4 %",
    "label": "de croissance prévue en 2026",
    "src": 2
   },
   {
    "value": "+0,1 %",
    "label": "du PIB : l'excédent budgétaire attendu en 2026",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Banque du Portugal",
    "name": "Banco de Portugal, « Boletim Económico — dezembro 2026 »",
    "url": "https://www.bportugal.pt/publicacao/boletim-economico-dezembro-2026"
   },
   {
    "short": "The Portugal News",
    "name": "The Portugal News, « Bank of Portugal raises economic growth forecast » (21 décembre 2026)",
    "url": "https://www.theportugalnews.com/news/2026-12-21/bank-of-portugal-raises-economic-growth-forecast/1134414"
   },
   {
    "short": "Noticias Venevisión",
    "name": "Noticias Venevisión, « Economía portuguesa cerrará 2026 con un excedente del 0,1 % del PIB y pasará a déficit en 2027 » (décembre 2026)",
    "url": "https://noticiasvenevision.com/noticias/economia/economia-portuguesa-cerrara-2026-con-un-excedente-del-01-del-pib-y-pasara-a-deficit-en-2027"
   },
   {
    "short": "News Minimalist",
    "name": "News Minimalist, « Portugal's PM sees economy beating forecasts by end of 2026 » (décembre 2026)",
    "url": "https://www.newsminimalist.com/articles/portugals-pm-sees-economy-beating-forecasts-by-end-of-2026-ea3a43dc"
   }
  ]
 },
 {
  "id": "2026-12-22-argentine-9-janvier-4-4-milliards-swap-chinois",
  "date": "2026-12-22",
  "region": "Amériques",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Amérique latine",
   "Asie"
  ],
  "geo": [
   {
    "name": "Buenos Aires, Argentine",
    "label": "Argentine",
    "coords": [
     -58.3816,
     -34.6037
    ]
   }
  ],
  "title": "Argentine : 4,4 milliards de dollars à payer le 9 janvier, Milei compte sur Pékin et le FMI",
  "summary": "Le 9 janvier, l'Argentine doit rembourser environ 4,4 milliards de dollars à ses créanciers. Le ministre de l'Économie, Luis Caputo, compte sur 1,2 milliard du FMI et d'autres organismes, et veut activer 5 milliards de dollars d'un accord d'échange de monnaies avec la Chine [1][2].",
  "points": [
   "Les réserves brutes de la banque centrale atteignaient 51,8 milliards de dollars vendredi [1]. Mais une fois retiré ce qui est emprunté, il n'en reste qu'une partie.",
   "L'argent chinois arrive d'abord à la banque centrale ; le Trésor doit ensuite lui acheter ces dollars avec des pesos [1].",
   "Lundi 21 décembre, le dollar officiel s'achetait 1 655 pesos à la Banque de la Nation [3].",
   "Le plus dur vient après : le cabinet GMA Capital estime à environ 28,4 milliards de dollars les échéances en devises de l'État pour 2027 [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : Javier Milei, longtemps très critique envers le régime chinois, a besoin de son argent pour tenir l'échéance. Les alliances suivent la dette.",
   "Un « swap », ou échange de monnaies, est une ligne de crédit entre banques centrales : la Chine prête des yuans, l'Argentine les rendra plus tard. C'est utile, mais cela remplace une dette par une autre, à l'approche de la présidentielle de 2027."
  ],
  "forMe": "L'Argentine a déjà fait défaut plusieurs fois. Un nouvel accident ferait trembler les fonds investis dans les pays émergents, y compris ceux que proposent les banques françaises.",
  "figures": [
   {
    "value": "4,4 Md$",
    "label": "à rembourser le 9 janvier",
    "src": 2
   },
   {
    "value": "5 Md$",
    "label": "d'argent chinois que Buenos Aires veut mobiliser",
    "src": 1
   }
  ],
  "dossiers": [
   "dollar"
  ],
  "culture": [],
  "next": [
   {
    "when": "9 janvier 2027",
    "what": "Remboursement d'environ 4,4 milliards de dollars aux créanciers [1][2]."
   }
  ],
  "sources": [
   {
    "short": "Río Negro",
    "name": "Diario Río Negro, « Swap chino, FMI y reservas: cómo se arma el pago de deuda del 9 de enero de 2027 » (décembre 2026)",
    "url": "https://www.rionegro.com.ar/economia/swap-chino-fmi-y-reservas-como-se-arma-el-pago-de-deuda-del-9-de-enero-de-2027-4843555/"
   },
   {
    "short": "iProfesional",
    "name": "iProfesional, « Caputo reveló cómo pagará el vencimiento de deuda de enero por más de u$s4.000 millones » (2026)",
    "url": "https://www.iprofesional.com/finanzas/470053-deuda-us4400-millones-como-hara-gobierno-pagar-sin-usar-reservas-central-noviembre-2026"
   },
   {
    "short": "La Nación",
    "name": "La Nación, « Dólar hoy y dólar blue, en vivo » (21 décembre 2026)",
    "url": "https://www.lanacion.com.ar/economia/dolar/dolar-hoy-y-dolar-blue-en-vivo-a-cuanto-cotiza-el-oficial-y-cual-es-el-precio-del-paralelo-este-nid21122026/"
   },
   {
    "short": "La Unión Digital",
    "name": "La Unión Digital, « FMI y Estados Unidos respaldan al Gobierno, pero faltan dólares para pagar la deuda de 2027 » (décembre 2026)",
    "url": "https://www.launion.digital/economia/fmi-estados-unidos-respaldan-gobierno-pero-faltan-dolares-pagar-deuda-2027-n248272"
   }
  ]
 },
 {
  "id": "2026-12-22-inde-pakistan-diplomates-convoques-kasur",
  "date": "2026-12-22",
  "region": "Asie",
  "theme": "geo",
  "level": 2,
  "zones": [
   "Asie"
  ],
  "geo": [
   {
    "name": "Kasur, Pakistan",
    "label": "Pakistan",
    "coords": [
     74.45,
     31.1187
    ]
   },
   {
    "name": "Ferozepur, Inde",
    "label": "Inde",
    "coords": [
     74.61,
     30.9331
    ]
   }
  ],
  "title": "Inde-Pakistan : un homme tué à la frontière, les deux pays convoquent leurs diplomates",
  "summary": "L'Inde et le Pakistan se sont mutuellement convoqués leurs diplomates dimanche 20 décembre, après la mort d'un Pakistanais, Mohammad Aslam, abattu par des gardes-frontières indiens près de Kasur. Paysan pour Islamabad, trafiquant armé pour New Delhi : les récits s'opposent [1][2].",
  "points": [
   "Le Pakistan parle de « tirs sans provocation ». Selon lui, rien ne prouve que l'homme était armé ni qu'il avait franchi la frontière [2].",
   "L'Inde affirme qu'il était entré de 180 mètres sur son sol, dans la nuit et le brouillard, et qu'il a tiré sur une patrouille. Elle dit avoir trouvé des armes et de la drogue [1][3].",
   "C'est le deuxième incident mortel dans ce secteur en moins de trois mois : deux civils pakistanais y avaient été tués en octobre, selon Islamabad [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : entre deux puissances nucléaires, un seul mort suffit à rallumer la crise. En mai 2025, elles s'étaient affrontées pendant quatre jours à coups de missiles et de drones.",
   "Cette frontière du Pendjab coupe en deux une grande région agricole. Elle est aussi fréquentée par des trafiquants de drogue, ce qui rend chaque incident difficile à établir."
  ],
  "forMe": "L'Inde est devenue un partenaire clé de la France, qui lui vend des Rafale, et une usine du monde pour les médicaments et les téléphones. Une escalade toucherait vite ces échanges.",
  "figures": [
   {
    "value": "180 mètres",
    "label": "en territoire indien, selon New Delhi",
    "src": 3
   },
   {
    "value": "2e incident",
    "label": "mortel dans ce secteur en moins de trois mois",
    "src": 2
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Reuters (Yahoo)",
    "name": "Yahoo News (Reuters), « India and Pakistan summon each other's diplomats after border guards kill man » (décembre 2026)",
    "url": "https://www.yahoo.com/news/world/articles/india-pakistan-summon-other-diplomats-050634133.html"
   },
   {
    "short": "AP (ABC News)",
    "name": "AP (ABC News), « Pakistan and India in diplomatic spat over border killing » (décembre 2026)",
    "url": "https://abcnews.com/International/wireStory/pakistan-india-diplomatic-spat-border-killing-139071272"
   },
   {
    "short": "Pollar",
    "name": "Pollar, « India, Pakistan summon diplomats over fatal Kasur border shooting » (décembre 2026)",
    "url": "https://pollar.news/en/event/kasur-border-diplomats-summoned"
   }
  ]
 },
 {
  "id": "2026-12-22-ukraine-canada-3-milliards-budget-2027-treve-noel",
  "date": "2026-12-22",
  "region": "Europe",
  "theme": "mix",
  "level": 2,
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Kiev, Ukraine",
    "label": "Ukraine",
    "coords": [
     30.5234,
     50.4501
    ]
   },
   {
    "name": "Ottawa, Canada",
    "label": "Canada",
    "coords": [
     -75.6972,
     45.4215
    ]
   }
  ],
  "title": "Ukraine : le Canada débloque 3,15 milliards de dollars pour 2027, Moscou annonce une trêve de Noël sous condition",
  "summary": "Volodymyr Zelensky a remercié le Canada, dimanche 20 décembre, pour une décision qui doit rapporter environ 3,15 milliards de dollars au budget ukrainien de 2027. De son côté, la Russie dit suspendre ses attaques du 24 au 26 décembre, si Kiev en fait autant [1][2][3].",
  "points": [
   "Le président ukrainien n'a pas précisé comment ni quand l'argent arrivera [1].",
   "Kiev attend aussi cette semaine 9,8 milliards d'euros de l'Union européenne, surtout pour payer sa défense [2].",
   "Malgré cela, il manquerait encore au moins 70 milliards d'euros pour 2027 [4].",
   "Deux autres courtes trêves suivraient, au Nouvel An puis au Noël orthodoxe [3]. Le porte-parole du Kremlin, Dmitri Peskov, espère reprendre les discussions à trois après les fêtes [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'Ukraine tient grâce à l'argent de ses alliés. Avec la baisse de l'aide américaine, l'Europe et le Canada paient une part de plus en plus grande de la facture.",
   "Les trêves précédentes ont mauvaise réputation : la pause sur les installations d'énergie annoncée en octobre n'a pas empêché les frappes russes sur le réseau électrique [3]."
  ],
  "forMe": "La France contribue à l'aide européenne à l'Ukraine, donc une part de tes impôts aussi. Une vraie trêve ferait baisser la pression sur les prix de l'énergie et des céréales.",
  "figures": [
   {
    "value": "3,15 Md$",
    "label": "attendus du Canada pour 2027",
    "src": 1
   },
   {
    "value": "70 Md€",
    "label": "au moins : ce qui manque encore pour 2027",
    "src": 4
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "24-26 décembre",
    "what": "Trêve annoncée par Moscou, si l'Ukraine la respecte aussi [3]."
   }
  ],
  "sources": [
   {
    "short": "Reuters (US News)",
    "name": "US News (Reuters), « Ukraine Secures $3.15 Billion From Canada for 2027 Budget, Zelenskiy Says » (20 décembre 2026)",
    "url": "https://www.usnews.com/news/world/articles/2026-12-20/ukraine-secures-3-15-billion-from-canada-for-2027-budget-zelenskiy-says"
   },
   {
    "short": "Yahoo News",
    "name": "Yahoo News, « Canada to provide $3.15 billion to help support Ukraine's 2027 budget, Zelensky says » (décembre 2026)",
    "url": "https://www.yahoo.com/news/world/articles/canada-3-15-billion-help-214701211.html"
   },
   {
    "short": "Nacionale",
    "name": "Nacionale, « Is there a Christmas ceasefire in Ukraine? » (décembre 2026)",
    "url": "https://www.nacionale.com/en/articles/is-there-a-christmas-ceasefire-in-ukraine-december-24-26-russia-truce-dates"
   },
   {
    "short": "Latin Times",
    "name": "Latin Times, « Canada Moves to Secure $3.15 Billion for Ukraine's 2027 Budget » (décembre 2026)",
    "url": "https://www.latintimes.com/canada-ukraine-2027-funding-g7-support-603223"
   },
   {
    "short": "Free Press Journal",
    "name": "The Free Press Journal, « Russia Welcomes US Mediation, Eyes Fresh Trilateral Ukraine Peace Talks After Christmas & New Year » (décembre 2026)",
    "url": "https://www.freepressjournal.in/world/russia-welcomes-us-mediation-eyes-fresh-trilateral-ukraine-peace-talks-after-christmas-new-year-holiday-ceasefires"
   }
  ]
 },
 {
  "id": "2026-12-22-papouasie-gaz-totalenergies-papua-lng-14-milliards",
  "date": "2026-12-22",
  "region": "Asie",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Océanie",
   "Europe"
  ],
  "geo": [
   {
    "name": "Port Moresby, Papouasie-Nouvelle-Guinée",
    "label": "Papouasie-Nouvelle-Guinée",
    "coords": [
     147.1803,
     -9.4438
    ]
   }
  ],
  "title": "Papouasie-Nouvelle-Guinée : TotalEnergies et ExxonMobil lancent un projet de gaz à 14 milliards de dollars, loin d'Ormuz",
  "summary": "TotalEnergies et ses partenaires ont donné leur feu vert, le 17 décembre, au projet Papua LNG : environ 14 milliards de dollars pour exporter du gaz liquéfié depuis la Papouasie-Nouvelle-Guinée. Les premières cargaisons sont prévues fin 2031 [1][2].",
  "points": [
   "Le gaz des champs Elk et Antelope ira par tuyau jusqu'à l'usine existante, près de Port Moresby [2].",
   "Le projet produira environ 5,6 millions de tonnes par an. TotalEnergies en prendra 1,5 million pour ses propres clients [1].",
   "Partage du capital : ExxonMobil 34,1 %, l'État et les propriétaires fonciers 22,5 %, l'australien Santos 21 %, TotalEnergies 20 % [1].",
   "Le coût a été réduit de près de 4 milliards de dollars depuis 2024 [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : la crise d'Ormuz pousse les géants à chercher du gaz là où aucun détroit ne peut le bloquer. La Papouasie est à quelques jours de mer du Japon et de la Corée.",
   "Pour ce pays pauvre d'Océanie, c'est un pari : des recettes énormes si tout va bien, mais une forte dépendance à une énergie fossile que ses clients promettent de réduire d'ici 2050."
  ],
  "forMe": "TotalEnergies est l'une des plus grosses entreprises du CAC 40 : tu en as sans doute un peu dans une assurance-vie en actions. Ce gaz n'arrivera pas chez toi avant 2031, et surtout en Asie.",
  "figures": [
   {
    "value": "14 Md$",
    "label": "le coût du projet Papua LNG",
    "src": 2
   },
   {
    "value": "20 %",
    "label": "la part de TotalEnergies",
    "src": 1
   }
  ],
  "dossiers": [
   "routes-maritimes"
  ],
  "culture": [],
  "next": [
   {
    "when": "Fin 2031",
    "what": "Première production prévue [1]."
   }
  ],
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "TotalEnergies",
     "ticker": "TTE",
     "why": "Détient 20 % du projet et prendra 1,5 million de tonnes de gaz par an [1]."
    },
    {
     "name": "Santos",
     "ticker": "STO",
     "why": "Le groupe australien possède 21 % du projet [1]."
    }
   ]
  },
  "sources": [
   {
    "short": "TotalEnergies",
    "name": "TotalEnergies (communiqué), « TotalEnergies Approves Final Investment Decision for Papua LNG » (17 décembre 2026)",
    "url": "https://totalenergies.com/newsroom/papua-new-guinea-totalenergies-approves-final-investment-decision-for-papua-lng/?lang=eng"
   },
   {
    "short": "World Oil",
    "name": "World Oil, « ExxonMobil, TotalEnergies take FID on $14-billion Papua LNG project » (17 décembre 2026)",
    "url": "https://www.worldoil.com/news/2026/12/17/exxonmobil-totalenergies-take-fid-on-14-billion-papua-lng-project/"
   }
  ]
 },
 {
  "id": "2026-12-22-chine-taux-inchanges-19-mois-politique-souple-2027",
  "date": "2026-12-22",
  "region": "Asie",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Asie"
  ],
  "geo": [
   {
    "name": "Pékin, Chine",
    "label": "Chine",
    "coords": [
     116.3575,
     39.9075
    ]
   }
  ],
  "title": "Chine : 19 mois sans toucher aux taux, Pékin garde ses cartouches pour 2027",
  "summary": "La banque centrale chinoise a laissé ses taux de référence inchangés en décembre, à 3 % sur un an et 3,5 % sur cinq ans, pour le 19e mois de suite. Elle promet de garder une politique « assez souple » en 2027, alors que la consommation et l'industrie faiblissent [1][2].",
  "points": [
   "Le taux à cinq ans sert de base aux crédits immobiliers : ne pas le baisser, c'est ne pas aider davantage le logement [2].",
   "En novembre, la production industrielle et les ventes au détail ont toutes deux déçu les prévisions [1].",
   "Les économistes de MBSB Research notent un risque : avec des taux américains bien plus hauts, l'argent peut quitter la Chine et affaiblir le yuan [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : Pékin a besoin de relancer l'achat chez lui, mais craint pour sa monnaie. Il choisit donc d'attendre, quitte à agir en 2027.",
   "C'est l'inverse des États-Unis, où la Fed vient de remonter son taux à 4-4,25 %. Placer son argent en dollars rapporte plus qu'en yuans, et cet écart tire la monnaie chinoise vers le bas."
  ],
  "forMe": "Quand les Chinois achètent peu, leurs usines vendent encore plus à l'étranger. Résultat : des produits bon marché pour toi, mais une concurrence rude pour les usines françaises.",
  "figures": [
   {
    "value": "3 %",
    "label": "le taux de référence à un an",
    "src": 2
   },
   {
    "value": "19 mois",
    "label": "sans aucun changement",
    "src": 1
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "BusinessToday",
    "name": "BusinessToday, « PBOC To Maintain Loose Policy Stance In 2027 » (22 décembre 2026)",
    "url": "https://www.businesstoday.com.my/2026/12/22/pboc-to-maintain-loose-policy-stance-in-2027/"
   },
   {
    "short": "Newsquawk",
    "name": "Newsquawk, « Chinese Loan Prime Rate 5Y (Dec) 3.5% vs. Exp. 3.5% » (décembre 2026)",
    "url": "https://www.newsquawk.com/headlines/chinese-loan-prime-rate-5y-dec-35-vs-exp-35-prev-35"
   }
  ]
 },
 {
  "id": "2026-12-21-arabie-saoudite-houthis-sanaa-jeddah-jazan",
  "updated": "21:55",
  "date": "2026-12-21",
  "region": "Moyen-Orient",
  "theme": "mix",
  "zones": [
   "Moyen-Orient",
   "Europe",
   "Asie"
  ],
  "impact": "monde",
  "geo": [
   {
    "name": "Sanaa, Yémen",
    "label": "Yémen",
    "coords": [
     44.2075,
     15.3694
    ]
   },
   {
    "name": "Jeddah, Arabie saoudite",
    "label": "Arabie saoudite",
    "coords": [
     39.1925,
     21.4858
    ]
   }
  ],
  "title": "Arabie saoudite contre Houthis : frappes sur Sanaa, drone sur un site gazier de Jeddah, un ouvrier tué au port de Jazan",
  "summary": "Samedi 19 décembre, des frappes saoudiennes ont tué 10 personnes près de Sanaa, selon les Houthis. Ceux-ci ont riposté : un drone a touché le site de Khazeen Gas à Jeddah le 20 décembre, et un projectile a tué un ouvrier au port de Jazan. Le pétrole Brent tourne autour de 90 $ le baril [1][2][4][10].",
  "points": [
   "Mise à jour, 21 h 55 : mardi 22 décembre, la coalition menée par Riyad a annoncé avoir détruit en vol un missile balistique houthi tiré vers l'est de l'Arabie saoudite et deux drones lancés vers la région de Riyad, sans signaler ni victime ni dégât [13]. Elle dit avoir aussi bombardé des positions houthies à Taëz, au Yémen ; selon la chaîne saoudienne Al Arabiya, un troisième drone visait l'ouest du royaume [14].",
   "Selon le ministère de la Santé houthi, cité par l'agence houthie Saba, des avions saoudiens ont frappé samedi une route principale et une station-service au nord de Sanaa : 10 morts et 33 blessés. Ce bilan n'a pas été vérifié de façon indépendante [1][6].",
   "La coalition menée par l'Arabie saoudite ne mentionne aucune frappe sur Sanaa. Elle dit avoir visé des dépôts houthis au port pétrolier de Ras Isa, sur la mer Rouge, et agi contre 3 navires accusés de contrebande vers ce port [1][7].",
   "Les Houthis disent avoir riposté contre 3 centrales électriques de la région de Jazan. Le ministère saoudien de l'Énergie ne parle que d'un poste électrique touché à Al-Madaya : un transformateur a brûlé, courant coupé un temps pour quelques clients, sans blessés [7].",
   "Le 20 décembre, le porte-parole de la coalition, Turki al-Maliki, a annoncé qu'un drone houthi avait frappé Khazeen Gas à Jeddah, une société qui stocke et distribue du gaz de pétrole liquéfié (GPL, le gaz des bouteilles) [4][5].",
   "Le même jour, un projectile a touché un quai du port industriel de Jazan : un ouvrier philippin tué, deux blessés. Riyad n'a désigné aucun coupable ; l'incendie est maîtrisé et le port fonctionne [2][3]. Le porte-parole militaire houthi, Yahya Saree, a revendiqué la frappe [8].",
   "Depuis fin novembre, les Houthis présentent Jeddah et les ports saoudiens de la mer Rouge comme des cibles, en représailles aux frappes sur Ras Isa [9]."
  ],
  "why": [
   "Ce qu'il faut retenir : la guerre entre l'Arabie saoudite et les Houthis, qui a repris en juillet 2026 et brisé la trêve de l'ONU de 2022, touche désormais des sites d'énergie et des ports des deux côtés de la mer Rouge [1][7].",
   "Le mécanisme est simple. L'Arabie saoudite est l'un des premiers exportateurs de pétrole au monde. Chaque attaque près de ses installations fait craindre aux acheteurs des livraisons perturbées : ils paient alors une « prime de risque ». Lundi 21 décembre, le Brent, le pétrole de référence en Europe, évoluait entre 89,87 et 90,57 $ le baril, selon deux sites financiers [10][11].",
   "La mer Rouge mène au canal de Suez, raccourci entre l'Asie et l'Europe. Ses recettes avaient bondi de 94 % malgré les menaces houthies, selon Al-Monitor en novembre [12]. Si les navires évitent de nouveau la zone, ils contournent l'Afrique : trajets plus longs, assurances et frets plus chers.",
   "Les bilans des deux camps divergent et viennent chacun de sources partisanes : Saba pour les Houthis, la coalition et Riyad pour l'autre camp [1][3][7]."
  ],
  "forMe": "Le prix du pétrole se répercute sur ce que tu paies à la pompe et sur le fioul. Et une grande partie des produits venus d'Asie (vêtements, électronique) passe par la mer Rouge : des détours rallongent les délais et peuvent renchérir les prix.",
  "figures": [
   {
    "value": "10 morts",
    "label": "près de Sanaa selon les Houthis, bilan non vérifié de façon indépendante",
    "src": 1
   },
   {
    "value": "1 mort",
    "label": "un ouvrier philippin tué au port de Jazan, selon le ministère saoudien de l'Énergie",
    "src": 3
   },
   {
    "value": "≈ 90 $",
    "label": "le baril de Brent lundi 21 décembre, selon des sites financiers",
    "src": 10
   }
  ],
  "dossiers": [
   "routes-maritimes"
  ],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Euronews",
    "name": "Euronews, « Saudi strikes kill 10 in Sanaa, Yemen's Houthis say » (20 décembre 2026)",
    "url": "https://www.euronews.com/2026/12/20/saudi-strikes-kill-10-in-sanaa-yemens-houthis-say"
   },
   {
    "short": "US News (Reuters)",
    "name": "US News (Reuters), « Saudi Arabia Says One Killed, Two Wounded in Attack on Jazan Port » (21 décembre 2026)",
    "url": "https://www.usnews.com/news/world/articles/2026-12-21/saudi-arabia-says-one-killed-two-wounded-in-attack-on-jazan-port"
   },
   {
    "short": "SPA",
    "name": "SPA, « Ministry of Energy Official: Jazan Port Pier Targeted by Hostile Projectile, Killing One Worker and Injuring Two » (21 décembre 2026)",
    "url": "https://www.spa.gov.sa/en/N2761481"
   },
   {
    "short": "Business Recorder (Reuters)",
    "name": "Business Recorder (Reuters), « Saudi-led coalition says Houthi drone struck gas company in Jeddah » (20 décembre 2026)",
    "url": "https://brecorder.com/news/40454488/saudi-led-coalition-says-houthi-drone-struck-gas-company-in-jeddah"
   },
   {
    "short": "Al Arabiya",
    "name": "Al Arabiya, « Houthi drone attack targets gas company in Saudi Arabia's Jeddah, coalition says » (20 décembre 2026)",
    "url": "https://english.alarabiya.net/News/middle-east/2026/12/20/houthi-drone-attack-targets-gas-company-in-saudi-arabia-s-jeddah-coalition-says"
   },
   {
    "short": "The New Arab",
    "name": "The New Arab, « Yemen's Houthis say Saudi strikes kill 10 in Sanaa » (20 décembre 2026)",
    "url": "https://www.newarab.com/news/yemens-houthis-say-saudi-strikes-kill-10-sanaa"
   },
   {
    "short": "Express Tribune",
    "name": "Express Tribune, « Saudi Coalition says Houthis attack port facility in Saudi Arabia's Jazan province » (décembre 2026)",
    "url": "https://tribune.com.pk/story/2646651/houthis-attack-port-facility-in-saudi-arabias-jazan-province-coalition"
   },
   {
    "short": "JNS",
    "name": "JNS, « Houthi-claimed strike on Saudi Arabia's Jazan port kills Filipino worker » (21 décembre 2026)",
    "url": "https://www.jns.org/news/world/houthi-claimed-strike-on-saudi-arabias-jazan-port-kills-filipino-worker"
   },
   {
    "short": "Cyprus Mail",
    "name": "Cyprus Mail, « Houthis threaten to retaliate after Saudi strikes on Yemeni port » (29 novembre 2026)",
    "url": "https://cyprus-mail.com/2026/11/29/houthis-threaten-to-retaliate-after-saudi-strikes-on-yemeni-port"
   },
   {
    "short": "FinScans",
    "name": "FinScans, « Brent Hits $90.57 as Houthi Attacks Target Saudi Oil Infrastructure » (21 décembre 2026)",
    "url": "https://finscans.com/news/2026/12/21/brent-hits-9057-as-houthi-attacks-target-saudi-oil"
   },
   {
    "short": "Times of Saudia",
    "name": "Times of Saudia, « Brent rises to $90.53 as Houthi attacks stir oil supply fears » (21 décembre 2026)",
    "url": "https://timesofsaudia.com/brent-90-53-oil-prices-houthi-attacks-supply-fears/"
   },
   {
    "short": "Al-Monitor",
    "name": "Al-Monitor, « Suez Canal revenue jumps 94% despite Houthi Red Sea threats » (novembre 2026)",
    "url": "https://www.al-monitor.com/originals/2026/11/suez-canal-revenue-jumps-94-despite-houthi-red-sea-threats"
   },
   {
    "short": "Xinhua",
    "name": "Xinhua, « Saudi-led coalition intercepts ballistic missile, 2 drones launched by Houthis » (22 décembre 2026)",
    "url": "https://english.news.cn/20261222/8ae47e2286494cf0806a4640b798fd69/c.html"
   },
   {
    "short": "Al Arabiya",
    "name": "Al Arabiya, « Saudi-led coalition strikes Houthi positions in Taiz, intercepts missile and 3 drones » (22 décembre 2026)",
    "url": "https://english.alarabiya.net/News/middle-east/2026/12/22/saudiled-coalition-strikes-houthi-positions-in-taiz-intercepts-missile-and-drones"
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Jeddah_Islamic_Port.jpg/1280px-Jeddah_Islamic_Port.jpg",
   "alt": "Le port islamique de Djeddah, au bord de la mer Rouge, en Arabie saoudite",
   "caption": "Le port islamique de Djeddah, sur la mer Rouge, en Arabie saoudite, en septembre 2022",
   "credit": "Photo : Meshari Alawfi, CC BY 4.0, via Wikimedia Commons"
  }
 },
 {
  "id": "2026-12-21-france-noel-du-peuple-manifestations-commercants",
  "date": "2026-12-21",
  "region": "Europe",
  "theme": "mix",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Paris, France",
    "label": "France",
    "coords": [
     2.3522,
     48.8566
    ]
   },
   {
    "name": "Rennes, France",
    "label": "France",
    "coords": [
     -1.6778,
     48.1173
    ]
   }
  ],
  "title": "« Noël du peuple » : 73 000 manifestants contre la vie chère, 662 interpellations et des commerçants qui comptent leurs pertes",
  "summary": "Samedi 19 décembre, dernier samedi avant Noël, gilets jaunes, lycéens, étudiants et syndicats ont manifesté contre la vie chère partout en France : 73 000 personnes selon le ministère de l'Intérieur, 100 000 selon les organisateurs. Bilan : 662 interpellations, des vitrines brisées à Rennes, et des commerçants qui parlent d'un « Noël noir » [1][2][3].",
  "points": [
   "L'appel venait de la coordination des gilets jaunes, sous le mot d'ordre « Le Noël du peuple ! », rejointe par l'union syndicale Solidaires, des organisations lycéennes et étudiantes. La CFDT et FO sont restées à l'écart [4].",
   "Le ministère de l'Intérieur a compté 73 000 manifestants, dont 5 500 à Paris ; l'Union étudiante en revendique 100 000 [1][2]. C'est nettement moins que le 17 octobre, quand entre 565 000 et 800 000 personnes avaient défilé et que près de 2 500 commerces avaient été endommagés [3][5].",
   "70 000 policiers et gendarmes étaient déployés, les cortèges interdits dans plusieurs centres-villes et les sacs fouillés dès 6 heures. Laurent Nuñez, ministre de l'Intérieur, a annoncé 662 interpellations, dont 163 à Paris [1][2][6].",
   "« Ça a été extrêmement compliqué » pour les forces de l'ordre, mais « le dispositif a parfaitement fonctionné », a déclaré Laurent Nuñez, en évoquant des dégradations de mobilier urbain et des tentatives de pillage [1].",
   "À Rennes, où la manifestation était interdite, le cortège a réuni 6 500 personnes selon la préfecture et a dégénéré : mortiers d'artifice, gaz lacrymogènes, vitrines brisées, une voiture incendiée et un policier blessé [6][7].",
   "Pour les commerçants, le coup est rude. Pierre Bosche, président de la Confédération des commerçants de France, parle sur franceinfo d'indications préliminaires d'une baisse de 50 % de la fréquentation des centres-villes [3]. CCI France évoque, selon la presse économique, environ 40 % de chiffre d'affaires en moins par rapport au dernier samedi avant Noël 2025 [8].",
   "Thierry Cotillard, du groupement Les Mousquetaires (Intermarché), juge que la protection apportée par l'État n'a pas été suffisante [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : la colère contre la vie chère ne s'éteint pas, même si elle mobilise moins qu'en octobre. Elle tombe au pire moment pour le commerce : le dernier samedi avant Noël, qui pèse lourd dans le chiffre d'affaires de l'année [3][8].",
   "Le mécanisme est double. Les manifestants protestent contre les prix (énergie, alimentation) qui rognent leur pouvoir d'achat. Mais les blocages et les violences font fuir les clients des centres-villes : ce sont alors les petits commerçants, souvent eux aussi fragiles, qui perdent leurs recettes [3][8].",
   "Le gouvernement de Sébastien Lecornu a répondu sur le terrain de l'ordre : déploiement massif, interdictions, et un projet de loi « casseurs-payeurs » examiné au Sénat depuis octobre, qui ferait payer les dégâts aux personnes impliquées. La France insoumise y voit une « arme de répression massive » [9].",
   "Ce climat social pèse à quatre mois de l'élection présidentielle et juste après l'adoption, à coups de 49.3, d'un budget 2027 de rigueur [10]."
  ],
  "forMe": "Si tu fais tes derniers achats de Noël en centre-ville, attends-toi encore à des perturbations le samedi dans certaines grandes villes. Et si tu travailles dans le commerce, un mois de décembre raté peut peser sur les primes ou les embauches de début d'année.",
  "figures": [
   {
    "value": "73 000",
    "label": "manifestants selon le ministère de l'Intérieur, contre 565 000 au moins le 17 octobre",
    "src": 2
   },
   {
    "value": "662",
    "label": "interpellations en France, dont 163 à Paris",
    "src": 2
   },
   {
    "value": "-50 %",
    "label": "fréquentation des centres-villes selon la Confédération des commerçants de France (indication préliminaire)",
    "src": 3
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "Février 2027",
    "what": "Le projet de loi « casseurs-payeurs », déjà discuté au Sénat, doit poursuivre son parcours au Parlement [9]."
   }
  ],
  "sources": [
   {
    "short": "franceinfo",
    "name": "franceinfo, « Mobilisation du 19 décembre : \"Ça a été extrêmement compliqué\" pour les forces de l'ordre, estime Laurent Nuñez » (19 décembre 2026)",
    "url": "https://www.franceinfo.fr/societe/manifestations/direct-mobilisation-du-19-decembre-des-appels-a-manifester-dans-de-nombreuses-villes-70-000-policiers-et-gendarmes-deployes-en-france_8334879.html"
   },
   {
    "short": "franceinfo",
    "name": "franceinfo, « Manifestations du 19 décembre : des cortèges sous haute surveillance, 662 personnes interpellées en France » (19 décembre 2026)",
    "url": "https://www.franceinfo.fr/societe/manifestations/mobilisations-du-19-decembre-des-corteges-sous-haute-surveillance-662-personnes-interpellees-en-france_8336835.html"
   },
   {
    "short": "Euronews (AFP)",
    "name": "Euronews, « French cities clean up after protests as shopkeepers report 50% drop in Christmas revenue » (20 décembre 2026)",
    "url": "https://www.yahoo.com/news/world/articles/french-cities-clean-protests-shopkeepers-150600642.html"
   },
   {
    "short": "LCP",
    "name": "LCP, « Mobilisation du 19 décembre : le risque d'un \"17 octobre bis\" ? » (décembre 2026)",
    "url": "https://lcp.fr/actualites/mobilisation-du-19-decembre-le-risque-d-un-17-octobre-bis-447101"
   },
   {
    "short": "France 24",
    "name": "France 24, « Mobilisation du 19 décembre : 73 000 manifestants, des tensions dans plusieurs villes de France » (19 décembre 2026)",
    "url": "https://www.france24.com/fr/france/20261219-manifestations-en-direct-important-dispositif-de-s%C3%A9curit%C3%A9-face-%C3%A0-la-crainte-d-un-nouveau-17-octobre"
   },
   {
    "short": "Ouest-France",
    "name": "Ouest-France, « Manifestations du 19 décembre : un total de 662 interpellations en France, dont 163 à Paris » (19 décembre 2026)",
    "url": "https://www.ouest-france.fr/societe/manifestation/direct-manifestations-du-19-decembre-un-total-de-662-interpellations-en-france-annonce-laurent-nunez-90c87ac9-c15e-43d5-9335-ebc98875a123"
   },
   {
    "short": "Ouest-France",
    "name": "Ouest-France, « Retour sur la manifestation du 19 décembre à Rennes et les tensions en marge du cortège » (19 décembre 2026)",
    "url": "https://www.ouest-france.fr/bretagne/rennes-35000/video-retour-sur-la-manifestation-du-19-decembre-a-rennes-et-les-tensions-en-marge-du-cortege-30e5e0f5-8386-36ca-8a4e-95ae094357a9"
   },
   {
    "short": "Economie Matin",
    "name": "Economie Matin, « Noël 2026 : les ventes des commerçants chutent de 40 % » (20 décembre 2026)",
    "url": "https://www.economiematin.fr/noel-commercants-chiffre-affaires-manifestations-decembre"
   },
   {
    "short": "DH (AFP)",
    "name": "DH (AFP), « \"Casseurs-payeurs\" : un projet de loi critiqué au Sénat en plein cœur de la contestation » (27 octobre 2026)",
    "url": "https://www.dhnet.be/dernieres-depeches/2026/10/27/casseurs-payeurs-un-projet-de-loi-critique-au-senat-en-plein-coeur-de-la-contestation-GPC3QFMJAVHHPKOQAY4TPXAHYE/"
   },
   {
    "short": "LCP",
    "name": "LCP, « Budgets de l'État et de la Sécu : les deux textes définitivement adoptés après le rejet d'ultimes motions de censure » (18 décembre 2026)",
    "url": "https://lcp.fr/actualites/budgets-de-l-etat-et-de-la-secu-les-deux-textes-definitivement-adoptes-apres-le-rejet-d"
   }
  ],
  "image": {
   "src": "assets/dessins/2026-12-21-france-noel-du-peuple-peinture.svg",
   "alt": "Dessin : un cortège contre la vie chère, banderoles « Vie chère » et « Noël du peuple », passe devant des commerces aux rideaux baissés, face à une ligne de policiers",
   "caption": "Dessin Geonomix : un cortège contre la vie chère devant des commerces fermés, en France, le samedi 19 décembre 2026",
   "credit": "Dessin : Geonomix (illustration, pas une photo)"
  }
 },
 {
  "id": "2026-12-21-france-budgets-2027-adoptes-49-3",
  "date": "2026-12-21",
  "region": "Europe",
  "theme": "eco",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Paris, France",
    "label": "France",
    "coords": [
     2.3522,
     48.8566
    ]
   }
  ],
  "title": "Budgets 2027 : la France a enfin ses comptes pour l'an prochain, adoptés au 49.3 avec un déficit visé à 5 % du PIB",
  "summary": "Vendredi 18 décembre, l'Assemblée nationale a définitivement adopté les budgets 2027 de l'État et de la Sécurité sociale, après avoir rejeté les dernières motions de censure contre le gouvernement de Sébastien Lecornu. Objectif : un déficit public ramené à 5 % du PIB et un trou de la Sécu limité à 13,7 milliards d'euros [1][2][4].",
  "points": [
   "Les deux textes, le projet de loi de finances (le budget de l'État) et le projet de loi de financement de la Sécurité sociale, ont été adoptés en lecture définitive le 18 décembre, juste après le rejet des quatre dernières motions de censure [1][3].",
   "Le gouvernement, sans majorité à l'Assemblée, a utilisé l'article 49.3 de la Constitution. Cet outil permet d'adopter un texte sans vote, sauf si une motion de censure fait tomber le gouvernement. Aucune n'a réuni assez de voix [1][5].",
   "Le gouvernement vise un déficit public (l'écart entre les dépenses et les recettes de l'État, de la Sécu et des collectivités) de 5 % du PIB en 2027, contre 5,4 % attendus en 2026 [4].",
   "Pour la Sécurité sociale, le déficit visé est de 13,7 milliards d'euros en 2027, contre 22,3 milliards en 2026 [2].",
   "Retraites : le gel partiel des pensions a été retiré du texte final [6]. Le projet présenté à l'automne ne revalorisait pas entièrement, au rythme des prix, les pensions supérieures à 1 260 euros [7].",
   "Le plan de départ, présenté en septembre par Sébastien Lecornu, prévoyait un effort budgétaire de 54 milliards d'euros, entre économies et nouvelles recettes [8].",
   "Le ministre de l'Économie, Roland Lescure, salue un budget « équilibré et ambitieux ». Selon ICI, l'adoption s'est faite au prix de tensions avec la droite au Sénat [3][4]."
  ],
  "why": [
   "Ce qu'il faut retenir : la France aura bien des budgets votés pour le 1er janvier 2027, mais sans majorité pour les approuver. C'est le 49.3, et l'incapacité des oppositions à s'unir pour censurer le gouvernement, qui les ont fait passer [1][5].",
   "Le déficit, c'est la somme que l'État et la Sécu doivent emprunter chaque année pour boucler leurs comptes. Chaque déficit s'ajoute à la dette, et plus la dette grossit, plus les intérêts à rembourser pèsent sur le budget suivant. Passer de 5,4 % à 5 % du PIB demande donc des économies ou des recettes en plus [4][8].",
   "Le recul sur les pensions montre la marge étroite d'un gouvernement minoritaire : le gel partiel, prévu à l'automne, a été retiré du texte final [6][7]. Résultat, chaque concession au Parlement se paie en économies en moins, et le déficit de la Sécu reste élevé en 2027, même s'il recule nettement par rapport à 2026 [2].",
   "Il reste une étape : le Conseil constitutionnel peut encore censurer des « cavaliers budgétaires », c'est-à-dire des articles sans rapport avec le budget, avant une publication au Journal officiel prévue avant le 31 décembre [5]."
  ],
  "forMe": "Si tu es retraité, le gel partiel de ta pension, prévu au départ, a été abandonné [6]. Pour tout le monde, les mesures fiscales et sociales votées s'appliqueront à partir du 1er janvier, une fois les textes validés par le Conseil constitutionnel et publiés [5].",
  "figures": [
   {
    "value": "5 %",
    "label": "déficit public visé en 2027, contre 5,4 % du PIB attendus en 2026",
    "src": 4
   },
   {
    "value": "13,7 Md€",
    "label": "déficit de la Sécurité sociale visé en 2027, contre 22,3 Md€ en 2026",
    "src": 2
   },
   {
    "value": "54 Md€",
    "label": "effort budgétaire prévu dans le plan de départ de septembre",
    "src": 8
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "Avant le 31 décembre 2026",
    "what": "Décision du Conseil constitutionnel, puis publication des budgets au Journal officiel pour une application au 1er janvier 2027 [5]."
   }
  ],
  "sources": [
   {
    "short": "LCP",
    "name": "LCP, « Budgets de l'État et de la Sécu : les deux textes définitivement adoptés après le rejet d'ultimes motions de censure à l'Assemblée » (18 décembre 2026)",
    "url": "https://lcp.fr/actualites/budgets-de-l-etat-et-de-la-secu-les-deux-textes-definitivement-adoptes-apres-le-rejet-d"
   },
   {
    "short": "LCP",
    "name": "LCP, « Le budget de la Sécurité sociale définitivement adopté après le rejet d'ultimes motions de censure à l'Assemblée » (18 décembre 2026)",
    "url": "https://lcp.fr/actualites/le-budget-de-la-securite-sociale-definitivement-adopte-apres-le-rejet-d-ultimes-motions"
   },
   {
    "short": "ICI",
    "name": "ICI, « Les budgets de l'État et de la Sécu 2027 définitivement adoptés, après le rejet des motions de censure par les députés » (18 décembre 2026)",
    "url": "https://www.ici.fr/infos/politique/les-budgets-de-la-secu-et-de-l-etat-pour-2027-definitivement-adopte-apres-le-rejet-des-motions-de-censure-par-les-deputes-9675460"
   },
   {
    "short": "CNews",
    "name": "CNews, « Assemblée : le budget de l'État 2027 définitivement adopté, après celui de la Sécurité sociale » (18 décembre 2026)",
    "url": "https://www.cnews.fr/france/2026-12-18/assemblee-le-budget-de-letat-2027-definitivement-adopte-apres-celui-de-la"
   },
   {
    "short": "Ouest-France",
    "name": "Ouest-France, « Budget 2027 : Sébastien Lecornu survit à toutes les motions de censure… » (18 décembre 2026)",
    "url": "https://www.ouest-france.fr/elections/presidentielle/direct-budget-2027-sebastien-lecornu-survit-aux-ultimes-motions-de-censure-rejetees-par-lassemblee-les-textes-definitivement-adoptes-4cddbe4a-1755-4e1c-977a-b703602b34c5"
   },
   {
    "short": "Sénat",
    "name": "Sénat, rapport sur le projet de loi de financement de la Sécurité sociale pour 2027, « L'essentiel » (décembre 2026)",
    "url": "https://www.senat.fr/rap/l26-282/l26-282.html"
   },
   {
    "short": "France 24",
    "name": "France 24, « Budget 2027 : ce qu'il faut retenir des mesures annoncées par le gouvernement Lecornu » (1er octobre 2026)",
    "url": "https://www.france24.com/fr/france/20261001-budget-2027-mesures-annonc%C3%A9es-gouvernement-lecornu"
   },
   {
    "short": "Euronews",
    "name": "Euronews, « Budget 2027 : Sébastien Lecornu propose 54 milliards d'euros d'économies » (17 septembre 2026)",
    "url": "https://fr.euronews.com/2026/09/17/sebastien-lecornu-propose-un-effort-budgetaire-de-54-milliards-deuros"
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Assembl%C3%A9e_Nationale_-_H%C3%A9micycle.JPG/1280px-Assembl%C3%A9e_Nationale_-_H%C3%A9micycle.JPG",
   "alt": "Les bancs des ministres dans l'hémicycle de l'Assemblée nationale",
   "caption": "Les bancs des ministres dans l'hémicycle de l'Assemblée nationale, au Palais Bourbon à Paris, en mars 2013",
   "credit": "Photo : Sunala, CC BY-SA 3.0, via Wikimedia Commons"
  }
 },
 {
  "id": "2026-12-21-serbie-baric-explosion-gru-russie",
  "date": "2026-12-21",
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Barič, Serbie",
    "label": "Serbie",
    "coords": [
     20.26,
     44.65
    ]
   }
  ],
  "title": "Serbie : le renseignement américain soupçonne l'espionnage militaire russe d'avoir fait sauter l'usine d'explosifs de Barič",
  "summary": "Selon le New York Times, des responsables américains estiment que le GRU, le renseignement militaire russe, a délibérément saboté l'usine d'explosifs Prva Iskra de Barič, près de Belgrade, où des explosions ont fait au moins 16 morts le 12 décembre. Moscou parle d'un « mensonge absolu ». Des enquêteurs européens sont attendus [1][2][8].",
  "points": [
   "Le New York Times cite des responsables américains et un responsable du renseignement d'un pays allié : le GRU aurait délibérément saboté l'usine Prva Iskra, à Barič, au sud-ouest de Belgrade [1][2][7].",
   "Deux hauts responsables du renseignement américain l'ont confirmé à Radio Free Europe/Radio Liberty. Ils parlent d'une évaluation « préliminaire », partagée avec les alliés européens. La CIA n'a pas commenté et aucune preuve n'a été rendue publique [1][6].",
   "Les explosions du 12 décembre ont fait au moins 16 morts et plus de 1 700 blessés. Une grande partie de Barič a été détruite [1][2].",
   "Prva Iskra est une entreprise publique qui fabrique des explosifs pour la défense, les mines et le BTP. Elle est liée aux usines Krušik et Sloboda, que le renseignement extérieur russe accusait de fournir des munitions à l'Ukraine [1][9].",
   "La piste de l'accident n'est pas écartée : un syndicaliste a affirmé à l'agence Reuters que l'usine stockait 480 tonnes d'explosifs au-delà de la limite autorisée. Le directeur, lui, doute d'une explosion spontanée [3][9].",
   "L'ambassadeur de Russie à Belgrade, Alexandre Botsan-Khartchenko, dénonce un « mensonge absolu » destiné à « nous monter les uns contre les autres ». Le ministère russe des Affaires étrangères se dit « indigné » par ces « insinuations malveillantes » [1][8].",
   "Les autorités serbes n'ont annoncé aucune cause officielle et n'excluent pas le sabotage. À leur demande, une équipe d'enquêteurs et de procureurs européens est attendue sur place [4][5][8]."
  ],
  "why": [
   "Ce qu'il faut retenir : si l'accusation se confirme, la Russie aurait saboté une usine d'armement en Serbie, un pays où son ambassadeur parle d'une manœuvre pour « nous monter les uns contre les autres ». Le mobile avancé : des munitions serbes qui finiraient entre les mains de l'Ukraine [1][8][9].",
   "Le lien passe par les usines sœurs. Le renseignement extérieur russe accusait Krušik et Sloboda, liées à Prva Iskra, de fournir des munitions à l'Ukraine. Frapper un fournisseur d'explosifs, c'est toucher toute la chaîne de production [1][9].",
   "Al Jazeera rappelle que l'explosion de Barič s'ajoute à d'autres survenues dans des usines d'armement européennes. C'est pourquoi l'évaluation américaine a été partagée avec les alliés européens, et pourquoi Belgrade a fait appel à des enquêteurs européens [3][4][6].",
   "Pour l'instant, deux thèses s'affrontent : un sabotage russe, selon le renseignement américain, ou un accident lié à un stockage excessif d'explosifs, selon un syndicaliste. Aucune preuve n'a été publiée et l'enquête devra trancher [1][2][9]."
  ],
  "forMe": "Les usines d'explosifs européennes alimentent à la fois la défense, les mines et le BTP, comme Prva Iskra [1]. Si l'enquête conclut à un sabotage russe, les pays européens, dont la France, devront sans doute mieux protéger ces sites sensibles, et les relations avec Moscou se tendraient encore.",
  "figures": [
   {
    "value": "16",
    "label": "morts au moins dans les explosions du 12 décembre à Barič",
    "src": 1
   },
   {
    "value": "1 700",
    "label": "blessés, et une grande partie du village détruite",
    "src": 1
   },
   {
    "value": "480 t",
    "label": "d'explosifs stockés au-delà de la limite autorisée, selon un syndicaliste cité par Reuters",
    "src": 9
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "Fin décembre 2026",
    "what": "Arrivée à Barič d'une équipe d'enquêteurs et de procureurs européens, à la demande de Belgrade [4][5]."
   }
  ],
  "sources": [
   {
    "short": "Euronews",
    "name": "Euronews, « US intelligence believes Russia was behind deadly Serbia explosives factory blast: report » (20 décembre 2026)",
    "url": "https://www.euronews.com/2026/12/20/us-intelligence-believes-russia-was-behind-deadly-serbia-explosives-factory-blast-report"
   },
   {
    "short": "ABC News",
    "name": "ABC News (Australie), « US intelligence finds Russia behind Serbia's deadly factory explosions » (21 décembre 2026)",
    "url": "https://www.abc.net.au/news/2026-12-21/us-intelligence-finds-russia-behind-serbia-factory-explosions/107523336"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Serbia blast is latest at a European arms factory » (14 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/14/serbia-blast-is-latest-at-a-european-arms-factory-whats-going-on"
   },
   {
    "short": "BBC News na srpskom",
    "name": "Danas (BBC News na srpskom), « Evropski istražitelji stižu u Barič… » (décembre 2026)",
    "url": "https://www.danas.rs/bbc-news-serbian/evropski-istrazitelji-stizu-u-baric-sta-je-objavio-njujork-tajms-o-eksplozijama-i-ruskim-vezama/"
   },
   {
    "short": "Euronews",
    "name": "Euronews, « Latest news bulletin, December 21st, 2026 – Morning » (21 décembre 2026)",
    "url": "https://www.euronews.com/video/2026/12/21/latest-news-bulletin-december-21st-2026-morning"
   },
   {
    "short": "N1",
    "name": "N1, « RSE: Američki obaveštajni zvaničnici veruju u umešanost Rusije u eksplozije u Bariču » (décembre 2026)",
    "url": "https://n1info.rs/vesti/rse-americki-obavestajci-rusija-baric"
   },
   {
    "short": "Kyiv Independent",
    "name": "Kyiv Independent, « US intelligence believes Russian spies behind massive blasts at Serbian defense plant, sources tell NYT » (décembre 2026)",
    "url": "https://kyivindependent.com/us-intelligence-believes-russian-spies-behind-massive-blasts-at-serbian-defense-plant-sources-tell-nyt/"
   },
   {
    "short": "Yahoo News",
    "name": "Yahoo News, « EU investigators to arrive in Serbia to probe deadly munitions factory blast » (décembre 2026)",
    "url": "https://www.yahoo.com/news/articles/eu-investigators-arrive-serbia-probe-101709222.html"
   },
   {
    "short": "Atlantic Council",
    "name": "Atlantic Council, « Experts react: Why officials aren't ruling out 'sabotage' after Serbia's explosion » (décembre 2026)",
    "url": "https://www.atlanticcouncil.org/dispatches/experts-react-why-officials-arent-ruling-out-sabotage-after-serbias-explosion/"
   }
  ],
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/3/39/Damaged_house_in_Bari%C4%8D_after_the_explosions.jpg",
   "alt": "Une maison endommagée à Barič, en Serbie, après les explosions",
   "caption": "Une maison endommagée à Barič, près de Belgrade, après les explosions de l'usine Prva Iskra, en décembre 2026",
   "credit": "Photo : World Central Kitchen, CC BY 4.0, via Wikimedia Commons"
  }
 },
 {
  "id": "2026-12-21-iran-penurie-gaz-administrations-fermees-ormuz",
  "date": "2026-12-21",
  "region": "Moyen-Orient",
  "theme": "mix",
  "zones": [
   "Moyen-Orient",
   "Europe",
   "Asie"
  ],
  "impact": "monde",
  "geo": [
   {
    "name": "Téhéran, Iran",
    "label": "Iran",
    "coords": [
     51.389,
     35.6892
    ]
   }
  ],
  "title": "Iran : à court de gaz, le pays ferme ses administrations mardi, et affirme que deux pétroliers ont sauté sur des mines à Ormuz",
  "summary": "Dimanche 20 décembre, la télévision d'État iranienne a annoncé la fermeture des administrations dans tout le pays mardi 22 décembre pour économiser l'énergie, la 3e fois cet hiver. En parallèle, les Gardiens de la révolution affirment que 2 pétroliers ont heurté des mines dans le détroit d'Ormuz ; Washington n'a pas confirmé [1][2][5][6].",
  "points": [
   "Mise à jour, 16 h 10 : lundi 21 décembre, l'agence maritime britannique UKMTO a signalé un vraquier et un pétrolier touchés par des projectiles inconnus dans le détroit d'Ormuz, deux incidents séparés qui ont provoqué des incendies à bord, selon Reuters ; elle ne parle pas de mines et ne désigne aucun auteur [11]. Selon le décompte de l'agence Bloomberg, 89 navires ont été touchés dans la région du 1er octobre au 17 décembre, 3,5 fois le rythme des 215 premiers jours de la guerre, surtout lors de transferts de pétrole d'un navire à l'autre près de Fujaïrah, aux Émirats [12]. Lundi matin, le Brent prenait 0,7 %, à 90,69 dollars le baril [13].",
   "Mardi 22 décembre, les bureaux de l'État fermeront dans tout l'Iran. Certaines banques resteront ouvertes, les écoles et universités passeront en ligne. C'est le 3e jour férié d'urgence décrété cet hiver [1][2].",
   "Selon un responsable, fermer bureaux et écoles économise 20 à 30 millions de mètres cubes de gaz naturel par jour [2][4].",
   "Les causes avancées : un gaz insuffisant face à la demande de chauffage, des installations endommagées pendant la guerre contre les États-Unis, et le blocus naval américain des ports iraniens, qui empêche d'exporter le pétrole [3][4].",
   "Le gouvernement prévient que les restrictions pourraient durer jusqu'à début mars. Les usines subissent des coupures, car le chauffage des logements passe en priorité [2][4].",
   "Les 20 et 21 décembre, la marine des Gardiens de la révolution, l'armée idéologique du régime, a affirmé que 2 pétroliers avaient heurté des mines et pris feu sur des « routes non autorisées », sans donner ni nom, ni pavillon, ni bilan. La veille, elle parlait de 4 navires touchés [5][6].",
   "Washington n'a pas confirmé. Début décembre, le commandement militaire américain au Moyen-Orient (CENTCOM) assurait avoir déminé « toutes les routes principales de transit » [5].",
   "Selon Iran International, média d'opposition basé à Londres, Téhéran cherche de nouvelles routes pour contourner le blocus [9]."
  ],
  "why": [
   "Ce qu'il faut retenir : affaibli par la guerre et privé de ses exportations de pétrole par le blocus, l'Iran rationne l'énergie chez lui, tout en maintenant la pression sur le détroit d'Ormuz [3][4][5].",
   "Ormuz est un passage étroit entre l'Iran et Oman par où transite une grande partie du pétrole et du gaz du Golfe. Selon le secrétaire d'État américain Marco Rubio, les flux d'énergie y sont revenus à environ 80 % de leur niveau d'avant-guerre, seul le pétrole iranien restant bloqué [8].",
   "Annoncer des mines, même sans preuve, suffit à inquiéter les armateurs et leurs assureurs : le transport devient plus cher et plus risqué. Ces tensions contribuent, avec la mer Rouge, à maintenir le Brent autour de 90 $ le baril, selon Finimize [10].",
   "Washington mise sur l'asphyxie économique : le Trésor américain dit avoir sanctionné 282 cibles liées à l'Iran en 100 jours [8]."
  ],
  "forMe": "Ce qui se passe à Ormuz pèse sur le prix du baril, donc sur le plein et le chauffage au fioul en France. Les compagnies maritimes répercutent aussi la hausse des assurances sur le prix des marchandises importées.",
  "figures": [
   {
    "value": "20 à 30 millions de m³",
    "label": "de gaz économisés par jour de fermeture, selon un responsable iranien",
    "src": 2
   },
   {
    "value": "3e",
    "label": "jour férié d'urgence pour économiser l'énergie cet hiver",
    "src": 1
   },
   {
    "value": "≈ 80 %",
    "label": "des flux d'énergie à Ormuz par rapport à l'avant-guerre, selon Marco Rubio",
    "src": 8
   }
  ],
  "dossiers": [
   "sanctions",
   "routes-maritimes"
  ],
  "culture": [],
  "next": [
   {
    "when": "Mardi 22 décembre 2026",
    "what": "Fermeture des administrations dans tout l'Iran pour économiser le gaz [1]."
   },
   {
    "when": "1er janvier 2027",
    "what": "L'Iran interdit le détroit d'Ormuz pendant 24 mois aux navires qui font escale dans des ports israéliens [7]."
   }
  ],
  "sources": [
   {
    "short": "CBS News",
    "name": "CBS News, « Iran orders government shutdown on Tuesday to save energy as U.S. sanctions tighten » (20 décembre 2026)",
    "url": "https://www.cbsnews.com/news/iran-government-shutdown-save-energy-us-sanctions/"
   },
   {
    "short": "The National",
    "name": "The National, « Iran shuts government offices again as war-hit energy supplies come under strain » (21 décembre 2026)",
    "url": "https://www.thenationalnews.com/news/gulf/2026/12/21/iran-shuts-government-offices-again-as-war-hit-energy-supplies-come-under-strain/"
   },
   {
    "short": "Ynet",
    "name": "Ynet, « Iran orders nationwide shutdown to save gas and fuel as US blockade deepens energy crisis » (20 décembre 2026)",
    "url": "https://www.ynetnews.com/article/h1t893lxqe"
   },
   {
    "short": "Newsmax",
    "name": "Newsmax, « Iran Orders Govt Shutdown as Energy Crisis Deepens » (20 décembre 2026)",
    "url": "https://www.newsmax.com/world/globaltalk/iran-energy-crisis-sanctions/2026/12/20/id/1280222/"
   },
   {
    "short": "gCaptain",
    "name": "gCaptain, « Update: Iran Says Five Tankers Hit Naval Mines In Strait Of Hormuz, US Denies Any Ships Hit » (décembre 2026)",
    "url": "https://gcaptain.com/iran-says-five-tankers-hit-naval-mines-in-strait-of-hormuz/"
   },
   {
    "short": "Anadolu",
    "name": "Anadolu, « Iran says 2 oil tankers hit sea mines in Strait of Hormuz » (21 décembre 2026)",
    "url": "https://aa.com.tr/en/middle-east/iran-says-2-oil-tankers-hit-sea-mines-in-strait-of-hormuz/4165340"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Iran's 24-month Hormuz ban on ships visiting Israeli ports: What we know » (11 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/11/irans-24-month-hormuz-ban-on-ships-visiting-israeli-ports-what-we-know"
   },
   {
    "short": "CBS News",
    "name": "CBS News (direct), « Iran claims more tankers hitting sea mines in Strait of Hormuz despite U.S. military protection » (décembre 2026)",
    "url": "https://www.cbsnews.com/live-updates/iran-war-trump-no-need-peace-deal-strait-of-hormuz-attacks-continue/"
   },
   {
    "short": "Iran International",
    "name": "Iran International, « More ships hit in Hormuz as Iran seeks new routes to evade US blockade » (21 décembre 2026)",
    "url": "https://www.iranintl.com/en/202612212278"
   },
   {
    "short": "Finimize",
    "name": "Finimize, « Oil Prices Rose As Red Sea And Hormuz Risks Grew » (décembre 2026)",
    "url": "https://finimize.com/content/oil-prices-rose-as-red-sea-and-hormuz-risks-grew"
   },
   {
    "short": "Business Insurance (Reuters)",
    "name": "Business Insurance (Reuters), « Two vessels struck by projectiles in Strait of Hormuz, UKMTO says » (21 décembre 2026)",
    "url": "https://www.businessinsurance.com/two-vessels-struck-by-projectiles-in-strait-of-hormuz-ukmto-says/"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Iran Expands Tanker Attacks but Middle East Oil Shipments Remain Steady » (16-17 décembre 2026)",
    "url": "https://www.bloomberg.com/news/articles/2026-12-16/iran-broadens-tanker-attacks-but-oil-flows-are-holding-strong"
   },
   {
    "short": "ABC News",
    "name": "ABC News (Australie), « ASX gains 1 per cent in broad rally — as it happened » (21 décembre 2026)",
    "url": "https://abc.net.au/news/2026-12-21/asx-markets-business-live-news/107521310"
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Azadi_Tower_Tehran_at_sunset.jpg/1280px-Azadi_Tower_Tehran_at_sunset.jpg",
   "alt": "La tour Azadi, monument de Téhéran, au coucher du soleil",
   "caption": "La tour Azadi, à Téhéran, au coucher du soleil, en mai 2025",
   "credit": "Photo : Herokk, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "updated": "16:10"
 },
 {
  "id": "2026-12-21-coree-du-sud-trump-troupes-deficit-commercial",
  "date": "2026-12-21",
  "region": "Asie",
  "theme": "mix",
  "zones": [
   "Asie",
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Séoul, Corée du Sud",
    "label": "Corée du Sud",
    "coords": [
     126.978,
     37.5665
    ]
   }
  ],
  "title": "Corée du Sud : Trump lie le maintien de ses soldats à un déficit commercial de 90 milliards de dollars",
  "summary": "Le 18 décembre à Mar-a-Lago, en Floride, Donald Trump a lié l'avenir des troupes américaines en Corée du Sud à un accord sur le commerce et sur le coût de leur présence. Il chiffre à 90 milliards de dollars le déficit commercial américain avec Séoul. Le président Lee Jae-myung répond que son pays renforce sa propre défense [1][2].",
  "points": [
   "C'était le 4e sommet entre les deux dirigeants depuis l'élection de Lee Jae-myung, le précédent ayant eu lieu à New York en septembre [7].",
   "Trump a chiffré le déficit commercial américain avec la Corée du Sud à 90 milliards de dollars, soit environ 121 000 milliards de wons [1][7]. NBC News donne un autre chiffre : environ 81 milliards de dollars pour les seuls échanges de biens jusqu'à fin octobre, contre 56 milliards en 2025 [3].",
   "« On travaille à un accord où nos militaires restent et où tout le monde est content », a déclaré Trump [2][4]. Environ 28 500 soldats américains sont stationnés en Corée du Sud, selon la presse coréenne [5][6].",
   "Séoul paie déjà cette année 1 519,2 milliards de wons pour la présence américaine, selon le quotidien Hankyoreh cité par la presse coréenne [5][6].",
   "Lee Jae-myung veut porter les dépenses militaires à 3,5 % du PIB et récupérer le commandement de ses forces en temps de guerre, aujourd'hui exercé par Washington. Aucun calendrier n'a été fixé pour ce transfert [5][6][8].",
   "La présidence sud-coréenne appelle à éviter toute « interprétation excessive » : selon elle, la remarque visait le déficit commercial [5]. Côté américain, un sénateur a réagi : « L'avenir de notre alliance avec la Corée du Sud n'est pas une monnaie d'échange » [2].",
   "Les deux dirigeants ont aussi parlé de sous-marins à propulsion nucléaire, de combustible nucléaire et de coopération navale. Trump a dit vouloir rencontrer Kim Jong Un « dans le courant de l'année prochaine » [3][7]."
  ],
  "why": [
   "Ce qu'il faut retenir : Trump met la protection militaire dans la balance d'une négociation commerciale. Pour Séoul, la présence américaine est une garantie centrale face à la Corée du Nord voisine ; la lier à des chiffres d'échanges change la nature de l'alliance [1][2].",
   "Un déficit commercial, c'est quand un pays achète plus à un autre qu'il ne lui vend. Trump y voit une perte pour les États-Unis et cherche à le réduire, en ajoutant ici à la discussion le coût des soldats stationnés sur place [1][4].",
   "Lee Jae-myung répond sans rompre : la Corée tiendra son rôle d'allié, mais « chaque pays doit être responsable de sa propre défense » [2][7]. Hausse du budget militaire, reprise du commandement en temps de guerre, projets de sous-marins : Séoul se prépare à moins dépendre de Washington [5][8].",
   "Les deux camps ont convenu de poursuivre les consultations, selon Séoul cité par Reuters, sans fixer de date [2]."
  ],
  "forMe": "La Corée du Sud est un grand fabricant de puces mémoire, de batteries et de navires. Une tension durable entre Séoul et Washington ajouterait de l'incertitude dans l'électronique et l'automobile, y compris pour les entreprises européennes qui achètent ces produits.",
  "figures": [
   {
    "value": "90 Md$",
    "label": "déficit commercial américain avec la Corée du Sud, selon Donald Trump",
    "src": 1
   },
   {
    "value": "3,5 % du PIB",
    "label": "objectif de dépenses militaires de Lee Jae-myung",
    "src": 5
   },
   {
    "value": "1 519,2 Md de wons",
    "label": "payés par Séoul cette année pour la présence américaine",
    "src": 5
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Trump threatens to pull US troops from South Korea over trade deficit » (19 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/19/trump-threatens-to-pull-us-troops-from-south-korea-over-trade-deficit"
   },
   {
    "short": "Japan Times",
    "name": "Japan Times, « Trump threatens to pull US troops from South Korea over trade deficit » (19 décembre 2026)",
    "url": "https://www.japantimes.co.jp/news/2026/12/19/asia-pacific/politics/trump-us-troops-south-korea/"
   },
   {
    "short": "NBC News",
    "name": "NBC News, « Trump says he'll meet with Kim Jong Un 'sometime next year,' threatens to pull troops from South Korea » (décembre 2026)",
    "url": "https://www.nbcnews.com/world/north-korea/trump-says-ll-meet-kim-jong-un-sometime-year-threatens-pull-troops-sou-rcna615459"
   },
   {
    "short": "Yahoo News",
    "name": "Yahoo News, « Trump presses South Korea on trade gap, troop costs at summit » (décembre 2026)",
    "url": "https://www.yahoo.com/news/articles/trump-threatens-pull-troops-south-215211063.html"
   },
   {
    "short": "Hankyung",
    "name": "Hankyung (Korea Economic Daily), article du 20 décembre 2026 sur le sommet Lee-Trump",
    "url": "https://hankyung.com/article/2026122013081"
   },
   {
    "short": "Etoday",
    "name": "Etoday, « 트럼프 주한미군 철수 압박에 李대통령 “우리 스스로 대한민국 방어” » (décembre 2026)",
    "url": "https://www.etoday.co.kr/news/view/2662933"
   },
   {
    "short": "Kukinews",
    "name": "Kukinews, « 한미 네 번째 정상회담…조선 협력 다졌지만 주한미군 철수 압박 남겼다 » (19 décembre 2026)",
    "url": "https://www.kukinews.com/article/view/kuk202612190020"
   },
   {
    "short": "Nate News",
    "name": "Nate News, « '전작권 전환' 일정 입도 못 뗐다 » (21 décembre 2026)",
    "url": "https://m.news.nate.com/view/20261221n01429"
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Aerial_Tour_2_Camp_Humphreys%2C_Sept._13%2C_2017_%2837293016265%29.jpg/1280px-Aerial_Tour_2_Camp_Humphreys%2C_Sept._13%2C_2017_%2837293016265%29.jpg",
   "alt": "Vue aérienne du camp Humphreys, base de l'armée américaine en Corée du Sud",
   "caption": "Vue aérienne du camp Humphreys, base de l'armée américaine en Corée du Sud, le 13 septembre 2017",
   "credit": "Photo : USAG Humphreys (Jim McGee), CC BY 2.0, via Wikimedia Commons"
  }
 },
 {
  "id": "2026-12-21-crimee-pont-kertch-missiles-flamingo",
  "updated": "21:55",
  "date": "2026-12-21",
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Kertch, Crimée (Ukraine)",
    "label": "Ukraine",
    "coords": [
     36.4733,
     45.3567
    ]
   }
  ],
  "title": "Pont de Crimée : des missiles ukrainiens Flamingo coupent la voie ferrée qui relie la Russie à la péninsule",
  "summary": "Dans la nuit du 19 au 20 décembre, l'Ukraine a frappé le tronçon ferroviaire du pont de Kertch, qui relie la Russie à la Crimée occupée. Kyiv revendique plus de 20 impacts, dont des missiles Flamingo. Les trains ont été suspendus ; lundi 21, Moscou annonce une reprise que des sources ukrainiennes contredisent [1][2][4][5].",
  "points": [
   "Mise à jour, 21 h 55 : mardi 22 décembre, Volodymyr Zelensky a annoncé la première frappe réussie d'un missile balistique de fabrication ukrainienne, le FP-7, contre une cible militaire russe. L'agence AP n'a pas pu le vérifier de façon indépendante et Moscou n'avait pas réagi dans l'immédiat [11]. Le fabricant, Fire Point, situe la cible dans la région de Kherson [12].",
   "Selon l'état-major ukrainien, une attaque combinée de drones et de missiles a touché plus de 20 fois la partie ferroviaire du pont. Des missiles ukrainiens FP-5 « Flamingo » auraient frappé la jonction entre une arche et un pilier, l'un des points les plus fragiles de l'ouvrage [6][9][10].",
   "Kyiv décrit son mode opératoire : un essaim de drones occupe d'abord la défense antiaérienne, puis les missiles frappent l'arche, le pilier et la voie. L'Ukraine affirme n'avoir utilisé que des armes de sa fabrication et avoir touché des systèmes antiaériens russes Pantsir et S-400 [6][10].",
   "Sergueï Aksionov, le dirigeant de la Crimée installé par Moscou, parle de plus de 200 drones et missiles et d'une suspension complète des trains, y compris ceux de banlieue [1][5].",
   "Le Service de sécurité ukrainien (SBU) affirme que le trafic ferroviaire vers la Crimée par le pont est « complètement arrêté » [5][9].",
   "Selon l'agence ukrainienne Ukrinform, l'opérateur Grand Service Express a annulé cinq trains et le trafic reste suspendu jusqu'à la fin des inspections et des réparations [4].",
   "Version opposée : selon l'agence AP, la Russie annonce que le trafic ferroviaire a repris lundi 21 décembre, au lendemain de l'attaque [2].",
   "C'est la deuxième frappe en trois jours. Le 18 décembre, une attaque avait interrompu le trafic quelques heures ; Moscou assurait qu'il n'y avait pas de dommage critique et les trains étaient repartis le jour même [3][8]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'Ukraine s'attaque méthodiquement au seul lien direct entre la Russie et la Crimée, en visant cette fois la voie ferrée, qui permet de transporter de lourdes charges sur ce pont au-dessus du détroit de Kertch [3][6].",
   "Le contexte de novembre explique l'enjeu. Du 16 au 19 novembre, trois attaques ont fait tomber dans le détroit une arche de 227 mètres et 270 mètres de chaussée. La partie routière est fermée depuis le 17 novembre : camions et voitures ne passent plus par le pont [3][7].",
   "Une voie ferrée coupée oblige à reporter voyageurs et marchandises sur des moyens plus lents. L'opérateur Grand Service Express attend d'ailleurs la reprise des trains pour faire partir ses bus de Simferopol vers Kertch, afin d'éviter l'engorgement au bout du pont. Pour l'armée russe, c'est un axe logistique de plus à surveiller et à réparer [4][6].",
   "Les deux camps livrent des versions opposées sur l'état réel du pont : Kyiv parle d'une voie inutilisable, Moscou d'une reprise rapide. Seule la durée de l'interruption dira l'ampleur des dégâts [2][5]."
  ],
  "forMe": "Pour un lecteur français, l'effet n'est pas direct. Mais ces frappes, menées selon Kyiv avec des missiles de fabrication ukrainienne, interviennent alors que Volodymyr Zelensky appelait le 18 décembre à prolonger un cessez-le-feu [3][6]. Elles pèsent sur l'équilibre militaire que la France et ses partenaires européens suivent de près.",
  "figures": [
   {
    "value": "20+",
    "label": "impacts revendiqués par l'état-major ukrainien sur le tronçon ferroviaire",
    "src": 10
   },
   {
    "value": "200",
    "label": "drones et missiles au moins, selon le dirigeant de la Crimée installé par Moscou",
    "src": 1
   },
   {
    "value": "227 m",
    "label": "longueur de l'arche routière tombée dans le détroit en novembre",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "ABC News",
    "name": "ABC News, « Ukraine targets Crimea bridge again with 200 munitions, Russia-installed official says » (20 décembre 2026)",
    "url": "https://abcnews.com/International/ukraine-targets-crimea-bridge-200-munitions-russia-aligned/story?id=139070452"
   },
   {
    "short": "ABC News (AP)",
    "name": "ABC News (AP), « Rail traffic resumes on Crimea's Kerch Bridge day after Ukrainian attack, Russia says » (21 décembre 2026)",
    "url": "https://abcnews.com/International/wireStory/rail-traffic-resumes-crimeas-kerch-bridge-day-after-139087421"
   },
   {
    "short": "Anchorage Daily News (AP)",
    "name": "Anchorage Daily News (AP), « Ukraine strikes Crimea's Kerch bridge again as Zelenskyy urges an extended ceasefire » (18 décembre 2026)",
    "url": "https://www.adn.com/nation-world/2026/12/18/ukraine-strikes-crimeas-kerch-bridge-again-as-zelenskyy-urges-an-extended-ceasefire/"
   },
   {
    "short": "Ukrinform",
    "name": "Ukrinform, « Train traffic across Kerch Bridge remains suspended after strike » (décembre 2026)",
    "url": "https://www.ukrinform.net/rubric-ato/4197383-train-traffic-across-kerch-bridge-remains-suspended-after-strike.html"
   },
   {
    "short": "Ukrainska Pravda",
    "name": "Ukrainska Pravda, « Railway section of Kerch Bridge unusable after overnight strike » (20 décembre 2026)",
    "url": "https://www.pravda.com.ua/eng/news/2026/12/20/8068610/"
   },
   {
    "short": "Kyiv Post",
    "name": "Kyiv Post, « Ukrainian Flamingo Missiles Smash Crimean Bridge Railway Arch in 20-Hit Overnight Strike » (décembre 2026)",
    "url": "https://www.kyivpost.com/post/93505"
   },
   {
    "short": "Kyiv Post",
    "name": "Kyiv Post, « Russia Halts Rail Traffic on Crimean Bridge After Overnight Drone and Missile Attack » (décembre 2026)",
    "url": "https://www.kyivpost.com/post/93474"
   },
   {
    "short": "Novaya Gazeta Europe",
    "name": "Novaya Gazeta Europe, « Украина нанесла новый удар по Крымскому мосту… » (18 décembre 2026)",
    "url": "https://novayagazeta.eu/articles/2026/12/18/ukraina-nanesla-novyi-udar-po-krymskomu-mostu-podtverdili-vlasti-news"
   },
   {
    "short": "Euromaidan Press",
    "name": "Euromaidan Press, « Ukraine says its Flamingo missiles hit one of the Kerch bridge's weakest joints and put the railway out of service » (20 décembre 2026)",
    "url": "https://euromaidanpress.com/2026/12/20/ukraine-says-its-flamingo-missiles-hit-one-of-the-kerch-bridges-weakest-joints-and-put-the-railway-out-of-service/"
   },
   {
    "short": "Censor.net",
    "name": "Censor.net, « Defence forces struck railway section of Kerch Bridge: over 20 hits were recorded, - General Staff » (20 décembre 2026)",
    "url": "https://censor.net/en/news/4039652/defence-forces-struck-railway-section-of-kerch-bridge-over-20-hits-were-recorded-general-staff"
   },
   {
    "short": "AP (Washington Times)",
    "name": "The Washington Times (AP), « Zelenskyy claims first successful strike on Russian target using Ukrainian-made ballistic missile » (22 décembre 2026)",
    "url": "https://www.washingtontimes.com/news/2026/dec/22/zelenskyy-claims-1st-successful-strike-russian-target-using-ukrainian/"
   },
   {
    "short": "Fox News",
    "name": "Fox News, « Ukraine's FP-7 ballistic missile hits Russian target, Zelenskyy says » (22 décembre 2026)",
    "url": "https://foxnews.com/world/ukraine-unleashes-homegrown-atacms-rival-first-100-percent-effective-strike-russia-troops"
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/KerchBridgeCollapse2026.jpg/1280px-KerchBridgeCollapse2026.jpg",
   "alt": "Image satellite du pont de Kertch avec une travée routière effondrée",
   "caption": "Le pont de Kertch vu par satellite, avec une travée routière effondrée après les frappes ukrainiennes de novembre 2026 (image publiée début décembre)",
   "credit": "Photo : ministère de la Défense de l'Ukraine, CC BY 4.0, via Wikimedia Commons"
  }
 },
 {
  "id": "2026-12-21-taiwan-puces-made-in-china-trump-pekin-taux",
  "date": "2026-12-21",
  "region": "Asie",
  "theme": "geo",
  "zones": [
   "Asie",
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Taipei, Taïwan",
    "label": "Taïwan",
    "coords": [
     121.5654,
     25.033
    ]
   },
   {
    "name": "Pékin, Chine",
    "label": "Chine",
    "coords": [
     116.4074,
     39.9042
    ]
   }
  ],
  "title": "Puces « made in China » : Taïwan accuse Trump de dire faux, Washington met 10 entreprises de l'île sur liste noire",
  "summary": "Le 19 décembre, Taïwan a qualifié de « fausses » les déclarations de Donald Trump selon lesquelles ses puces avancées seraient « made in China ». La veille, Washington avait inscrit 10 entreprises taïwanaises sur sa liste noire d'exportation. En Chine, les taux de référence des prêts restent inchangés pour le 19e mois, et les recettes foncières chutent [1][2][6][8].",
  "points": [
   "Pour le ministère taïwanais des Affaires étrangères, le label « made in Taiwan » reflète « l'accumulation à long terme de capacités technologiques » de l'île. Trump avait parlé de puces « made in China » le 18 décembre [1][2].",
   "Le même jour, le département américain du Commerce a ajouté à sa liste noire d'exportation, l'Entity List, 10 entreprises et 2 personnes de Taïwan, soupçonnées de faire passer illégalement des puces vers la Chine. Un responsable américain assure que la politique de Washington sur Taïwan et sur les exportations de puces n'a pas changé [1].",
   "Autre dispute : le dîner entre Trump et Xi Jinping le 15 décembre à Miami, après le G20. Selon le compte rendu chinois, Trump aurait dit que les États-Unis « ne soutiennent pas les vues et actions du dirigeant de la région de Taïwan » [3].",
   "Le département d'État juge ce compte rendu « inexact ». Trump a déclaré à Reuters qu'on avait « en fait très peu parlé de Taïwan », et Taipei accuse Pékin d'avoir « délibérément déformé les faits » [3][4][5].",
   "Côté économie chinoise, les taux de référence des prêts (LPR) publiés le 21 décembre restent à 3,0 % à un an et à 3,5 % à plus de cinq ans, la base des crédits immobiliers. C'est le 19e mois sans changement [6][12]. Le même jour, la banque centrale a injecté 396 milliards de yuans de liquidités à 24 heures dans les banques [7].",
   "De janvier à novembre, les ventes de terrains publics ont rapporté 2 255,7 milliards de yuans, en baisse de 22,5 % sur un an, selon le ministère chinois des Finances. Les recettes fiscales, elles, progressent de 5,6 % [8][9]."
  ],
  "why": [
   "Ce qu'il faut retenir : les puces sont au cœur du triangle Washington-Pékin-Taipei. En les disant « made in China », Trump brouille la distinction entre Taïwan et la Chine, ce que Taipei refuse [1][2].",
   "La bataille des comptes rendus montre le flou de la position américaine. Pékin affirme que Trump a pris ses distances avec le dirigeant taïwanais ; Washington dément. Pour Taïwan, toute ambiguïté américaine affaiblit sa position face à Pékin [3][5].",
   "Côté économie, Pékin n'a pas baissé ses taux en 2026, en s'appuyant sur la forte hausse de ses exportations, selon l'analyse citée par MoneyDJ [10]. Mais la chute des ventes de terrains montre que l'immobilier pèse toujours [8][9].",
   "La conférence économique de début décembre a placé la demande intérieure et l'emploi en tête des priorités de 2027, avec une politique monétaire « modérément accommodante » [11]."
  ],
  "forMe": "Les puces taïwanaises équipent les smartphones, ordinateurs et serveurs d'intelligence artificielle que tu utilises. Plus Washington multiplie les restrictions à l'exportation, plus les chaînes d'approvisionnement se compliquent, ce qui peut retarder des produits ou en augmenter le prix.",
  "figures": [
   {
    "value": "10",
    "label": "entreprises taïwanaises ajoutées à la liste noire d'exportation américaine",
    "src": 1
   },
   {
    "value": "3,5 %",
    "label": "taux de référence chinois à plus de cinq ans, inchangé depuis 19 mois",
    "src": 6
   },
   {
    "value": "-22,5 %",
    "label": "recettes des ventes de terrains en Chine sur janvier-novembre",
    "src": 8
   }
  ],
  "dossiers": [
   "semi-conducteurs"
  ],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "HKFP (AFP)",
    "name": "Hong Kong Free Press (AFP), « Taiwan rejects Trump's remarks on 'made in China' AI chips » (20 décembre 2026)",
    "url": "https://hongkongfp.com/2026/12/20/taiwan-rejects-donald-trumps-remarks-on-made-in-china-ai-chips"
   },
   {
    "short": "Dawn",
    "name": "Dawn, « Taiwan rejects Trump's remarks on 'made in China' AI chips » (décembre 2026)",
    "url": "https://www.dawn.com/news/2052472/taiwan-rejects-trumps-remarks-on-made-in-china-ai-chips"
   },
   {
    "short": "WRAL (AP)",
    "name": "WRAL (AP), « US State Department disputes China's account of Trump's Taiwan remarks at dinner with Xi » (décembre 2026)",
    "url": "https://www.wral.com/news/ap/c42ac-us-state-department-disputes-china-s-account-of-trump-s-taiwan-remarks-at-dinner-with-xi/"
   },
   {
    "short": "The Star",
    "name": "The Star, « US State Department rejects Beijing account of Trump's Taiwan remarks as inaccurate » (19 décembre 2026)",
    "url": "https://thestar.com.my/aseanplus/aseanplus-news/2026/12/19/us-state-department-rejects-beijing-account-of-trumps-taiwan-remarks-as-inaccurate"
   },
   {
    "short": "Focus Taiwan (CNA)",
    "name": "Focus Taiwan (CNA), dépêche sur le compte rendu chinois du dîner Trump-Xi (17 décembre 2026)",
    "url": "https://focustaiwan.tw/politics/202612170023"
   },
   {
    "short": "CCTV",
    "name": "CCTV, « 12月LPR报价出炉 1年期与5年期以上均维持不变 » (21 décembre 2026)",
    "url": "https://jingji.cctv.com/2026/12/21/ARTIfdmRl0C8aiDZf8yNE2m7261221.shtml"
   },
   {
    "short": "China News Service",
    "name": "China News Service, « 12月21日央行开展3960亿元隔夜逆回购操作 » (21 décembre 2026)",
    "url": "https://www.chinanews.com.cn/cj/2026/12-21/10752205.shtml"
   },
   {
    "short": "STNN",
    "name": "STNN, « 财政部：1—11月国有土地使用权出让收入22557亿元 同比下降22.5% » (décembre 2026)",
    "url": "https://m.stnn.cc/detail/6b24ea588f9d2b19dd8c2bc9.html"
   },
   {
    "short": "Sohu",
    "name": "Sohu (ministère des Finances), « 财政部：1~11月全国税收收入174121亿元，同比增长5.6% » (décembre 2026)",
    "url": "https://sohu.com/a/1116664595_121157270"
   },
   {
    "short": "MoneyDJ",
    "name": "MoneyDJ, « 陸12月LPR維持不變、連19凍，符預期 » (21 décembre 2026)",
    "url": "https://www.moneydj.com/kmdj/news/newsviewer.aspx?a=9947187f-e295-4b0f-a20c-445322bf45d5"
   },
   {
    "short": "China Daily",
    "name": "China Daily, « Conference maps out 2027 priorities » (10 décembre 2026)",
    "url": "https://www.chinadaily.com.cn/a/202612/10/WS6b1acb52e4b03ebf851a17f7.html"
   },
   {
    "short": "Tencent News",
    "name": "Tencent News, « 12月LPR报价出炉，连续19个月保持不变 » (21 décembre 2026)",
    "url": "https://news.qq.com/rain/a/20261221A05M6800"
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/TSMC_Fab_18_May_2025.jpg/1280px-TSMC_Fab_18_May_2025.jpg",
   "alt": "L'usine de puces Fab 18 de TSMC, dans le sud de Taïwan",
   "caption": "L'usine Fab 18 de TSMC, dans le parc scientifique du sud de Taïwan, en mai 2025",
   "credit": "Photo : 4300streetcar, CC BY 4.0, via Wikimedia Commons"
  }
 },
 {
  "id": "2026-12-21-japon-banque-du-japon-taux-1-5",
  "date": "2026-12-21",
  "region": "Asie",
  "theme": "eco",
  "zones": [
   "Asie"
  ],
  "geo": [
   {
    "name": "Tokyo, Japon",
    "label": "Japon",
    "coords": [
     139.6917,
     35.6895
    ]
   }
  ],
  "title": "Japon : la banque centrale porte son taux à 1,5 %, du jamais vu depuis 1995, mais le yen reste faible",
  "summary": "Le 18 décembre, la Banque du Japon a relevé son taux directeur d'environ 1,25 % à environ 1,5 %, par 7 voix contre 2. C'est son plus haut niveau depuis 1995 et la troisième hausse de 2026. Le nouveau taux s'applique depuis lundi 21 décembre, alors que le yen évolue autour de 161 à 162 pour un dollar [1][2][4][8].",
  "points": [
   "Le taux directeur est ici le taux auquel les banques se prêtent de l'argent au jour le jour, sans garantie. Sept membres du conseil ont voté la hausse, deux voulaient ne rien changer [1][8]. Le nouveau taux est appliqué depuis le 21 décembre [8][9].",
   "Trois hausses dans la même année, cela n'était pas arrivé depuis 1989, il y a 37 ans, souligne la télévision publique NHK [2][3].",
   "Al Jazeera cite trois moteurs de l'inflation : l'investissement dans l'intelligence artificielle, la faiblesse du yen et le pétrole cher [4].",
   "L'inflation sous-jacente, qui met de côté les prix les plus volatils, atteint 2,6 % [5][6].",
   "Le gouverneur Kazuo Ueda a insisté sur le taux de change : selon lui, la baisse du yen pèse davantage sur les prix, car les entreprises répercutent le coût plus élevé de leurs importations [5][7].",
   "Pendant sa conférence de presse, le yen tournait autour de 161 yens pour un dollar et a dépassé un moment les 162 [2][5].",
   "Ueda n'a donné aucun calendrier pour la suite : il décidera « à chaque réunion », y compris celle de janvier [2][3]."
  ],
  "why": [
   "Ce qu'il faut retenir : le Japon, qui a longtemps gardé des taux proches de zéro, les remonte désormais à un rythme inédit depuis la fin des années 1980, pour freiner une inflation nourrie par un yen faible [2][4].",
   "Le mécanisme passe par la monnaie. Quand les taux japonais restent bien plus bas qu'aux États-Unis, les investisseurs préfèrent placer leur argent en dollars : le yen baisse, les produits importés comme l'énergie coûtent plus cher, et les prix montent. Relever les taux vise à rendre le yen plus attractif [5][7].",
   "L'effet reste limité pour l'instant : le yen est resté au-delà de 161 pour un dollar après l'annonce [2]. Un sondage Reuters, cité par la presse financière, prévoit un taux de 1,75 % fin mars 2027, puis 2 % avant 2028 [5][6].",
   "Pour les ménages et les entreprises japonais, emprunter coûte plus cher ; pour les épargnants, l'argent placé rapporte un peu plus."
  ],
  "forMe": "Le Japon est un très gros investisseur à l'étranger. Quand ses taux montent, une partie de cet argent peut rentrer au pays, ce qui fait bouger les marchés mondiaux, jusqu'aux taux d'emprunt en Europe. Si tu prévois un voyage au Japon, un yen faible rend encore le séjour relativement bon marché.",
  "figures": [
   {
    "value": "1,5 %",
    "label": "taux directeur de la Banque du Japon, son plus haut niveau depuis 1995",
    "src": 4
   },
   {
    "value": "3",
    "label": "hausses de taux en 2026, une première depuis 1989",
    "src": 2
   },
   {
    "value": "162",
    "label": "yens pour un dollar, niveau dépassé un moment pendant la conférence d'Ueda",
    "src": 2
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "Janvier 2027",
    "what": "Prochaine réunion de la Banque du Japon ; Kazuo Ueda dit qu'il décidera « à chaque réunion » [2]."
   }
  ],
  "sources": [
   {
    "short": "Banque du Japon",
    "name": "Banque du Japon, communiqué de politique monétaire (18 décembre 2026)",
    "url": "https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf"
   },
   {
    "short": "NHK",
    "name": "NHK, « 日銀が利上げ決定 植田総裁が会見 年3回はバブル期以来37年ぶり » (18 décembre 2026)",
    "url": "https://news.web.nhk/newsweb/na/nd-20261218de93478"
   },
   {
    "short": "Kyodo",
    "name": "Yahoo! Japan (Kyodo), dépêche sur la hausse de taux de la Banque du Japon (18 décembre 2026)",
    "url": "https://news.yahoo.co.jp/articles/78f6bcc047f51cf0d37492e808576021ba067481"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Japan hikes interest rates to highest level since 1995 » (18 décembre 2026)",
    "url": "https://aljazeera.com/economy/2026/12/18/japan-hikes-interest-rates-to-highest-level-since-1995"
   },
   {
    "short": "Nation Thailand",
    "name": "Nation Thailand, « BOJ's December rate hike reflected concerns over weak yen » (décembre 2026)",
    "url": "https://www.nationthailand.com/news/world/40061824"
   },
   {
    "short": "Business Today",
    "name": "Business Today Malaysia, « Bank of Japan raises interest rates to 31-year high » (18 décembre 2026)",
    "url": "https://www.businesstoday.com.my/2026/12/18/breaking-bank-of-japan-raises-interest-rates-to-31-year-high/"
   },
   {
    "short": "International Finance",
    "name": "International Finance, « Bank of Japan raises interest rates to 31-year high as weak yen fuels inflation » (décembre 2026)",
    "url": "https://internationalfinance.com/economy/bank-of-japan-raises-interest-rates-to-31-year-high-as-weak-yen-fuels-inflation/"
   },
   {
    "short": "StockAnalysis",
    "name": "StockAnalysis, « Bank of Japan lifts rates to 31-year high of 1.5% as inflation picks up » (décembre 2026)",
    "url": "https://stockanalysis.com/news/boj-raises-rates-december-2026/"
   },
   {
    "short": "SmartScope",
    "name": "SmartScope, « Bank of Japan raises policy rate around 1.5% » (décembre 2026)",
    "url": "https://smartscope.blog/blog/bank-japan-raises-policy-rate-around-1-5-2026/"
   }
  ]
 },
 {
  "id": "2026-12-21-espagne-dernier-conseil-sanchez-feijoo-vox",
  "date": "2026-12-21",
  "region": "Europe",
  "theme": "mix",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Madrid, Espagne",
    "label": "Espagne",
    "coords": [
     -3.7038,
     40.4168
    ]
   }
  ],
  "title": "Espagne : Pedro Sánchez prolonge les aides contre la vie chère avant de laisser la place à Feijóo et Vox",
  "summary": "Lundi 21 décembre à Madrid, le gouvernement sortant de Pedro Sánchez a tenu son dernier Conseil des ministres. Il prolonge jusqu'au 31 janvier le « bouclier social », pour environ 4 milliards d'euros. Le nouveau Parlement se réunit le 23 décembre, et le Parti populaire d'Alberto Núñez Feijóo vise une investiture en janvier avec Vox [1][2][6].",
  "points": [
   "Depuis les élections législatives du 29 novembre, le gouvernement socialiste de Pedro Sánchez n'expédie plus que les affaires courantes. Le Conseil des ministres du 21 décembre devrait être son dernier [1][3][5].",
   "Le « bouclier social », l'ensemble des aides contre la hausse des prix, est prolongé d'un mois, jusqu'au 31 janvier 2027. Il maintient les remises sur les carburants et les aides au transport, pour un coût estimé à 4 milliards d'euros [1][4].",
   "Le bonus social électrique reste renforcé jusqu'au 31 janvier : 42,5 % de réduction sur la facture pour les consommateurs vulnérables, 57,5 % pour les plus fragiles. Couper l'électricité, l'eau ou le gaz d'un ménage vulnérable reste interdit [1][2].",
   "Sont aussi prolongés la protection des entreprises face aux faillites et aux offres de rachat venues de l'étranger (OPA), ainsi que le moratoire comptable, qui assouplit temporairement les règles pour les sociétés en difficulté. Selon l'agence EFE, le Parti populaire (PP, droite) n'a pas fait d'objection [1][3].",
   "Reste en suspens la grâce éventuelle de l'ancien procureur général Álvaro García Ortiz. Le PP juge « d'une extrême gravité » de ne pas en être informé [3][5].",
   "Les Cortes, le Parlement espagnol, se constituent le mercredi 23 décembre à 10 heures. Le roi consultera ensuite les partis, et le PP vise l'investiture de Feijóo début janvier, peut-être dès le 11 [6][7][8].",
   "Le PP compte 132 députés et Vox, parti d'extrême droite, 52. Ensemble, ils dépassent la majorité absolue, fixée à 176 sièges [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'Espagne bascule à droite, mais la transition se fait en douceur sur l'économie. Sánchez prolonge les aides d'un mois seulement, avec l'accord tacite du PP, pour laisser au futur gouvernement le choix de les garder ou non [1][3].",
   "Le bouclier social coûte cher : 4 milliards d'euros pour un seul mois [4]. Le prochain gouvernement devra décider dès février s'il continue à payer une partie des factures d'énergie et de carburant des ménages, ou s'il réduit la dépense publique.",
   "La vraie question est politique : Vox entrera-t-il au gouvernement ? Son secrétaire général, Ignacio Garriga, prévient : « D'abord le programme, ensuite le gouvernement ». Les désaccords portent notamment sur l'immigration [6][7].",
   "La Constitution fixe un délai : si aucun candidat n'est investi dans les deux mois qui suivent le premier vote, les Cortes sont dissoutes et de nouvelles élections sont organisées [6]."
  ],
  "forMe": "Si tu passes en Espagne en janvier, les remises sur les carburants y restent en place jusqu'au 31 janvier [1]. Plus largement, un gouvernement de droite soutenu par Vox à Madrid pèsera dans les débats européens, notamment sur l'immigration, sujet sur lequel PP et Vox doivent encore s'accorder [6].",
  "figures": [
   {
    "value": "4 Md€",
    "label": "coût estimé d'un mois de prolongation du bouclier social",
    "src": 4
   },
   {
    "value": "57,5 %",
    "label": "réduction maximale de la facture d'électricité pour les ménages les plus fragiles",
    "src": 2
   },
   {
    "value": "132 + 52",
    "label": "députés du PP et de Vox, pour une majorité absolue fixée à 176",
    "src": 6
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "23 décembre 2026",
    "what": "Constitution des Cortes, à 10 heures [6]."
   },
   {
    "when": "Janvier 2027",
    "what": "Vote d'investiture d'Alberto Núñez Feijóo visé par le PP, peut-être dès le 11 janvier [7][8]."
   },
   {
    "when": "31 janvier 2027",
    "what": "Fin du bouclier social prolongé, sauf décision du nouveau gouvernement [1]."
   }
  ],
  "sources": [
   {
    "short": "El Español",
    "name": "El Español, « El Gobierno de Sánchez aprueba su último escudo social por un mes manteniendo los descuentos a los combustibles » (21 décembre 2026)",
    "url": "https://www.elespanol.com/invertia/economia/macroeconomia/20261221/gobierno-sanchez-aprueba-ultimo-escudo-social-mes-manteniendo-descuentos-combustibles/1003744502033_0.html"
   },
   {
    "short": "elDiario.es",
    "name": "elDiario.es, « El Gobierno en funciones prorroga un mes la prohibición de cortes de suministros a vulnerables » (décembre 2026)",
    "url": "https://eldiario.es/economia/gobierno-funciones-prorroga-mes-prohibicion-cortes-suministros-vulnerables_1_13750558.html"
   },
   {
    "short": "Infobae (EFE)",
    "name": "Infobae (EFE), « El Consejo de Ministros aprueba este lunes el escudo social y la moratoria contable » (21 décembre 2026)",
    "url": "https://www.infobae.com/espana/agencias/2026/12/21/el-consejo-de-ministros-aprueba-este-lunes-el-escudo-social-y-la-moratoria-contable/"
   },
   {
    "short": "Que.es",
    "name": "Que.es, « La prórroga del escudo social llega este lunes… » (20 décembre 2026)",
    "url": "https://www.que.es/2026/12/20/prorroga-escudo-social-carburante-empresas/"
   },
   {
    "short": "Moncloa.com",
    "name": "Moncloa.com, « Sánchez prorroga medidas sociales en su último Consejo de Ministros y deja pendiente el indulto a García Ortiz » (20 décembre 2026)",
    "url": "https://www.moncloa.com/2026/12/20/ultimo-consejo-ministros-indulto-garcia-ortiz-3490449"
   },
   {
    "short": "Estrella Digital",
    "name": "Estrella Digital, « Investidura de Feijóo: plazos y cómo nace el Gobierno de coalición con Vox » (20 décembre 2026)",
    "url": "https://www.estrelladigital.es/espana/feijoo-abascal-pacto-23-diciembre-plazos-investidura-gobierno-coalicion/20261220173000455429.html"
   },
   {
    "short": "Mundiario",
    "name": "Mundiario, « PP y Vox encarrilan las Cortes, pero mantienen en el aire la fórmula del Gobierno » (20 décembre 2026)",
    "url": "https://mundiario.com/politica/pp-busca-estabilidad-negociaciones-vox-abascal-mantiene-aire-entrada/20261220183043459612.html"
   },
   {
    "short": "Demócrata",
    "name": "Demócrata, « Feijóo investiture: schedule to reach Moncloa from January 11 » (décembre 2026)",
    "url": "https://www.democrata.es/en/politics/feijoo-investiture-schedule-to-reach-moncloa-from-january-11/"
   }
  ]
 },
 {
  "id": "2026-12-21-israel-tel-aviv-emeutes-pro-netanyahu-eisenkot",
  "date": "2026-12-21",
  "region": "Moyen-Orient",
  "theme": "geo",
  "zones": [
   "Moyen-Orient"
  ],
  "geo": [
   {
    "name": "Tel-Aviv, Israël",
    "label": "Israël",
    "coords": [
     34.7818,
     32.0853
    ]
   }
  ],
  "title": "Israël : les partisans de Netanyahu bloquent Tel-Aviv contre le nouveau gouvernement Eisenkot, 43 policiers blessés",
  "summary": "Samedi 19 décembre au soir, plusieurs milliers de partisans de Benyamin Netanyahou ont manifesté à Tel-Aviv contre le gouvernement de Gadi Eisenkot, Premier ministre depuis début décembre. Autoroute bloquée, feux, pierres : la police compte 43 policiers blessés et 45 arrestations. C'est la plus grande manifestation depuis l'arrivée d'Eisenkot [1][2][3].",
  "points": [
   "Selon l'agence AP, c'est la plus grande manifestation depuis l'entrée en fonction de Gadi Eisenkot, ancien chef d'état-major de l'armée, devenu Premier ministre plus tôt ce mois-ci. Plusieurs milliers de personnes ont défilé contre son gouvernement [3][4].",
   "Les manifestants ont forcé des barrages, bloqué l'autoroute Ayalon, l'axe principal qui traverse Tel-Aviv, lancé des pierres et des engins pyrotechniques, allumé des feux et incendié un véhicule de police [1][5].",
   "Le bilan publié par la police dimanche 20 décembre est de 43 policiers blessés, dont 13 hospitalisés, et 45 arrestations ; un premier bilan, samedi soir, parlait de 29 policiers blessés [1][5]. Les secours du Magen David Adom disent avoir évacué 34 blessés, dont 9 policiers [6].",
   "La police a utilisé des canons à eau et des gaz lacrymogènes [7]. Certains manifestants ont scandé « Mort aux Arabes », selon CBS News [8].",
   "Avant le rassemblement, Benyamin Netanyahou, désormais dans l'opposition, avait promis de combattre le nouveau gouvernement « dans la rue et partout ». Il reproche à Gadi Eisenkot de s'appuyer sur des députés arabes [6].",
   "Netanyahou a lancé : « Nous continuerons à sortir manifester jusqu'à faire tomber le gouvernement de la tromperie », tout en appelant ses partisans à éviter la violence [4][9].",
   "Dimanche, en Conseil des ministres, Gadi Eisenkot a défendu le droit de manifester mais a qualifié la violence de « ligne rouge » : Israël « ne cédera pas à la violence ». Le ministre de la Sécurité publique, Yair Golan, accuse Netanyahou d'encourager la violence à des fins politiques [3][8]."
  ],
  "why": [
   "Ce qu'il faut retenir : la chute de Netanyahou n'a pas apaisé Israël ; elle a déplacé la colère dans l'autre camp. Le pays, en guerre depuis plus de deux ans, a désormais un gouvernement fragile face à une opposition qui promet de le renverser par la rue [3][6].",
   "Le point de friction est politique et identitaire : Netanyahou reproche à Eisenkot de gouverner avec le soutien de députés arabes. Les slogans « Mort aux Arabes » entendus samedi montrent combien ce sujet peut enflammer la rue [6][8].",
   "Pour l'économie, un pays où l'autoroute principale de sa capitale économique est bloquée et où la police est débordée inquiète les investisseurs et pèse sur la confiance. La stabilité du gouvernement compte aussi pour les décisions sur Gaza, l'Iran et le budget, que le nouveau Premier ministre doit encore porter devant la Knesset [3].",
   "Ce bras de fer arrive alors qu'Eisenkot doit rencontrer Donald Trump dans les prochains jours, selon la presse israélienne [10] : Washington regarde de près si le nouveau gouvernement tient."
  ],
  "forMe": "Israël est un partenaire commercial important de l'Europe, notamment pour la technologie et la défense. Une crise politique durable pourrait retarder les décisions sur Gaza et l'Iran, deux dossiers qui pèsent sur le prix du pétrole, donc sur ce que tu paies à la pompe.",
  "figures": [
   {
    "value": "43",
    "label": "policiers blessés, dont 13 hospitalisés, selon la police israélienne",
    "src": 1
   },
   {
    "value": "45",
    "label": "arrestations lors de la manifestation de samedi soir",
    "src": 1
   },
   {
    "value": "34",
    "label": "blessés évacués par les secours du Magen David Adom",
    "src": 6
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "Fin décembre 2026",
    "what": "Gadi Eisenkot doit rencontrer Donald Trump, selon la presse israélienne [10]."
   }
  ],
  "sources": [
   {
    "short": "Israel Hayom",
    "name": "Israel Hayom, « Tel Aviv protests descend into chaos as rioters set fires, injure 43 police officers » (20 décembre 2026)",
    "url": "https://www.israelhayom.com/2026/12/20/tel-aviv-protests-descend-into-chaos-as-rioters-set-fires-injure-43-police-officers"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Dozens injured at Israel's biggest protest yet against new government » (20 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/20/thousands-join-israels-biggest-protest-yet-against-new-government"
   },
   {
    "short": "AP (PBS)",
    "name": "PBS NewsHour (AP), « Thousands protest in Tel Aviv in largest demonstration since Eisenkot took office » (20 décembre 2026)",
    "url": "https://www.pbs.org/newshour/world/thousands-gather-for-israels-biggest-protest-yet-since-prime-minister-eisenkot-took-office"
   },
   {
    "short": "NPR",
    "name": "NPR, « Thousands gather for Israel's biggest protest yet since Prime Minister Eisenkot took office » (20 décembre 2026)",
    "url": "https://www.npr.org/2026/12/20/nx-s1-6086718/israels-biggest-protest-eisenkot"
   },
   {
    "short": "RTÉ",
    "name": "RTÉ, « 43 police officers wounded in Israel anti-govt protests » (20 décembre 2026)",
    "url": "https://www.rte.ie/news/world/2026/1220/1603525-israel-protests/"
   },
   {
    "short": "Yahoo News",
    "name": "Yahoo News UK, « Netanyahu supporters riot in Tel Aviv, leaving 43 police injured » (20 décembre 2026)",
    "url": "https://uk.news.yahoo.com/netanyahu-supporters-riot-tel-aviv-093540027.html"
   },
   {
    "short": "Fox News",
    "name": "Fox News, « Netanyahu supporters clash with police in Tel Aviv protests, block highway » (20 décembre 2026)",
    "url": "https://www.foxnews.com/world/violent-clashes-rock-tel-aviv-thousands-rally-against-israels-new-government"
   },
   {
    "short": "CBS News",
    "name": "CBS News, « Thousands of anti-government protesters rally in Tel Aviv with Netanyahu's support » (20 décembre 2026)",
    "url": "https://www.cbsnews.com/news/israel-anti-government-protest-tel-aviv-netanyahu-eisenkot/"
   },
   {
    "short": "ABC News",
    "name": "ABC News, « 'Violent' protests in Israel as anti-government demonstrators take to streets » (20 décembre 2026)",
    "url": "https://abcnews.com/International/violent-protests-israel-anti-government-demonstrators-streets/story?id=139066760"
   },
   {
    "short": "HNGN",
    "name": "HNGN, « Eisenkot Condemns Pro-Netanyahu Riot Days Before Trump Meeting » (20 décembre 2026)",
    "url": "https://www.hngn.com/articles/274101/20261220/eisenkot-becomes-israels-prime-minister-knesset-ousts-netanyahu.htm"
   }
  ]
 },
 {
  "id": "2026-12-21-canada-droits-de-douane-auto-50-carney",
  "date": "2026-12-21",
  "region": "Amériques",
  "theme": "eco",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Ottawa, Canada",
    "label": "Canada",
    "coords": [
     -75.6972,
     45.4215
    ]
   }
  ],
  "title": "Canada : à 11 jours des droits de douane de 50 % sur ses voitures, Mark Carney refuse « un mauvais accord »",
  "summary": "Le 1er janvier 2027, les droits de douane américains sur les voitures, camions, pièces auto et l'acier canadiens doivent passer à 50 %, contre 25 % aujourd'hui pour l'automobile. Le premier ministre Mark Carney assure qu'il ne signera pas « un mauvais accord » pour les éviter. 27 000 emplois canadiens sont en jeu, selon Yahoo Finance [1][9][10].",
  "points": [
   "Donald Trump a annoncé cette hausse le 24 août 2026 [1][2]. Un projet d'accord fixant les droits à 15 % sur les voitures et camions légers avait échoué ce mois-là, notamment sur les poids lourds [8].",
   "Carney résume sa ligne : le Canada « ne va pas signer un mauvais accord pour éviter un pire résultat pour l'industrie automobile américaine » [9][10].",
   "Le 15 décembre, il jugeait les discussions « dans la même position qu'il y a un mois » [5]. Le 18, il s'est dit proche d'un accord de réduction des droits, avec des questions encore en suspens [6][7].",
   "Le ministre Dominic LeBlanc et la négociatrice en chef Janice Charette ont rencontré le représentant américain au commerce, Jamieson Greer, en marge du G20 en Floride. Greer juge un accord possible rapidement, mais des divergences subsistent sur l'automobile, l'acier et l'aluminium [6][7].",
   "L'ambassadeur américain Pete Hoekstra souffle le chaud et le froid : Trump pourrait repousser l'échéance en cas de progrès suffisants, mais il existe une « forte probabilité » que les droits s'appliquent au 1er janvier. Il demande au Canada de prendre la menace « très, très au sérieux » [3][4].",
   "Stellantis arrêtera son usine d'assemblage de Windsor, en Ontario, pendant six semaines à partir du 4 janvier [6][7]."
  ],
  "why": [
   "Ce qu'il faut retenir : le Canada préfère risquer le choc du 1er janvier plutôt que de signer un accord qu'il juge déséquilibré, tout en continuant à négocier jusqu'au dernier moment [5][9][10].",
   "Un droit de douane est une taxe payée à l'entrée d'un produit importé. Passer de 25 % à 50 % rendrait les voitures assemblées au Canada beaucoup plus chères sur le marché américain. Les constructeurs pourraient alors réduire leur production au Canada, d'où les 27 000 emplois menacés [1][9].",
   "L'industrie automobile est très intégrée entre les deux pays : les pièces traversent souvent la frontière plusieurs fois avant l'assemblage final. C'est l'argument de Carney : des droits élevés nuiraient aussi aux usines américaines, d'où sa formule sur « un pire résultat pour l'industrie automobile américaine » [10].",
   "Rien n'est joué : Washington laisse la porte ouverte à un report, et les deux camps disent un accord possible [3][6]."
  ],
  "forMe": "Ces droits de douane ne touchent pas directement ce que tu achètes en France. Mais ils fragilisent des groupes présents en Europe comme Stellantis (Peugeot, Fiat, Citroën) : une usine à l'arrêt au Canada pèse sur leurs résultats et leurs choix d'investissement, y compris en France. Et ils montrent jusqu'où Washington est prêt à aller, même avec un allié proche.",
  "figures": [
   {
    "value": "50 %",
    "label": "droits de douane prévus au 1er janvier 2027 sur l'automobile et l'acier canadiens, contre 25 % pour l'auto",
    "src": 1
   },
   {
    "value": "27 000",
    "label": "emplois canadiens en jeu, selon Yahoo Finance Canada",
    "src": 9
   },
   {
    "value": "6 semaines",
    "label": "d'arrêt prévu pour l'usine Stellantis de Windsor à partir du 4 janvier",
    "src": 6
   }
  ],
  "dossiers": [
   "droits-de-douane"
  ],
  "culture": [],
  "next": [
   {
    "when": "1er janvier 2027",
    "what": "Entrée en vigueur prévue des droits de douane de 50 % sur l'automobile et l'acier canadiens, sauf report [1][3]."
   }
  ],
  "sources": [
   {
    "short": "CNBC",
    "name": "CNBC, article sur la hausse des droits de douane visant l'automobile canadienne (24 août 2026)",
    "url": "https://www.cnbc.com/2026/08/24/trump-canada-auto-tariffs-trade-war.html"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Trump slams Canada with new 50 percent auto tariffs from January » (24 août 2026)",
    "url": "https://aljazeera.com/economy/2026/8/24/trump-slams-canada-with-new-50-percent-auto-tariffs-for-2027"
   },
   {
    "short": "WCAX (AP)",
    "name": "WCAX (AP), « Trump could delay 50% tariffs on Canadian vehicles, US ambassador says » (18 décembre 2026)",
    "url": "https://wcax.com/2026/12/18/trump-could-delay-50-tariffs-canadian-vehicles-us-ambassador-says"
   },
   {
    "short": "Daily Herald (AP)",
    "name": "Daily Herald (AP), dépêche sur les droits de douane visant les véhicules canadiens (17 décembre 2026)",
    "url": "https://www.dailyherald.com/2026/12/17/trump-tariffs-canadian-vehicles/"
   },
   {
    "short": "CP24",
    "name": "CP24 (Canadian Press), « Carney says trade discussions with the US are in same position as one month ago » (15 décembre 2026)",
    "url": "https://www.cp24.com/news/canada/2026/12/15/carney-says-trade-discussions-with-the-us-are-in-same-position-as-one-month-ago/"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Canada nearing tariff reduction deal with U.S., Carney says » (décembre 2026)",
    "url": "https://finance.yahoo.com/economy/policy/articles/canada-nearing-tariff-reduction-deal-021716659.html"
   },
   {
    "short": "Reuters (NewsBreak)",
    "name": "NewsBreak (Reuters), « Carney says Canada, US will have talks on a trade deal in coming days » (décembre 2026)",
    "url": "https://www.newsbreak.com/reuters-555486/5074468015345-carney-says-canada-us-will-have-talks-on-a-trade-deal-in-coming-days"
   },
   {
    "short": "CTV News",
    "name": "CTV News, « Trump threatens to hike tariffs on Canadian autos, steel to 50% in January » (août 2026)",
    "url": "https://www.ctvnews.ca/politics/article/trump-threatens-to-hike-tariffs-on-canadian-autos-steel-to-50-in-january/"
   },
   {
    "short": "Yahoo Finance Canada",
    "name": "Yahoo Finance Canada, « Trump's 50% auto tariffs hit Jan. 1 with 27,000 Canadian jobs on the line as Carney refuses to rush a deal » (décembre 2026)",
    "url": "https://ca.finance.yahoo.com/news/trumps-50-auto-tariffs-hit-133000642.html"
   },
   {
    "short": "GM Authority",
    "name": "GM Authority, « Canada Won't Sign 'Bad Deal' To Avoid January Trump Tariffs » (décembre 2026)",
    "url": "https://gmauthority.com/blog/2026/12/canada-wont-sign-a-bad-deal-to-avoid-january-trump-tariffs/"
   }
  ]
 },
 {
  "id": "2026-12-21-algerie-hausse-salaires-53-loi-de-finances-2027",
  "date": "2026-12-21",
  "region": "Afrique",
  "theme": "eco",
  "zones": [
   "Afrique"
  ],
  "geo": [
   {
    "name": "Alger, Algérie",
    "label": "Algérie",
    "coords": [
     3.0588,
     36.7538
    ]
   }
  ],
  "title": "Algérie : Tebboune ordonne de boucler en 2027 la hausse de 53 % des salaires, avec un budget où les dépenses valent près du double des recettes",
  "summary": "Dimanche 20 décembre, en Conseil des ministres à Alger, le président Abdelmadjid Tebboune a ordonné de terminer en 2027 la hausse des salaires de 53 %, dernière étape de sa promesse de les doubler. Il a aussi signé la loi de finances 2027 : 9 251 milliards de dinars de recettes pour 17 883 milliards de dépenses [1][2][5][6][7].",
  "points": [
   "Lors du Conseil des ministres du 20 décembre, Abdelmadjid Tebboune a ordonné que la hausse des salaires de 53 % soit achevée en 2027 [1][2].",
   "Ce n'est pas une nouvelle hausse : c'est la part restante de la promesse de doubler les salaires. En mars 2024, le président annonçait déjà une première hausse de 47 %, les 53 % restants devant suivre d'ici 2027 [5].",
   "La mesure doit concerner les grilles de la fonction publique, mais aussi le salaire minimum (SNMG), les pensions de retraite et l'allocation chômage [5][9]. Le SNMG était déjà passé de 20 000 à 24 000 dinars en janvier 2026 [8].",
   "Le ministre des Finances doit présenter un plan détaillé au premier Conseil des ministres de 2027. Le versement se ferait en 2 ou 3 tranches dans l'année [5][10]. Le mode de calcul et le calendrier par catégorie ne sont pas encore publiés [5].",
   "Le même jour, Tebboune a signé la loi de finances 2027, le budget de l'État [3][7]. Elle prévoit 9 251,1 milliards de dinars de recettes et 17 882,65 milliards de dinars de crédits de paiement (les dépenses que l'État peut effectivement régler) : les recettes couvrent 51,7 % des dépenses, contre 45,4 % en 2026 [6].",
   "Le déficit prévu atteint 8 631,5 milliards de dinars, environ 63,3 milliards de dollars, contre 70,6 milliards en 2026 [11].",
   "Le président avait demandé qu'aucun nouvel impôt ne pèse sur le pouvoir d'achat des classes moyennes et modestes [2][4]. Il s'est aussi félicité d'une inflation ramenée à 1,4 % [10][12]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'État algérien augmente fortement ses dépenses sociales alors qu'il ne couvre qu'un peu plus de la moitié de ses dépenses par ses recettes [5][6].",
   "Doubler les salaires en quelques années est une promesse politique forte : elle soutient le pouvoir d'achat des fonctionnaires, des retraités et des chômeurs. Mais chaque point de hausse alourdit la facture publique, puisque la mesure touche à la fois la fonction publique, les pensions et l'allocation chômage [5][9].",
   "Le trou entre recettes et dépenses se réduit par rapport à 2026, mais reste énorme : 63,3 milliards de dollars [11]. Pour le combler, l'État doit emprunter ou puiser dans ses réserves. Le refus de nouveaux impôts sur les ménages limite les marges de manœuvre [2][11].",
   "Le président met en avant une inflation à 1,4 % : plus elle est basse, plus la hausse des salaires se traduit en gain réel de pouvoir d'achat [10][12]."
  ],
  "forMe": "Si tu as de la famille en Algérie, fonctionnaire ou retraitée, ses revenus en dinars devraient nettement augmenter en 2027. Pour les entreprises françaises qui vendent en Algérie, un pouvoir d'achat soutenu peut doper la demande, mais le déficit public reste un point de fragilité à surveiller.",
  "figures": [
   {
    "value": "53 %",
    "label": "hausse des salaires restant à appliquer en 2027, pour atteindre le doublement promis",
    "src": 1
   },
   {
    "value": "51,7 %",
    "label": "part des dépenses de l'État couverte par les recettes dans le budget 2027",
    "src": 6
   },
   {
    "value": "63,3 Md$",
    "label": "déficit budgétaire prévu pour 2027, contre 70,6 Md$ en 2026",
    "src": 11
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "Premier Conseil des ministres de 2027",
    "what": "Le ministre des Finances doit présenter le plan détaillé de la hausse des salaires [5]."
   }
  ],
  "sources": [
   {
    "short": "Algérie Patriotique",
    "name": "Algérie Patriotique, « Le président Tebboune ordonne l'achèvement de la hausse des salaires à 53% en 2027 » (20 décembre 2026)",
    "url": "https://algeriepatriotique.com/2026/12/20/le-president-tebboune-ordonne-lachevement-de-la-hausse-des-salaires-a-53-en-2027/"
   },
   {
    "short": "TSA",
    "name": "TSA, « Le projet de Loi de finances 2027 adopté : Tebboune intègre la hausse des salaires » (2026)",
    "url": "https://www.tsa-algerie.com/le-projet-de-loi-de-finances-2027-adopte-tebboune-integre-la-hausse-des-salaires/"
   },
   {
    "short": "Le Soir d'Algérie",
    "name": "Le Soir d'Algérie, « Le président de la République ordonne l'inscription des hausses de salaires dans la loi de finances 2027 » (décembre 2026)",
    "url": "https://www.lesoirdalgerie.com/actualites/le-president-de-la-republique-ordonne-l-inscription-des-hausses-de-salaires-dans-la-loi-de-finances-2027-158173"
   },
   {
    "short": "El Watan",
    "name": "El Watan, « Projet de loi de finances 2027 : Abdelmadjid Tebboune sanctuarise les hausses de salaires et verrouille la fiscalité » (2026)",
    "url": "https://elwatan.dz/projet-de-loi-de-finances-2027-abdelmadjid-tebboune-sanctuarise-les-hausses-de-salaires-et-verrouille-la-fiscalite/"
   },
   {
    "short": "Maghreb Emergent",
    "name": "Maghreb Emergent, « Salaires en Algérie : ce que prévoit la tranche de 53 % fixée pour 2027 » (décembre 2026)",
    "url": "https://www.maghrebemergent.com/salaires-en-algerie-ce-que-prevoit-la-tranche-de-53-fixee-pour-2027/"
   },
   {
    "short": "Maghreb Emergent",
    "name": "Maghreb Emergent, « Budget 2027 en Algérie : des recettes qui couvrent un peu plus de la moitié des dépenses » (2026)",
    "url": "https://maghrebemergent.news/fr/budget-2027-en-algerie-des-recettes-qui-couvrent-un-peu-plus-de-la-moitie-des-depenses/"
   },
   {
    "short": "Madar",
    "name": "Madar, « Algérie : Tebboune signe la loi de finances 2027, avec près de 17 883 milliards de dinars de dépenses » (20 décembre 2026)",
    "url": "https://fr.madar.mr/actualites/maghreb/algeria-tebboune-signs-2027-finance-law-20261220"
   },
   {
    "short": "APS",
    "name": "APS, « Increase in national guaranteed minimum wage, unemployment benefit » (2026)",
    "url": "https://www.aps.dz/en/presidency-news/mim2qxmi-increase-in-national-guaranteed-minimum-wage-unemployment-benefit"
   },
   {
    "short": "24H Algérie",
    "name": "24H Algérie, « Conseil des ministres : Tebboune annonce de nouvelles augmentations des salaires et des pensions en 2027 » (20 décembre 2026)",
    "url": "https://www.24hdz.dz/conseil-des-ministres-tebboune-nouvelles-augmentations-salaires-pensions-2027/"
   },
   {
    "short": "La Nouvelle République",
    "name": "La Nouvelle République, « Augmentations prévues en 2027 » (21 décembre 2026)",
    "url": "https://www.lnr-dz.com/2026/12/21/augmentations-prevues-en-2027/"
   },
   {
    "short": "Maghreb Emergent",
    "name": "Maghreb Emergent, « Algérie : le déficit budgétaire 2027 recule à 63 Md$ contre 71 Md$ en 2026 » (2026)",
    "url": "https://maghrebemergent.news/fr/algerie-le-deficit-budgetaire-2027-recule-a-63-md-contre-71-md-en-2026/"
   },
   {
    "short": "Casbah Tribune",
    "name": "Casbah Tribune, « Tebboune lors du Conseil des ministres : une inflation à 1.4% et des augmentations de salaires finalisées d'ici 2027 » (décembre 2026)",
    "url": "https://casbahtribune.dz/actualite/tebboune-lors-du-conseil-des-ministres-une-inflation-a-1-4-et-des-augmentations-de-salaires-finalisees-dici-2027/"
   }
  ]
 },
 {
  "id": "2026-12-21-bresil-report-reforme-fiscale-cbs-ibs",
  "date": "2026-12-21",
  "region": "Amériques",
  "theme": "eco",
  "zones": [
   "Amérique latine"
  ],
  "geo": [
   {
    "name": "Brasília, Brésil",
    "label": "Brésil",
    "coords": [
     -47.8825,
     -15.7942
    ]
   }
  ],
  "title": "Brésil : le gouvernement veut repousser de deux mois sa grande réforme des impôts, au prix de 16,9 milliards de reais",
  "summary": "Le 19 décembre, le gouvernement brésilien a accepté de demander à la Cour suprême de valider un report au 1er mars 2027 des nouveaux impôts sur la consommation, la CBS et l'IBS, prévus pour le 1er janvier. Les entreprises réclamaient plus de temps. Coût estimé : jusqu'à 16,9 milliards de reais de recettes en moins [1][4][7].",
  "points": [
   "L'accord associe le ministère des Finances, l'avocat général de l'État (AGU) et le comité qui gère l'IBS. Il répond aux confédérations patronales de l'agriculture, du commerce, des transports et des services, qui avaient saisi la Cour suprême [1][6][8].",
   "Leur argument : le taux de référence de la CBS, 10,5 %, a été approuvé trop tard en décembre pour adapter à temps les systèmes informatiques des entreprises [4][5].",
   "Les entreprises voulaient au départ six mois de report. La confédération de l'industrie (CNI) visait juin 2027, en citant un sondage où 77 % des dirigeants y étaient favorables [4][5].",
   "Le 18 décembre, la Cour suprême avait pourtant rejeté les demandes de report, par 7 voix contre 3 selon InfoMoney [1]. Tant qu'elle n'a pas validé l'accord, le calendrier du 1er janvier reste en vigueur, et le ministère demande aux entreprises de continuer à se préparer [1][4].",
   "Si l'accord est validé, les anciens impôts (PIS, Cofins, IPI, taxe sur les assurances) restent dus jusqu'au 28 février 2027. L'AGU estime le manque à gagner à 16,9 milliards de reais sur janvier et février [1][6].",
   "Dans une note commune, l'industrie, le commerce, l'agriculture et les transports estiment que ces 60 jours « réduisent les risques » [4][5].",
   "Le dossier tombe en pleine transition : Lula entame un quatrième mandat début janvier, avec comme futur ministre des Finances le banquier Luiz Carlos Trabuco, 75 ans, président du conseil de la banque Bradesco, nommé fin novembre [2][3]."
  ],
  "why": [
   "Ce qu'il faut retenir : le Brésil s'apprête à remplacer plusieurs impôts anciens par de nouveaux impôts sur la consommation, et le démarrage s'annonce chaotique : à quelques jours de l'échéance, la date même reste incertaine [1][7].",
   "Le principe ressemble à la TVA française : au lieu de taxes qui s'empilent, un impôt prélevé à chaque étape de la vente. Mais chaque entreprise doit reprogrammer ses factures et sa comptabilité, ce qui est impossible sans connaître le taux à temps [4][5].",
   "Le report a un prix pour l'État : jusqu'à 16,9 milliards de reais de recettes perdues sur deux mois [1]. Il intervient au moment où arrive Luiz Carlos Trabuco, dont la nomination a été bien accueillie par les marchés [3].",
   "Tout dépend désormais de la Cour suprême, qui avait refusé le report quelques heures plus tôt [1]."
  ],
  "forMe": "Si ton entreprise vend au Brésil ou y achète, les factures de tes partenaires brésiliens vont changer de forme en 2027, avec de nouveaux impôts à appliquer. Un démarrage désordonné peut retarder des paiements ou des livraisons. Pour un épargnant, la stabilité budgétaire du Brésil compte aussi pour les fonds investis dans les pays émergents.",
  "figures": [
   {
    "value": "16,9 Md de reais",
    "label": "de recettes en moins sur janvier-février 2027, selon l'AGU",
    "src": 1
   },
   {
    "value": "10,5 %",
    "label": "taux de référence de la nouvelle CBS, approuvé en décembre",
    "src": 5
   },
   {
    "value": "77 %",
    "label": "des dirigeants favorables à un report, selon un sondage cité par l'industrie",
    "src": 5
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "Avant le 1er janvier 2027",
    "what": "La Cour suprême doit dire si elle valide l'accord de report au 1er mars [1]."
   }
  ],
  "sources": [
   {
    "short": "InfoMoney",
    "name": "InfoMoney, « Adiamento da reforma tributária: veja o que muda para as empresas » (décembre 2026)",
    "url": "https://www.infomoney.com.br/business/adiamento-da-reforma-tributaria-veja-o-que-muda-para-as-empresas/"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Lula Set to Name Bradesco Chairman Trabuco as Brazil Finance Minister » (26 novembre 2026)",
    "url": "https://www.bloomberg.com/news/articles/2026-11-26/lula-set-to-announce-bradesco-s-trabuco-as-finance-minister"
   },
   {
    "short": "ABC News (AP)",
    "name": "ABC News (AP), « Lula's choice of Bradesco banker as Brazil's finance minister lifts markets » (novembre 2026)",
    "url": "https://abcnews.com/International/wireStory/lulas-choice-bradesco-banker-brazils-finance-minister-lifts-138482032"
   },
   {
    "short": "BNamericas",
    "name": "BNamericas, « Amid pressure from the private sector, Brazilian government proposes postponing the start of the tax reform » (décembre 2026)",
    "url": "https://www.bnamericas.com/en/news/amid-pressure-from-the-private-sector-brazilian-government-proposes-postponing-the-start-of-the-tax-reform"
   },
   {
    "short": "Rio Times",
    "name": "Rio Times, « Brazil Seeks Two-Month Delay to Tax Reform » (décembre 2026)",
    "url": "https://www.riotimesonline.com/brazil-seeks-two-month-delay-tax-reform-start-march-2027/"
   },
   {
    "short": "Fenacon",
    "name": "Fenacon, « Governo propõe adiar início da CBS e do IBS para março de 2027 » (décembre 2026)",
    "url": "https://fenacon.org.br/noticias/governo-propoe-adiar-inicio-da-cbs-e-do-ibs-para-marco-de-2027"
   },
   {
    "short": "Brasil de Fato",
    "name": "Brasil de Fato, « Governo federal propõe adiar início da reforma tributária após pressão de setores econômicos » (20 décembre 2026)",
    "url": "https://www.brasildefato.com.br/2026/12/20/governo-federal-propoe-adiar-inicio-da-reforma-tributaria-apos-pressao-de-setores-economicos/"
   },
   {
    "short": "O Antagonista",
    "name": "O Antagonista, « Acordo para adiar reforma tributária chega ao STF » (décembre 2026)",
    "url": "https://oantagonista.com.br/brasil/acordo-para-adiar-reforma-tributaria-chega-ao-stf/"
   }
  ]
 },
 {
  "id": "2026-12-21-equateur-san-vicente-crues-el-nino",
  "date": "2026-12-21",
  "region": "Amériques",
  "theme": "mix",
  "zones": [
   "Amérique latine"
  ],
  "geo": [
   {
    "name": "San Vicente, Équateur",
    "label": "Équateur",
    "coords": [
     -80.411,
     -0.603
    ]
   }
  ],
  "title": "Équateur : une coulée de boue liée à El Niño fait 19 morts dans la ville côtière de San Vicente",
  "summary": "À San Vicente, sur la côte Pacifique de l'Équateur, une coulée de boue provoquée par des pluies torrentielles a fait 19 morts, selon le bilan relevé le 20 décembre après la découverte de 10 nouveaux corps. Le pays est en état d'urgence depuis le 13 décembre face aux pluies liées au phénomène climatique El Niño [1][2][5].",
  "points": [
   "Les pluies du vendredi 18 décembre ont provoqué une seconde coulée de boue et d'eau, un « aluvión », sur San Vicente, dans la province de Manabí [1][5].",
   "Le bilan est passé de 9 à 19 morts dimanche 20 décembre, et les autorités préviennent qu'il pourrait encore s'alourdir. Une personne reste portée disparue à San Vicente, selon l'agence nationale des risques [1][2][3][4][5].",
   "La veille, le bilan officiel provisoire était de 12 morts dans la province : 9 à San Vicente et 3 à Manta [6][7].",
   "San Vicente compte au moins 27 morts en trois catastrophes depuis fin novembre [1]. Le 5 décembre, une première coulée y avait fait 6 morts et 48 blessés, selon le service de gestion des risques [6].",
   "Au niveau national, les bilans divergent depuis l'alerte rouge El Niño du 29 août : 75 morts selon le rapport officiel du service de gestion des risques arrêté au 19 décembre, 85 selon une dépêche d'Al Jazeera [6][1].",
   "L'état d'urgence national de 90 jours, en vigueur depuis le 13 décembre, couvre les 24 provinces. L'Union européenne a promis environ 1,3 million de dollars d'aide ; la Chine, Israël et l'Allemagne aident aussi, selon le ministère équatorien des Affaires étrangères [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : El Niño frappe l'Équateur depuis la fin de l'été, et San Vicente, touchée trois fois en un mois, est la ville la plus meurtrie de ces dernières semaines [1][2].",
   "El Niño est un réchauffement périodique des eaux du Pacifique qui apporte des pluies très fortes sur la côte équatorienne. Sur des sols déjà gorgés d'eau, une nouvelle averse peut suffire à déclencher une coulée de boue qui emporte maisons et routes. C'est ce qui s'est répété à San Vicente [5][8].",
   "L'économie locale est exposée : San Vicente, environ 25 000 habitants, vit de l'élevage de crevettes, du tourisme et de l'agriculture, trois activités sensibles aux inondations [9].",
   "À l'échelle du pays, l'état d'urgence permet de mobiliser plus vite les moyens publics, alors que les 24 provinces sont touchées et que l'aide internationale commence à arriver [1]."
  ],
  "forMe": "Les crevettes d'élevage équatoriennes sont vendues jusqu'en Europe : si les inondations perturbent les élevages de la côte, l'offre peut en pâtir. Et si tu prévois un voyage sur la côte équatorienne, vérifie les alertes : l'état d'urgence de 90 jours court jusqu'à la mi-mars.",
  "figures": [
   {
    "value": "19",
    "label": "morts à San Vicente après la coulée de boue du 18 décembre",
    "src": 1
   },
   {
    "value": "27",
    "label": "morts à San Vicente en trois catastrophes depuis fin novembre",
    "src": 1
   },
   {
    "value": "90 jours",
    "label": "d'état d'urgence national, en vigueur depuis le 13 décembre",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Death toll rises to 19 in Ecuador floods linked to El Nino » (21 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/21/death-toll-rises-to-19-in-ecuador-floods-linked-to-el-nino"
   },
   {
    "short": "France 24 (AFP)",
    "name": "France 24 (AFP), « Ecuador's El Niño-related flood death toll more than doubles to 19 » (21 décembre 2026)",
    "url": "https://www.france24.com/en/americas/20261221-ecuador-el-ni%C3%B1o-related-flood-death-toll-more-than-doubles-to-19"
   },
   {
    "short": "AP (Yahoo)",
    "name": "Yahoo News Canada (AP), « Death toll in coastal town in western Ecuador rises » (décembre 2026)",
    "url": "https://ca.news.yahoo.com/death-toll-coastal-town-western-053137508.html"
   },
   {
    "short": "CGTN",
    "name": "CGTN, « Death toll from Ecuador's flooding, mudslides rises to 19 » (21 décembre 2026)",
    "url": "https://news.cgtn.com/news/2026-12-21/Death-toll-from-Ecuador-s-flooding-mudslides-rises-to-19-1T3jfZpUzgA/p.html"
   },
   {
    "short": "El Comercio",
    "name": "El Comercio, « Aumenta a 19 la cifra de fallecidos tras segundo aluvión en San Vicente, Manabí » (20 décembre 2026)",
    "url": "https://www.elcomercio.com/actualidad/ecuador/san-vicente-aumenta-19-fallecidos-aluvion-manabi/"
   },
   {
    "short": "El Comercio",
    "name": "El Comercio, « Recientes lluvias en San Vicente y Manta dejan 12 fallecidos » (décembre 2026)",
    "url": "https://www.elcomercio.com/actualidad/ecuador/lluvias-nino-saldo-fallecidos-manabi/"
   },
   {
    "short": "Infobae",
    "name": "Infobae, « Ascendieron a 12 los muertos por las fuertes lluvias de El Niño en la costa de Ecuador » (19 décembre 2026)",
    "url": "https://www.infobae.com/america/america-latina/2026/12/19/ascendieron-a-12-los-muertos-por-las-fuertes-lluvias-de-el-nino-en-la-costa-de-ecuador/"
   },
   {
    "short": "Primicias",
    "name": "Primicias, « El Niño golpea a San Vicente: 19 muertos » (décembre 2026)",
    "url": "https://www.primicias.ec/sociedad/fenomeno-elnino-lluvias-inundaciones-manabi-santa-elena-guayas-139860/"
   },
   {
    "short": "Wikipédia",
    "name": "Wikipédia, « San Vicente, Ecuador » (consulté en décembre 2026)",
    "url": "https://en.wikipedia.org/wiki/San_Vicente,_Ecuador"
   }
  ]
 },
 {
  "id": "2026-12-21-nexans-xignux-entre-au-capital",
  "date": "2026-12-21",
  "region": "Europe",
  "theme": "fin",
  "zones": [
   "Europe",
   "Amérique latine"
  ],
  "geo": [
   {
    "name": "Paris, France",
    "label": "France",
    "coords": [
     2.3522,
     48.8566
    ]
   },
   {
    "name": "Monterrey, Mexique",
    "label": "Mexique",
    "coords": [
     -100.3161,
     25.6866
    ]
   }
  ],
  "title": "Nexans : le vendeur mexicain de Viakable réinvestit 350 millions d'euros, l'appel aux actionnaires tombe à 1,5 milliard",
  "summary": "Vendredi 18 décembre, le câblier français Nexans a revu le financement du rachat du mexicain Viakable. Xignux, la maison mère du vendeur, met environ 350 millions d'euros pour près de 5,5 % du capital. L'augmentation de capital demandée aux actionnaires passe d'environ 2,1 à 1,5 milliard d'euros [1][2][6].",
  "points": [
   "Le point de départ : le 9 décembre, Nexans annonce le rachat de Viakable pour 4,1 milliards d'euros, soit environ 11 fois son résultat d'exploitation avant amortissements (Ebitda) attendu pour 2026. L'action chute de 20,61 %, de 124,20 € à 98,60 €, sa pire séance depuis au moins 2016 [3][4][5].",
   "Qui met l'argent : Xignux apporte environ 350 millions d'euros. 265 millions passent par une augmentation de capital qui lui est réservée, environ 85 millions par l'augmentation de capital ouverte à tous les actionnaires [1][2].",
   "À quel prix : la référence est la clôture du 17 décembre, 102,3 € par action [1]. C'est environ 18 % de moins que le cours d'avant l'annonce du rachat (calcul Geonomix à partir de [3]).",
   "Ce qu'il obtient : un siège d'administrateur, proposé à l'assemblée générale de mai 2027. En échange, il s'interdit de vendre ces titres pendant 12 mois et de dépasser 7 % du capital pendant 18 mois [1][2].",
   "Le reste du montage : environ 650 millions d'euros de titres « hybrides », que les agences S&P et Fitch comptent pour moitié comme fonds propres, pour moitié comme dette. Les obligations classiques passent de 2,0 à 1,7 milliard d'euros [1][2].",
   "Bpifrance, la banque publique qui détient 5,2 % de Nexans, réaffirme son soutien [1].",
   "L'action a pris environ 2,5 % vendredi [8], après +2,44 % à 104,70 € vers 10 h [7]. Ce rebond ne rattrape qu'une petite partie de la chute du 9 décembre [9]."
  ],
  "why": [
   "Ce qu'il faut retenir : Nexans demande moins d'argent à ses actionnaires parce qu'une partie vient du vendeur lui-même. Xignux encaisse le prix de Viakable et en réinjecte une partie dans l'acheteur [1][6].",
   "Pour Nexans, c'est 600 millions d'euros de moins à lever auprès du marché. Pour Xignux, c'est un pied dans le groupe qui absorbe son ancienne filiale, avec un administrateur pour suivre l'intégration [1][2].",
   "Le perdant relatif est l'actionnaire actuel. Même s'il souscrit à toute l'augmentation de capital ouverte, sa part du groupe baisse d'environ 5,5 %, une dilution que le premier plan ne prévoyait pas [10]. Selon AllInvest Securities, l'effort demandé reste toutefois allégé [9]."
  ],
  "forMe": "Si tu as des actions Nexans, par exemple dans un PEA, tu recevras des « droits préférentiels » : ils te permettent d'acheter des actions nouvelles ou de les revendre. Mais avec l'entrée de Xignux, ta part du groupe baissera un peu même si tu souscris [10]. Le vote décisif a lieu le 28 janvier [2].",
  "figures": [
   {
    "value": "350 M€",
    "label": "investis par le mexicain Xignux pour environ 5,5 % de Nexans",
    "src": 2
   },
   {
    "value": "1,5 Md€",
    "label": "l'augmentation de capital avec droits, contre 2,1 milliards prévus au départ",
    "src": 1
   },
   {
    "value": "-20,61 %",
    "label": "la chute de l'action le 9 décembre, jour de l'annonce du rachat",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "28 janvier 2027",
    "what": "Assemblée générale de Nexans sur l'augmentation de capital réservée à Xignux, qui doit réunir les deux tiers des voix [2][10]."
   },
   {
    "when": "Mai 2027",
    "what": "Proposition d'un administrateur désigné par Xignux à l'assemblée générale [1]."
   },
   {
    "when": "2e trimestre 2027",
    "what": "Finalisation prévue du rachat de Viakable [3]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : pourquoi une augmentation de capital fait baisser l'action",
    "text": "Une augmentation de capital crée des actions nouvelles. Le bénéfice futur de l'entreprise se partage alors entre plus d'actions : chaque titre en représente une part plus petite. C'est la dilution, et c'est pour cela que l'action Nexans a perdu 20,61 % le jour de l'annonce d'un appel de 2,1 milliards d'euros [3]. Les « droits préférentiels » protègent les actionnaires : ils peuvent acheter des actions nouvelles en priorité pour garder leur part. Mais une augmentation réservée à un nouvel investisseur, comme Xignux, ne passe pas par ces droits : la part des anciens actionnaires baisse alors d'environ 5,5 % même s'ils souscrivent [10]. Les titres hybrides, à mi-chemin entre dette et fonds propres, réduisent le besoin d'actions nouvelles [2]."
   }
  },
  "past": {
   "title": "Les précédents dans les câbles",
   "items": [
    {
     "when": "Avril 2024",
     "what": "L'italien Prysmian, concurrent de Nexans, rachète l'américain Encore Wire pour environ 4,2 milliards de dollars, payés avec de la trésorerie et 3,4 milliards d'euros de dette, sans augmentation de capital [12][13].",
     "lesson": "L'action Prysmian avait gagné jusqu'à 7,2 % : quand l'acheteur ne demande pas d'argent à ses actionnaires, il n'y a pas de dilution [13]."
    },
    {
     "when": "2013",
     "what": "Nexans lance une augmentation de capital de 284 millions d'euros pour régler ses difficultés en Amérique [14].",
     "lesson": "Un appel au marché pour un projet en Amérique avait déjà pesé sur le titre : les investisseurs jugent d'abord le prix payé par les actionnaires [14]."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Nexans",
     "ticker": "NEX.PA",
     "move": "+2,5 %",
     "why": "Environ +2,5 % vendredi 18 décembre après l'allègement de l'augmentation de capital [8], après -20,61 % le 9 décembre [3]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : le prix payé pour Viakable, environ 11 fois son Ebitda [3], et la part du financement qui retombe sur les actionnaires actuels, ramenée à 1,5 milliard d'euros [1].",
   "graph": [
    {
     "sym": "NEX.PA",
     "name": "Nexans, à Paris",
     "bench": "^FCHI",
     "at": "2026-12-18"
    }
   ],
   "valo": [
    {
     "value": "≈ 11 fois",
     "label": "l'Ebitda 2026 attendu de Viakable : le prix du rachat [3]"
    },
    {
     "value": "102,3 €",
     "label": "le prix de référence de l'entrée de Xignux, clôture du 17 décembre [1]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Deutsche Bank",
      "stance": "achat",
      "rating": "Achat",
      "what": "reste à l'achat le 11 décembre, malgré la chute de l'action après l'annonce [11]."
     },
     {
      "who": "AllInvest Securities",
      "stance": "neutre",
      "what": "juge que l'effort demandé aux actionnaires est allégé par le nouveau montage [9]."
     },
     {
      "who": "Les vendeurs du 9 décembre",
      "role": "le marché",
      "stance": "vente",
      "what": "ont fait perdre 20,61 % à l'action le jour de l'annonce, sa pire séance depuis au moins 2016 [3][5]."
     }
    ],
    "lecture": "Le nouveau montage réduit l'appel aux actionnaires mais ajoute une dilution réservée à Xignux. Le rebond de vendredi reste faible face à la chute du 9 décembre [9] : le marché attend de voir l'intégration de Viakable."
   },
   "risques": [
    "L'augmentation de capital réservée doit obtenir les deux tiers des voix le 28 janvier [2][10].",
    "Même en souscrivant, les actionnaires actuels voient leur part baisser d'environ 5,5 % [10].",
    "Nexans reste endetté pour ce rachat : 1,7 milliard d'euros d'obligations et 650 millions d'hybrides [1][2]. Toute déception sur Viakable pèserait plus lourd (lecture Geonomix)."
   ]
  },
  "sources": [
   {
    "short": "Nexans",
    "name": "Nexans, « Nexans announces revised financing structure for the Viakable acquisition » (18 décembre 2026)",
    "url": "https://www.nexans.com/app/uploads/2026/12/2026-12-18-pr-nexans-revises-financing-structure-of-viakable-acquisition.pdf"
   },
   {
    "short": "GlobeNewswire (Nexans)",
    "name": "GlobeNewswire (communiqué Nexans), « Nexans annonce une structure de financement révisée pour l'acquisition de Viakable, Xignux deviendra actionnaire de Nexans » (18 décembre 2026)",
    "url": "https://www.globenewswire.com/news-release/2026/12/18/3424178/0/fr/nexans-annonce-une-structure-de-financement-r%C3%A9vis%C3%A9e-pour-l-acquisition-de-viakable-xignux-deviendra-actionnaire-de-nexans.html"
   },
   {
    "short": "ABC Bourse",
    "name": "ABC Bourse, « Nexans s'offre Viakable pour 4,1 milliards d'euros, mais la Bourse sanctionne le groupe » (9 décembre 2026)",
    "url": "https://www.abcbourse.com/marches/nexans-s-offre-viakable-pour-4-1-milliards-d-euros-mais-la-bourse-sanctionne-le_707331"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Nexans shares slump 20% on $4.4 billion deal for cable maker Viakable » (9 décembre 2026)",
    "url": "https://in.investing.com/news/stock-market-news/nexans-shares-slump-20-on-44-billion-deal-for-cable-maker-viakable-5747924"
   },
   {
    "short": "Zonebourse",
    "name": "Zonebourse, « Nexans plonge en Bourse après l'annonce d'une acquisition à 4,4 milliards de dollars et d'une augmentation de capital » (9 décembre 2026)",
    "url": "https://www.zonebourse.com/actualite-bourse/nexans-plonge-en-bourse-apres-l-annonce-d-une-acquisition-a-4-4-milliards-de-dollars-et-d-une-augmen-ce7850dad18cf226"
   },
   {
    "short": "Boursorama",
    "name": "Boursorama, « Rachat de Viakable : le câblier Nexans accueille le mexicain Xignux dans son capital » (18 décembre 2026)",
    "url": "https://www.boursorama.com/bourse/actualites/rachat-de-viakable-le-cablier-nexans-accueille-le-mexicain-xignux-dans-son-capital-a3f3f42cb5d14be947ee1bd942c8aa77"
   },
   {
    "short": "TradingView",
    "name": "TradingView, « Key facts: Nexans cuts planned rights issue to €1.5 billion; shares rise 2.44% » (18 décembre 2026)",
    "url": "https://tradingview.com/news/tradingview:f4d8144cd1c8a:0-key-facts-nexans-cuts-planned-rights-issue-to-1-5-billion-shares-rise-2-44"
   },
   {
    "short": "Idéal Investisseur",
    "name": "Idéal Investisseur, « L'action Nexans gagne 2,5 % le jour où le groupe ramène à 1,5 Md€ son appel au marché » (décembre 2026)",
    "url": "https://www.ideal-investisseur.fr/actions-b/laction-nexans-gagne-25-le-jour-ou-le-groupe-ramene-a-15-md-son-appel-au-marche/32042.html"
   },
   {
    "short": "ABC Bourse",
    "name": "ABC Bourse, « Nexans rebondit en Bourse après l'allègement de son augmentation de capital » (18 décembre 2026)",
    "url": "https://www.abcbourse.com/marches/nexans-rebondit-en-bourse-apres-l-allegement-de-son-augmentation-de-capital_707884"
   },
   {
    "short": "Upside24",
    "name": "Upside24, « Nexans ne demande plus que 1,5Md€ à ses actionnaires pour racheter Viakable » (décembre 2026)",
    "url": "https://www.upside24.com/articles/nexans-reduit-augmentation-capital-xignux-actionnaire"
   },
   {
    "short": "Boursorama",
    "name": "Boursorama, « Malgré la décharge, Deutsche Bank à l'achat de Nexans » (11 décembre 2026)",
    "url": "https://www.boursorama.com/bourse/actualites/malgre-la-decharge-deutsche-bank-a-l-achat-de-nexans-f28f703d31ccb099bcda32eed3486b8f"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Italy's Prysmian to acquire Encore Wire for $290 a share » (15 avril 2024)",
    "url": "https://www.bloomberg.com/news/articles/2024-04-15/italy-s-prysmian-to-acquire-encore-wire-for-290-a-share"
   },
   {
    "short": "RTTNews",
    "name": "RTTNews, « Encore Wire spikes on agreement to be acquired by Prysmian in 4.2 bln deal » (avril 2024)",
    "url": "https://www.rttnews.com/3438945/encore-wire-spikes-on-agreement-to-be-acquired-by-prysmian-in-4-2-bln-deal.aspx"
   },
   {
    "short": "GlobalCapital",
    "name": "GlobalCapital, « Nexans launches €284m cap hike to solve American troubles » (2013)",
    "url": "https://www.globalcapital.com/article/jbx9qf4v40yf/nexans-launches-284m-cap-hike-to-solve-american-troubles"
   }
  ]
 },
 {
  "id": "2026-12-21-wall-street-quadruple-sorciere-asie-suit",
  "date": "2026-12-21",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord",
   "Asie",
   "Europe"
  ],
  "geo": [
   {
    "name": "New York, États-Unis",
    "label": "États-Unis",
    "coords": [
     -74.006,
     40.7128
    ]
   },
   {
    "name": "Tokyo, Japon",
    "label": "Japon",
    "coords": [
     139.6917,
     35.6895
    ]
   }
  ],
  "title": "Wall Street signe sa meilleure série de trois jours depuis avril 2025, l'Asie suit ce lundi",
  "summary": "Vendredi 18 décembre, le Nasdaq a gagné 1,92 % et le S&P 500 1,46 %, au troisième jour de hausse d'affilée, malgré l'échéance record d'environ 7 600 milliards de dollars d'options. Lundi 21 décembre, Tokyo et Séoul ont suivi, et Paris montait légèrement [1][3][10][11].",
  "points": [
   "Jeudi 17 décembre, le Nasdaq a bondi de 4,1 %, à 24 420,18 points, et le S&P 500 de 3,2 %. Le Dow Jones a pris 1 057 points (+2,2 %). Nvidia a été le principal moteur, selon AP [2].",
   "Vendredi, le Dow Jones a fini à 49 574,63 points (+1,23 %), le S&P 500 à 7 301,33 (+1,46 %) et le Nasdaq à 24 888,18 (+1,92 %) [10][11]. Le S&P 500 aligne trois hausses d'au moins 1 %, une première depuis avril 2025 [9][12].",
   "Ce vendredi était un jour de « quadruple sorcière », avec environ 7 600 milliards de dollars de contrats arrivant à échéance [10][14]. Selon Citigroup, c'est la plus grosse échéance jamais vue [10].",
   "Les fonds indiciels ont aussi dû s'ajuster avant les changements d'indices de lundi, dont l'entrée d'Anthropic dans le Nasdaq-100 [4].",
   "Seule ombre : Micron a pesé sur les valeurs des puces vendredi [3]. Sur la semaine, l'indice des semi-conducteurs SOX a tout de même gagné 11,20 %, selon Deutsche Bank [13].",
   "Lundi, le Nikkei japonais a pris environ 1,6 %, à 61 438,76 points, et le Kospi sud-coréen environ 2,7 %, à 5 290,34. Hong Kong a gagné environ 0,9 % [1][12].",
   "À Paris, le CAC 40 avait fini vendredi à 8 154,31 points (+0,99 %) [5]. Lundi, il a ouvert en légère hausse [6] et gagnait environ 0,5 % vers la mi-séance, à 8 196,98 [7]."
  ],
  "why": [
   "Ce qu'il faut retenir : en trois jours, Wall Street a enchaîné des hausses rares, tirées par les valeurs technologiques et l'optimisme sur l'intelligence artificielle [2][13]. Le mouvement s'est propagé à l'Asie dès lundi matin [1].",
   "La quadruple sorcière aurait pu provoquer des secousses : ce jour-là, des milliers de milliards de dollars de contrats doivent être soldés ou renouvelés. Le marché l'a traversée en hausse [10].",
   "En Asie, les plus fortes hausses viennent de Séoul et de Taïwan, environ +2,7 % et +2,8 % [1][12]. Ces places comptent de grands fabricants de puces, le secteur qui a porté Wall Street (lecture Geonomix). L'Europe suit plus prudemment, dans une semaine raccourcie par Noël [7][8]."
  ],
  "forMe": "Si tu as un fonds indiciel (ETF) sur les marchés américains ou mondiaux dans ton PEA ou ton assurance-vie, tu as sans doute vu sa valeur monter cette semaine. Attention au calendrier : la Bourse de Paris fermera jeudi 24 décembre en début d'après-midi et ne rouvrira que le lundi 28 [7][8].",
  "figures": [
   {
    "value": "+4,1 %",
    "label": "la hausse du Nasdaq jeudi 17 décembre",
    "src": 2
   },
   {
    "value": "7 600 Md$",
    "label": "de contrats d'options arrivés à échéance vendredi, lors de la quadruple sorcière",
    "src": 10
   },
   {
    "value": "+2,7 %",
    "label": "la hausse du Kospi sud-coréen lundi 21 décembre",
    "src": 1
   }
  ],
  "dossiers": [
   "semi-conducteurs"
  ],
  "culture": [],
  "next": [
   {
    "when": "Mercredi 23 décembre 2026",
    "what": "Publication de l'inflation américaine [15]."
   },
   {
    "when": "Jeudi 24 décembre 2026",
    "what": "Fermeture anticipée de la Bourse de Paris en début d'après-midi, réouverture le 28 [7][8]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : la « quadruple sorcière »",
    "text": "Quatre fois par an, le troisième vendredi de mars, juin, septembre et décembre, quatre types de contrats arrivent à échéance en même temps : les options et les contrats à terme sur les indices, et les options et les contrats à terme sur les actions. Ces contrats sont des paris ou des assurances sur le prix futur. À l'échéance, les gestionnaires doivent les solder ou les renouveler, ce qui gonfle les volumes et peut amplifier les mouvements. Vendredi, environ 7 600 milliards de dollars de contrats étaient concernés [10][14]. En décembre, l'échéance coïncide en plus avec les changements d'indices, qui obligent les fonds indiciels à acheter ou vendre en fin de séance [4]."
   }
  },
  "past": {
   "title": "Les précédents",
   "items": [
    {
     "when": "Novembre 2022",
     "what": "Après une inflation américaine plus faible que prévu, le Nasdaq bondit de 7,35 % et le Dow Jones de 1 201 points, sa meilleure séance depuis mars 2020 [16].",
     "lesson": "Les plus fortes hausses arrivent souvent quand le marché sort d'une période de peur [16]."
    },
    {
     "when": "18 décembre 2020",
     "what": "L'entrée de Tesla dans le S&P 500 tombe un jour de quadruple sorcière : près de 60 milliards de dollars de titres Tesla s'échangent, surtout dans les dernières secondes de la séance [17][18].",
     "lesson": "Quand échéances et changements d'indices coïncident, les volumes explosent en fin de séance [17][18]."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "S&P 500",
     "ticker": "^GSPC",
     "move": "+1,46 %",
     "why": "Troisième hausse d'au moins 1 % d'affilée vendredi, une première depuis avril 2025 [9][11]."
    },
    {
     "name": "Nasdaq",
     "ticker": "^IXIC",
     "move": "+1,92 %",
     "why": "+1,92 % vendredi, après +4,1 % jeudi, tiré par la technologie [2][11]."
    },
    {
     "name": "Nikkei",
     "ticker": "^N225",
     "move": "+1,6 %",
     "why": "Environ +1,6 % lundi à Tokyo, dans le sillage de Wall Street [1]."
    },
    {
     "name": "CAC 40",
     "ticker": "^FCHI",
     "move": "+0,99 %",
     "why": "+0,99 % vendredi, puis une légère hausse lundi matin [5][6]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : si la hausse tient après la quadruple sorcière et les changements d'indices, qui ont gonflé les volumes vendredi [10][4]. Le prochain test est l'inflation américaine, mercredi [15].",
   "graph": [
    {
     "sym": "^GSPC",
     "name": "S&P 500",
     "bench": "^IXIC",
     "at": "2026-12-18"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Deutsche Bank",
      "stance": "neutre",
      "what": "parle d'une reprise large portée par l'optimisme sur l'intelligence artificielle, avec un SOX en hausse de 11,20 % sur la semaine [13]."
     },
     {
      "who": "Citigroup",
      "stance": "neutre",
      "what": "voit dans l'échéance de vendredi la plus grosse jamais enregistrée [10]."
     }
    ],
    "lecture": "La hausse est large et passe à l'Asie, mais elle repose beaucoup sur la technologie. Une partie des volumes de vendredi tient aussi à des facteurs ponctuels : échéances et changements d'indices."
   },
   "risques": [
    "L'inflation américaine, publiée mercredi, peut changer le scénario sur les taux [15].",
    "Micron a montré vendredi que même de bons résultats peuvent décevoir dans les puces [3].",
    "Une semaine raccourcie par Noël, avec moins d'échanges, peut amplifier les mouvements (lecture Geonomix)."
   ]
  },
  "sources": [
   {
    "short": "France 24 (AFP)",
    "name": "France 24 (AFP), « Asian stocks start week on front foot to extend rebound » (21 décembre 2026)",
    "url": "https://france24.com/en/live-news/20261221-asian-stocks-start-week-on-front-foot-to-extend-rebound"
   },
   {
    "short": "La Nación (AP)",
    "name": "La Nación (AP), « How major US stock indexes fared Thursday 12/17/2026 » (17 décembre 2026)",
    "url": "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-thursday-12172026-nid17122026/"
   },
   {
    "short": "Investing.com (Reuters)",
    "name": "Investing.com (Reuters), « Stocks close higher for third day but Micron weighs on chip rally » (18 décembre 2026)",
    "url": "https://investing.com/news/stock-market-news/equities-climb-in-broad-rally-but-micron-warning-weighs-on-semis-5095535"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Anthropic is set to join the Nasdaq-100. The shares should be in demand » (18 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/18/anthropic-is-set-to-join-the-nasdaq-100-the-shares-should-be-in-demand-next-week.html"
   },
   {
    "short": "Boursorama",
    "name": "Boursorama, « La Bourse de Paris attendue à plat à l'ouverture » (21 décembre 2026)",
    "url": "https://www.boursorama.com/bourse/actualites/la-bourse-de-paris-attendue-a-plat-a-l-ouverture-6e7a8cf5c6c5258ba9b6c3be8e730cec"
   },
   {
    "short": "ABC Bourse",
    "name": "ABC Bourse, « CAC 40 : La Bourse de Paris ouvre en légère hausse dans le sillage de Wall Street » (21 décembre 2026)",
    "url": "https://www.abcbourse.com/marches/cac-40-la-bourse-de-paris-ouvre-en-legere-hausse-dans-le-sillage-de-wall-street_707953"
   },
   {
    "short": "BFM Bourse",
    "name": "BFM Bourse / Tradingsat, « À l'aube d'une semaine qui sera écourtée par les célébrations de Noël, le CAC 40 grappille du terrain » (21 décembre 2026)",
    "url": "https://www.tradingsat.com/actualites/marches-financiers/a-l-aube-d-une-semaine-qui-sera-ecourtee-par-les-celebrations-de-noel-le-cac-40-grappille-du-terrain-1176047.html"
   },
   {
    "short": "ABC Bourse",
    "name": "ABC Bourse, « CAC 40 : La Bourse de Paris est attendue proche de l'équilibre à l'approche de Noël » (21 décembre 2026)",
    "url": "https://www.abcbourse.com/marches/cac-40-la-bourse-de-paris-est-attendue-proche-de-l-equilibre-a-l-approche-de-no_707947"
   },
   {
    "short": "TheStreet Pro",
    "name": "TheStreet Pro, « The S&P 500 Notches Its First Three Straight 1% Gains Since April 2025 as All 11 Sectors Rise Again » (décembre 2026)",
    "url": "https://pro.thestreet.com/market-commentary/the-sp-500-notches-its-first-three-straight-1-gains-since-april-2025-as-all-11-sectors-rise-again"
   },
   {
    "short": "NewsQuawk",
    "name": "NewsQuawk, « Stocks chop but ultimately move higher while dollar gains into closing bell on quad-witching » (18 décembre 2026)",
    "url": "https://www.newsquawk.com/headlines/market-update-stocks-chop-but-uiltimately-move-higher-while-dollar-gains-into-closing-bell-on-quad-witching"
   },
   {
    "short": "Easybourse",
    "name": "Easybourse, « Wall Street termine en hausse pour troisième séance consécutive » (18 décembre 2026)",
    "url": "https://www.easybourse.com/marches/point-tendance/68771/wall-street-termine-en-hausse-pour-troisieme-seance-consecutive.html"
   },
   {
    "short": "PrimeNewzNow",
    "name": "PrimeNewzNow, « Asian markets rise as US stocks post best 3-day run since April 2025 » (21 décembre 2026)",
    "url": "https://primenewznow.com/article/asian-markets-rise-as-us-stocks-post-best-3-day-run-since-april-2025/"
   },
   {
    "short": "FXStreet",
    "name": "FXStreet, « Equities: AI optimism drives broad recovery - Deutsche Bank » (21 décembre 2026)",
    "url": "https://fxstreet.com/news/equities-ai-optimism-drives-broad-recovery-deutsche-bank-202612210729"
   },
   {
    "short": "Coinpaper",
    "name": "Coinpaper, « Stock Market Today: S&P 500 and Nasdaq Rise Ahead of $7.6 Trillion Triple Witching » (décembre 2026)",
    "url": "https://coinpaper.com/40733/stock-market-today-s-and-p-500-and-nasdaq-rise-ahead-of-7-6-trillion-triple-witching"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Bitcoin falls below $46,000 as ETF outflows, security fears weigh » (21 décembre 2026)",
    "url": "https://finance.yahoo.com/markets/crypto/articles/bitcoin-falls-below-46-000-044044620.html"
   },
   {
    "short": "NBC News",
    "name": "NBC News, « Dow soars nearly 1,200 points, S&P 500 jumps 5% in biggest rally in two years » (novembre 2022)",
    "url": "https://www.nbcnews.com/business/markets/dow-soars-nearly-1200-points-sp-500-jumps-5-biggest-rally-two-years-li-rcna56670"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Tesla's S&P 500 entry puts $70 billion of passive trades in play » (1er décembre 2020)",
    "url": "https://www.bloomberg.com/news/articles/2020-12-01/tesla-s-s-p-500-entry-puts-70-billion-of-passive-trades-in-play"
   },
   {
    "short": "Fortune",
    "name": "Fortune, « Tesla shares trading on S&P 500 index » (21 décembre 2020)",
    "url": "https://fortune.com/2020/12/21/tesla-shares-trading-on-sp-500-index"
   }
  ]
 },
 {
  "id": "2026-12-21-micron-chute-malgre-trimestre-record",
  "date": "2026-12-21",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Boise, États-Unis",
    "label": "États-Unis",
    "coords": [
     -116.2023,
     43.615
    ]
   }
  ],
  "title": "Micron perd 6,2 % en Bourse au lendemain du meilleur trimestre de son histoire",
  "summary": "Vendredi 18 décembre, l'action du fabricant américain de puces mémoire Micron, basé à Boise (Idaho), a chuté de 6,22 % à 806,37 $. La veille, il avait publié un chiffre d'affaires trimestriel record de 63,61 milliards de dollars, multiplié par plus de quatre en un an [3][4][6][7].",
  "points": [
   "Le trimestre, clos le 3 décembre, affiche 63,61 milliards de dollars de ventes, contre 54,23 milliards le trimestre précédent et 13,64 milliards un an plus tôt : +17 % sur trois mois, +366 % sur un an [3][4].",
   "Le bénéfice par action atteint 41,19 $ selon les normes comptables américaines [4]. Micron augmente aussi de 36 milliards de dollars son enveloppe de rachat d'actions [3].",
   "Pour le trimestre suivant, Micron prévoit 68 milliards de dollars, à 1,5 milliard près, au-dessus des attentes [2][3]. Mais la croissance sur trois mois ralentirait d'environ 17 % à environ 7 % [3].",
   "Le directeur général, Sanjay Mehrotra, cite les contrôles américains sur les exportations, une demande chinoise faible, des règles plus strictes pour les centres de données et une consommation molle [1][2]. Les ventes de smartphones reculent plus que prévu [2].",
   "L'action est tombée jusqu'à 767,60 $ vers 10 h 20, avant de finir à 806,37 $ [6][8]. Avant ces résultats, elle avait pris plus de 200 % depuis janvier [2].",
   "Le reste du secteur a tenu : l'indice des semi-conducteurs SOX a fini en hausse de 0,14 % [7], et Wall Street a monté pour la troisième séance d'affilée [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : c'est un cas typique de « sell the news », « vendre la nouvelle ». Après +200 % en un an, des résultats record étaient déjà dans le prix [2]. Le marché regarde alors la suite, et la suite ralentit [3].",
   "La mémoire est un marché à cycles : les prix montent quand la demande dépasse l'offre, puis rechutent quand les usines rattrapent. Une croissance qui passe de 17 % à 7 % par trimestre fait craindre aux investisseurs d'être proches du sommet [3].",
   "Les analystes restent partagés. Wedbush juge certaines prévisions « décevantes » [5]. Morgan Stanley estime que la vigueur des centres de données reste « le vrai signal » [2]. Bank of America a relevé vendredi son objectif de 950 à 1 100 $, avec une recommandation à l'achat [9]."
  ],
  "forMe": "Si tu as dans ton PEA ou ton assurance-vie un fonds indiciel (ETF) sur le Nasdaq ou les semi-conducteurs, Micron en fait souvent partie. Vendredi, sa chute a été compensée par le reste du secteur [7]. Les puces mémoire équipent ton téléphone et ton ordinateur : Micron note d'ailleurs que les ventes de smartphones reculent plus que prévu [2].",
  "figures": [
   {
    "value": "63,61 Md$",
    "label": "le chiffre d'affaires trimestriel record de Micron, +366 % sur un an",
    "src": 3
   },
   {
    "value": "-6,22 %",
    "label": "la baisse de l'action vendredi 18 décembre, à 806,37 $",
    "src": 6
   },
   {
    "value": "+200 %",
    "label": "la hausse de l'action depuis janvier, avant les résultats",
    "src": 2
   }
  ],
  "dossiers": [
   "semi-conducteurs"
  ],
  "culture": [],
  "next": [],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : pourquoi une action peut chuter après de bons résultats",
    "text": "Le prix d'une action reflète ce que les investisseurs attendent pour l'avenir, pas ce qui vient de se passer. Quand une action a déjà pris plus de 200 % en un an, comme Micron, des résultats record sont déjà intégrés dans son cours [2]. Le marché regarde alors la vitesse de la croissance : Micron prévoit encore une hausse, mais plus lente, d'environ 7 % sur un trimestre au lieu de 17 % [3]. Dans un secteur à cycles comme la mémoire, ce ralentissement peut annoncer un sommet. Les investisseurs prennent alors leurs bénéfices : c'est le « sell the news ». Vendredi, la baisse a atteint 6,22 % malgré des prévisions supérieures aux attentes [3][6]."
   }
  },
  "past": {
   "title": "Les précédents de Micron",
   "items": [
    {
     "when": "19 décembre 2024",
     "what": "Micron chute d'environ 16 % : il prévoit 7,9 milliards de dollars de ventes, contre 8,97 milliards attendus [10][11].",
     "lesson": "À l'époque, la prévision était sous les attentes. Cette fois, elle est au-dessus, et l'action baisse quand même : c'est le ralentissement qui inquiète [3][10]."
    },
    {
     "when": "Juin 2024",
     "what": "L'action recule malgré un trimestre solide, parce que la prévision était seulement conforme aux attentes [12].",
     "lesson": "Pour une action très suivie, « conforme » peut suffire à décevoir [12]."
    },
    {
     "when": "Juillet 2022",
     "what": "Morgan Stanley conseille de « sous-pondérer » Micron après une prévision plus faible [13].",
     "lesson": "Les retournements du cycle de la mémoire se lisent d'abord dans les prévisions, avant les ventes [13]."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Micron",
     "ticker": "MU",
     "move": "-6,22 %",
     "why": "Chute de 6,22 % vendredi, à 806,37 $, malgré un trimestre record, à cause d'une croissance qui ralentit [6][7]."
    },
    {
     "name": "Indice des semi-conducteurs",
     "ticker": "^SOX",
     "move": "+0,14 %",
     "why": "Léger gain le même jour malgré la chute de Micron [7]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : non pas le record du trimestre, mais le rythme de la croissance, qui passerait d'environ 17 % à environ 7 % d'un trimestre à l'autre [3].",
   "graph": [
    {
     "sym": "MU",
     "name": "Micron",
     "bench": "^IXIC",
     "at": "2026-12-18"
    }
   ],
   "valo": [
    {
     "value": "41,19 $",
     "label": "le bénéfice par action du trimestre, selon les normes comptables américaines [4]"
    },
    {
     "value": "36 Md$",
     "label": "la hausse de l'enveloppe de rachat d'actions [3]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Bank of America",
      "role": "Vivek Arya",
      "stance": "achat",
      "rating": "Achat, objectif 1 100 $",
      "what": "relève vendredi son objectif de 950 à 1 100 $ [9], après l'avoir abaissé de 1 550 à 950 $ le 14 décembre [14]."
     },
     {
      "who": "Morgan Stanley",
      "stance": "neutre",
      "what": "estime que la vigueur des centres de données reste « le vrai signal » [2]."
     },
     {
      "who": "Wedbush",
      "stance": "neutre",
      "what": "juge certaines prévisions « décevantes » [5]."
     },
     {
      "who": "Les vendeurs du 18 décembre",
      "role": "le marché",
      "stance": "vente",
      "what": "ont fait baisser l'action de 6,22 % après une hausse de plus de 200 % depuis janvier [2][6]."
     }
    ],
    "lecture": "Les analystes regardent la demande des centres de données, qui reste forte ; le marché regarde le ralentissement et les risques sur la Chine. Les deux lectures s'appuient sur les mêmes chiffres."
   },
   "risques": [
    "Les contrôles américains sur les exportations de puces et la faible demande chinoise pèsent sur les perspectives [1][2].",
    "Les ventes de smartphones reculent plus que prévu [2].",
    "Si la croissance continue de ralentir, le marché pourrait conclure que le cycle de la mémoire a passé son sommet (lecture Geonomix)."
   ]
  },
  "sources": [
   {
    "short": "Investing.com (Reuters)",
    "name": "Investing.com (Reuters), « Stocks close higher for third day but Micron weighs on chip rally » (18 décembre 2026)",
    "url": "https://investing.com/news/stock-market-news/equities-climb-in-broad-rally-but-micron-warning-weighs-on-semis-5095535"
   },
   {
    "short": "WTAQ (Reuters)",
    "name": "WTAQ (Reuters), « Micron shares slide as export curbs, weak China demand cloud outlook » (18 décembre 2026)",
    "url": "https://wtaq.com/2026/12/18/micron-shares-slide-as-export-curbs-weak-china-demand-cloud-outlook/"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Micron (MU) Q1 2027 Revenue Jumps 366% to Record $63.6B » (décembre 2026)",
    "url": "https://finance.yahoo.com/markets/stocks/articles/micron-mu-q1-2027-revenue-002026807.html"
   },
   {
    "short": "Stock Titan",
    "name": "Stock Titan, « Micron Posts Record $63.61 Billion in Fiscal Q1 2027 Revenue » (17 décembre 2026)",
    "url": "https://www.stocktitan.net/news/MU/micron-technology-inc-reports-record-results-for-the-first-quarter-qjlfmydl3gzl.html"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Micron stock slumps as Wall Street says some guidance was 'underwhelming' » (18 décembre 2026)",
    "url": "https://finance.yahoo.com/markets/stocks/article/micron-stock-slumps-as-wall-street-says-some-guidance-was-underwhelming-171536827.html"
   },
   {
    "short": "The Motley Fool",
    "name": "The Motley Fool, « Why Micron Stock Is Down Today » (18 décembre 2026)",
    "url": "https://www.fool.com/investing/2026/12/18/why-micron-stock-is-down-today/"
   },
   {
    "short": "VLSI.kr",
    "name": "VLSI.kr, « Micron stock falls 6.2% on December 18 despite record earnings, SOX rises 0.14% » (19 décembre 2026)",
    "url": "https://www.vlsi.kr/en/daily-silicon-2026-12-19-en/"
   },
   {
    "short": "MetaTradingClub",
    "name": "MetaTradingClub, « Close Recap (Fri Dec 18): Stock Market Rally Hits Day Three as Micron Slides, Carnival Jumps » (18 décembre 2026)",
    "url": "https://www.metatradingclub.com/close-recap-dec-18-2026-stock-market-rally-micron-carnival/"
   },
   {
    "short": "MarketBeat",
    "name": "MarketBeat, « Micron Technology (NASDAQ:MU) Given a $1,100.00 Price Target at Bank of America » (18 décembre 2026)",
    "url": "https://www.marketbeat.com/instant-alerts/analyst-micron-technology-nasdaq-mu-given-a-110000-price-target-at-bank-of-america-2026-12-18/"
   },
   {
    "short": "Seeking Alpha",
    "name": "Seeking Alpha, « Micron: Q1 earnings, bad Q2 guidance makes stock slump » (décembre 2024)",
    "url": "https://seekingalpha.com/article/4745267-micron-q1-earnings-bad-q2-guidance-makes-stock-slump"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Micron shares plunge 14% after significant Q2 guidance miss » (décembre 2024)",
    "url": "https://ng.investing.com/news/stock-market-news/micron-shares-plunge-14-after-significant-q2-guidance-miss-1683772"
   },
   {
    "short": "Seeking Alpha",
    "name": "Seeking Alpha, « Micron tumbles as in-line guidance overshadows strong Q3 results » (juin 2024)",
    "url": "https://seekingalpha.com/news/4119640-micron-tumbles-in-line-guidance-overshadows-strong-q3-results"
   },
   {
    "short": "Benzinga",
    "name": "Benzinga, « Why is Micron stock down today » (juillet 2022)",
    "url": "https://www.benzinga.com/analyst-ratings/downgrades/22/07/28171049/why-is-micron-stock-down-today"
   },
   {
    "short": "Defense World",
    "name": "Defense World, « Micron Technology (NASDAQ:MU) Price Target Cut to $950.00 by Analysts at Bank of America » (15 décembre 2026)",
    "url": "https://www.defenseworld.net/2026/12/15/micron-technology-nasdaqmu-price-target-cut-to-950-00-by-analysts-at-bank-of-america.html"
   }
  ]
 },
 {
  "id": "2026-12-21-nike-ventes-baisse-analystes-vente",
  "date": "2026-12-21",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Beaverton, États-Unis",
    "label": "États-Unis",
    "coords": [
     -122.8037,
     45.4871
    ]
   }
  ],
  "title": "Nike : ventes en baisse de 11 %, l'action frôle son plus bas de l'année et un analyste conseille de vendre",
  "summary": "Le 17 décembre, Nike, basé à Beaverton (Oregon), a annoncé un chiffre d'affaires trimestriel de 11,02 milliards de dollars, en baisse de 11 %. L'action a reculé d'environ 4,2 % le lendemain, à 32,57 $, et lundi 21 décembre le courtier Williams Trading a conseillé de la vendre, avec un objectif de 21 $ [1][2][5][6].",
  "points": [
   "Sur le trimestre, le deuxième de son exercice 2027, le bénéfice net tombe à 543 millions de dollars (-31 %), soit 0,37 $ par action [1][2].",
   "Face aux attentes, le verdict dépend du consensus : 0,38 $ pour LSEG, cité par CNBC, donc un résultat un peu en dessous [2] ; 0,36 $ pour Zacks, cité par AP, donc un peu au-dessus [3]. Les ventes attendues étaient d'environ 11,08 à 11,15 milliards de dollars [2][4].",
   "Les ventes reculent dans toutes les grandes régions : Grande Chine, Amérique du Nord et zone Europe, Moyen-Orient et Afrique [2].",
   "Nike maintient son objectif annuel : une baisse des ventes d'environ 7 à 9 %, et un bénéfice ajusté de 1,15 à 1,35 $ par action [2].",
   "L'action valait 34,01 $ à la clôture du 17 décembre [4]. Elle perd environ 45 à 48 % depuis janvier [4][5] et s'approche de son plus bas sur un an, 31,97 $ le 2 octobre [7].",
   "Les objectifs de cours baissent : Truist passe de 29 à 24 $ et reste à la vente [8], UBS de 33 à 32 $ en position neutre [5]. Telsey vise 35 $ [5]. BTIG reste à l'achat avec 50 $ [5].",
   "Lundi, Williams Trading abaisse sa recommandation à la vente et son objectif de 28 à 21 $ [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : Nike ne vend plus assez pour rassurer, et chaque nouvelle baisse d'objectif des analystes entretient la pression sur l'action [5][6].",
   "Le groupe est en plein redressement sous la direction d'Elliott Hill, mais la direction situe le vrai point de bascule à l'exercice 2029, dans plus de deux ans [7]. D'ici là, les investisseurs doivent accepter des ventes en baisse.",
   "BTIG relève aussi une charge fiscale ponctuelle liée à la Chine, qui a pesé sur le bénéfice du trimestre [5]. Les avis restent pourtant très dispersés : BTIG conseille toujours d'acheter, avec un objectif de 50 $, quand Williams Trading vise 21 $ [5][6]."
  ],
  "forMe": "Si tu achètes des baskets Nike, rien ne change pour l'instant. Si tu as un fonds qui suit le S&P 500 ou le Dow Jones américains, Nike en fait partie : sa baisse de près de moitié cette année y a pesé, mais faiblement, car c'est une entreprise parmi des centaines [4][5].",
  "figures": [
   {
    "value": "-11 %",
    "label": "la baisse du chiffre d'affaires trimestriel, à 11,02 milliards de dollars",
    "src": 2
   },
   {
    "value": "21 $",
    "label": "le nouvel objectif de cours de Williams Trading, passé à la vente",
    "src": 6
   },
   {
    "value": "-45 à -48 %",
    "label": "la chute de l'action depuis janvier",
    "src": 4
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : pourquoi une action qui a déjà chuté peut encore baisser",
    "text": "On croit souvent qu'une action divisée par deux est devenue « bon marché ». Mais son prix dépend des bénéfices futurs. Chez Nike, les ventes reculent de 11 % sur le trimestre et la direction prévoit encore une baisse de 7 à 9 % sur l'année [2]. Si les bénéfices futurs se réduisent, la valeur de l'action se réduit aussi. Les analystes publient alors des objectifs de cours plus bas : Truist vise 24 $ [8], Williams Trading 21 $ [6]. Ces révisions poussent certains investisseurs à vendre, ce qui peut entraîner le cours plus bas encore. L'inverse se produit quand les ventes repartent : c'est ce que la direction espère pour 2029 [7]."
   }
  },
  "past": {
   "title": "Les précédents de Nike",
   "items": [
    {
     "when": "28 juin 2024",
     "what": "Nike chute de 20 %, à 75,36 $, après avoir annoncé une baisse de ses ventes : sa pire séance depuis son entrée en Bourse en 1980, avec plus de 28 milliards de dollars de valeur effacés [9][10].",
     "lesson": "Au moins 6 recommandations avaient été abaissées et 15 objectifs réduits [10] : depuis, l'action a encore perdu plus de la moitié de sa valeur (calcul Geonomix à partir de [9] et [5])."
    },
    {
     "when": "Juin 2024",
     "what": "La chute de Nike entraîne aussi JD Sports et Puma, tandis qu'Adidas monte brièvement [11].",
     "lesson": "Les difficultés d'une marque mondiale touchent ses distributeurs et profitent parfois à ses concurrents [11]."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Nike",
     "ticker": "NKE",
     "move": "-4,2 %",
     "why": "Environ -4,2 % vendredi 18 décembre, à 32,57 $, après des ventes en baisse de 11 % [5]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : la vitesse du redressement. Les ventes baissent partout [2], et la direction ne voit pas de vrai tournant avant l'exercice 2029 [7].",
   "graph": [
    {
     "sym": "NKE",
     "name": "Nike",
     "bench": "^GSPC",
     "at": "2026-12-17"
    }
   ],
   "valo": [
    {
     "value": "1,15 à 1,35 $",
     "label": "le bénéfice ajusté par action visé sur l'exercice [2]"
    },
    {
     "value": "31,97 $",
     "label": "le plus bas de l'action sur un an, le 2 octobre [7]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "BTIG",
      "stance": "achat",
      "rating": "Achat, objectif 50 $",
      "what": "reste à l'achat et note une charge fiscale ponctuelle en Chine [5]."
     },
     {
      "who": "Telsey",
      "stance": "neutre",
      "rating": "Market Perform, objectif 35 $",
      "what": "attend une action qui évolue comme le marché [5]."
     },
     {
      "who": "UBS",
      "stance": "neutre",
      "rating": "Neutre, objectif 32 $",
      "what": "abaisse son objectif de 33 à 32 $ [5]."
     },
     {
      "who": "Truist",
      "stance": "vente",
      "rating": "Vente, objectif 24 $",
      "what": "abaisse son objectif de 29 à 24 $ [8]."
     },
     {
      "who": "Williams Trading",
      "stance": "vente",
      "rating": "Vente, objectif 21 $",
      "what": "passe à la vente lundi et abaisse son objectif de 28 à 21 $ [6]."
     }
    ],
    "lecture": "Les objectifs vont de 21 à 50 $, pour une action autour de 32 $ [5][6]. Cet écart montre que personne ne sait encore quand les ventes repartiront."
   },
   "risques": [
    "Les ventes reculent à la fois en Chine, en Amérique du Nord et en Europe [2].",
    "Le tournant n'est attendu qu'à l'exercice 2029 [7] : d'autres baisses d'objectifs restent possibles d'ici là (lecture Geonomix)."
   ]
  },
  "sources": [
   {
    "short": "Nike",
    "name": "Nike, « NIKE, Inc. Reports Fiscal 2027 Second Quarter Results » (17 décembre 2026)",
    "url": "https://about.nike.com/en/newsroom/releases/nike-inc-reports-fiscal-2027-second-quarter-results"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Nike misses earnings and revenue estimates as sales drop in all key markets » (17 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/17/nike-nke-q2-2027-earnings.html"
   },
   {
    "short": "Yahoo Finance (AP)",
    "name": "Yahoo Finance (AP), « Nike: Fiscal Q2 Earnings Snapshot » (17 décembre 2026)",
    "url": "https://finance.yahoo.com/markets/stocks/articles/nike-fiscal-q2-earnings-snapshot-212318211.html"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Earnings call transcript: Nike Q2 2027 misses estimates as sales fall 11% » (décembre 2026)",
    "url": "https://www.investing.com/news/transcripts/earnings-call-transcript-nike-q2-2027-misses-estimates-as-sales-fall-11-93CH-5093865"
   },
   {
    "short": "Benzinga",
    "name": "Benzinga, « Nike Analysts Slash Their Forecasts Following Downbeat Q2 Results » (18 décembre 2026)",
    "url": "https://www.benzinga.com/analyst-stock-ratings/price-target/26/12/64304341/nike-analysts-slash-their-forecasts-following-downbeat-q2-results"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Williams Trading cuts Nike stock rating to Sell on headwinds, slashes price target to $21 » (21 décembre 2026)",
    "url": "https://www.investing.com/news/analyst-ratings/williams-trading-cuts-nike-stock-rating-to-sell-on-headwinds-slashes-price-target-to-21-93CH-5097559"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Is a turnaround near for Nike stock? » (décembre 2026)",
    "url": "https://investing.com/news/stock-market-news/is-a-turnaround-near-for-nike-stock-93CH-5095141"
   },
   {
    "short": "Defense World",
    "name": "Defense World, « Truist Financial Issues Pessimistic Forecast for NIKE (NYSE:NKE) Stock Price » (20 décembre 2026)",
    "url": "https://www.defenseworld.net/2026/12/20/truist-financial-issues-pessimistic-forecast-for-nike-nysenke-stock-price.html"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Nike stock plunges on surprise forecast of drop in sales » (28 juin 2024)",
    "url": "https://www.aljazeera.com/economy/2024/6/28/nike-stock-plunges-on-surprise-forecast-of-drop-in-sales"
   },
   {
    "short": "NBC New York",
    "name": "NBC New York, « Nike CEO John Donahoe comes under fire from Wall Street after lackluster performance » (juin 2024)",
    "url": "https://nbcnewyork.com/news/business/money-report/nike-ceo-john-donahoe-comes-under-fire-from-wall-street-after-lackluster-performance/5550556"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Nike's downbeat outlook drags JD Sports and Puma, briefly lifts Adidas » (juin 2024)",
    "url": "https://investing.com/news/stock-market-news/nikes-downbeat-outlook-drags-jd-sports-and-puma-briefly-lifts-adidas-3500730"
   }
  ]
 },
 {
  "id": "2026-12-21-anthropic-entre-nasdaq-100",
  "date": "2026-12-21",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "New York, États-Unis",
    "label": "États-Unis",
    "coords": [
     -74.006,
     40.7128
    ]
   }
  ],
  "title": "Anthropic entre dans le Nasdaq-100 après un bond de 12,8 % lié aux achats forcés des fonds indiciels",
  "summary": "Lundi 21 décembre, l'action d'Anthropic, entreprise américaine d'intelligence artificielle cotée depuis novembre, entre dans le Nasdaq-100, l'indice des 100 plus grandes sociétés non financières du Nasdaq. Vendredi, elle a pris environ 12,8 %, à 155,07 $, portée par les achats attendus des fonds qui copient l'indice [1][2][9].",
  "points": [
   "L'entrée se fait avant l'ouverture de lundi, par une procédure accélérée, « Fast Entry », réservée aux sociétés récemment cotées [2][3]. Elle coïncide avec la révision annuelle de l'indice [5].",
   "General Motors, Hilton, Kimberly-Clark et Medline entrent aussi. CoreWeave, Alnylam, DexCom, Microchip et Old Dominion sortent [5].",
   "Les fonds indiciels doivent acheter le titre : JPMorgan estime cette demande à 18,7 milliards de dollars, selon CNBC [1], Reuters, repris par Nasdaq.com, à 12,7 milliards [3][4].",
   "Selon l'analyste Min Moon, cité par CNBC, Anthropic pèsera environ 2,4 % de l'indice. Sa valeur en Bourse dépasse 2 000 milliards de dollars [1].",
   "L'introduction en Bourse, le 18 novembre, s'est faite à 83 $ par action, au-dessus de la fourchette prévue de 70 à 78 $ [6]. 980 millions d'actions ont été vendues, pour 81,34 milliards de dollars [11].",
   "C'est la plus grosse introduction en Bourse de l'histoire, devant les 75 milliards de dollars levés par SpaceX en juin [6]. Le premier jour, l'action a ouvert à 111,50 $ [7].",
   "D'ici le 2 février, environ 1 milliard d'actions supplémentaires pourront être vendues, à la fin d'une période de blocage [8][10]."
  ],
  "why": [
   "Ce qu'il faut retenir : la hausse de vendredi s'explique en grande partie par une mécanique, pas par une nouvelle sur l'entreprise. Les fonds indiciels doivent détenir chaque action de l'indice à son poids exact dès le premier jour, quel que soit son prix [1].",
   "Ces achats se concentrent à la clôture de la veille de l'entrée. Une fois faits, ce soutien disparaît. Historiquement, les actions montent souvent avant leur entrée dans un indice, mais font rarement mieux que le marché juste après [15].",
   "L'autre point à surveiller est la fin du blocage. Après une introduction en Bourse, les premiers actionnaires, comme les salariés et les investisseurs du début, n'ont pas le droit de vendre pendant quelques mois. Quand ce verrou saute, l'offre d'actions augmente d'un coup, ce qui peut peser sur le prix [8][10]."
  ],
  "forMe": "Si tu as un fonds indiciel (ETF) sur le Nasdaq-100 dans ton PEA ou ton assurance-vie, il détient désormais des actions Anthropic, pour environ 2,4 % de son contenu [1]. Tu n'as rien à faire : le fonds s'ajuste tout seul. Mais une partie de ta performance dépendra aussi de ce titre, coté depuis un mois seulement.",
  "figures": [
   {
    "value": "+12,8 %",
    "label": "la hausse de l'action vendredi 18 décembre, à 155,07 $",
    "src": 1
   },
   {
    "value": "12,7 à 18,7 Md$",
    "label": "les achats attendus des fonds indiciels, selon Reuters et JPMorgan",
    "src": 3
   },
   {
    "value": "≈ 1 milliard",
    "label": "d'actions libérées de leur blocage d'ici le 2 février",
    "src": 8
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "2 février 2027",
    "what": "Fin de la période de blocage : environ 1 milliard d'actions supplémentaires pourront être vendues [8][10]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : l'entrée d'une action dans un indice",
    "text": "Un fonds indiciel copie un indice, comme le Nasdaq-100. Quand une société y entre, le fonds doit l'acheter pour respecter son poids exact, quel que soit le prix [1]. Ces fonds achètent tous au même moment, au dernier prix de la veille de l'entrée, ici vendredi 18 décembre. Cette demande « forcée » fait monter le cours : JPMorgan l'estime à 18,7 milliards de dollars, Reuters à 12,7 milliards [1][3]. Une fois les achats terminés, ce soutien disparaît. C'est pourquoi les actions retombent souvent dans les jours qui suivent leur entrée, comme Tesla dans le S&P 500 en 2020 [13]."
   }
  },
  "past": {
   "title": "Le précédent Tesla, en 2020",
   "items": [
    {
     "when": "16 novembre 2020",
     "what": "L'annonce de l'entrée de Tesla dans le S&P 500 fait monter l'action d'environ 12 % [12].",
     "lesson": "L'annonce suffit à faire monter le cours, avant même les achats des fonds [12]."
    },
    {
     "when": "18 décembre 2020",
     "what": "Environ 60 milliards de dollars de titres Tesla changent de mains à la clôture, la veille de son entrée [14].",
     "lesson": "Les achats des fonds se concentrent sur quelques minutes, à la clôture de la veille [14]."
    },
    {
     "when": "21 décembre 2020",
     "what": "Le premier jour dans l'indice, l'action Tesla recule d'environ 4,5 % [13].",
     "lesson": "Une fois les achats forcés terminés, le soutien disparaît et le cours peut reculer [13][15]."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Anthropic",
     "ticker": "ANT",
     "move": "+12,8 %",
     "why": "Environ +12,8 % vendredi, à 155,07 $, avant son entrée dans le Nasdaq-100 [1][9]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : la différence entre la demande mécanique des fonds, terminée vendredi soir [1], et l'offre à venir, avec environ 1 milliard d'actions libérées d'ici le 2 février [8].",
   "graph": [
    {
     "sym": "ANT",
     "name": "Anthropic",
     "bench": "^NDX",
     "at": "2026-12-21"
    }
   ],
   "valo": [
    {
     "value": "> 2 000 Md$",
     "label": "la valeur en Bourse d'Anthropic, selon CNBC [1]"
    },
    {
     "value": "83 $",
     "label": "le prix d'introduction en Bourse, le 18 novembre [6]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "JPMorgan",
      "stance": "neutre",
      "what": "estime à 18,7 milliards de dollars les achats des fonds indiciels, selon CNBC [1]."
     },
     {
      "who": "Min Moon",
      "role": "analyste quantitatif",
      "stance": "neutre",
      "what": "évalue le poids d'Anthropic à environ 2,4 % du Nasdaq-100 [1]."
     },
     {
      "who": "24/7 Wall St.",
      "role": "site financier",
      "stance": "neutre",
      "what": "rappelle l'avertissement de Jim Cramer, « les marchés haussiers meurent d'un excès d'offre », face au milliard d'actions libérées d'ici le 2 février [8]."
     }
    ],
    "lecture": "Aucune recommandation d'analyste n'est citée dans nos sources. Les chiffres disponibles décrivent surtout une mécanique : une demande ponctuelle des fonds vendredi, puis une offre potentielle plus large d'ici février."
   },
   "risques": [
    "Environ 1 milliard d'actions pourront être vendues d'ici le 2 février, à la fin d'une période de blocage [8][10].",
    "Les actions font rarement mieux que le marché juste après leur entrée dans un indice [15].",
    "Avec environ 2,4 % de l'indice [1], les variations du titre pèseront davantage sur les fonds Nasdaq-100 (lecture Geonomix)."
   ]
  },
  "sources": [
   {
    "short": "CNBC",
    "name": "CNBC, « Anthropic is set to join the Nasdaq-100. The shares should be in demand » (18 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/18/anthropic-is-set-to-join-the-nasdaq-100-the-shares-should-be-in-demand-next-week.html"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Anthropic to join Nasdaq-100 Index under fast-entry rules for newly listed companies » (3 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/03/anthropic-will-join-the-nasdaq-100-on-dec-21.html"
   },
   {
    "short": "Investing.com (Reuters)",
    "name": "Investing.com (Reuters), « Anthropic to join tech heavyweights in Nasdaq 100 on December 21 » (décembre 2026)",
    "url": "https://www.investing.com/news/stock-market-news/anthropic-to-join-tech-heavyweights-in-nasdaq-100-on-december-21-5083213"
   },
   {
    "short": "Nasdaq.com",
    "name": "Nasdaq.com, « Anthropic Is Set to Join the Nasdaq-100. Here's What It Means for the Stock. » (décembre 2026)",
    "url": "https://www.nasdaq.com/articles/anthropic-set-join-nasdaq-100-heres-what-it-means-stock"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Anthropic to join Nasdaq 100 as CoreWeave drops out in annual reshuffle » (décembre 2026)",
    "url": "https://finance.yahoo.com/markets/stocks/articles/anthropic-join-nasdaq-100-coreweave-073607928.html"
   },
   {
    "short": "Fox Business",
    "name": "Fox Business, « Anthropic begins trading on Nasdaq, tops SpaceX for biggest IPO ever » (novembre 2026)",
    "url": "https://www.foxbusiness.com/markets/anthropic-begins-trading-nasdaq-record-breaking-ipo"
   },
   {
    "short": "Quartz",
    "name": "Quartz, « Anthropic opens Nasdaq trading at $111.50 per share in IPO debut » (19 novembre 2026)",
    "url": "https://qz.com/anthropic-nasdaq-debut-opens-above-ipo-price-111926"
   },
   {
    "short": "24/7 Wall St.",
    "name": "24/7 Wall St., « 'Bull Markets Die From Too Much Supply,' Jim Cramer Warned. Anthropic Joins the Nasdaq-100 Today With About 1 Billion More Shares Free to Sell by Feb. 2 » (21 décembre 2026)",
    "url": "https://247wallst.com/investing/2026/12/21/bull-markets-die-from-too-much-supply-jim-cramer-warned-anthropic-joins-the-nasdaq-100-today-with-about-1-billion-more-shares-free-to-sell-by-feb-2/"
   },
   {
    "short": "FinanceFeeds",
    "name": "FinanceFeeds, « Anthropic Stock $155.07: Nasdaq-100 Entry Monday at a Record » (décembre 2026)",
    "url": "https://financefeeds.com/anthropic-ant-stock-155-saturday-week-ahead-nasdaq-100-entry-monday-bull-175-bear-137/"
   },
   {
    "short": "GazeWire",
    "name": "GazeWire, « Anthropic joins Nasdaq-100 as 1bn lock-up shares loom » (décembre 2026)",
    "url": "https://gazewire.com/economy/capital-markets/anthropic-enters-nasdaq-100-at-record-as-1-billion-lock-up-shares-loom"
   },
   {
    "short": "The Statesman",
    "name": "The Statesman, « Anthropic IPO priced at $83; $81.34 billion offering set for Nasdaq debut » (novembre 2026)",
    "url": "https://www.thestatesman.com/business/anthropic-ipo-priced-at-83-81-34-billion-offering-set-for-nasdaq-debut-1503664154.html"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Tesla shares up 12% after announcement it will zoom onto S&P 500 » (16 novembre 2020)",
    "url": "https://www.aljazeera.com/economy/2020/11/16/tesla-shares-up-12-after-announcement-it-will-zoom-onto-sp-500"
   },
   {
    "short": "Fortune",
    "name": "Fortune, « Tesla shares fall 4.5% ahead of first day in the S&P 500 » (21 décembre 2020)",
    "url": "https://fortune.com/2020/12/21/tesla-shares-fall-4-5-ahead-of-first-day-in-the-sp-500/amp"
   },
   {
    "short": "Fortune",
    "name": "Fortune, « Tesla shares trading on S&P 500 index » (21 décembre 2020)",
    "url": "https://fortune.com/2020/12/21/tesla-shares-trading-on-sp-500-index"
   },
   {
    "short": "Interactive Brokers",
    "name": "Interactive Brokers, « What to expect when you're expecting Tesla to join the S&P 500 » (2020)",
    "url": "https://www.interactivebrokers.com/campus/traders-insight/securities/stocks/what-to-expect-when-youre-expecting-tesla-to-join-the-sp-500/"
   }
  ]
 },
 {
  "id": "2026-12-21-france-presidentielle-2027-dates-11-avril",
  "date": "2026-12-21",
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Paris, France",
    "label": "France",
    "coords": [
     2.3522,
     48.8566
    ]
   }
  ],
  "title": "Présidentielle 2027 : le premier tour pourrait être avancé d'une semaine, au 11 avril",
  "summary": "Le premier tour de la présidentielle 2027, fixé au 18 avril, pourrait être avancé au 11 avril, avec un second tour le 25 avril au lieu du 2 mai. Laurent Nuñez, ministre de l'Intérieur, promet une décision « dans les jours qui viennent » [1][2][3].",
  "points": [
   "Ce n'est pas une élection anticipée : le mandat d'Emmanuel Macron se termine le 14 mai 2027. Les dates actuelles ont été fixées le 1er juillet [3][4].",
   "La Constitution impose de voter entre 20 et 35 jours avant la fin du mandat. La seule autre option est donc les 11 et 25 avril [5].",
   "Laurent Nuñez a reçu les partis le 15 décembre : « une majorité demande ce changement », dit-il. Le président tranchera [1][5].",
   "Si le 11 avril est retenu, le décret de convocation devra paraître dix semaines avant au moins, soit fin janvier [1][6]."
  ],
  "why": [
   "Ce qu'il faut retenir : un second tour le 2 mai tomberait au lendemain du 1er-Mai. Les dates de juillet devaient éviter les vacances scolaires de printemps ; c'est désormais le week-end prolongé qui inquiète pour la participation [1].",
   "Un éditorial de Ouest-France plaide pour ce changement au nom de la « prudence ». franceinfo évoquait une décision « au plus tard » fin janvier ou début février [6][7]."
  ],
  "forMe": "Si tu votes, retiens deux scénarios : 18 avril et 2 mai, ou 11 et 25 avril. Absent pendant le pont ? Pense à la procuration.",
  "figures": [
   {
    "value": "11 avril",
    "label": "date envisagée pour le premier tour, au lieu du 18 avril",
    "src": 5
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "Fin décembre 2026",
    "what": "Décision d'Emmanuel Macron sur les dates, annoncée « dans les jours qui viennent » par Laurent Nuñez [1]."
   }
  ],
  "sources": [
   {
    "short": "Ouest-France",
    "name": "Ouest-France, « Présidentielle 2027 : la décision sur les dates de l'élection sera prise “dans les jours qui viennent”, annonce Laurent Nuñez » (décembre 2026)",
    "url": "https://www.ouest-france.fr/elections/presidentielle/presidentielle-2027-la-decision-sur-les-dates-de-lelection-sera-prise-dans-les-jours-qui-viennent-annonce-laurent-nunez-d24106c6-fc75-11f1-a606-fb5dc38b9a4b"
   },
   {
    "short": "ICI",
    "name": "ICI, « Dates de la présidentielle : “La décision sera prise dans les jours qui viennent”, selon Laurent Nuñez » (décembre 2026)",
    "url": "https://www.ici.fr/infos/politique/dates-de-la-presidentielle-la-decision-sera-prise-dans-les-jours-qui-viennent-selon-laurent-nunez-1637931?at_locale=20"
   },
   {
    "short": "info.gouv.fr",
    "name": "info.gouv.fr, « Présidentielle 2027 : date à retenir et informations clés » (2026)",
    "url": "https://www.info.gouv.fr/actualite/presidentielle-2027-date-a-retenir-et-informations-cles"
   },
   {
    "short": "Euronews",
    "name": "Euronews, « Présidentielle 2027 : l'élection aura lieu les 18 avril et 2 mai » (1er juillet 2026)",
    "url": "https://fr.euronews.com/my-europe/2026/07/01/presidentielle-2027-lelection-aura-lieu-les-18-avril-et-2-mai"
   },
   {
    "short": "LCP",
    "name": "LCP, « Présidentielle 2027 : jusqu'à quand les dates de l'élection peuvent-elles être modifiées ? » (décembre 2026)",
    "url": "https://lcp.fr/actualites/presidentielle-2027-jusqu-a-quand-les-dates-de-l-election-peuvent-elles-etre-modifiees"
   },
   {
    "short": "Ouest-France",
    "name": "Ouest-France, « Éditorial. Présidentielle 2027 : la prudence commande d'avancer les dates de l'élection d'une semaine, aux 11 et 25 avril » (décembre 2026)",
    "url": "https://www.ouest-france.fr/elections/presidentielle/editorial-presidentielle-2027-la-prudence-commande-davancer-les-dates-de-lelection-dune-semaine-aux-11-et-25-avril-ca9de864-fc7d-11f1-ac39-07ca3283b1bc"
   },
   {
    "short": "franceinfo",
    "name": "franceinfo, « Présidentielle 2027 : les dates de l'élection seront fixées “au plus tard” fin janvier ou début février… » (décembre 2026)",
    "url": "https://www.franceinfo.fr/elections/direct-presidentielle-2027-l-ecologiste-marine-tondelier-se-dit-fiere-de-l-alliance-avec-lfi_8321136.html"
   }
  ],
  "level": 2
 },
 {
  "id": "2026-12-21-italie-lampedusa-naufrage-19-morts",
  "date": "2026-12-21",
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Lampedusa, Italie",
    "label": "Italie",
    "coords": [
     12.605,
     35.508
    ]
   }
  ],
  "title": "Lampedusa : un canot de migrants se brise sur les rochers, au moins 19 morts dont 9 enfants",
  "summary": "Dans la nuit du 17 au 18 décembre, un canot pneumatique parti de Libye s'est écrasé sur les rochers de Cala Maluk, sur l'île italienne de Lampedusa. Le bilan est monté à au moins 19 morts, dont 9 enfants et 9 femmes, après la découverte de quatre nouveaux corps [1][2][5].",
  "points": [
   "Le premier bilan, le 18 décembre, faisait état de 14 à 15 morts ; quatre corps ont été retrouvés le lendemain [1][2][3].",
   "32 adultes ont survécu et trois personnes, dont deux enfants, sont disparues. Le nombre de passagers reste incertain : 49, puis 54 selon les estimations [1][4].",
   "Le parquet d'Agrigente a ouvert une enquête pour naufrage par négligence. Le ministre de l'Intérieur, Matteo Piantedosi, venu sur l'île, appelle à « stopper les départs » [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : malgré la baisse des arrivées en Italie, la traversée depuis la Libye reste mortelle. L'ONG de sauvetage Sea-Watch parle de l'année la plus meurtrière en Méditerranée depuis 2014, rapportée au nombre de départs [1][6].",
   "Deux lectures s'opposent : le gouvernement italien se félicite de la baisse des arrivées et veut empêcher les départs ; Sea-Watch souligne que chaque traversée est devenue plus dangereuse [1][6]."
  ],
  "forMe": "Les règles sur l'asile et les frontières se décident en partie au niveau européen : la ligne de l'Italie, premier pays d'arrivée pour ces bateaux, pèse aussi sur la politique que la France applique.",
  "figures": [
   {
    "value": "19",
    "label": "morts au moins, dont 9 enfants et 9 femmes",
    "src": 1
   },
   {
    "value": "32",
    "label": "adultes survivants, 3 disparus",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Sky TG24",
    "name": "Sky TG24, « Lampedusa, strage di migranti: dopo i 15 morti di ieri, trovati altri cadaveri. Arrivato Piantedosi » (19 décembre 2026)",
    "url": "https://tg24.sky.it/cronaca/2026/12/19/lampedusa-naufragio-strage-migranti-ultime-news"
   },
   {
    "short": "ANSA",
    "name": "ANSA, « Gommone con migranti a bordo contro la scogliera a Lampedusa, almeno 14 morti » (18 décembre 2026)",
    "url": "https://www.ansa.it/sito/notizie/cronaca/2026/12/18/gommone-con-migranti-a-bordo-contro-la-scogliera-a-lampedusa-almeno-14-morti_96342136-aa0e-4895-a866-eb2905301958.html"
   },
   {
    "short": "AGI",
    "name": "AGI, « Naufragio a Lampedusa, gommone sugli scogli: 15 morti » (18 décembre 2026)",
    "url": "https://www.agi.it/cronaca/news/2026-12-18/migranti-morti-lampedusa-40487654/"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Boat sinks off Italy's Lampedusa killing at least 15 migrants » (18 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/18/shipwreck-off-italys-lampedusa-kills-at-least-15-migrants"
   },
   {
    "short": "Euronews",
    "name": "Euronews, « Latest news bulletin, December 20th, 2026 – Evening » (20 décembre 2026)",
    "url": "https://www.euronews.com/video/2026/12/20/latest-news-bulletin-december-20th-2026-evening"
   },
   {
    "short": "Sky TG24",
    "name": "Sky TG24, « Naufragi migranti, quante persone sono morte nel Mediterraneo nel 2026? » (19 décembre 2026)",
    "url": "https://tg24.sky.it/mondo/2026/12/19/migranti-morti-sbarchi-2026-lampedusa-mediterraneo"
   }
  ],
  "level": 2
 },
 {
  "id": "2026-12-21-albanie-tirana-siege-parti-rama-incendie",
  "date": "2026-12-21",
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Tirana, Albanie",
    "label": "Albanie",
    "coords": [
     19.8187,
     41.3275
    ]
   }
  ],
  "title": "Albanie : des manifestants mettent le feu à l'entrée du siège du parti du Premier ministre Edi Rama",
  "summary": "Samedi 19 décembre à Tirana, des manifestants hostiles au gouvernement albanais ont attaqué le siège du Parti socialiste du Premier ministre Edi Rama. Des personnes masquées ont lancé des cocktails Molotov et incendié l'entrée. La police a répliqué avec des gaz lacrymogènes et un canon à eau [1][2].",
  "points": [
   "La marche était pacifique au départ, avant des jets de pierres et des poubelles incendiées. Sur la place Skanderbeg, au cœur de Tirana, un tunnel lumineux de Noël a été abattu [1].",
   "Le mouvement est né en mai contre un projet touristique de luxe, puis s'est élargi à la dénonciation de la corruption [1].",
   "Les manifestants exigent la démission d'Edi Rama, qui refuse de partir ou de convoquer des élections anticipées [1][2]."
  ],
  "why": [
   "Ce qu'il faut retenir : la contestation contre Edi Rama monte d'un cran. Viser le siège de son parti, c'est s'en prendre directement au pouvoir, et plus seulement à un projet immobilier [1].",
   "Un dossier local, un projet touristique de luxe, a fini par cristalliser une colère plus large contre la corruption. Face à un Premier ministre qui refuse toute élection anticipée, les manifestants n'ont pas d'issue rapide en vue [1][2]."
  ],
  "forMe": "Si tu prévois un séjour à Tirana, renseigne-toi sur les manifestations en cours avant de partir : les rassemblements peuvent dégénérer, comme le 19 décembre [1].",
  "figures": [
   {
    "value": "Mai 2026",
    "label": "début du mouvement, parti d'un projet touristique de luxe",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Euronews",
    "name": "Euronews, « Violence erupts in Tirana as anti-government protesters target ruling party headquarters » (19 décembre 2026)",
    "url": "https://www.euronews.com/2026/12/19/violence-erupts-in-tirana-as-anti-government-protesters-target-ruling-party-headquarters"
   },
   {
    "short": "Yahoo News (Euronews)",
    "name": "Yahoo News UK (Euronews), « Violence erupts in Tirana as anti-government protesters target ruling party headquarters » (19 décembre 2026)",
    "url": "https://uk.news.yahoo.com/violence-erupts-tirana-anti-government-205344920.html"
   }
  ],
  "level": 2
 },
 {
  "id": "2026-12-21-gaza-obus-entrepot-onu-ultimatum-hamas",
  "date": "2026-12-21",
  "region": "Moyen-Orient",
  "theme": "geo",
  "zones": [
   "Moyen-Orient"
  ],
  "geo": [
   {
    "name": "Gaza, Territoires palestiniens",
    "label": "Territoires palestiniens",
    "coords": [
     34.4668,
     31.5017
    ]
   }
  ],
  "title": "Gaza : des obus israéliens touchent un entrepôt de l'ONU, 3 morts selon la défense civile",
  "summary": "Lundi 21 décembre, des obus israéliens ont touché un entrepôt de l'ONU dans la ville de Gaza et tué 3 personnes, dont un enfant, selon la défense civile de Gaza citée par Reuters. L'armée israélienne dit « examiner » ces informations [1].",
  "points": [
   "Dimanche 20 décembre, au moins 4 Palestiniens ont été tués et des chars israéliens sont entrés dans Deir el-Balah, selon Al Jazeera [2]. L'armée israélienne dit avoir tué 2 hommes armés près de la « ligne jaune », dans le sud [3].",
   "Plus de 40 Palestiniens ont été tués depuis l'arrivée de Gadi Eisenkot au pouvoir, début décembre [2].",
   "Sur le désarmement du Hamas, les sources divergent : selon le Times of Israel, le ministre de la Défense Avigdor Liberman aurait donné 3 mois au Hamas devant les envoyés du « Board of Peace » ; Al Jazeera parle de 4 mois fixés par Eisenkot [2][3]."
  ],
  "why": [
   "Ce qu'il faut retenir : le cessez-le-feu de 2025 tient sur le papier, mais les frappes continuent sous le nouveau gouvernement israélien, jusque sur un entrepôt de l'ONU [1][2].",
   "Le désarmement du Hamas est au cœur des discussions avec les envoyés internationaux. En fixant un délai, de 3 ou 4 mois selon les sources, Israël accroît la pression [2][3]."
  ],
  "forMe": "Pas d'effet direct pour toi. Mais une reprise de la guerre à Gaza relancerait les tensions dans une région déjà secouée par les conflits en mer Rouge et en Iran.",
  "figures": [
   {
    "value": "3 morts",
    "label": "dans l'entrepôt de l'ONU touché, selon la défense civile de Gaza",
    "src": 1
   },
   {
    "value": "40+",
    "label": "Palestiniens tués depuis l'arrivée d'Eisenkot, selon Al Jazeera",
    "src": 2
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "US News (Reuters)",
    "name": "US News (Reuters), « Israeli Shells Hit UN Warehouse in Gaza Killing Three, Gaza Civil Defence Says » (21 décembre 2026)",
    "url": "https://www.usnews.com/news/world/articles/2026-12-21/israeli-shells-hit-un-warehouse-in-gaza-killing-three-gaza-civil-defence-says"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Israeli attacks kill 4 in Gaza as Eisenkot continues Netanyahu's policies » (20 décembre 2026)",
    "url": "https://aljazeera.com/news/2026/12/20/israeli-attacks-kill-4-in-gaza-as-eisenkot-continues-netanyahus-policies"
   },
   {
    "short": "Times of Israel",
    "name": "Times of Israel, « Dec. 20 » (direct, 20 décembre 2026)",
    "url": "https://www.timesofisrael.com/liveblog-december-20-2026/"
   }
  ],
  "level": 2
 },
 {
  "id": "2026-12-21-soudan-gedaref-renforts-fsr-ethiopie",
  "date": "2026-12-21",
  "region": "Afrique",
  "theme": "geo",
  "zones": [
   "Afrique"
  ],
  "geo": [
   {
    "name": "Gedaref, Soudan",
    "label": "Soudan",
    "coords": [
     35.3833,
     14.0333
    ]
   }
  ],
  "title": "Soudan : l'armée envoie des renforts à Gedaref, face aux paramilitaires massés près de l'Éthiopie",
  "summary": "Samedi 19 décembre, l'armée soudanaise a envoyé des renforts dans l'État de Gedaref, à la frontière éthiopienne. Le gouverneur assure être prêt à repousser toute attaque des Forces de soutien rapide (FSR), les paramilitaires en guerre contre l'armée, signalées en nombre dans la région éthiopienne d'Amhara [1][2][3].",
  "points": [
   "Selon Sudan Tribune, les renforts viennent de la force « Bouclier du Soudan ». Le gouverneur, le général Mohamed Ahmed Hassan, promet une riposte forte à toute attaque des FSR « ou de l'Éthiopie » [2].",
   "Le ministère soudanais des Affaires étrangères accuse l'Éthiopie de soutenir les FSR et réclame une action internationale. Addis-Abeba dément tout soutien et dit respecter la souveraineté du Soudan [4].",
   "Une évaluation militaire citée par Al Jazeera juge qu'aucune attaque n'est imminente : les forces massées restent loin de la frontière [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : Al Jazeera se demande si un nouveau front va s'ouvrir entre l'armée et les FSR sur la frontière est. Le risque est double : une extension de la guerre civile, et l'implication d'un voisin, l'Éthiopie, que le gouvernement soudanais accuse déjà [3][4].",
   "Le gouvernement soudanais s'inquiète des « mouvements et rassemblements militaires » à sa frontière est. En envoyant des renforts avant toute attaque, l'armée veut dissuader les FSR d'ouvrir ce front [2][4]."
  ],
  "forMe": "Pas d'effet direct pour toi. Mais une guerre qui s'étend dans la Corne de l'Afrique alimente les déplacements de population et les besoins d'aide humanitaire.",
  "figures": [
   {
    "value": "19 décembre",
    "label": "arrivée des renforts de l'armée à Gedaref, selon Sudan Tribune",
    "src": 2
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « السودان.. والي القضارف يعلن جاهزية الولاية لصد أي هجوم للدعم السريع » (20 décembre 2026)",
    "url": "https://www.aljazeera.net/news/2026/12/20/%D8%A7%D9%84%D8%B3%D9%88%D8%AF%D8%A7%D9%86-%D9%88%D8%A7%D9%84%D9%8A-%D8%A7%D9%84%D9%82%D8%B6%D8%A7%D8%B1%D9%81-%D9%8A%D8%B9%D9%84%D9%86-%D8%AC%D8%A7%D9%87%D8%B2%D9%8A%D8%A9"
   },
   {
    "short": "Sudan Tribune",
    "name": "Sudan Tribune, « الجيش السوداني يدفع بتعزيزات من «درع السودان» إلى القضارف » (décembre 2026)",
    "url": "https://sudantribune.net/article/322513"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « حشود على حدود السودان وإثيوبيا.. هل تُفتح جبهة جديدة بين الجيش والدعم السريع؟ » (20 décembre 2026)",
    "url": "https://aljazeera.net/politics/2026/12/20/%D8%AD%D8%B4%D9%88%D8%AF-%D8%B9%D9%84%D9%89-%D8%AD%D8%AF%D9%88%D8%AF-%D8%A7%D9%84%D8%B3%D9%88%D8%AF%D8%A7%D9%86-%D9%88%D8%A5%D8%AB%D9%8A%D9%88%D8%A8%D9%8A%D8%A7-%D9%87%D9%84"
   },
   {
    "short": "Al-Quds Al-Arabi",
    "name": "Al-Quds Al-Arabi, « السودان: \"الدعم\" تحشد قرب حدود إثيوبيا وتكثف إطلاق المسيرات » (décembre 2026)",
    "url": "https://www.alquds.co.uk/%D8%A7%D9%84%D8%B3%D9%88%D8%AF%D8%A7%D9%86-%D8%A7%D9%84%D8%AF%D8%B9%D9%85-%D8%AA%D8%AD%D8%B4%D8%AF-%D9%82%D8%B1%D8%A8-%D8%AD%D8%AF%D9%88%D8%AF-%D8%A5%D8%AB%D9%8A%D9%88%D8%A8%D9%8A%D8%A7-%D9%88/"
   }
  ],
  "level": 2
 },
 {
  "id": "2026-12-21-maroc-onee-parc-eolien-bir-anzarane",
  "date": "2026-12-21",
  "region": "Afrique",
  "theme": "eco",
  "zones": [
   "Afrique"
  ],
  "geo": [
   {
    "name": "Bir Anzarane, Sahara occidental",
    "label": "Sahara occidental",
    "coords": [
     -14.53,
     23.89
    ]
   }
  ],
  "title": "Maroc : 763 millions de dirhams pour relier au réseau le parc éolien de Bir Anzarane, au Sahara occidental",
  "summary": "L'Office national de l'électricité et de l'eau potable (ONEE) a mis en service les lignes qui raccordent le parc éolien de Bir Anzarane au réseau électrique marocain. Coût : 763 millions de dirhams hors taxes, pour 270 km de lignes à très haute tension, dans le Sahara occidental, territoire disputé [1][2][3].",
  "points": [
   "L'ONEE, l'entreprise publique marocaine de l'électricité, a annoncé le raccordement le 18 décembre, repris par la presse le 20 décembre [1][2].",
   "Les travaux comprennent 270 km de lignes à 400 kilovolts (kV, de la très haute tension qui transporte le courant sur de longues distances) à double circuit, entre Boujdour et Bir Anzarane [3][4].",
   "Le poste électrique de Boujdour, qui fait le lien avec le reste du réseau, a été agrandi [3][4]."
  ],
  "why": [
   "Ce qu'il faut retenir : un parc éolien ne sert à rien sans lignes pour transporter son courant. Avec ce raccordement, l'électricité produite à Bir Anzarane pourra rejoindre le réseau national marocain, via le poste de Boujdour [1][3].",
   "L'enjeu est aussi politique : Bir Anzarane se trouve au Sahara occidental, territoire sous administration marocaine dont le statut est disputé. Un investissement public de cette taille y installe des infrastructures durables. Les articles consultés ne rapportent aucune réaction du Front Polisario ou de l'Algérie [1][4]."
  ],
  "forMe": "Pas d'effet direct pour toi. Mais le Sahara occidental reste un dossier sensible du Maghreb, que la France suit de près dans ses relations avec le Maroc et l'Algérie.",
  "figures": [
   {
    "value": "763 MDH",
    "label": "millions de dirhams hors taxes investis dans le raccordement",
    "src": 2
   },
   {
    "value": "270 km",
    "label": "de lignes à 400 kV entre Boujdour et Bir Anzarane",
    "src": 4
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Médias24",
    "name": "Médias24, « L'ONEE raccorde le parc éolien de Bir Anzarane au réseau électrique national » (20 décembre 2026)",
    "url": "https://medias24.com/2026/12/20/lonee-raccorde-le-parc-eolien-de-bir-anzarane-au-reseau-electrique-national-1805462"
   },
   {
    "short": "Le Matin",
    "name": "Le Matin, « L'ONEE met en service les infrastructures de raccordement du parc éolien de Bir Anzarane pour 763 MDH » (décembre 2026)",
    "url": "https://lematin.ma/economie/onee-763-mdh-pour-le-raccordement-du-parc-eolien-de-bir-anzarane/382029"
   },
   {
    "short": "H24info",
    "name": "H24info, « Énergie verte : l'ONEE raccorde le parc éolien de Bir Anzarane au réseau national » (décembre 2026)",
    "url": "https://h24info.ma/economie/energie-verte-onee-bir-anzarane/"
   },
   {
    "short": "The Moorish Times",
    "name": "The Moorish Times, « Bir Anzarane: ONEE connects the wind farm to the grid by 270 km of 400 kV lines » (décembre 2026)",
    "url": "https://moorishtimes.com/en/news/onee-bir-anzarane-raccordement"
   }
  ],
  "level": 2
 },
 {
  "id": "2026-12-21-etats-unis-trump-rapport-fraude-electorale",
  "date": "2026-12-21",
  "region": "Amériques",
  "theme": "geo",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Washington, États-Unis",
    "label": "États-Unis",
    "coords": [
     -77.0369,
     38.9072
    ]
   }
  ],
  "title": "États-Unis : Trump annonce un rapport « classifié » sur la fraude aux élections gagnées par les démocrates",
  "summary": "Le 20 décembre, Donald Trump a annoncé sur Truth Social la remise d'un rapport sur la fraude électorale et l'ingérence étrangère aux élections de mi-mandat du 3 novembre. Il le dit « complet et très précis », mais « temporairement classifié » [1][2][3].",
  "points": [
   "Trump attribue le mérite du rapport au directeur du renseignement national, Jay Clayton. Aucun résultat n'a été rendu public [1][3].",
   "Aux élections du 3 novembre, les démocrates ont pris le contrôle des deux chambres du Congrès, avec 228 sièges à la Chambre des représentants. Hakeem Jeffries doit en devenir le président le 3 janvier [5].",
   "Le 17 décembre, le Congrès a passé outre le veto de Trump sur une seconde loi Epstein, qui renforce l'obligation de publier les dossiers de l'affaire : 415 voix contre 5 à la Chambre, 98 contre 1 au Sénat [4][6]."
  ],
  "why": [
   "Ce qu'il faut retenir : Trump met en avant des soupçons de fraude sur des élections perdues par son camp, sans en dévoiler le contenu, au moment où il perd la main sur le Congrès [1][5]. Un rapport classifié n'est lisible que par des personnes habilitées : impossible de le vérifier pour l'instant.",
   "Le vote quasi unanime sur la loi Epstein montre que le Congrès peut déjà se dresser contre le président [4][6]."
  ],
  "forMe": "Un président en conflit ouvert avec son Congrès, c'est plus de blocages sur le budget, le commerce ou l'Ukraine, des sujets qui touchent l'Europe.",
  "figures": [
   {
    "value": "415 contre 5",
    "label": "vote de la Chambre pour passer outre le veto de Trump sur la loi Epstein",
    "src": 4
   },
   {
    "value": "228",
    "label": "sièges démocrates à la Chambre des représentants après le 3 novembre",
    "src": 5
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "3 janvier 2027",
    "what": "La nouvelle Chambre, à majorité démocrate, élit son président ; Hakeem Jeffries doit succéder à Mike Johnson [5]."
   }
  ],
  "sources": [
   {
    "short": "US News (Reuters)",
    "name": "US News, « Trump Says Report on Election Fraud, Foreign Interference Submitted on Time » (20 décembre 2026)",
    "url": "https://www.usnews.com/news/world/articles/2026-12-20/trump-says-report-on-election-fraud-foreign-interference-submitted-on-time"
   },
   {
    "short": "Washington Times",
    "name": "Washington Times, « Trump submits report on purported 2026 election fraud » (20 décembre 2026)",
    "url": "https://www.washingtontimes.com/news/2026/dec/20/trump-submits-report-purported-2026-election-fraud/"
   },
   {
    "short": "The Hill",
    "name": "The Hill, « Trump administration submits report on election fraud and foreign interference » (décembre 2026)",
    "url": "https://thehill.com/homenews/administration/6293261-trump-announces-voter-fraud-report/"
   },
   {
    "short": "NPR",
    "name": "NPR, « Congress overwhelmingly overrides Trump veto and passes second Epstein bill into law » (17 décembre 2026)",
    "url": "https://www.npr.org/2026/12/17/nx-s1-6083878/donald-trump-jeffrey-epstein-transparency"
   },
   {
    "short": "OPB/NPR",
    "name": "OPB/NPR, « Democrats win full control of Congress » (4 novembre 2026)",
    "url": "https://www.opb.org/article/2026/11/04/2026-midterms-democrats-win-the-senate/"
   },
   {
    "short": "ABC News",
    "name": "ABC News, article sur le veto de Trump contre la seconde loi de transparence Epstein (décembre 2026)",
    "url": "https://abcnews.com/Politics/trump-vetoes-2nd-epstein-files-transparency-act/story?id=138991561"
   }
  ],
  "level": 2
 },
 {
  "id": "2026-12-21-chili-kast-remaniement-chile-vamos",
  "date": "2026-12-21",
  "region": "Amériques",
  "theme": "geo",
  "zones": [
   "Amérique latine"
  ],
  "geo": [
   {
    "name": "Santiago, Chili",
    "label": "Chili",
    "coords": [
     -70.6693,
     -33.4489
    ]
   }
  ],
  "title": "Chili : Kast remanie son gouvernement pour la 4e fois en neuf mois et l'ouvre à la droite traditionnelle",
  "summary": "Le 18 décembre, le président chilien José Antonio Kast a remanié son gouvernement pour la quatrième fois depuis son entrée en fonction en mars. Il fait entrer deux figures de la coalition de droite Chile Vamos, au Travail et à l'Énergie, alors que sa popularité est au plus bas [1][2][6].",
  "points": [
   "Diego Schalper (RN) remplace Tomás Rau au Travail, et Guillermo Ramírez (UDI) prend l'Énergie. Les ministères de l'Économie et des Mines sont séparés ; Jorge Quiroz reste aux Finances [1][4][5][8].",
   "« Ce gouvernement est celui de tous les Chiliens, pas d'un parti ou d'un autre », a déclaré Kast, alors que son propre Parti républicain grince des dents [2].",
   "Le remaniement précédent datait du 4 décembre, avec le départ du ministre du Logement Iván Poduje. Selon l'institut Cadem, l'approbation de Kast est tombée à 22 %, son plus bas niveau depuis son arrivée [1][6]."
  ],
  "why": [
   "Ce qu'il faut retenir : Kast renonce au gouvernement de départ, centré sur son parti, et s'appuie désormais sur la droite traditionnelle de Chile Vamos pour élargir ses soutiens [5]. Deux remaniements dans le seul mois de décembre montrent un exécutif sous pression [1][8].",
   "Le choix du ministère du Travail n'est pas anodin : Kast a promis des mesures d'urgence contre le chômage dans la semaine qui suit le remaniement [3][7]."
  ],
  "forMe": "Le Chili est un grand producteur de cuivre et de lithium, métaux clés des batteries : son instabilité politique compte pour l'industrie européenne.",
  "figures": [
   {
    "value": "4e",
    "label": "remaniement depuis l'entrée en fonction de Kast en mars 2026",
    "src": 1
   },
   {
    "value": "22 %",
    "label": "d'approbation pour Kast selon Cadem, son plus bas niveau",
    "src": 6
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "Semaine du 21 décembre 2026",
    "what": "Kast a promis des mesures d'urgence contre le chômage [7]."
   }
  ],
  "sources": [
   {
    "short": "Infobae",
    "name": "Infobae, « Kast renovó por cuarta vez su Gabinete: cambió a los ministros de Trabajo y Energía » (18 décembre 2026)",
    "url": "https://www.infobae.com/america/america-latina/2026/12/18/kast-renovo-por-cuarta-vez-su-gabinete-cambio-a-los-ministros-de-trabajo-y-energia/"
   },
   {
    "short": "Radio U. de Chile",
    "name": "Radio Universidad de Chile, « Presidente Kast defiende cambio de gabinete: este es un gobierno de todos los chilenos, no de uno u otro partido » (18 décembre 2026)",
    "url": "https://radio.uchile.cl/2026/12/18/presidente-kast-defiende-cambio-de-gabinete-este-es-un-gobierno-de-todos-los-chilenos-no-de-uno-u-otro-partido/"
   },
   {
    "short": "Emol",
    "name": "Emol, « Cinco claves del cambio de gabinete » (18 décembre 2026)",
    "url": "https://www.emol.com/noticias/Nacional/2026/12/18/1220278/cinco-claves-cambio-de-gabinete.html"
   },
   {
    "short": "BioBioChile",
    "name": "BioBioChile, « Cambio de gabinete: Schalper y Ramírez llegan al gobierno » (17 décembre 2026)",
    "url": "https://www.biobiochile.cl/noticias/nacional/chile/2026/12/17/cambio-de-gabinete-schalper-y-remirez-llegan-al-gobierno-y-kast-evalua-mover-a-rincon.shtml"
   },
   {
    "short": "El Dínamo",
    "name": "El Dínamo, « A 282 días de asumir, Kast le suelta la mano a su diseño original de gobierno y empodera a Chile Vamos » (18 décembre 2026)",
    "url": "https://www.eldinamo.cl/reportajes/2026/12/18/a-282-dias-de-asumir-kast-le-suelta-la-mano-a-su-diseno-original-de-gobierno-y-empodera-a-chile-vamos/"
   },
   {
    "short": "CNN Chile",
    "name": "CNN Chile, « Cadem: aprobación de Kast cae 7 puntos y llega a 22%, su nivel más bajo desde que asumió » (13 décembre 2026)",
    "url": "https://www.cnnchile.com/pais/cadem-aprobacion-de-kast-cae-7-puntos-y-llega-a-22-su-nivel-mas-bajo-desde-que-asumio/"
   },
   {
    "short": "El Desconcierto",
    "name": "El Desconcierto, « Kast se refuerza con Chile Vamos en cuarto cambio de gabinete y anuncia medidas en medio de crisis » (décembre 2026)",
    "url": "https://eldesconcierto.cl/actualidad/kast-se-refuerza-chile-vamos-cuarto-cambio-gabinete-y-anuncia-medidas-medio-crisis-n5465031"
   },
   {
    "short": "El Ciudadano",
    "name": "El Ciudadano, « Four cabinet reshuffles in nine months, two in just nine days: Kast reshuffles team while Quiroz remains in Finance » (18 décembre 2026)",
    "url": "https://www.elciudadano.com/actualidad/four-cabinet-reshuffles-in-nine-months-two-in-just-nine-days-kast-reshuffles-team-while-quiroz-remains-in-finance/12/18/"
   }
  ],
  "level": 2
 },
 {
  "id": "2026-12-21-tempete-diane-espagne-france",
  "date": "2026-12-21",
  "region": "Europe",
  "theme": "eco",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Saint-Sébastien, Espagne",
    "label": "Espagne",
    "coords": [
     -1.9812,
     43.3183
    ]
   }
  ],
  "title": "Tempête Diane : un disparu à Saint-Sébastien, une vague de 19,9 mètres et des foyers privés de courant",
  "summary": "Les 19 et 20 décembre, la tempête Diane a frappé le nord de l'Espagne, en alerte rouge, et la côte atlantique française. À Saint-Sébastien, un homme tombé dans la rivière Urumea est porté disparu. Une bouée a mesuré une vague de 19,9 mètres dans le golfe de Gascogne [1][2].",
  "points": [
   "À Saint-Sébastien, les recherches ont été suspendues dimanche à cause de la météo. À Barcelone, une scène dressée devant la Sagrada Família s'est en partie effondrée, faisant un blessé [1][2].",
   "Les rafales ont dépassé 110 km/h sur le littoral atlantique français [3].",
   "À La Plaine-sur-Mer (Loire-Atlantique), environ 550 foyers ont été privés d'électricité plus de 24 heures. Des coupures ont aussi touché les environs de Concarneau, où un bateau s'est échoué [4][5].",
   "Le tunnel du Somport, entre la France et l'Espagne, a été fermé aux poids lourds à cause de la neige [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : Diane a surtout frappé le golfe de Gascogne, entre la Bretagne et le Pays basque espagnol, avec des vagues hors normes [2][3].",
   "Le coût est d'abord local : lignes électriques à réparer, routes fermées, commerces et transports perturbés. La protection civile espagnole prévoit une météo instable jusqu'au mardi 22 décembre [1]."
  ],
  "forMe": "Si tu circules dans l'Ouest ou vers l'Espagne ces jours-ci, vérifie la météo et l'état des routes avant de partir [1].",
  "figures": [
   {
    "value": "19,9 m",
    "label": "hauteur d'une vague mesurée par une bouée dans le golfe de Gascogne",
    "src": 2
   },
   {
    "value": "550",
    "label": "foyers privés d'électricité plus de 24 heures à La Plaine-sur-Mer",
    "src": 4
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "Jusqu'au 22 décembre 2026",
    "what": "La protection civile espagnole prévoit une météo instable jusqu'à mardi [1]."
   }
  ],
  "sources": [
   {
    "short": "franceinfo (AFP)",
    "name": "franceinfo (AFP), « Un homme porté disparu en Espagne et des perturbations en France après le passage de la tempête Diane » (20 décembre 2026)",
    "url": "https://www.franceinfo.fr/environnement/evenements-meteorologiques-extremes/un-homme-porte-disparu-en-espagne-et-des-perturbations-en-france-apres-la-tempete-diane_8337780.html"
   },
   {
    "short": "Boursorama (AFP)",
    "name": "Boursorama (AFP), « Tempête Diane : un disparu en Espagne, des perturbations en France » (20 décembre 2026)",
    "url": "https://www.boursorama.com/actualite-economique/actualites/tempete-diane-un-disparu-en-espagne-des-perturbations-en-france-0bfea7da4c8f7a1aaf186cfd83e99020"
   },
   {
    "short": "franceinfo",
    "name": "franceinfo, « En images. Vagues hautes de 20 m, rafales de vent dépassant 110 km/h… La tempête Diane a balayé le littoral atlantique » (20 décembre 2026)",
    "url": "https://www.franceinfo.fr/environnement/evenements-meteorologiques-extremes/tempetes/en-images-vagues-hautes-de-20-m-rafales-de-vent-depassant-110-km-h-la-tempete-diane-a-balaye-le-littoral-atlantique_8337324.html"
   },
   {
    "short": "Ouest-France",
    "name": "Ouest-France, « Tempête Diane : 550 foyers ont été privés d'électricité durant 24 heures ce week-end à La Plaine-sur-Mer » (20 décembre 2026)",
    "url": "https://www.ouest-france.fr/pays-de-la-loire/la-plaine-sur-mer-44770/tempete-diane-550-foyers-ont-ete-prives-delectricite-durant-24-heures-ce-week-end-a-la-plaine-sur-mer-23c44130-fc98-11f1-ac39-07ca3283b1bc"
   },
   {
    "short": "Ouest-France",
    "name": "Ouest-France, « Bateau échoué, coupures d'électricité… À Concarneau et dans les environs, quelques dégâts après la tempête Diane » (20 décembre 2026)",
    "url": "https://www.ouest-france.fr/bretagne/concarneau-29900/bateau-echoue-coupures-delectricite-a-concarneau-et-dans-les-environs-quelques-degats-apres-la-tempete-diane-d79472d4-fc7a-11f1-ac39-07ca3283b1bc"
   }
  ],
  "level": 2
 },
 {
  "id": "2026-12-09-ubisoft-tencent-448-millions-dette",
  "date": "2026-12-09",
  "region": "Europe",
  "theme": "fin",
  "zones": [
   "Europe",
   "Asie"
  ],
  "geo": [
   {
    "coords": [
     2.4183,
     48.8421
    ],
    "name": "Saint-Mandé, France",
    "label": "France"
   },
   {
    "coords": [
     114.0579,
     22.5431
    ],
    "name": "Shenzhen, Chine",
    "label": "Chine"
   }
  ],
  "title": "Ubisoft appelle encore Tencent à la rescousse : 448 millions d'euros pour payer sa dette, l'action bondit de 16,6 %",
  "summary": "Le 9 décembre, l'éditeur français d'Assassin's Creed a annoncé que le géant chinois Tencent allait lui apporter 448 millions d'euros en trois morceaux : des actions et des obligations de sa filiale Vantage Studios, et des obligations convertibles d'Ubisoft. Objectif : rembourser 675 millions d'euros d'obligations dus en novembre 2027 [1][2][5].",
  "points": [
   "Le conseil d'administration d'Ubisoft a approuvé l'accord le 8 décembre et l'a annoncé le 9 : environ 448 millions d'euros apportés par Tencent, en trois tranches [1].",
   "Tranche 1 : 175 millions d'euros d'actions nouvelles de Vantage Studios, la filiale qui regroupe Assassin's Creed, Far Cry et Rainbow Six. Tranche 2 : 175 millions d'euros d'obligations de Vantage convertibles en actions [1][4][8].",
   "Tranche 3 : 98 millions d'euros d'OCEANE émises par Ubisoft elle-même, des obligations à dix ans qui rapportent 3,6 % par an et peuvent être changées en actions Ubisoft à 7,20 euros, soit 98,9 % au-dessus du cours moyen des trente séances d'avant [2][4].",
   "La part de Tencent dans Vantage passe de 26,32 % à 29,56 %, et à 32,53 % si toutes les obligations sont converties [1][2]. En échange, Ubisoft s'engage à garder la majorité de Vantage pendant quatre ans, au lieu de deux [1].",
   "Tencent ne peut pas dépasser 9,99 % du capital ou des droits de vote d'Ubisoft jusqu'en septembre 2030, en vertu d'un engagement signé en 2022 : il ne pourra pas convertir ses OCEANE au-delà de ce seuil [4].",
   "L'argent servira surtout à refinancer la dette : un emprunt obligataire de 675 millions d'euros arrive à échéance en novembre 2027, sur environ 1,19 milliard d'euros de dette au total selon Reuters [1][5]. C'est le premier des deux volets du plan de refinancement [2].",
   "Le 10 décembre, l'action a gagné 16,62 % à 3,522 euros, contre 3,02 euros la veille au soir, selon les données d'Euronext [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : Ubisoft ne lève pas cet argent pour faire de nouveaux jeux, mais pour pouvoir rembourser ses créanciers. Au premier semestre de son exercice 2026-27, le groupe a perdu 254,5 millions d'euros, et ses ventes (« net bookings ») ont reculé de 16,5 %, à 644,7 millions [7][12].",
   "Le montage dit beaucoup de qui a le pouvoir. L'essentiel de l'argent, 350 millions sur 448, entre par Vantage Studios, la filiale où sont les grandes séries du groupe, et non par Ubisoft : Tencent prend du poids là où se trouve la valeur, tout en restant sous 10 % dans la maison mère, où la famille Guillemot garde la main [1][4].",
   "Pour Tencent, c'est un pari à bas risque : ses obligations convertibles lui rapportent un intérêt (3,6 % par an pour celles d'Ubisoft), et ne deviennent des actions que si le cours fait plus que doubler [2][4]. Si Ubisoft va mal, Tencent est créancier, donc remboursé avant les actionnaires.",
   "C'est la quatrième fois en huit ans que Tencent entre plus avant chez Ubisoft : 5 % du capital en 2018, une part de la holding familiale en 2022, 1,16 milliard d'euros dans Vantage en 2025, et maintenant 448 millions [8][9][11]."
  ],
  "forMe": "Si tu joues à Assassin's Creed, Far Cry ou Rainbow Six, ces jeux appartiennent désormais à une filiale détenue à près de 30 % par Tencent [1][8]. Pour l'épargnant, l'action Ubisoft reste très risquée : elle a bondi de 16,6 % en un jour, mais à 3,5 euros elle est encore loin des 7,20 euros auxquels Tencent accepterait de devenir actionnaire [2][3].",
  "figures": [
   {
    "value": "448 M€",
    "label": "apportés par Tencent, en trois tranches",
    "src": 1
   },
   {
    "value": "+16,62 %",
    "label": "la hausse de l'action Ubisoft le 10 décembre, à 3,522 euros",
    "src": 3
   },
   {
    "value": "29,56 %",
    "label": "la part de Tencent dans Vantage Studios après l'opération (32,53 % après conversion)",
    "src": 1
   },
   {
    "value": "675 M€",
    "label": "d'obligations à rembourser en novembre 2027",
    "src": 5
   }
  ],
  "deep": {
   "context": {
    "title": "Suivre l'argent : d'où viennent les 448 millions, et où ils vont",
    "paragraphs": [
     "L'argent vient de Tencent, le groupe chinois de Shenzhen connu pour WeChat et pour être le premier investisseur mondial du jeu vidéo. Il ne passe pas par la Bourse : c'est une opération réservée, négociée en tête-à-tête, qui doit encore recevoir le feu vert des autorités et se terminer « dans les prochains mois » [1].",
     "Les 448 millions prennent trois formes différentes [1][4] : 175 millions en actions de Vantage (de l'argent qui ne se rembourse jamais, contre une part de propriété), 175 millions en obligations de Vantage sur trois ans sans intérêt (un prêt que Tencent pourra transformer en actions), et 98 millions en OCEANE d'Ubisoft sur dix ans à 3,6 % (un prêt qui rapporte, transformable en actions Ubisoft à 7,20 euros).",
     "Le prix implicite de Vantage n'a pas bougé depuis 2025 : passer de 26,32 % à 29,56 % du capital en apportant 175 millions revient à valoriser la filiale autour de 3,8 milliards d'euros avant l'apport (calcul Geonomix à partir des pourcentages publiés), le même niveau qu'en novembre 2025 [1][8].",
     "Où va l'argent : principalement au remboursement de la dette, à commencer par les 675 millions d'obligations de novembre 2027 [1][5]. Un second volet de refinancement doit suivre, et Ubisoft vise un retour à un flux de trésorerie positif à partir de l'exercice 2027-28 [2]."
    ]
   },
   "explainer": {
    "title": "Comment ça marche : l'OCEANE, un prêt qui peut devenir une action",
    "text": "Une OCEANE (obligation convertible ou échangeable en actions nouvelles ou existantes) est d'abord un prêt : Ubisoft emprunte 98 millions d'euros à Tencent et lui verse 3,6 % d'intérêts par an pendant dix ans [4]. Mais le prêteur a une option : au lieu d'être remboursé, il peut demander des actions, au prix fixé d'avance de 7,20 euros [2]. Si l'action reste sous ce prix, il garde son prêt et ses intérêts ; si elle le dépasse nettement, il convertit et profite de la hausse. Pour l'entreprise, c'est un emprunt moins cher qu'une obligation classique, car l'option a de la valeur pour le prêteur. Pour les actionnaires actuels, le risque est la dilution : en cas de conversion, de nouvelles actions sont créées et chacun possède une plus petite part du gâteau. Ici, le prix de 7,20 euros, plus du double du cours [3], et le plafond de 9,99 % imposé à Tencent [4] limitent ce risque."
   }
  },
  "past": {
   "title": "Tencent et Ubisoft : quatre entrées en huit ans",
   "items": [
    {
     "when": "Mars 2018",
     "what": "Vivendi, qui menaçait de prendre le contrôle d'Ubisoft, vend toute sa part de 27,3 % pour environ 2 milliards d'euros ; Tencent en reprend 5 % pour près de 370 millions d'euros [9].",
     "lesson": "Tencent est d'abord entré comme allié de la famille Guillemot, pour l'aider à rester maîtresse chez elle [9]."
    },
    {
     "when": "Septembre 2022",
     "what": "Tencent entre au capital de Guillemot Brothers, la société de la famille qui contrôle Ubisoft, et s'engage à ne pas dépasser 9,99 % d'Ubisoft pendant huit ans [4][11].",
     "lesson": "Le plafond de 2022 explique pourquoi l'argent de 2025 et 2026 passe par la filiale Vantage plutôt que par Ubisoft [4]."
    },
    {
     "when": "Novembre 2025",
     "what": "Tencent finalise un apport de 1,16 milliard d'euros pour 26,32 % de Vantage Studios, valorisée 3,8 milliards d'euros [8].",
     "lesson": "Un an plus tard, il faut remettre de l'argent : le premier apport n'a pas suffi à régler la question de la dette [5][8]."
    }
   ]
  },
  "next": [
   {
    "when": "Dans les prochains mois",
    "what": "Finalisation de l'opération, après l'examen des autorités de régulation [1]."
   },
   {
    "when": "Novembre 2027",
    "what": "Remboursement de l'emprunt obligataire de 675 millions d'euros [5]."
   },
   {
    "when": "Exercice 2027-28",
    "what": "Retour visé à un flux de trésorerie disponible positif [2]."
   }
  ],
  "dossiers": [],
  "culture": [],
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Ubisoft",
     "ticker": "UBI",
     "move": "+16,62 %",
     "why": "+16,62 % le 10 décembre, à 3,522 euros : le risque de ne pas pouvoir rembourser en 2027 recule [3]."
    }
   ]
  },
  "sources": [
   {
    "short": "Ubisoft (communiqué)",
    "name": "Ubisoft, « Ubisoft annonce un investissement d'environ 450 millions d'euros de Tencent à l'appui de sa feuille de route stratégique », GlobeNewswire (9 décembre 2026)",
    "url": "https://www.globenewswire.com/news-release/2026/12/09/3418564/0/fr/ubisoft-annonce-un-investissement-d-environ-450-millions-d-euros-de-tencent-a-l-appui-de-sa-feuille-de-route-strat%C3%A9gique.html"
   },
   {
    "short": "Idéal Investisseur",
    "name": "Idéal Investisseur, « Ubisoft : Tencent s'engage à investir 448 M€, premier volet du plan de refinancement » (décembre 2026)",
    "url": "https://www.ideal-investisseur.fr/actions-b/ubisoft-tencent-sengage-a-investir-448-m-premier-volet-du-plan-de-refinancement/31381.html"
   },
   {
    "short": "Médiaterranée",
    "name": "Médiaterranée, « Ubisoft grimpe de 16,62 % au lendemain de l'accord avec Tencent » (décembre 2026)",
    "url": "https://www.mediaterranee.com/1042026-ubisoft-grimpe-de-1662-au-lendemain-de-laccord-avec-tencent.html"
   },
   {
    "short": "France Épargne",
    "name": "France Épargne, « Ubisoft bondit en Bourse : Tencent injecte 448 millions d'euros pour refinancer sa dette » (décembre 2026)",
    "url": "https://www.france-epargne.fr/news/ubisoft-bondit-en-bourse-tencent-injecte-448-millions-deuros-pour-refinancer-sa-dette"
   },
   {
    "short": "AI Weekly (Reuters)",
    "name": "AI Weekly, d'après Reuters et LSEG, « Tencent Invests €448M in Ubisoft to Refinance 2027 Bonds » (décembre 2026)",
    "url": "https://aiweekly.co/alerts/tencent-invests-448m-in-ubisoft-to-refinance-2027-bonds"
   },
   {
    "short": "TechQuire",
    "name": "TechQuire, « Tencent, Ubisoft, Vantage Studios : the €448 million deal » (décembre 2026)",
    "url": "https://tech-quire.com/articles/tencent-ubisoft-vantage-studios-448-million-deal/"
   },
   {
    "short": "Insider Gaming",
    "name": "Insider Gaming, « Ubisoft reports €254 million loss as net bookings fall » (novembre 2026)",
    "url": "https://insider-gaming.com/ubisoft-reports-254-million-loss-net-bookings-fall/"
   },
   {
    "short": "Option Finance",
    "name": "Option Finance, « Ubisoft annonce la finalisation de l'investissement de Tencent dans Vantage Studios » (21 novembre 2025)",
    "url": "https://www.optionfinance.fr/info-financiere-en-continu/d/2025-11-21-ubisoft-annonce-la-finalisation-de-linvestissement-de-tencent-dans-vantage-studios.html"
   },
   {
    "short": "Reuters (Business Standard)",
    "name": "Reuters, via Business Standard, « Vivendi selling Ubisoft stake for $2.45 billion, ends battle for control » (22 mars 2018)",
    "url": "https://business-standard.com/article/reuters/vivendi-selling-ubisoft-stake-for-2-45-billion-ends-battle-for-control-118032200303_1.html"
   },
   {
    "short": "Frenchweb",
    "name": "Frenchweb, « Ubisoft : de la sortie de Vivendi aux 448 millions d'euros du refinancement, comment Tencent a gagné en influence » (décembre 2026)",
    "url": "https://www.frenchweb.fr/ubisoft-de-la-sortie-de-vivendi-aux-448-millions-d-euros-du-refinancement-comment-tencent-a-gagne-en-influence/900000111"
   },
   {
    "short": "GamesBeat",
    "name": "GamesBeat, « Ubisoft beefs up ties to Tencent through sale of Guillemot Brothers Ltd stake » (septembre 2022)",
    "url": "https://gamesbeat.com/ubisoft-beefs-up-ties-to-tencent-through-sale-of-guillemot-brothers-ltd-stake/"
   },
   {
    "short": "Il Sole 24 Ore",
    "name": "Il Sole 24 Ore, « Deep red in Paris for Ubisoft video games » (novembre 2026)",
    "url": "https://en.ilsole24ore.com/art/deep-red-paris-ubisoft-video-games-AJKXxENC"
   }
  ],
  "analyse": {
   "intro": "Ce qu'il faut regarder : Ubisoft gagne du temps, pas de l'argent. L'apport de Tencent repousse le mur de la dette de 2027 [1][5], mais ne change rien aux pertes, 254,5 millions d'euros au premier semestre [7]. La Bourse a salué la bouffée d'air (+16,62 %) [3] ; reste à savoir si les jeux suivront.",
   "graph": [
    {
     "sym": "UBI.PA",
     "name": "Ubisoft, à Paris",
     "bench": "^FCHI",
     "at": "2026-12-09"
    },
    {
     "sym": "0700.HK",
     "name": "Tencent, à Hong Kong",
     "at": "2026-12-09"
    }
   ],
   "cours": {
    "name": "Ubisoft (UBI), en euros",
    "unit": "€",
    "points": [
     {
      "d": "9 déc.",
      "v": 3.02,
      "src": 3
     },
     {
      "d": "10 déc.",
      "v": 3.522,
      "src": 3
     }
    ],
    "ref": {
     "label": "Prix de conversion des OCEANE",
     "v": 7.2,
     "src": 2
    },
    "note": "L'action a clôturé à 3,02 euros le 9 décembre, jour de l'annonce, puis à 3,522 euros le lendemain, en hausse de 16,62 % [3]. Le prix auquel Tencent pourra changer ses OCEANE en actions, 7,20 euros, est plus de deux fois plus haut [2]."
   },
   "valo": [
    {
     "value": "448 M€",
     "label": "au total : 175 M€ d'actions Vantage, 175 M€ d'obligations convertibles Vantage, 98 M€ d'OCEANE Ubisoft [1][4]."
    },
    {
     "value": "7,20 €",
     "label": "le prix de conversion des OCEANE, 98,9 % au-dessus du cours moyen des trente séances d'avant [2]."
    },
    {
     "value": "≈ 3,8 Md€",
     "label": "la valeur de Vantage avant l'apport, déduite du passage de 26,32 % à 29,56 % pour 175 M€ : calcul Geonomix [1], au niveau de 2025 [8]."
    },
    {
     "value": "3,6 %",
     "label": "l'intérêt annuel des OCEANE sur dix ans ; les obligations de Vantage, elles, ne rapportent rien [1][4]."
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Les acheteurs du 10 décembre",
      "role": "le marché",
      "stance": "achat",
      "what": "ont fait gagner 16,62 % à l'action en une séance [3] : le risque de ne pas pouvoir rembourser les 675 millions de 2027 recule [5]."
     },
     {
      "who": "Tencent",
      "role": "l'investisseur",
      "stance": "achat",
      "what": "accepte de prêter à 3,6 % et de ne devenir actionnaire qu'à 7,20 euros [2][4] : un pari prudent, payé en intérêts si l'action stagne, gagnant si elle fait plus que doubler."
     },
     {
      "who": "TechQuire",
      "role": "site d'analyse",
      "stance": "neutre",
      "what": "souligne que l'accord règle la question de la dette sans réparer le compte de résultat : il faut encore des jeux qui se vendent [6]."
     }
    ],
    "lecture": "Ici, les avis ne portent pas sur le même horizon. À court terme, le refinancement rassure [3]. À long terme, tout dépend des ventes : elles ont baissé de 16,5 % au premier semestre [12]. Et Tencent, qui avance pas à pas depuis 2018, est le seul à gagner dans tous les cas [9][10]."
   },
   "risques": [
    "Ce n'est que le premier volet : le second reste à présenter [2].",
    "L'opération attend encore le feu vert des régulateurs [1].",
    "Les pertes continuent : 254,5 millions d'euros au premier semestre 2026-27 [7].",
    "Tencent pèse de plus en plus dans Vantage, où sont les grandes séries du groupe : jusqu'à 32,53 % en cas de conversion [1]."
   ]
  }
 },
 {
  "id": "2026-12-09-fed-hausse-taux-warsh-defie-trump",
  "date": "2026-12-09",
  "region": "Amériques",
  "theme": "eco",
  "zones": [
   "Amérique du Nord",
   "Europe",
   "Asie",
   "Amérique latine"
  ],
  "impact": "monde",
  "geo": [
   {
    "coords": [
     -77.0459,
     38.8928
    ],
    "name": "Washington, États-Unis",
    "label": "États-Unis"
   }
  ],
  "title": "La Fed de Kevin Warsh remonte ses taux à 4-4,25 %, à l'unanimité, malgré l'e-mail de Trump qui exigeait une baisse",
  "summary": "Mercredi 9 décembre, la Réserve fédérale américaine (Fed) a relevé son taux directeur d'un quart de point, à une fourchette de 4,00 % à 4,25 %. Les 12 membres votants étaient d'accord. C'est sa deuxième hausse de l'année, alors que Donald Trump réclamait une forte baisse. Elle prévoit encore deux hausses en 2027 [1][2][3].",
  "points": [
   "Le comité de politique monétaire de la Fed a fait passer son taux directeur de 3,75-4,00 % à 4,00-4,25 %, par 12 voix contre 0. C'est la deuxième hausse sous la présidence de Kevin Warsh, après celle du 16 septembre ; la Fed avait fait une pause en octobre [2][3].",
   "Les 18 responsables qui participent à la réunion, votants ou non, ont approuvé la hausse, selon CNBC [1]. Les marchés s'y attendaient : avant l'annonce, ils lui donnaient environ 95 % de chances [6].",
   "Leurs prévisions placent le taux à 4,6 % fin 2027, soit deux nouvelles hausses d'un quart de point. Huit des 18 responsables en voient même une troisième [2][3].",
   "Kevin Warsh a jugé l'inflation encore « trop élevée » [3]. Il veut la voir « revenir vers notre objectif, clairement et assez vite » [5]. Hors énergie et alimentation, elle atteint 3,3 % sur un an, poussée par l'essence plus chère depuis la guerre en Iran [3].",
   "Quelques jours avant, Natalie Harp, une collaboratrice de Donald Trump, avait envoyé un e-mail aux gouverneurs de la Fed pour transmettre sa demande de fortes baisses de taux [1]. Selon le New York Times, le texte était mot pour mot celui que Trump a ensuite publié [4]. Warsh a dit ne pas l'avoir reçu lui-même, mais en avoir été informé par ses collègues [1][4].",
   "La Fed a aussi relevé le taux qu'elle verse aux banques sur leurs réserves, à 4,15 %, et son taux de prêt aux banques, à 4,25 %, à partir du jeudi 10 décembre [2].",
   "Avant l'annonce, Wall Street était stable (S&P 500 à 7 255 points) et le taux à 10 ans de l'État américain reculait autour de 4,98 % [6][7]."
  ],
  "why": [
   "Ce qu'il faut retenir : la banque centrale la plus puissante du monde montre qu'elle décide seule, même contre le président qui a nommé son chef. Pour les marchés, c'est un signal d'indépendance, mais aussi de crédit cher plus longtemps [1][4].",
   "Une hausse des taux renchérit les emprunts des ménages et des entreprises. Ils dépensent moins, et les prix montent moins vite. C'est l'outil de la Fed contre une inflation que la guerre en Iran a relancée via l'essence [3].",
   "Le bras de fer avec la Maison-Blanche devient public. Trump avait réclamé une baisse « géante » [2]. L'e-mail de sa collaboratrice aux gouverneurs a été jugé « inapproprié » par des observateurs, et des gouverneurs comme Lisa Cook et Michael Barr s'inquiètent de plus en plus de l'inflation [4].",
   "La décision pèse sur le monde entier, car les taux américains guident le dollar et le coût des emprunts ailleurs. Après la hausse, le taux à 10 ans est resté sous 5 % [5]."
  ],
  "forMe": "Des taux plus hauts aux États-Unis renforcent souvent le dollar face à l'euro : un voyage ou un achat en dollars te coûterait plus cher. Ils pèsent aussi sur les Bourses mondiales, donc sur ton épargne en actions.",
  "figures": [
   {
    "value": "4-4,25 %",
    "label": "le nouveau taux directeur de la Fed, contre 3,75-4 % avant",
    "src": 2
   },
   {
    "value": "12 contre 0",
    "label": "le vote du comité de la Fed pour la hausse",
    "src": 2
   },
   {
    "value": "3,3 %",
    "label": "l'inflation hors énergie et alimentation sur un an",
    "src": 3
   }
  ],
  "dossiers": [
   "inflation-taux",
   "dollar"
  ],
  "culture": [],
  "next": [
   {
    "when": "2027",
    "what": "Deux nouvelles hausses d'un quart de point sont prévues par les responsables de la Fed, pour un taux de 4,6 % fin 2027 [3]."
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Official_portrait_of_Kevin_M._Warsh.jpg/1280px-Official_portrait_of_Kevin_M._Warsh.jpg",
   "alt": "Portrait officiel de Kevin Warsh, président de la Réserve fédérale américaine",
   "caption": "Kevin Warsh, président de la Fed, sur son portrait officiel de membre du conseil des gouverneurs (juin 2026)",
   "credit": "Photo : Federal Reserve, domaine public, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "CNBC",
    "name": "CNBC, « Fed hikes rates and signals two more coming in 2027. Watch Chairman Warsh live » (9 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/09/fed-rate-decision-december-2026-live-updates.html"
   },
   {
    "short": "Reuters (Yahoo Finance)",
    "name": "Yahoo Finance (Reuters), « Fed unanimously raises rates; Treasury yields pull back » (9 décembre 2026)",
    "url": "https://finance.yahoo.com/economy/policy/articles/instant-view-fed-unanimously-raises-191427709.html"
   },
   {
    "short": "AP (Yahoo Finance)",
    "name": "Yahoo Finance (AP), « Federal Reserve raises rates again, with 2 more hikes expected in 2027 » (9 décembre 2026)",
    "url": "https://finance.yahoo.com/economy/policy/articles/federal-expected-raise-interest-rates-101238447.html"
   },
   {
    "short": "Time",
    "name": "Time, « Fed Raises Interest Rates Despite Trump’s Call for a Cut » (9 décembre 2026)",
    "url": "https://time.com/article/2026/12/09/trump-federal-reserve-rate-hike-kevin-warsh-inflation"
   },
   {
    "short": "Kiplinger",
    "name": "Kiplinger, « December Fed Meeting: Live Updates and Commentary » (9 décembre 2026)",
    "url": "https://www.kiplinger.com/investing/live/december-fed-meeting-2026-updates-and-commentary"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Treasury yields edge lower ahead Fed interest rate decision » (9 décembre 2026)",
    "url": "https://www.cnbc.com/amp/2026/12/09/treasury-yields-bonds-fed.html"
   },
   {
    "short": "Reuters (Euronext)",
    "name": "Euronext (Reuters), « Stocks near flat, US yields ease ahead of Fed » (9 décembre 2026)",
    "url": "https://live.euronext.com/en/financial-news/stocks-near-flat-us-yields-ease-ahead-fed"
   }
  ]
 },
 {
  "id": "2026-12-09-iran-sanctions-bessent-petrole",
  "date": "2026-12-09",
  "region": "Moyen-Orient",
  "theme": "mix",
  "zones": [
   "Moyen-Orient",
   "Amérique du Nord",
   "Europe",
   "Asie"
  ],
  "impact": "monde",
  "geo": [
   {
    "coords": [
     -77.0365,
     38.8977
    ],
    "name": "Washington, États-Unis",
    "label": "États-Unis"
   },
   {
    "coords": [
     56.25,
     26.57
    ],
    "name": "Détroit d'Ormuz, Iran",
    "label": "Iran"
   }
  ],
  "title": "Iran : Washington promet « un règlement de comptes » économique, Téhéran n'a plus « une goutte » de pétrole en mer et le baril remonte",
  "summary": "Mardi 8 décembre, le secrétaire américain au Trésor, Scott Bessent, a annoncé de nouvelles sanctions contre un réseau qui transportait du pétrole iranien et affirmé que l'Iran n'avait plus de brut en mer. Dans le détroit d'Ormuz, les attaques de pétroliers continuent, et le Brent a repris 1 % [1][2][9].",
  "points": [
   "Le Trésor a sanctionné 11 personnes, 21 sociétés et deux pétroliers liés à Viktor Baranskyi, ancien député ukrainien devenu citoyen russe. Selon Washington, ce réseau faisait passer du pétrole iranien à travers le blocus naval américain, au profit des Gardiens de la révolution [1][4].",
   "Ce réseau exploitait aussi le Bella 1, pétrolier saisi en janvier dans l'Atlantique Nord par les garde-côtes américains alors qu'il emmenait du pétrole iranien au Venezuela [1].",
   "« Les 100 premiers jours de cette campagne ont été une démonstration extraordinaire de la puissance économique américaine, les 100 prochains seront un règlement de comptes », a déclaré Scott Bessent, en visant aussi les avoirs à l'étranger des dirigeants iraniens [1][2]. La campagne, baptisée « Economic Outcast », a été lancée le 24 août [1].",
   "Selon lui, l'Iran n'a plus de pétrole sur l'eau pour la première fois depuis qu'il exporte du brut et perdra tous ses revenus pétroliers fin décembre ; il prévoit un recul de 25 % du PIB iranien sur l'exercice qui finit en mars 2027 [2][3]. « C'est une dépression. L'inflation dépasse 100 % », a-t-il dit [3].",
   "La veille, le Trésor avait pourtant retiré de sa liste noire huit pétroliers liés à l'Iran, construits entre 1992 et 2004 et jugés trop vieux pour naviguer [5].",
   "Lundi 7 décembre, les Gardiens de la révolution ont affirmé que trois pétroliers avaient sauté sur des mines en empruntant une route non autorisée. L'agence maritime britannique UKMTO a, elle, signalé deux navires touchés par des projectiles inconnus, dont un méthanier en feu, sans victime [6].",
   "À Londres, le Brent a gagné 86 cents (+1 %) mardi, à 90,75 dollars le baril, mettant fin à trois jours de baisse [9]."
  ],
  "why": [
   "Ce qu'il faut retenir : les États-Unis misent sur l'asphyxie économique de l'Iran plutôt que sur la guerre, et l'Iran répond en gardant Ormuz fermé.",
   "Le vice-président américain JD Vance a estimé que la menace actuelle contre les soldats américains près du détroit ne justifiait pas de grandes opérations de combat [7]. Côté iranien, le porte-parole des Affaires étrangères, Esmaïl Baghaï, a qualifié les propos de Bessent d'« épisode honteux de la morale politique américaine », et le ministre Abbas Araghchi a assuré que la « balle est entièrement dans le camp américain » [7][8].",
   "Araghchi affirme que le détroit rouvrirait immédiatement si Washington appliquait le mémorandum d'Islamabad et reprenait les négociations [8]. Washington envisagerait aussi d'alléger les sanctions d'autres navires liés au pétrole iranien, russe et vénézuélien, signe que la pression a ses limites [5].",
   "Pour le marché pétrolier, les attaques de navires soutiennent les prix, mais l'effet reste modéré : les opérateurs voient surtout une offre abondante, le cabinet Rystad Energy estimant que la production pourrait dépasser la demande de 5 millions de barils par jour en 2027 [9][10]."
  ],
  "forMe": "Tant qu'Ormuz reste fermé, le carburant reste sous tension : un baril autour de 90 dollars pèse sur ton plein et ton chauffage cet hiver, mais l'abondance de pétrole ailleurs limite la hausse.",
  "figures": [
   {
    "value": "11 + 21",
    "label": "personnes et sociétés sanctionnées mardi par le Trésor américain",
    "src": 1
   },
   {
    "value": "-25 %",
    "label": "recul du PIB iranien prévu par Washington d'ici mars 2027",
    "src": 2
   },
   {
    "value": "90,75 $",
    "label": "le baril de Brent mardi soir, en hausse de 1 %",
    "src": 9
   }
  ],
  "dossiers": [
   "sanctions",
   "routes-maritimes"
  ],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « An economic ‘reckoning’? US Treasury’s Bessent announces new Iran sanctions » (9 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/9/an-economic-reckoning-us-treasurys-bessent-announces-new-iran-sanctions"
   },
   {
    "short": "The National",
    "name": "The National, « Scott Bessent says Iran economic collapse is in 'acceleration phase' » (8 décembre 2026)",
    "url": "https://www.thenationalnews.com/news/us/2026/12/08/us-vows-iran-wont-sell-a-single-drop-of-oil-as-it-announces-new-sanctions/"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Bessent says 'Iran is in a depression' as U.S. ratchets up economic pressure » (8 décembre 2026)",
    "url": "https://cnbc.com/2026/12/08/bessent-iran-depression-economy-war.html"
   },
   {
    "short": "The Defense Post",
    "name": "The Defense Post, « US Sanctions Shipping Network Moving Iranian Oil for Revolutionary Guards » (9 décembre 2026)",
    "url": "https://thedefensepost.com/2026/12/09/us-sanctions-shipping-network/"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Why is the US lifting sanctions on some of Iran’s ‘shadow’ fleet? » (8 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/8/why-is-the-us-lifting-sanctions-on-some-of-irans-shadow-fleet"
   },
   {
    "short": "OPB (AP)",
    "name": "OPB (AP), « Iran says 3 oil tankers struck mines in the Strait of Hormuz, and other Mideast news » (7 décembre 2026)",
    "url": "https://www.opb.org/article/2026/12/07/iran-says-3-oil-tankers-struck-mines-in-the-strait-of-hormuz-and-other-mideast-news/"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « LNG tanker attacked in Hormuz; Vance talks U.S. strategy on Iran » (8 décembre 2026)",
    "url": "https://cnbc.com/2026/12/08/trump-iran-war-hormuz-oil.html"
   },
   {
    "short": "Yahoo News",
    "name": "Yahoo News, « Iran live updates: Qatar condemns attack on LNG tanker in Strait of Hormuz » (9 décembre 2026)",
    "url": "https://www.yahoo.com/news/us/articles/iran-live-updates-ball-americas-093754568.html"
   },
   {
    "short": "Rigzone",
    "name": "Rigzone, « Oil Snaps Losing Streak Amid Gulf Tensions » (8 décembre 2026)",
    "url": "https://www.rigzone.com/news/wire/oil_snaps_losing_streak_amid_gulf_tensions-08-dec-2026-185266-article/"
   },
   {
    "short": "OilPrice.com",
    "name": "OilPrice.com, « Brent Crude Slips Below $90 as Traders Shrug Off Tanker Attacks » (décembre 2026)",
    "url": "https://oilprice.com/Latest-Energy-News/World-News/Brent-Crude-Slips-Below-90-as-Traders-Shrug-Off-Tanker-Attacks.html"
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Official_portrait_of_Treasury_Secretary_Scott_Bessent.jpg/1280px-Official_portrait_of_Treasury_Secretary_Scott_Bessent.jpg",
   "alt": "Portrait officiel de Scott Bessent, secrétaire américain au Trésor, devant les drapeaux",
   "caption": "Scott Bessent, secrétaire américain au Trésor, sur son portrait officiel (6 février 2025)",
   "credit": "Photo : Département du Trésor des États-Unis, domaine public, via Wikimedia Commons"
  }
 },
 {
  "id": "2026-12-09-lecornu-49-3-secu-censure-senat-budget",
  "date": "2026-12-09",
  "region": "Europe",
  "theme": "eco",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "coords": [
     2.3184,
     48.8619
    ],
    "name": "Paris, France",
    "label": "France"
   }
  ],
  "title": "Budget 2027 : Lecornu passe en force sur la Sécu avec le 49.3, la gauche dépose deux motions de censure, le RN ne veut pas faire tomber le gouvernement",
  "summary": "Mardi 8 décembre, le Premier ministre Sébastien Lecornu a utilisé l'article 49.3 pour faire passer sans vote la première partie du budget 2027 de la Sécurité sociale. La gauche a répliqué avec deux motions de censure, débattues vendredi 11 décembre. Mercredi 9, le Sénat a adopté le budget de l'État par 188 voix contre 123 [1][2][4].",
  "points": [
   "L'article 49.3 de la Constitution permet au gouvernement de faire adopter un texte sans vote des députés. En échange, l'opposition peut déposer une motion de censure : si elle obtient la majorité, le gouvernement tombe [1][2].",
   "La France insoumise a déposé une motion signée par 118 députés (LFI, écologistes, communistes et élus d'outre-mer), annoncée par sa cheffe de groupe Mathilde Panot. Une seconde motion, portée par le socialiste Boris Vallaud et 59 autres députés PS, a suivi le soir même [1].",
   "Une motion de censure ne peut être examinée que 48 heures après son dépôt : les deux seront débattues vendredi 11 décembre. Si elles échouent, la première partie du texte est considérée comme adoptée [2].",
   "Le Rassemblement national tient la clé. Dès le 7 décembre, Marine Le Pen disait préférer un « mauvais budget » à « pas de budget du tout », tout en promettant : « De toute façon, on va voter contre » [6]. Selon BFMTV, cité par franceinfo, le RN ne déposera pas de motion et ne votera pas celles de la gauche [3].",
   "Marine Le Pen réclame pourtant une concession : elle refuse que l'abattement de 10 % sur l'impôt des retraités soit remplacé par une déduction forfaitaire de 1 000 euros, et le RN déposera un amendement pour le « rétablir intégralement » [7].",
   "Au Sénat, le budget de l'État a été adopté mercredi 9 décembre en première lecture par 188 voix contre 123 et 32 abstentions ; la gauche et le RN ont voté contre [3][4]. Le texte revient à l'Assemblée, où un nouveau 49.3 est attendu, faute de majorité [3].",
   "Le déficit public qui sort du Sénat est de 5,1 % du PIB, selon Public Sénat, contre un objectif gouvernemental de 5 % [5][8]. Sébastien Lecornu évoque lui 5,2 % [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : sans majorité à l'Assemblée, le gouvernement fait passer ses budgets en force, et sa survie dépend désormais de l'abstention du Rassemblement national, à quatre mois de la présidentielle.",
   "Le budget de la Sécu fixe ce que l'État dépense pour la santé, les retraites et la famille. Le projet initial visait un déficit de la Sécurité sociale de 12,7 milliards d'euros en 2027, après 21,8 milliards attendus en 2026 [9].",
   "L'enjeu est d'éviter une « loi spéciale », un budget minimal reconduit faute de vote. Le ministre des Comptes publics, David Amiel, a prévenu le 4 décembre qu'elle suspendrait près de 30 milliards d'euros d'engagements et pourrait durer « neuf à dix mois » à cause des élections [10].",
   "Ce calendrier conditionne aussi les promesses faites aux lycéens et aux étudiants le 7 décembre, financées dans ce budget 2027 [10]."
  ],
  "forMe": "Si le budget passe, les mesures prévues pour 2027 (bourses étudiantes, fiscalité des retraités, dépenses de santé) pourront s'appliquer en début d'année. S'il est bloqué, l'État fonctionnera au minimum avec une loi spéciale : des investissements et des aides nouvelles seraient gelés pendant des mois.",
  "figures": [
   {
    "value": "2 motions",
    "label": "de censure déposées par la gauche après le 49.3, débattues le 11 décembre",
    "src": 1
   },
   {
    "value": "188 contre 123",
    "label": "le vote du Sénat sur le budget de l'État 2027, le 9 décembre",
    "src": 4
   },
   {
    "value": "≈ 30 Md€",
    "label": "d'engagements suspendus en cas de loi spéciale, selon David Amiel",
    "src": 10
   }
  ],
  "next": [
   {
    "when": "2026-12-11",
    "what": "Débat et vote sur les deux motions de censure de la gauche à l'Assemblée [2]."
   },
   {
    "when": "Décembre 2026",
    "what": "Retour du budget de l'État à l'Assemblée nationale, avec un 49.3 attendu [3]."
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Assembl%C3%A9e_Nationale_-_H%C3%A9micycle.JPG/1280px-Assembl%C3%A9e_Nationale_-_H%C3%A9micycle.JPG",
   "alt": "Les bancs des ministres dans l'hémicycle de l'Assemblée nationale, au Palais Bourbon, en mars 2013",
   "caption": "Les bancs du gouvernement dans l'hémicycle du Palais Bourbon, à Paris, en mars 2013 (photo d'archives)",
   "credit": "Photo : Sunala, CC BY-SA 3.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "franceinfo",
    "name": "franceinfo, « Budget de la Sécurité sociale : Sébastien Lecornu recourt au 49.3 et s'expose à deux motions de censure » (8 décembre 2026)",
    "url": "https://www.franceinfo.fr/economie/budget/budget-de-la-securite-sociale-sebastien-lecornu-recourt-au-49-3-et-s-expose-a-deux-motions-de-censure_8320752.html"
   },
   {
    "short": "LCP",
    "name": "LCP, « Motions de censure sur le budget de la Sécu : date d'examen, conditions pour renverser le gouvernement, scénarios possibles » (8 décembre 2026)",
    "url": "https://lcp.fr/actualites/motions-de-censure-sur-le-budget-de-la-secu-date-d-examen-conditions-pour-renverser-le"
   },
   {
    "short": "franceinfo",
    "name": "franceinfo, « DIRECT. Budget 2027 : le Sénat adopte le projet de loi de finances, sur lequel le Premier ministre devrait avoir recours au 49.3 à l'Assemblée » (9 décembre 2026)",
    "url": "https://www.franceinfo.fr/economie/budget/direct-budget-marine-le-pen-conditionne-sa-decision-de-censurer-ou-non-le-gouvernement-a-de-nouvelles-concessions_8321046.html"
   },
   {
    "short": "PoliGraph",
    "name": "PoliGraph, « Scrutin n° 251 du Sénat sur l'ensemble du projet de loi de finances pour 2027 » (9 décembre 2026)",
    "url": "https://poligraph.fr/parlement/votes/senat-2026-12-09-scrutin-251-sur-l-ensemble-du-projet-de-loi-de-finances-pour"
   },
   {
    "short": "Public Sénat",
    "name": "Public Sénat, « Budget 2027 : le Sénat adopte le projet de loi de finances, après une série de modifications » (9 décembre 2026)",
    "url": "https://www.publicsenat.fr/actualites/politique/budget-2027-le-senat-adopte-le-projet-de-loi-de-finances-apres-une-serie-de-modifications"
   },
   {
    "short": "L'Express (Orange)",
    "name": "L'Express via Orange Actualités, « Budget 2027 : \"on va voter contre\", Marine Le Pen exclut une censure du gouvernement » (7 décembre 2026)",
    "url": "https://actu.orange.fr/politique/budget-2027-on-va-voter-contre-marine-le-pen-exclut-une-censure-du-gouvernement-l-express-via-6medias-CNT000002ueQDA.html"
   },
   {
    "short": "Ouest-France",
    "name": "Ouest-France, « Budget 2027 : le Rassemblement national prêt à censurer ? Marine Le Pen pose ses conditions à Sébastien Lecornu » (8 décembre 2026)",
    "url": "https://www.ouest-france.fr/elections/presidentielle/direct-budget-2027-sebastien-lecornu-declenche-un-premier-article-49-3-son-gouvernement-sous-la-menace-d-une-censure-525f34c9-c022-4f93-9736-82259f16e3ab"
   },
   {
    "short": "Libnanews",
    "name": "Libnanews, « Budget 2027 : le Sénat adopte un texte remanié par 188 voix contre 123 » (9 décembre 2026)",
    "url": "https://libnanews.com/budget-2027-le-senat-adopte-un-texte-remanie-par-188-voix-contre-123/"
   },
   {
    "short": "Tripalio",
    "name": "Tripalio, « PLFSS 2027 : les mesures d'économies prévues pour limiter le déficit à 12,7 Md€ » (octobre 2026)",
    "url": "https://presse.tripalio.fr/plfss-2027-les-mesures-deconomies-prevues-pour-limiter-le-deficit-a-127-mde/"
   },
   {
    "short": "LCP",
    "name": "LCP, « \"Ce serait une catastrophe\" : ce qui pourrait être bloqué jusqu'à l'automne 2027 en cas d'absence de budget » (décembre 2026)",
    "url": "https://lcp.fr/actualites/budget-2027-ce-qui-pourrait-etre-bloque-jusqu-a-l-automne-en-cas-d-absence-de-loi-de"
   }
  ]
 },
 {
  "id": "2026-12-09-macron-huit-epr2-nucleaire",
  "date": "2026-12-09",
  "region": "Europe",
  "theme": "mix",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "coords": [
     0.17,
     47.23
    ],
    "name": "Chinon, France",
    "label": "France"
   },
   {
    "coords": [
     2.3165,
     48.8704
    ],
    "name": "Paris, France",
    "label": "France"
   }
  ],
  "title": "Nucléaire : Macron lance huit nouveaux réacteurs EPR2 à Chinon, Nogent, au Blayais et à Creys-Malville, Bruxelles valide le principe du financement des six premiers",
  "summary": "Mardi 8 décembre, après un Conseil de politique nucléaire à l'Élysée, Emmanuel Macron a annoncé la construction de huit réacteurs EPR2 supplémentaires sur quatre sites. Avec les six déjà prévus, la France vise 14 nouveaux réacteurs. La Commission européenne a donné son accord de principe au financement public des six premiers [1][2][7].",
  "points": [
   "Les huit réacteurs seront construits par paires à Chinon (Indre-et-Loire), Nogent-sur-Seine (Aube), au Blayais (Gironde) et à Creys-Malville (Isère), l'ancien site du prototype Superphénix [3][8].",
   "Ils s'ajoutent aux six EPR2 annoncés en 2022, prévus par paires à Penly, Gravelines et au Bugey [1][3][5]. La décision finale d'investissement pour les huit nouveaux est visée en 2030 [9].",
   "Emmanuel Macron a demandé à EDF de travailler d'ici 2030 sur une troisième tranche à Belleville, Tricastin et Golfech [3]. Il parle du « plus grand chantier énergétique du siècle », en référence au plan Messmer des années 1970 [10].",
   "Selon le chef de l'État, les 14 réacteurs commenceront à produire à partir de 2038, avec une nouvelle mise en service « presque chaque année » jusqu'en 2050 [2].",
   "Aucun budget n'a été publié pour les huit nouveaux. Le Conseil demande à EDF de préciser calendrier et financement, et vise 20 à 30 % d'économies en construisant les réacteurs en série [2].",
   "Pour les six premiers, le montage prévoit un prêt de la Caisse des dépôts garanti par l'État jusqu'au 31 décembre 2090, couvrant 60 % du devis de construction, dans la limite de 60 milliards d'euros [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : la France s'engage pour des décennies sur le nucléaire, mais la facture des huit nouveaux réacteurs reste inconnue, et c'est l'État qui portera l'essentiel du risque financier [2][4].",
   "« C'est le choix de la souveraineté, de l'indépendance. C'est le choix de la compétitivité, de la création d'emplois, du climat », a justifié Emmanuel Macron [1][8]. Le feu vert de Bruxelles compte : sans lui, les aides publiques d'EDF seraient contraires aux règles européennes de concurrence [1].",
   "Les critiques portent sur le coût et le calendrier. Marine Tondelier, secrétaire nationale des Écologistes, conteste le financement et juge que l'éolien et le solaire se déploient plus vite [6]. D'autres reprochent au gouvernement de décider avant la publication des scénarios énergétiques du gestionnaire du réseau RTE [2]."
  ],
  "forMe": "Le coût de ces réacteurs finira dans ta facture d'électricité ou dans tes impôts, puisque l'État garantit le prêt et un prix à EDF. En échange, le pari est d'avoir une électricité stable et peu dépendante des importations de gaz à partir de la fin des années 2030 [2][4].",
  "figures": [
   {
    "value": "14",
    "label": "nouveaux réacteurs EPR2 désormais prévus en France (6 + 8)",
    "src": 7
   },
   {
    "value": "60 Md€",
    "label": "plafond du prêt public pour les six premiers EPR2 (60 % du devis)",
    "src": 4
   },
   {
    "value": "2038",
    "label": "première mise en service visée, selon Emmanuel Macron",
    "src": 2
   }
  ],
  "next": [
   {
    "when": "2030",
    "what": "Décision finale d'investissement visée pour les huit nouveaux EPR2 [9]."
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Chinon_nuclear_power_plant.JPG/1280px-Chinon_nuclear_power_plant.JPG",
   "alt": "La centrale nucléaire de Chinon vue depuis l'autre rive de la Loire, en novembre 2008",
   "caption": "La centrale nucléaire de Chinon (Indre-et-Loire), l'un des quatre sites retenus pour deux EPR2, vue de la Loire en novembre 2008 (photo d'archives)",
   "credit": "Photo : Duch.gege, CC BY-SA 3.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Public Sénat",
    "name": "Public Sénat, « \"C'est le choix de la souveraineté\" : Emmanuel Macron annonce huit EPR2 supplémentaires, Bruxelles donne son feu vert au financement des six premiers » (8 décembre 2026)",
    "url": "https://www.publicsenat.fr/actualites/politique/cest-le-choix-de-la-souverainete-emmanuel-macron-annonce-huit-epr2-supplementaires-bruxelles-donne-son-feu-vert-le-financement-des-six-premiers"
   },
   {
    "short": "Euronews",
    "name": "Euronews, « Macron confirms eight new reactors amid debate over France's nuclear revival » (8 décembre 2026)",
    "url": "https://www.euronews.com/2026/12/07/macron-to-confirm-eight-new-reactors-amid-debate-over-frances-nuclear-revival"
   },
   {
    "short": "Reporterre",
    "name": "Reporterre, « Les 8 EPR2 seront à Chinon, Nogent-sur-Seine, le Blayais et Creys-Mépieu » (8 décembre 2026)",
    "url": "https://reporterre.net/Les-8-EPR2-seront-a-Chinon-Nogent-sur-Seine-le-Blayais-et-Creys-Mepieu-et-Macron-en-prevoit-jusqu-a-6-de-plus"
   },
   {
    "short": "France 24",
    "name": "France 24, « La France obtient de la Commission européenne le financement de son programme nucléaire » (8 décembre 2026)",
    "url": "https://www.france24.com/fr/france/20261208-co%C3%BBt-financement-prix-ce-que-contient-nouveau-programme-nucl%C3%A9aire-epr2-france"
   },
   {
    "short": "Toute l'Europe",
    "name": "Toute l'Europe, « Emmanuel Macron annonce la construction de huit nouveaux réacteurs nucléaires EPR2 en France » (8 décembre 2026)",
    "url": "https://www.touteleurope.eu/vie-politique-des-etats-membres/emmanuel-macron-annonce-la-construction-de-huit-nouveaux-reacteurs-nucleaires-epr2-en-france/"
   },
   {
    "short": "L'EnerGeek",
    "name": "L'EnerGeek, « Huit nouveaux EPR2 : Marine Tondelier conteste leur financement, que reste-t-il à trancher ? » (9 décembre 2026)",
    "url": "https://lenergeek.com/2026/12/09/huit-epr2-financement-calendrier-marine-tondelier-lci/"
   },
   {
    "short": "NucNet",
    "name": "NucNet, « Macron Announces Plans For Eight New Reactors, Bringing Total In Pipeline To 14 » (8 décembre 2026)",
    "url": "https://www.nucnet.org/news/macron-announces-plans-for-eight-new-reactors-bringing-total-in-pipeline-to-14-12-2-2026"
   },
   {
    "short": "Technology.org",
    "name": "Technology.org, « Macron Confirms Eight More EPR2 Reactors, Taking France's Nuclear Build Plan to 14 » (9 décembre 2026)",
    "url": "https://www.technology.org/2026/12/09/macron-eight-epr2-reactors-chinon-nogent-blayais-creys-malville/"
   },
   {
    "short": "Élysée",
    "name": "Élysée, « Annonces importantes pour l'avenir » (8 décembre 2026)",
    "url": "https://www.elysee.fr/emmanuel-macron/2026/12/08/annonces-importantes-pour-lavenir"
   },
   {
    "short": "Batiactu",
    "name": "Batiactu, « Emmanuel Macron annonce la construction de huit nouveaux réacteurs nucléaires » (8 décembre 2026)",
    "url": "https://www.batiactu.com/edito/macron-annonce-8-nouveaux-reacteurs-epr2-le-plus-grand-76080.php"
   }
  ]
 },
 {
  "id": "2026-12-09-afd-siegmund-saxe-anhalt-ministre-president",
  "date": "2026-12-09",
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "coords": [
     11.6276,
     52.1205
    ],
    "name": "Magdebourg, Allemagne",
    "label": "Allemagne"
   }
  ],
  "title": "Allemagne : l'extrême droite prend la tête d'une région pour la première fois depuis 1945, avec cinq voix venues d'autres partis",
  "summary": "Mardi 8 décembre, le Parlement de Saxe-Anhalt, à Magdebourg, a élu Ulrich Siegmund, du parti d'extrême droite AfD, ministre-président de la région. Il l'a emporté au second tour avec 44 voix sur 83, alors que son parti n'a que 39 sièges. Le chancelier Friedrich Merz parle d'une « césure profonde » [1][2][3][4].",
  "points": [
   "Au premier tour, Ulrich Siegmund, 36 ans, a obtenu 41 voix, contre 26 pour la chrétienne-démocrate Tamara Zieschang et 10 pour Eva von Angern (Die Linke), avec 6 abstentions : personne n'atteignait la majorité de 42 voix [3].",
   "Au second tour, il a obtenu 44 voix, contre 25 pour Tamara Zieschang, soutenue par la CDU, le SPD et les Verts, et 9 pour Eva von Angern ; 5 députés se sont abstenus [3].",
   "Le vote était secret : on ne sait pas qui, hors de l'AfD, a voté pour lui. La fondatrice du BSW, Sahra Wagenknecht, assure que ses députés se sont abstenus [3]. Des questions visent aussi des élus de la CDU [5].",
   "L'AfD avait gagné l'élection régionale de septembre avec 44,3 % des voix. Elle gouvernera seule, sans majorité stable. Ulrich Siegmund a présenté une équipe entièrement masculine, avec Matthias Büttner à l'Intérieur [4][5][6].",
   "Son programme : des expulsions massives « dès la première minute », l'interdiction du drapeau arc-en-ciel dans les écoles et des classes séparées pour les enfants réfugiés [4][6].",
   "Le chancelier Friedrich Merz a parlé d'« un tournant profond pour notre pays », tout en affirmant que l'Allemagne est stable et défendra sa démocratie ; il a adressé une lettre de félicitations [1][4]. Le président Frank-Walter Steinmeier a rappelé au nouveau dirigeant son devoir de fidélité à la Constitution [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : le « cordon sanitaire » des partis allemands contre l'AfD a cédé pour la première fois, à cause d'au moins cinq voix venues d'autres groupes [1][3].",
   "La branche régionale de l'AfD est classée « mouvement soupçonné d'extrémisme de droite » par le renseignement intérieur de la région. Des responsables fédéraux ont évoqué une limitation du partage de renseignements avec la Saxe-Anhalt [6].",
   "Le symbole est lourd : selon Al Jazeera, c'est dans l'ancien État d'Anhalt, aujourd'hui inclus dans la Saxe-Anhalt, que le parti nazi avait pris le pouvoir régional en 1932 [1]. Des manifestants s'étaient réunis devant le Parlement à Magdebourg [5].",
   "Le défi est aussi pratique : l'AfD va gouverner une région pour la première fois, sans majorité de travail au Parlement régional, et devra trouver des voix texte par texte [6]."
  ],
  "forMe": "L'Allemagne est le premier partenaire économique de la France. Une extrême droite qui gouverne une région et pèse plus lourd dans le débat allemand peut durcir la politique migratoire et européenne de Berlin, et compliquer les décisions communes de l'UE.",
  "figures": [
   {
    "value": "44 sur 83",
    "label": "voix obtenues par Ulrich Siegmund au second tour (majorité : 42)",
    "src": 3
   },
   {
    "value": "39",
    "label": "sièges de l'AfD au Parlement régional : au moins 5 voix venues d'ailleurs",
    "src": 3
   },
   {
    "value": "1re",
    "label": "fois depuis 1945 qu'un parti d'extrême droite dirige une région allemande",
    "src": 4
   }
  ],
  "dossiers": [],
  "culture": [],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Ulrich_Siegmund_im_Wahlkampf_%28Eisleben_2026%29.jpg/1280px-Ulrich_Siegmund_im_Wahlkampf_%28Eisleben_2026%29.jpg",
   "alt": "Ulrich Siegmund, candidat de l'AfD, en campagne électorale à Eisleben, le 31 août 2026",
   "caption": "Ulrich Siegmund (AfD) en campagne pour l'élection régionale à Eisleben (Saxe-Anhalt), le 31 août 2026",
   "credit": "Photo : Mozamaniac, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Germany's AfD to lead first far-right state government since World War II » (8 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/8/far-right-afds-ulrich-siegmund-elected-premier-in-germanys-saxony-anhalt"
   },
   {
    "short": "Landtag",
    "name": "Landtag de Saxe-Anhalt, « Ulrich Siegmund (AfD) ist Ministerpräsident » (8 décembre 2026)",
    "url": "https://www.landtag.sachsen-anhalt.de/artikel/ulrich-siegmund-afd-ist-ministerpraesident"
   },
   {
    "short": "ZDF",
    "name": "ZDFheute, « Sachsen-Anhalt: Ulrich Siegmund zum Ministerpräsidenten gewählt » (8 décembre 2026)",
    "url": "https://www.zdfheute.de/politik/deutschland/sachsen-anhalt-wahl-ministerpraesident-siegmund-afd-100.html"
   },
   {
    "short": "Toute l'Europe",
    "name": "Toute l'Europe, « Allemagne : le candidat du parti d'extrême droite AfD élu ministre-président du Land de Saxe-Anhalt, moment historique » (8 décembre 2026)",
    "url": "https://www.touteleurope.eu/vie-politique-des-etats-membres/allemagne-le-candidat-du-parti-d-extreme-droite-afd-elu-ministre-president-du-land-de-saxe-anhalt-moment-historique/"
   },
   {
    "short": "Public Sénat",
    "name": "Public Sénat, « \"Nous avons écrit l'Histoire\" : le candidat d'extrême-droite Ulrich Siegmund élu à la tête du Land de Saxe-Anhalt en Allemagne » (8 décembre 2026)",
    "url": "https://www.publicsenat.fr/actualites/international/nous-avons-ecrit-lhistoire-le-candidat-dextreme-droite-ulrich-siegmund-elu-a-la-tete-du-land-de-saxe-anhalt-en-allemagne"
   },
   {
    "short": "CBC",
    "name": "CBC News, « Germany's far-right AfD party to govern for first time, in Saxony-Anhalt state » (8 décembre 2026)",
    "url": "https://www.cbc.ca/news/world/germany-saxony-anhalt-afd-siegmund-9.7452177"
   }
  ]
 },
 {
  "id": "2026-12-09-ue-diversifyeu-chine-bouclier-commercial",
  "date": "2026-12-09",
  "region": "Europe",
  "theme": "mix",
  "zones": [
   "Europe",
   "Asie"
  ],
  "geo": [
   {
    "coords": [
     4.3826,
     50.8433
    ],
    "name": "Bruxelles, Belgique",
    "label": "Belgique"
   },
   {
    "coords": [
     116.4074,
     39.9042
    ],
    "name": "Pékin, Chine",
    "label": "Chine"
   }
  ],
  "title": "Aimants, batteries, onduleurs : Bruxelles dévoile un « bouton d'urgence » commercial pour réduire sa dépendance à la Chine",
  "summary": "Mercredi 9 décembre, la Commission européenne a présenté DiversifyEU, un paquet commercial qui vise surtout la Chine sans la nommer. Il lui donnerait le pouvoir d'imposer vite des droits de douane, des quotas ou des exclusions d'appels d'offres contre des fournisseurs « à haut risque ». Pékin promet de défendre ses intérêts [1][2][3][4].",
  "points": [
   "Le paquet a été présenté par le commissaire au Commerce Maroš Šefčovič et le vice-président exécutif Stéphane Séjourné [2][5]. Il doit encore être adopté par le Parlement européen et les États membres [4].",
   "Cœur du texte, un « instrument de diversification » contre les fournisseurs « à haut risque » : droits de douane, quotas d'importation, restrictions sur les services et les investissements, exclusion des marchés publics [2].",
   "Le « bouton d'urgence » (kill switch) : la Commission pourrait agir seule, et ses mesures ne seraient stoppées que si une majorité qualifiée d'États membres votait contre [5]. Un second outil, ReadyEU, permettrait de riposter vite à une menace économique d'un pays tiers [4].",
   "Selon un projet consulté par Bloomberg, les premiers secteurs visés sont les aimants permanents et les onduleurs des panneaux solaires ; huit autres, des batteries au lithium à l'uranium enrichi, seraient examinés ensuite [2].",
   "Stéphane Séjourné propose aussi de ramener de huit à six mois le délai pour imposer des droits antidumping provisoires, et Bruxelles prévoit 50 millions d'euros en 2027 pour soutenir les prix des aimants produits en Europe [4].",
   "« L'ouverture ne doit jamais devenir une vulnérabilité », a résumé Maroš Šefčovič [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'UE veut pouvoir frapper vite, en quelques semaines, là où elle dépend presque entièrement de la Chine, au risque d'une guerre commerciale [2][4].",
   "La dépendance est massive : l'UE dépend d'un seul fournisseur pour environ 88 % de ses terres rares et 92 % de ses aimants, indispensables aux voitures électriques et aux éoliennes [4]. Son déficit commercial avec la Chine dépasse 60 milliards d'euros par an, et le nombre d'enquêtes européennes pour concurrence déloyale a quadruplé en 18 mois [2].",
   "Un mécanisme de solidarité aiderait temporairement les États visés par des représailles, sans indemniser directement les entreprises [2]. La Chambre de commerce de l'UE en Chine prévient que Pékin pourrait répondre par des contre-enquêtes, des exclusions de marchés publics et des mesures ciblées [6]."
  ],
  "forMe": "À court terme, rien ne change dans les rayons. Mais si ces outils servent, certains produits importés de Chine (aimants, batteries, onduleurs solaires) pourraient coûter plus cher, et Pékin pourrait viser des entreprises européennes en représailles [6].",
  "figures": [
   {
    "value": "92 %",
    "label": "des aimants de l'UE viennent d'un seul fournisseur",
    "src": 4
   },
   {
    "value": "> 60 Md€",
    "label": "de déficit commercial annuel de l'UE avec la Chine",
    "src": 2
   },
   {
    "value": "8 → 6 mois",
    "label": "délai proposé pour imposer des droits antidumping provisoires",
    "src": 4
   }
  ],
  "dossiers": [
   "droits-de-douane",
   "routes-maritimes"
  ],
  "culture": [],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Visit_of_St%C3%A9phane_S%C3%A9journ%C3%A9%2C_Executive_Vice-President_of_the_European_Commission%2C_to_Sweden_%28P-067887-00-16%29.jpg/1280px-Visit_of_St%C3%A9phane_S%C3%A9journ%C3%A9%2C_Executive_Vice-President_of_the_European_Commission%2C_to_Sweden_%28P-067887-00-16%29.jpg",
   "alt": "Stéphane Séjourné, vice-président exécutif de la Commission européenne, répond aux journalistes en Suède, le 25 septembre 2025",
   "caption": "Stéphane Séjourné, vice-président exécutif de la Commission chargé de la stratégie industrielle, face à la presse lors d'une visite en Suède, le 25 septembre 2025 (photo d'archives)",
   "credit": "Photo : Jonathan Nackstrand / Commission européenne, CC BY 4.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Euronews",
    "name": "Euronews, « Brussels makes its move to rebalance trade with China » (9 décembre 2026)",
    "url": "https://euronews.com/2026/12/09/brussels-makes-its-move-to-rebalance-trade-with-china"
   },
   {
    "short": "AP (WTOP)",
    "name": "AP via WTOP, « EU rolls out economic defenses aimed at China in all but name » (9 décembre 2026)",
    "url": "https://wtop.com/world/2026/12/eu-rolls-out-economic-defenses-aimed-at-china-in-all-but-name"
   },
   {
    "short": "Boursorama (AFP)",
    "name": "Boursorama, « L'Europe veut se défendre plus rapidement en cas de guerre commerciale avec Pékin » (9 décembre 2026)",
    "url": "https://www.boursorama.com/actualite-economique/actualites/l-europe-veut-se-defendre-plus-rapidement-en-cas-de-guerre-commerciale-avec-pekin-d041dc3c1e76ecfeb03805f727908352"
   },
   {
    "short": "Toute l'Europe",
    "name": "Toute l'Europe, « Dépendances stratégiques : la Commission européenne présente un plan pour diversifier les approvisionnements de l'UE et réagir aux menaces commerciales » (9 décembre 2026)",
    "url": "https://www.touteleurope.eu/l-ue-dans-le-monde/dependances-strategiques-la-commission-europeenne-presente-un-plan-pour-diversifier-les-approvisionnements-de-l-ue-et-reagir-aux-menaces-commerciales/"
   },
   {
    "short": "Brussels Signal",
    "name": "Brussels Signal, « Brussels seeks \"kill switch\" powers to cut EU reliance on China » (décembre 2026)",
    "url": "https://brusselssignal.eu/2026/12/brussels-seeks-kill-switch-powers-to-cut-eu-reliance-on-china/"
   },
   {
    "short": "Rapporteur",
    "name": "Rapporteur, « Companies urge caution on EU's anti-China \"diversification\" push » (décembre 2026)",
    "url": "https://rapporteur.com/news/companies-urge-caution-on-eus-anti-china-diversification-push"
   }
  ]
 },
 {
  "id": "2026-12-09-chine-excedent-record-ia",
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Port_of_Shanghai%2C_Yangshan_Deep-water_Harbour_Zone%2C_02.jpg",
   "alt": "Portiques et conteneurs sur les quais du port en eau profonde de Yangshan, à Shanghai",
   "caption": "Le port en eau profonde de Yangshan, à Shanghai, l'un des plus grands ports à conteneurs du monde (photo publiée en 2008)",
   "credit": "Photo : Alex Needham, domaine public, via Wikimedia Commons"
  },
  "date": "2026-12-09",
  "region": "Asie",
  "theme": "eco",
  "zones": [
   "Asie",
   "Europe",
   "Amérique du Nord"
  ],
  "geo": [
   {
    "coords": [
     116.4074,
     39.9042
    ],
    "name": "Pékin, Chine",
    "label": "Chine"
   }
  ],
  "title": "Chine : 1 160 milliards de dollars d'excédent commercial en onze mois, un record porté par les puces de l'IA, pendant que les prix restent à plat",
  "summary": "Les douanes chinoises ont annoncé lundi 8 décembre des exportations en hausse de 30,2 % sur un an en novembre et un excédent commercial record de 1 160 milliards de dollars depuis janvier. Mercredi 9, l'inflation est retombée à 0,6 %, loin de l'objectif de Pékin [1][2][5].",
  "points": [
   "En novembre, la Chine a vendu pour 429,73 milliards de dollars de marchandises au reste du monde, 30,2 % de plus qu'un an plus tôt, et en a acheté pour 312,19 milliards, soit 41,8 % de plus, selon l'Administration générale des douanes [1][3].",
   "Les exportations sont conformes aux prévisions (30,5 % attendus par les économistes interrogés par Reuters) mais ralentissent après +35,2 % en octobre. Les importations, elles, montent à leur rythme le plus rapide depuis mai 2021 [2][3].",
   "L'excédent du mois, c'est-à-dire l'écart entre ventes et achats, atteint 117,54 milliards de dollars, contre 105,28 milliards en octobre. Sur onze mois, il cumule 1 160 milliards : l'année devrait battre le record de l'an dernier, 1 190 milliards [2][3].",
   "Moteur principal : l'électronique de l'intelligence artificielle. Depuis janvier, la valeur des puces exportées a bondi de 112,1 %, mais leur volume n'a progressé que de 3,1 % : c'est la hausse des prix qui gonfle les chiffres [3].",
   "Côté achats, la Chine a importé en novembre du pétrole brut à son rythme quotidien le plus élevé depuis février, revenu au niveau d'avant la guerre avec l'Iran [2][4].",
   "L'excédent avec les États-Unis s'établit à 33 milliards de dollars sur le mois (32,71 milliards en octobre), celui avec l'Union européenne à 34,84 milliards [3].",
   "Mercredi, le Bureau national des statistiques a publié une inflation de 0,6 % sur un an en novembre (0,7 % en octobre), avec des prix en baisse de 0,2 % sur un mois. Les prix à la production des usines, eux, montent encore de 5,3 %, après un pic à 5,7 % en octobre [5][6]."
  ],
  "why": [
   "Ce qu'il faut retenir : la Chine vend toujours beaucoup plus qu'elle n'achète, et l'écart n'a jamais été aussi grand. Pour ses partenaires, cela veut dire une concurrence accrue des produits chinois et des tensions commerciales qui ne vont pas disparaître.",
   "La forte hausse vient surtout du boom mondial de l'IA : serveurs et puces se vendent plus cher. « La croissance des exportations a encore ralenti en novembre, même si les produits liés à l'IA et aux technologies vertes ont continué de la soutenir », résume Nguyen Hoang Nam, du cabinet Capital Economics [2][4]. Les analystes s'attendent à un ralentissement en 2027, quand les prix de ces produits se stabiliseront [2].",
   "À l'intérieur du pays, la demande reste faible. Les légumes frais ont perdu 23,6 % et le porc 9 % en un an, et l'alimentation dans son ensemble 3,7 % [5]. Selon l'agence officielle Xinhua, l'inflation de 2026 devrait tourner autour de 0,8 % en moyenne, bien en dessous de l'objectif d'environ 2 % [6].",
   "Des prix d'usine qui montent et des prix en magasin presque immobiles : les entreprises absorbent la hausse de leurs coûts sans pouvoir la répercuter [5][6]."
  ],
  "forMe": "Cet excédent géant montre que les produits chinois continuent d'inonder le monde, Europe comprise. Pour toi : des prix bas sur l'électronique ou les voitures électriques, mais une pression sur les usines européennes et des débats sur les droits de douane.",
  "figures": [
   {
    "value": "1 160 Md$",
    "label": "d'excédent commercial chinois de janvier à novembre 2026, un record",
    "src": 2
   },
   {
    "value": "+30,2 %",
    "label": "d'exportations en novembre sur un an",
    "src": 1
   },
   {
    "value": "0,6 %",
    "label": "d'inflation en Chine en novembre, contre un objectif d'environ 2 %",
    "src": 5
   }
  ],
  "dossiers": [
   "droits-de-douane",
   "semi-conducteurs",
   "inflation-taux"
  ],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Washington Post (AP)",
    "name": "The Washington Post (AP), « China's trade surplus is on track for a record year as November exports soar » (7 décembre 2026)",
    "url": "https://www.washingtonpost.com/business/2026/12/07/china-trade-data-surplus-november/705b843c-f2b5-11f1-86fa-1c77a3d526b5_story.html"
   },
   {
    "short": "Reuters",
    "name": "Investing.com (Reuters), « China's trade surplus hits record $1.16 trillion as AI demand powers exports » (8 décembre 2026)",
    "url": "https://ca.investing.com/news/economy-news/chinas-trade-surplus-hits-record-116-trillion-as-ai-demand-powers-exports-5000685"
   },
   {
    "short": "RTÉ (Reuters)",
    "name": "RTÉ (Reuters), « China's trade surplus hits record $1.16 trillion » (8 décembre 2026)",
    "url": "https://www.rte.ie/news/business/2026/1208/1602082-chinas-trade-surplus-hits-record/"
   },
   {
    "short": "Asharq Al-Awsat (Reuters)",
    "name": "Asharq Al-Awsat (Reuters), « China's Trade Surplus Hits Record $1.16 Trillion as AI Demand Powers Exports » (8 décembre 2026)",
    "url": "https://english.aawsat.com/business/5350302-china%E2%80%99s-trade-surplus-hits-record-116-trillion-ai-demand-powers-exports"
   },
   {
    "short": "Quotidien du Peuple",
    "name": "Quotidien du Peuple (People's Daily Online), « China's CPI up 0.6 pct in November » (9 décembre 2026)",
    "url": "https://en.people.cn/n3/2026/1209/c90000-20527565.html"
   },
   {
    "short": "Quotidien du Peuple (Xinhua)",
    "name": "Quotidien du Peuple (People's Daily Online), « China's inflation steady amid ample supply, firm tech demand » (9 décembre 2026)",
    "url": "https://en.people.cn/n3/2026/1209/c90000-20527669.html"
   }
  ]
 },
 {
  "id": "2026-12-09-tesla-spacex-fusion-abandonnee",
  "date": "2026-12-09",
  "region": "Amériques",
  "theme": "mix",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "coords": [
     -97.62,
     30.22
    ],
    "name": "Austin, États-Unis",
    "label": "États-Unis"
   }
  ],
  "title": "Tesla et SpaceX renoncent à fusionner : 168 milliards de dollars de valeur boursière effacés en une séance",
  "summary": "Lundi 7 décembre, Tesla et SpaceX, les deux sociétés d'Elon Musk, ont annoncé l'abandon de leurs discussions de fusion, faute d'accord sur le prix. L'action Tesla a chuté de 10,3 %, sa plus forte perte de valeur en une journée, et a entraîné Wall Street dans le rouge [1][4][5].",
  "points": [
   "Dans un document déposé lundi auprès du gendarme boursier américain, Tesla indique renoncer au projet parce que les deux sociétés n'ont pas pu s'entendre sur les conditions, notamment la valorisation [2].",
   "Les deux comités spéciaux, formés d'administrateurs chargés de négocier au nom de chaque entreprise, ont été dissous. SpaceX précise dans son propre document que le prix a été l'un des facteurs de la décision [1][2].",
   "L'action Tesla a terminé la séance en baisse de 10,3 %, autour de 368 dollars ; celle de SpaceX a reculé de 2,9 % [1].",
   "Selon Yahoo Finance, environ 168 milliards de dollars de capitalisation ont disparu, la pire perte de valeur en une journée de l'histoire de Tesla, qui efface tout le gain accumulé depuis l'annonce des discussions [4].",
   "Elon Musk avait révélé ces discussions en octobre ; l'action Tesla avait gagné environ 10 % depuis [2]. L'opération aurait pu être la plus grande fusion d'entreprises de l'histoire [3][8].",
   "Wall Street a suivi : le Dow Jones a perdu 0,67 % à 50 420,61 points, le S&P 500 1,02 % à 7 222,54 et le Nasdaq 1,49 % à 23 826,04 ; l'indice de la peur, le VIX, a bondi de 9 % à 23,64 [5].",
   "Les deux groupes disent poursuivre leurs plans chacun de leur côté ; selon l'AP, les discussions pourraient reprendre si l'évolution des valorisations rendait un accord plus attrayant [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : une partie du prix de l'action Tesla reposait sur l'espoir de cette fusion, et cet espoir vient de disparaître d'un coup [4].",
   "Les actionnaires de Tesla espéraient recevoir une prime, c'est-à-dire un prix supérieur à la valeur de marché, en échange de leurs titres. La fin des discussions supprime ce scénario, d'où une baisse brutale plutôt que progressive [4].",
   "La rupture pèse aussi sur les ambitions d'Elon Musk dans l'intelligence artificielle, que le rapprochement devait servir [6].",
   "Le choc est tombé un jour déjà fragile : les investisseurs attendaient les comptes retardés de Nvidia et une décision de la Réserve fédérale, ce qui explique la hausse du VIX [5]."
  ],
  "forMe": "Tesla fait partie des plus grosses valeurs du S&P 500 et du Nasdaq : si tu as un ETF ou une assurance-vie en unités de compte sur les actions américaines, tu en détiens un peu, et sa chute a pesé lundi sur ces placements. Pour un acheteur de voiture, rien ne change : Tesla et SpaceX restent deux sociétés séparées [2][5].",
  "figures": [
   {
    "value": "-10,3 %",
    "label": "la chute de l'action Tesla lundi 7 décembre",
    "src": 1
   },
   {
    "value": "168 Md$",
    "label": "de valeur boursière effacés, un record pour Tesla en une séance",
    "src": 4
   },
   {
    "value": "-1,49 %",
    "label": "le recul du Nasdaq le même jour",
    "src": 5
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : pourquoi l'échec d'une fusion fait chuter l'action",
    "text": "Quand deux sociétés annoncent qu'elles discutent d'un rapprochement, les investisseurs achètent souvent l'action de celle qui pourrait être rachetée ou échangée à bon prix : ils parient sur une prime, un prix plus élevé que le cours du jour. Cet espoir se retrouve dans le cours : l'action Tesla avait pris environ 10 % depuis octobre [2]. Pour négocier sans conflit d'intérêts, surtout quand le même homme dirige les deux sociétés, chaque conseil crée un comité spécial d'administrateurs indépendants [1]. Si ces comités ne s'entendent pas sur la valeur de chaque entreprise, l'opération tombe. Le pari disparaît alors du prix, souvent en une seule séance : c'est ce qui a effacé 168 milliards de dollars lundi [4]."
   }
  },
  "past": {
   "title": "Les méga-opérations ne vont pas toujours au bout",
   "items": [
    {
     "when": "Octobre 2026",
     "what": "Elon Musk révèle que Tesla et SpaceX discutent d'une fusion ; l'action Tesla gagne environ 10 % dans les semaines qui suivent [2].",
     "lesson": "Cette hausse, bâtie sur un espoir, a été entièrement effacée le jour de l'abandon [4]."
    },
    {
     "when": "Décembre 2025",
     "what": "Netflix annonce un accord de 72 milliards de dollars pour racheter Warner Bros Discovery ; quelques jours plus tard, Paramount lance une offre hostile concurrente [7].",
     "lesson": "Même signé, un accord géant peut être remis en cause : tant qu'il n'est pas bouclé, le prix des actions reste suspendu aux négociations [7]."
    }
   ]
  },
  "next": [
   {
    "when": "Date non fixée",
    "what": "Une reprise des discussions reste possible si les valorisations des deux sociétés évoluent, selon l'AP [2]."
   }
  ],
  "dossiers": [],
  "culture": [],
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Tesla",
     "ticker": "TSLA",
     "move": "-10,3 %",
     "why": "-10,3 % lundi à la clôture après l'abandon des discussions [1] ; environ 168 milliards de dollars de valeur effacés [4]."
    },
    {
     "name": "SpaceX",
     "move": "-2,9 %",
     "why": "-2,9 % lundi ; SpaceX cite le prix parmi les raisons de l'échec [1]."
    }
   ]
  },
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Gigafactory_Texas_Building_1_June_2022.jpg/1280px-Gigafactory_Texas_Building_1_June_2022.jpg",
   "alt": "Le bâtiment principal de la Gigafactory de Tesla près d'Austin, au Texas, en juin 2022",
   "caption": "L'usine Gigafactory de Tesla près d'Austin (Texas), le 17 juin 2022",
   "credit": "Photo : Larry D. Moore, CC BY 4.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "CNBC",
    "name": "CNBC, « SpaceX and Tesla terminate merger talks after valuation clash » (7 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/07/spacex-and-tesla-terminate-merger-talks.html"
   },
   {
    "short": "AP",
    "name": "Honolulu Star-Advertiser (AP), « Tesla, SpaceX suddenly end mega-merger talks over valuation » (7 décembre 2026)",
    "url": "https://www.staradvertiser.com/2026/12/07/breaking-news/tesla-spacex-suddenly-end-mega-merger-talks-over-valuation/"
   },
   {
    "short": "PBS",
    "name": "PBS NewsHour, « Tesla and SpaceX call off merger talks after failing to agree to terms » (7 décembre 2026)",
    "url": "https://www.pbs.org/newshour/economy/tesla-and-spacex-call-off-merger-talks-after-failing-to-agree-to-terms"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Tesla's record $168 billion wipeout erases its entire SpaceX merger run » (7 décembre 2026)",
    "url": "https://finance.yahoo.com/markets/article/tesla-stock-sees-record-176b-wipeout-as-spacex-merger-talks-collapse-213853748.html"
   },
   {
    "short": "Anadolu",
    "name": "Anadolu, « US stocks close lower on Tesla-SpaceX fallout, Nvidia delay » (7 décembre 2026)",
    "url": "https://aa.com.tr/en/economy/us-stocks-close-lower-on-tesla-spacex-fallout-nvidia-delay/4151203"
   },
   {
    "short": "Saudi Gazette",
    "name": "Saudi Gazette, « Tesla and SpaceX call off merger talks in big blow to Elon Musk's AI ambitions » (7 décembre 2026)",
    "url": "https://saudigazette.com.sa/article/666797/world/tesla-and-spacex-call-off-merger-talks-in-a-blow-to-elon-musks-ai-ambitions"
   },
   {
    "short": "Euronews",
    "name": "Euronews, archives business du 8 décembre 2025 (Netflix-Warner Bros Discovery, offre de Paramount)",
    "url": "https://www.euronews.com/2025/12/08"
   },
   {
    "short": "CNN (KEYT)",
    "name": "KEYT (CNN Business), « Tesla and SpaceX call off talks for history's biggest corporate merger » (7 décembre 2026)",
    "url": "https://keyt.com/news/money-and-business/cnn-business-consumer/2026/12/07/tesla-and-spacex-call-off-talks-for-historys-biggest-corporate-merger/"
   }
  ]
 },
 {
  "id": "2026-12-09-zelensky-finlande-abris-trump-troupes",
  "date": "2026-12-09",
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe",
   "Amérique du Nord"
  ],
  "geo": [
   {
    "coords": [
     24.9384,
     60.1699
    ],
    "name": "Helsinki, Finlande",
    "label": "Finlande"
   },
   {
    "coords": [
     30.5234,
     50.4501
    ],
    "name": "Kyiv, Ukraine",
    "label": "Ukraine"
   }
  ],
  "title": "Ukraine : 115 millions d'euros pour des abris anti-bombes au sommet d'Helsinki, Zelensky appelle Washington à garder ses soldats en Europe",
  "summary": "Mardi 8 décembre, près d'Helsinki, Volodymyr Zelensky et le Premier ministre finlandais Petteri Orpo ont réuni un sommet sur les abris civils en Ukraine : plus de 100 millions d'euros promis, 115 selon Kyiv. Le même jour, Zelensky a jugé « vitale » la présence des soldats américains en Europe, que Donald Trump menace de retirer [1][2][7].",
  "points": [
   "Le sommet s'est tenu au manoir de Königstedt, à Vantaa. La coalition pour la défense civile de l'Ukraine, créée par la Finlande et l'Ukraine, compte désormais 25 États ou organisations internationales [1]. Zelensky devait aussi rencontrer le président finlandais Alexander Stubb et se rendre au Parlement [3].",
   "Le gouvernement finlandais annonce plus de 100 millions d'euros d'engagements pour construire des abris et livrer en urgence des abris mobiles [1]. Kyiv parle de 115 millions, dont 25 millions de la Banque européenne d'investissement et 5 millions de la Commission européenne pour les abris des écoles [2].",
   "Zelensky a demandé au moins 1 200 abris mobiles pour passer l'hiver, alors que la Russie intensifie ses frappes sur les infrastructures civiles [4]. La Finlande donne 10 millions d'euros et enverra 17 abris mobiles en décembre et janvier [1].",
   "Petteri Orpo a annoncé un nouveau paquet d'aide militaire finlandais de 340 millions d'euros, avec de la défense antiaérienne, finalisé cette semaine [5].",
   "Donald Trump a écrit sur Truth Social que si les démocrates provoquent un blocage budgétaire (shutdown), les États-Unis devront retirer des troupes d'Asie, d'Europe, y compris d'Ukraine et de l'OTAN, et d'Afrique [6]. Zelensky a répondu que ces soldats sont un signal important envoyé à la Russie et appelé à l'unité entre l'Europe et les États-Unis [7].",
   "Mercredi 9 décembre, Ukrainiens, Américains et Européens ont discuté de la paix sans la Russie. Le négociateur en chef ukrainien Roustem Oumerov dit qu'ils ont accordé leurs positions sur les garanties de sécurité et le plan de reconstruction [8]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'Ukraine se prépare à un nouvel hiver de frappes sans perspective de paix rapide, pendant que l'engagement américain devient incertain [6][9].",
   "Le Kremlin, par la voix de son porte-parole Dmitri Peskov, exclut toute nouvelle séance de négociation à trois avant la fin de 2026 [9]. La dernière, à Abou Dhabi les 10 et 11 novembre, s'était terminée sans avancée [10].",
   "Zelensky a confirmé qu'il n'était pas invité au sommet du G20 aux États-Unis la semaine prochaine, où une délégation russe sera présente [4]. Il a aussi mis en doute l'engagement de certains alliés à faire pression sur Moscou [4]."
  ],
  "forMe": "Si les États-Unis réduisent leur présence en Europe, la France et ses voisins devront payer davantage pour leur défense et pour l'Ukraine : c'est l'un des débats qui pèsent sur les budgets européens, dont le budget français de 2027.",
  "figures": [
   {
    "value": "115 M€",
    "label": "promis pour les abris civils en Ukraine, selon Kyiv (plus de 100 M€ selon Helsinki)",
    "src": 2
   },
   {
    "value": "1 200",
    "label": "abris mobiles réclamés par Zelensky pour l'hiver",
    "src": 4
   },
   {
    "value": "340 M€",
    "label": "nouvelle aide militaire finlandaise, avec de la défense antiaérienne",
    "src": 5
   }
  ],
  "next": [
   {
    "when": "Décembre 2026",
    "what": "Sommet du G20 aux États-Unis, sans Zelensky mais avec une délégation russe [4]."
   }
  ],
  "dossiers": [
   "sanctions"
  ],
  "culture": [],
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Alexander_Stubb_and_Volodymyr_Zelenskyy_at_the_61st_Munich_Security_Conference_%281%29.jpg",
   "alt": "Le président finlandais Alexander Stubb et Volodymyr Zelensky à la Conférence de Munich sur la sécurité, le 15 février 2025",
   "caption": "Alexander Stubb, président de la Finlande, et Volodymyr Zelensky lors d'une rencontre à la Conférence de Munich sur la sécurité, le 15 février 2025 (photo d'archives)",
   "credit": "Photo : administration régionale de Vinnytsia, CC BY 4.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Gouvernement finlandais",
    "name": "Gouvernement finlandais, « Civil defence summit raises over EUR 100 million to protect civilians in Ukraine » (8 décembre 2026)",
    "url": "https://valtioneuvosto.fi/en/-/civil-defence-summit-raises-over-eur-100-million-to-protect-civilians-in-ukraine"
   },
   {
    "short": "United24",
    "name": "United24 Media, « €115M for Shelters, €340M in Military Aid: Finland and Partners Expand Ukraine Support » (8 décembre 2026)",
    "url": "https://united24media.com/world/ukraine-secures-over-eur115-million-at-finland-led-summit-to-expand-civil-defense-shelters-25052"
   },
   {
    "short": "Euronews",
    "name": "Euronews, « Zelenskyy to host defence summit in Finland on Tuesday, Finnish PM's office says » (8 décembre 2026)",
    "url": "https://www.euronews.com/2026/12/08/zelenskyy-to-host-defence-summit-in-finland-on-tuesday-finnish-pms-office-says"
   },
   {
    "short": "AP (CTV)",
    "name": "AP via CTV News, « Zelenskyy questions commitment of some Ukraine allies during Helsinki summit » (8 décembre 2026)",
    "url": "https://www.ctvnews.ca/world/russia-ukraine-war/article/zelenskyy-questions-commitment-of-some-ukraine-allies-during-helsinki-summit/"
   },
   {
    "short": "Kyiv Independent",
    "name": "The Kyiv Independent, « Ukraine secures funding for shelters, air defense during Zelensky's visit to Finland » (8 décembre 2026)",
    "url": "https://kyivindependent.com/ukraine-secures-funding-for-shelters-air-defense-during-zelenskys-visit-to-finland/"
   },
   {
    "short": "TimesLive (Reuters)",
    "name": "TimesLive, « Trump threatens US troop withdrawal amid Ukraine funding row » (8 décembre 2026)",
    "url": "https://www.timeslive.co.za/news/world/2026-12-08-trump-threatens-us-troop-withdrawal-amid-ukraine-funding-row/"
   },
   {
    "short": "Reuters (Yahoo)",
    "name": "Reuters via Yahoo News, « Zelenskiy says US troops in Europe vital to deter Russia after Trump threatens pullout » (8 décembre 2026)",
    "url": "https://ca.news.yahoo.com/zelenskiy-visit-finland-summit-ukraines-041134838.html"
   },
   {
    "short": "Kyiv Post",
    "name": "Kyiv Post, « Ukraine, US, EU Partners Settle Joint Position for Peace Talks » (9 décembre 2026)",
    "url": "https://www.kyivpost.com/post/92521"
   },
   {
    "short": "Kyiv Post",
    "name": "Kyiv Post, « Kremlin Rules Out New Ukraine Peace Talks Before 2027 » (décembre 2026)",
    "url": "https://www.kyivpost.com/post/92289"
   },
   {
    "short": "Kyiv Independent",
    "name": "The Kyiv Independent, « Ukraine, US, Europe to discuss peace efforts today, Kyiv says » (9 décembre 2026)",
    "url": "https://kyivindependent.com/ukraine-us-europe-to-discuss-peace-efforts-today-kyiv-says/"
   }
  ]
 },
 {
  "id": "2026-12-09-lecornu-plan-lyceens-etudiants-boursiers",
  "date": "2026-12-09",
  "region": "Europe",
  "theme": "eco",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "coords": [
     2.3208,
     48.8546
    ],
    "name": "Paris, France",
    "label": "France"
   }
  ],
  "title": "100 000 boursiers de plus, 60 000 places à la fac, fin de Parcoursup : Lecornu répond à la colère des jeunes, les syndicats se divisent",
  "summary": "Lundi 7 décembre, Sébastien Lecornu a présenté un plan pour les lycéens et les étudiants mobilisés depuis des semaines : 100 000 boursiers supplémentaires à la rentrée 2027, 60 000 places de plus dans le supérieur et un projet de loi pour remplacer Parcoursup. Coût annoncé : 2 milliards d'euros, à voter dans le budget 2027 [1][2][4].",
  "points": [
   "Bourses : les plafonds de revenus seront relevés pour faire entrer 100 000 étudiants de plus à la rentrée 2027, surtout des classes moyennes. Le total atteindrait environ 750 000 boursiers, 15 % de plus que cette année [1][6].",
   "Les montants et les plafonds seront indexés sur l'inflation dès 2027, puis chaque année. Les « effets de seuil », qui font perdre beaucoup d'aide pour un petit gain de revenu, doivent disparaître : 650 000 étudiants sont concernés, selon le gouvernement [3][4].",
   "Places : 60 000 de plus dans l'enseignement supérieur, dont 30 000 dès 2027 : 16 000 en licence, 10 000 en BTS et 4 000 en IUT. Pour le ministre de l'Enseignement supérieur Philippe Baptiste, c'est « probablement l'effort le plus massif des 20 ou 30 dernières années » [2].",
   "Parcoursup : un projet de loi pour le remplacer doit être prêt dans la première quinzaine de janvier 2027, pour la campagne 2028 [4].",
   "Lycées : classes de seconde limitées à 28 élèves dans la moitié des lycées en 2027, puis partout en 2028 ; fonds lycéen doublé [4]. Le ministre de l'Éducation Édouard Geffray promet de pérenniser 920 postes de remplaçants et de créer 800 postes de psychologues, infirmiers et assistants sociaux [2].",
   "Le tout représente 2 milliards d'euros de plus pour l'Éducation nationale et l'Enseignement supérieur entre 2026 et 2027, une enveloppe qui inclut des hausses déjà prévues [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : le gouvernement achète la fin d'un mouvement de jeunesse, mais ses promesses dépendent d'un budget 2027 qui n'est pas encore voté [2][3].",
   "Les organisations sont divisées. La Fage, première organisation étudiante, appelle à arrêter la mobilisation et parle de « victoires majeures ». L'Union syndicale lycéenne affirme que « Sébastien Lecornu a reculé ». L'Unef, par la voix de sa secrétaire générale Manon Moret, estime que « le compte n'y est pas » et dénonce le gel prévu des aides au logement (APL) [5].",
   "Sur le terrain, certains lycéens craignent que « le prochain gouvernement » ne tienne pas ces promesses, alors que la présidentielle a lieu au printemps 2027 [7].",
   "Si le budget n'était pas adopté, une loi spéciale s'appliquerait et près de 30 milliards d'euros d'engagements seraient suspendus, selon le ministre des Comptes publics David Amiel [2]."
  ],
  "forMe": "Si tu es étudiant ou parent d'étudiant, vérifie dès 2027 si tu deviens boursier : les plafonds de revenus montent. Pour les lycéens de terminale, la campagne Parcoursup 2027 se déroule encore selon les règles actuelles ; le remplaçant n'arriverait qu'en 2028 [4].",
  "figures": [
   {
    "value": "+100 000",
    "label": "boursiers à la rentrée 2027, pour environ 750 000 au total",
    "src": 1
   },
   {
    "value": "60 000",
    "label": "places en plus dans le supérieur, dont 30 000 dès 2027",
    "src": 2
   },
   {
    "value": "2 Md€",
    "label": "de crédits en plus pour l'Éducation et le Supérieur entre 2026 et 2027",
    "src": 2
   }
  ],
  "next": [
   {
    "when": "Janvier 2027",
    "what": "Présentation du projet de loi qui doit remplacer Parcoursup [4]."
   }
  ],
  "dossiers": [
   "ascenseur-social",
   "role-etat"
  ],
  "culture": [],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Manifestation_lyc%C3%A9enne_du_6_octobre_2026_%C3%A0_Paris_22.jpg/1280px-Manifestation_lyc%C3%A9enne_du_6_octobre_2026_%C3%A0_Paris_22.jpg",
   "alt": "Des lycéens manifestent dans une rue de Paris, le 6 octobre 2026",
   "caption": "Manifestation lycéenne à Paris, le 6 octobre 2026, au début du mouvement de la jeunesse",
   "credit": "Photo : FreCha, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Euronews",
    "name": "Euronews, « Plus de places à l'université et de bourses : le plan de Sébastien Lecornu face à la colère des jeunes » (7 décembre 2026)",
    "url": "https://fr.euronews.com/2026/12/07/plus-de-places-a-luniversite-et-de-bourses-le-plan-de-sebastien-lecornu-face-a-la-colere-d"
   },
   {
    "short": "L'Express Éducation",
    "name": "L'Express Éducation, « 100 000 boursiers en plus, 60 000 places dans le supérieur… Sébastien Lecornu et le gouvernement promettent \"l'effort le plus massif des 20 ou 30 dernières années\" » (7 décembre 2026)",
    "url": "https://lexpress-education.com/actualites/sebastien-lecornu-annonces-lundi-7-decembre-2026-etudiants/"
   },
   {
    "short": "Gouvernement",
    "name": "info.gouv.fr, « Budget 2027 : des mesures en faveur des lycéens et des étudiants » (7 décembre 2026)",
    "url": "https://www.info.gouv.fr/actualite/budget-2027-des-mesures-en-faveur-des-lyceens-et-des-etudiants"
   },
   {
    "short": "Thotis",
    "name": "Thotis, « Parcoursup, bourses : les nouvelles mesures annoncées par Sébastien Lecornu pour les lycéens et les étudiants » (7 décembre 2026)",
    "url": "https://thotismedia.com/parcoursup-bourses-nouvelles-mesures-annoncees-par-s-lecornu-pour-les-lyceens-et-les-etudiants"
   },
   {
    "short": "Ouest-France",
    "name": "Ouest-France, « Colère lycéenne et étudiante : après les annonces du gouvernement, les organisations syndicales divisées sur la suite du mouvement » (7 décembre 2026)",
    "url": "https://www.ouest-france.fr/education/colere-lyceenne-et-etudiante-apres-les-annonces-du-gouvernement-les-organisations-syndicales-divisees-sur-la-suite-du-mouvement-5edf79ab-7839-4f7b-b1b9-f47251ea89f3"
   },
   {
    "short": "Brut",
    "name": "Brut, « Que retenir des annonces du gouvernement concernant les lycées et les universités ? » (7 décembre 2026)",
    "url": "https://www.brut.media/fr/articles/que-retenir-des-annonces-du-gouvernement-concernant-les-lycees-et-les-universites"
   },
   {
    "short": "France 3",
    "name": "France 3 Occitanie, « \"Le prochain gouvernement peut ne pas tenir ces promesses\" : lycéens et étudiants divisés sur la suite de la mobilisation après les annonces de Lecornu » (8 décembre 2026)",
    "url": "https://france3-regions.franceinfo.fr/occitanie/haute-garonne/toulouse/le-prochain-gouvernement-peut-ne-pas-tenir-ces-promesses-lyceens-et-etudiants-divises-sur-la-suite-de-la-mobilisation-apres-les-annonces-de-lecornu-3462308.html"
   }
  ]
 },
 {
  "id": "2026-12-09-riyad-kingdom-tower-houthis",
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/8/88/Kingdom_Tower_at_night.JPG",
   "alt": "La Kingdom Tower, gratte-ciel de Riyad percé d'une grande arche, illuminée la nuit",
   "caption": "La Kingdom Tower (Kingdom Centre), l'un des gratte-ciel emblématiques de Riyad, de nuit (photo de 2007)",
   "credit": "Photo : BroadArrow, CC BY-SA 3.0, via Wikimedia Commons"
  },
  "date": "2026-12-09",
  "region": "Moyen-Orient",
  "theme": "geo",
  "zones": [
   "Moyen-Orient"
  ],
  "geo": [
   {
    "coords": [
     46.6744,
     24.7114
    ],
    "name": "Riyad, Arabie saoudite",
    "label": "Arabie saoudite"
   },
   {
    "coords": [
     44.2075,
     15.3694
    ],
    "name": "Sanaa, Yémen",
    "label": "Yémen"
   }
  ],
  "title": "Arabie saoudite : les Houthis frappent la Kingdom Tower, symbole de Riyad, 13 blessés après un avertissement public",
  "summary": "Dans la nuit de mardi à mercredi 9 décembre, un projectile tiré par les rebelles houthis du Yémen a touché la Kingdom Tower, gratte-ciel emblématique de Riyad, faisant 13 blessés. Les Houthis avaient appelé à évacuer l'immeuble quelques heures plus tôt. La coalition saoudienne a riposté au Yémen [1][2][6].",
  "points": [
   "Vers 1 h 20 mercredi, un projectile a frappé les étages inférieurs de la tour [1]. La défense civile saoudienne compte 13 blessés : sept Saoudiens et six résidents étrangers [1][3].",
   "Mardi, le porte-parole militaire des Houthis, Yahya Saree, avait appelé sur Telegram à évacuer la tour, qualifiée de « cible légitime », en représailles à l'action saoudienne contre les Yéménites [1][2].",
   "« Avant de viser la Kingdom Tower, nos forces armées ont lancé un avertissement », a écrit ensuite Hezam al-Assad, membre du bureau politique houthi, cité par l'AFP [1]. Le président du conseil de la tour a confirmé des dégâts [3].",
   "Le porte-parole de la coalition menée par l'Arabie saoudite, Turki al-Maliki, a indiqué que la défense aérienne avait intercepté et détruit deux missiles balistiques tirés vers Riyad mercredi [1].",
   "Dimanche 6 décembre, un drone houthi avait déjà touché la tour Al Faisaliah, autre symbole de la capitale, sans faire de blessé, en réponse à une attaque de la coalition contre une installation pétrolière à Sanaa [4]. C'est au moins le cinquième immeuble de bureaux de Riyad endommagé depuis la frappe sur la tour d'Aramco le 8 novembre [5].",
   "Mercredi, les Houthis ont signalé de nouveaux raids aériens sur Sanaa, Taëz et Saada, et revendiquent 133 frappes en 24 heures ; des combats ont aussi eu lieu à Marib et dans le Jawf. La coalition n'a pas commenté [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : la guerre du Yémen s'invite au cœur de la capitale saoudienne, avec des frappes de plus en plus visibles contre des symboles du pays.",
   "La Kingdom Tower n'est pas une cible militaire : c'est un centre d'affaires et un emblème du Riyad moderne. En prévenant publiquement avant de frapper, les Houthis montrent qu'ils peuvent atteindre ce qu'ils veulent malgré la défense aérienne saoudienne [1][2].",
   "Ces frappes s'inscrivent dans une guerre qui a repris entre l'Arabie saoudite et les Houthis en 2026. Selon Al-Monitor, les Houthis progressent dans des zones stratégiques à l'ouest d'Aden, la capitale du gouvernement reconnu, et Riyad se prépare à un conflit qui pourrait durer jusqu'en 2027 [7].",
   "Chaque frappe sur Riyad entraîne une riposte au Yémen, où les bombardements touchent des villes déjà ravagées par des années de guerre. Les bilans donnés par les Houthis ne sont pas vérifiés de façon indépendante [6]."
  ],
  "forMe": "L'Arabie saoudite est le premier exportateur de pétrole du monde : des attaques répétées sur sa capitale ajoutent de l'inquiétude sur un marché déjà secoué par la fermeture d'Ormuz. Si tu prévois un voyage dans le Golfe, suis les conseils du ministère des Affaires étrangères avant de partir.",
  "figures": [
   {
    "value": "13",
    "label": "blessés dans la frappe sur la Kingdom Tower, dont 6 étrangers",
    "src": 1
   },
   {
    "value": "5e",
    "label": "immeuble de bureaux de Riyad touché au moins depuis le 8 novembre",
    "src": 5
   },
   {
    "value": "133",
    "label": "frappes aériennes en 24 h au Yémen revendiquées par les Houthis (non vérifié)",
    "src": 6
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Houthi missile attack on Riyadh’s Kingdom Tower in Saudi Arabia injures 13 » (9 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/9/houthi-strike-on-riyadhs-kingdom-tower-injures-13-damages-site"
   },
   {
    "short": "CBS News",
    "name": "CBS News, « Kingdom Tower in Riyadh hit by Houthi strike after warning, wounding 13, officials say » (9 décembre 2026)",
    "url": "https://www.cbsnews.com/news/kingdom-tower-riyadh-houthi-strike/"
   },
   {
    "short": "Washington Post",
    "name": "The Washington Post, « Riyadh's landmark Kingdom Tower damaged in Houthi attack » (9 décembre 2026)",
    "url": "https://www.washingtonpost.com/world/2026/12/09/riyadh-landmark-kingdom-tower-damaged-houthi-attack/"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Houthi drone strikes iconic Riyadh tower » (6 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/6/houthi-drone-strikes-iconic-riyadh-tower"
   },
   {
    "short": "UPI",
    "name": "UPI, « Houthi militants strike Riyadh's Al Faisaliah Tower » (6 décembre 2026)",
    "url": "https://www.upi.com/Top_News/World-News/2026/12/06/saudiarabia-Houthis-strike-Al-Faisaliah-Tower/2501796613266/"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Saudi-led coalition, Yemeni government attack Houthis after Riyadh strike » (9 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/9/saudi-led-coalition-yemeni-government-attack-houthis-after-riyadh-strike"
   },
   {
    "short": "Al-Monitor",
    "name": "Al-Monitor, « Amid setbacks, Saudi Arabia braces for Yemen war to stretch into 2027: Report » (novembre 2026)",
    "url": "https://www.al-monitor.com/originals/2026/11/amid-setbacks-saudi-arabia-braces-yemen-war-stretch-2027-report"
   }
  ]
 },
 {
  "id": "2026-12-09-megaspeed-inculpation-serveurs-nvidia-chine",
  "date": "2026-12-09",
  "region": "Amériques",
  "theme": "mix",
  "zones": [
   "Amérique du Nord",
   "Asie"
  ],
  "geo": [
   {
    "coords": [
     -74.0021,
     40.7143
    ],
    "name": "New York, États-Unis",
    "label": "États-Unis"
   },
   {
    "coords": [
     103.8198,
     1.3521
    ],
    "name": "Singapour",
    "label": "Singapour"
   }
  ],
  "title": "Serveurs Nvidia vers la Chine : la justice américaine accuse un patron chinois d'avoir détourné 2,5 milliards de dollars de matériel pour Megaspeed",
  "summary": "Mardi 8 décembre, à New York, le ministère américain de la Justice a rendu publique une nouvelle mise en accusation contre trois hommes. Elle vise surtout Shuwei « Sam » Shao, un patron chinois accusé d'avoir financé et fait passer en Chine des serveurs équipés de puces Nvidia pour la société Megaspeed : au moins 2,5 milliards de dollars depuis 2024 [1][5].",
  "points": [
   "L'acte d'accusation, rendu public à Manhattan, élargit une première accusation de mars contre Yih-Shyan « Wally » Liaw, cofondateur de Super Micro, et Ruei-Tsang « Steven » Chang [5]. Liaw attend son procès ; Chang et Shao sont en fuite [2].",
   "Selon les procureurs, Shuwei Shao, 52 ans, citoyen chinois, a financé l'achat de serveurs à puces Nvidia pour Megaspeed et ses clients, puis organisé leur envoi vers la Chine [2][5]. Il n'a pas été arrêté et se trouverait en Chine [5].",
   "Les serveurs, équipés des puces Blackwell, les plus avancées de Nvidia, étaient achetés chez Super Micro, puis passaient par trois pays d'Asie du Sud-Est avant d'arriver en Chine, jusqu'en juillet 2025 [4][5]. Un seul serveur Blackwell peut coûter environ 5 millions de dollars [5].",
   "En juillet 2025, Liaw a demandé à Shao de commander rapidement 256 serveurs, selon les messages cités par l'accusation [5]. Shao dirige aussi des sociétés dont l'une fabrique des composants pour des missiles et radars chinois, selon les procureurs [2].",
   "Megaspeed, société de Singapour, n'est pas poursuivie [5]. Elle assure que Shao n'a jamais été son employé ni autorisé à agir en son nom [2][3]. Super Micro dit n'être « ni poursuivie ni visée » par l'enquête [2].",
   "Un procureur a déclaré ne voir aucune preuve d'une complicité de Nvidia [3]. Le groupe dit « coopérer avec le gouvernement américain » [2]. C'est la première fois que la Justice accuse publiquement Megaspeed, l'ancienne société d'Alice Huang, de contrebande de puces [3].",
   "Selon le New York Times, cité par CNBC, plusieurs dirigeants de Megaspeed auraient été en contact avec le principal service d'espionnage chinois ; cela ne figure pas dans l'acte d'accusation [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : Washington montre pour la première fois, documents à l'appui, comment des puces d'IA interdites à l'export ont pu rejoindre la Chine en passant par des intermédiaires d'Asie du Sud-Est [3][5].",
   "Les États-Unis interdisent de vendre leurs puces d'IA les plus puissantes à la Chine, pour garder une avance technologique et militaire. Le lien supposé entre Shao et des fabricants de missiles et de radars donne à l'affaire une dimension de sécurité nationale [2].",
   "L'affaire touche Nvidia de près : Megaspeed est l'ancienne société d'Alice Huang, dont la relation avec Jensen Huang est au cœur de l'enquête interne déjà ouverte chez Nvidia. La Justice dit pourtant ne pas accuser le groupe [3].",
   "Pour les fabricants, la leçon est claire : vendre à un intermédiaire ne suffit plus, il faut savoir où finit le matériel. Les contrôles et les vérifications de clients vont sans doute se durcir."
  ],
  "forMe": "Nvidia pèse lourd dans les fonds indiciels mondiaux, donc dans beaucoup d'assurances-vie. Chaque nouvel épisode de l'affaire Megaspeed peut faire bouger son action. Et la guerre des puces entre Washington et Pékin influence le prix des ordinateurs et des services d'IA que tu utilises.",
  "figures": [
   {
    "value": "2,5 Md$",
    "label": "de serveurs à puces Nvidia vendus depuis 2024 à un intermédiaire, selon l'accusation",
    "src": 5
   },
   {
    "value": "256",
    "label": "serveurs commandés d'un coup en juillet 2025, selon les messages cités",
    "src": 5
   },
   {
    "value": "≈ 5 M$",
    "label": "le prix d'un seul serveur à puces Blackwell",
    "src": 5
   }
  ],
  "dossiers": [
   "semi-conducteurs",
   "sanctions"
  ],
  "culture": [],
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Nvidia",
     "ticker": "NVDA",
     "why": "Ses puces sont au cœur du dossier ; la Justice dit ne voir aucune preuve de sa complicité [3]."
    },
    {
     "name": "Super Micro Computer",
     "ticker": "SMCI",
     "why": "Les serveurs venaient de chez elle et son cofondateur est poursuivi ; l'entreprise dit n'être ni poursuivie ni visée [2][5]."
    }
   ]
  },
  "next": [
   {
    "when": "Date non fixée",
    "what": "Procès de Wally Liaw, cofondateur de Super Micro ; Shao et Chang restent en fuite [2]."
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Robert_F._Kennedy_Department_of_Justice_Building.jpg/1280px-Robert_F._Kennedy_Department_of_Justice_Building.jpg",
   "alt": "Le bâtiment Robert F. Kennedy, siège du ministère américain de la Justice à Washington, en mars 2026",
   "caption": "Le siège du ministère américain de la Justice, à Washington, le 31 mars 2026",
   "credit": "Photo : APK, CC BY 4.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Justice américaine",
    "name": "Département de la Justice des États-Unis, « Three Defendants Charged in Superseding Indictment for Conspiring to Divert U.S. Technology to China » (8 décembre 2026)",
    "url": "https://www.justice.gov/opa/pr/three-defendants-charged-superseding-indictment-conspiring-divert-us-technology-china"
   },
   {
    "short": "CBS News",
    "name": "CBS News, « Executive who worked with Megaspeed charged with diverting Nvidia tech to China » (8 décembre 2026)",
    "url": "https://www.cbsnews.com/news/chinese-executive-indictment-megaspeed-diverting-chips-china/"
   },
   {
    "short": "ABC News",
    "name": "ABC News, « 3 charged with allegedly diverting Nvidia chips to China for Megaspeed in elaborate scheme » (8 décembre 2026)",
    "url": "https://abcnews.com/US/3-charged-federal-prosecutors-allegedly-diverting-nvidia-tech/story?id=138757715"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Chinese Executive Diverted AI Chips for Megaspeed, US Says » (8 décembre 2026)",
    "url": "https://www.bloomberg.com/news/articles/2026-12-08/us-says-chinese-ceo-worked-with-megaspeed-to-divert-nvidia-chips"
   },
   {
    "short": "ABC (Australie)",
    "name": "ABC News (Australie), « US Justice Department indicts Chinese CEO over alleged Nvidia chip-smuggling conspiracy » (9 décembre 2026)",
    "url": "https://www.abc.net.au/news/2026-12-09/us-megaspeed-indictment-chip-smuggling/107477716"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Megaspeed executives reportedly linked to China spy agency as U.S. brings chip-diversion charges » (9 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/09/megaspeed-nvidia-china-spy-chip-diversion.html"
   },
   {
    "short": "Fortune",
    "name": "Fortune, « DOJ charges three tech executives in Nvidia chip smuggling scheme involving Megaspeed » (8 décembre 2026)",
    "url": "https://fortune.com/2026/12/08/doj-charges-chinese-tech-executives-in-nvidia-chip-smuggling-scheme-involving-megaspeed/"
   }
  ]
 },
 {
  "id": "2026-12-09-tps-venezueliens-cour-appel-noem-illegal",
  "date": "2026-12-09",
  "region": "Amériques",
  "theme": "geo",
  "zones": [
   "Amérique du Nord",
   "Amérique latine"
  ],
  "geo": [
   {
    "coords": [
     -122.4128,
     37.7795
    ],
    "name": "San Francisco, États-Unis",
    "label": "États-Unis"
   },
   {
    "coords": [
     -66.9036,
     10.4806
    ],
    "name": "Caracas, Venezuela",
    "label": "Venezuela"
   }
  ],
  "title": "Une cour d'appel juge illégale la fin de la protection de 600 000 Vénézuéliens aux États-Unis : la Cour suprême va trancher",
  "summary": "Mardi 8 décembre, la cour d'appel fédérale du 9e circuit, à San Francisco, a jugé que l'administration Trump avait mis fin illégalement au statut de protection temporaire (TPS) d'environ 600 000 Vénézuéliens. Sauf intervention de la Cour suprême, la décision prendra effet le 15 décembre [1][2][5].",
  "points": [
   "Le TPS protège de l'expulsion et permet de travailler les ressortissants de pays en crise. L'administration Biden l'avait prolongé pour les Vénézuéliens jusqu'en octobre 2026 ; Kristi Noem, alors ministre de la Sécurité intérieure, avait annulé cette prolongation [1][2].",
   "La juge Kim Wardlaw a écrit pour les trois juges que la loi permet au ministre de désigner un pays, de prolonger ou de terminer sa protection, mais pas d'annuler une prolongation déjà accordée. Noem a donc dépassé ses pouvoirs [2][4].",
   "La cour a rejeté l'argument du gouvernement selon lequel l'affaire n'avait plus d'objet parce que la prolongation initiale avait expiré en octobre [1].",
   "C'est la deuxième fois : le même tribunal avait statué ainsi en janvier. La Cour suprême lui avait renvoyé le dossier en octobre, après avoir donné raison au gouvernement en juin dans des affaires sur les Haïtiens et les Syriens [1][3].",
   "La cour a aussi confirmé que Noem avait outrepassé ses pouvoirs en mettant fin plus tôt que prévu au TPS des Haïtiens, environ 350 000 personnes [3].",
   "Un porte-parole du ministère de la Sécurité intérieure a répondu que « la Cour suprême a déjà donné raison » au ministère. Son directeur juridique, James Percival, accuse le 9e circuit de « défier la Cour suprême (encore) » [3][4]."
  ],
  "why": [
   "Ce qu'il faut retenir : des centaines de milliers de Vénézuéliens installés aux États-Unis restent dans l'incertitude. Leur sort dépend maintenant de la Cour suprême, qui a déjà donné raison au gouvernement dans ce dossier [1][3].",
   "La décision ne prendra effet que le 15 décembre, à cause d'un délai de sept jours prévu par une ordonnance antérieure. L'administration devrait saisir la Cour suprême avant [1][5]. Elle avait prévenu qu'elle reviendrait vers les juges suprêmes si elle perdait [4].",
   "Le débat est aussi juridique : jusqu'où un ministre peut-il défaire une décision de son prédécesseur ? Les juges du 9e circuit, tous nommés par des présidents démocrates, répondent que la loi ne le permet pas pour une prolongation déjà accordée [3].",
   "Pour le Venezuela aussi, l'enjeu est concret : c'est l'avenir de centaines de milliers de ses ressortissants, protégés depuis des années de tout renvoi vers leur pays, qui se joue devant les juges américains [1][2]."
  ],
  "forMe": "Cette bataille montre comment la justice américaine peut freiner la politique migratoire de Donald Trump, et comment la Cour suprême garde le dernier mot. En Europe, des débats proches existent sur les protections temporaires, comme celle accordée aux Ukrainiens.",
  "figures": [
   {
    "value": "≈ 600 000",
    "label": "Vénézuéliens concernés par le statut de protection temporaire",
    "src": 1
   },
   {
    "value": "15 déc.",
    "label": "date d'entrée en vigueur, sauf intervention de la Cour suprême",
    "src": 5
   },
   {
    "value": "≈ 350 000",
    "label": "Haïtiens dont le TPS a aussi été jugé écourté illégalement",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "2026-12-15",
    "what": "Entrée en vigueur de la décision, sauf si la Cour suprême la suspend d'ici là [5]."
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Official_Portrait_of_Secretary_Kristi_Noem.jpg/1280px-Official_Portrait_of_Secretary_Kristi_Noem.jpg",
   "alt": "Portrait officiel de Kristi Noem en ministre de la Sécurité intérieure des États-Unis",
   "caption": "Kristi Noem, alors ministre de la Sécurité intérieure, sur son portrait officiel (2 avril 2025)",
   "credit": "Photo : U.S. Department of Homeland Security, domaine public, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Reuters (Yahoo)",
    "name": "Yahoo News (Reuters), « Trump faces court setback on protections for 600,000 Venezuelans » (8 décembre 2026)",
    "url": "https://www.yahoo.com/news/us/articles/trump-faces-court-setback-protections-002540056.html"
   },
   {
    "short": "Reuters (Rappler)",
    "name": "Rappler (Reuters), « Trump administration unlawfully ended Venezuelans' deportation protections, US court rules » (8 décembre 2026)",
    "url": "https://www.rappler.com/world/us-canada/court-decision-trump-administration-unlawfully-ended-venezuelans-deportation-protections/"
   },
   {
    "short": "AP (PBS)",
    "name": "PBS NewsHour (AP), « Appeals court rules Noem's decision to end protections for Venezuelans in U.S. was illegal » (9 décembre 2026)",
    "url": "https://www.pbs.org/newshour/politics/appeals-court-rules-noems-decision-to-end-protections-for-venezuelans-in-u-s-was-illegal"
   },
   {
    "short": "Courthouse News",
    "name": "Courthouse News Service, « Ninth Circuit holds firm in ruling Noem unlawfully ended Venezuelan migrant protections » (8 décembre 2026)",
    "url": "https://www.courthousenews.com/ninth-circuit-holds-firm-in-ruling-noem-unlawfully-ended-venezuelan-migrant-protections/"
   },
   {
    "short": "ACLU SoCal",
    "name": "ACLU of Southern California, « Ninth Circuit Again Rules Trump Administration’s Cancellation of Venezuelan TPS Unlawful » (8 décembre 2026)",
    "url": "https://www.aclusocal.org/press-releases/breaking-ninth-circuit-again-rules-trump-administrations-cancellation-of-venezuelan-tps-unlawful/"
   }
  ]
 },
 {
  "id": "2026-12-09-bresil-plan-budgetaire-100-milliards-reais",
  "date": "2026-12-09",
  "region": "Amériques",
  "theme": "eco",
  "zones": [
   "Amérique latine"
  ],
  "geo": [
   {
    "coords": [
     -47.8645,
     -15.7986
    ],
    "name": "Brasília, Brésil",
    "label": "Brésil"
   }
  ],
  "title": "Brésil : avant son 4e mandat, Lula lance un plan de 100 milliards de reais pour freiner la dette, avec une taxe sur les géants du numérique",
  "summary": "Lundi 7 décembre, le gouvernement brésilien a présenté un plan de 100,4 milliards de reais (17,7 milliards de dollars) d'économies et de recettes nouvelles pour 2027. Il bride la hausse des dépenses quand la dette grimpe et taxe davantage banques et géants du numérique. La Bourse de São Paulo a reculé [1][3][4].",
  "points": [
   "Le plan a été présenté par le ministre du Plan, Bruno Moretti, le ministre des Finances, Dario Durigan, et Luiz Carlos Trabuco, président de la banque Bradesco, qui prendra les Finances en janvier [1][5].",
   "Le cœur du plan est une réforme de la Constitution qui doit rapporter 78,4 milliards de reais d'économies en 2027. Elle limite la hausse des dépenses au-dessus de l'inflation dès que la dette publique augmente par rapport à la période précédente, un frein déjà enclenché pour 2027 [1][5][6].",
   "Selon GPS Brasília, la hausse réelle des dépenses serait plafonnée à 1,8 % par an, pour près de 298 milliards de reais d'économies entre 2027 et 2030 [4].",
   "Côté recettes, environ 18 milliards de reais sont attendus, dont une taxe sur les grandes entreprises du numérique [1][2]. Le gouvernement veut aussi réduire de 20 % les avantages fiscaux [6].",
   "La moitié des économies doit financer un nouveau fonds d'investissement dans les infrastructures et la productivité ; le reste servira à améliorer le solde des comptes publics [1]. Lula a exclu de limiter les dépenses de santé et d'éducation [6].",
   "Lundi, l'indice Ibovespa a perdu 0,83 %, à 168 866 points ; le dollar a fini en baisse de 0,30 %, à 5,69 reais [3][4].",
   "La banque Citigroup prévient que l'effet réel sur les comptes pourrait être différent de l'estimation du gouvernement [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : Lula, réélu pour un quatrième mandat qui commence en janvier, tente de rassurer les investisseurs inquiets de la dette avant même d'avoir formé son nouveau gouvernement [1][7].",
   "Le mécanisme est un « frein automatique » : si la dette publique monte, les dépenses ne peuvent plus progresser aussi vite que prévu. Le gouvernement évite le mot « ajustement » et parle de « plan de développement » [5][6].",
   "Le principal risque est politique. Le texte doit être adopté par le Congrès, et le cabinet Nomad s'attend à une Bourse et un dollar volatils jusqu'au vote, par crainte que la réforme soit « édulcorée » par les parlementaires [3].",
   "Le choix de Trabuco, banquier jugé proche des marchés, va dans le même sens [1]. Mais au 6 décembre, seuls 2 des 40 ministères du futur gouvernement avaient un titulaire : les Finances (Trabuco) et la nouvelle Sécurité publique (Geraldo Alckmin) [7]."
  ],
  "forMe": "Le Brésil est le poids lourd du Mercosur, avec lequel l'Union européenne a négocié un accord commercial. Sa taxe sur les géants du numérique vise aussi des groupes présents dans beaucoup de fonds d'épargne, et un real faible rend ses exportations moins chères.",
  "figures": [
   {
    "value": "100,4 Md R$",
    "label": "d'économies et de recettes visées en 2027 (17,7 milliards de dollars)",
    "src": 1
   },
   {
    "value": "-0,83 %",
    "label": "la baisse de la Bourse de São Paulo le jour de l'annonce",
    "src": 3
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Indice Ibovespa",
     "ticker": "IBOV",
     "move": "-0,83 %",
     "why": "La Bourse de São Paulo a perdu 0,83 %, à 168 866 points, le jour de l'annonce [3][4]."
    },
    {
     "name": "Bradesco",
     "ticker": "BBDC4",
     "why": "Son président, Luiz Carlos Trabuco, devient ministre des Finances en janvier [1][5]."
    }
   ]
  },
  "next": [
   {
    "when": "Janvier 2027",
    "what": "Luiz Carlos Trabuco prend le ministère des Finances ; la réforme constitutionnelle doit d'abord passer au Congrès [1][3]."
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Esplanada_dos_Minist%C3%A9rios_%2852232498374%29.jpg/1280px-Esplanada_dos_Minist%C3%A9rios_%2852232498374%29.jpg",
   "alt": "Façade du bloc C de l'Esplanade des Ministères à Brasília, qui abrite le ministère de l'Économie, en juillet 2022",
   "caption": "Le bloc du ministère de l'Économie sur l'Esplanade des Ministères, à Brasília (21 juillet 2022)",
   "credit": "Photo : Jefferson Rudy / Agência Senado, CC BY 2.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Reuters (Yahoo Finance)",
    "name": "Yahoo Finance (Reuters), « Brazil unveils new fiscal package worth $17.7 billion, tests investor confidence » (7 décembre 2026)",
    "url": "https://finance.yahoo.com/economy/policy/articles/brazil-unveil-fiscal-package-reports-125311039.html"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Brazil proposes tax on Big Tech companies » (8 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/8/brazil-proposes-tax-on-big-tech-companies"
   },
   {
    "short": "O Tempo",
    "name": "O Tempo, « Bolsa e dólar recuam depois do anúncio do pacote fiscal » (7 décembre 2026)",
    "url": "https://www.otempo.com.br/economia/2026/12/7/bolsa-e-dolar-recuam-depois-do-anuncio-do-pacote-fiscal"
   },
   {
    "short": "GPS Brasília",
    "name": "GPS Brasília, « Dólar fecha em queda de 0,30%, e Bolsa recua após anúncio de pacote fiscal » (7 décembre 2026)",
    "url": "https://gpsbrasilia.com.br/dolar-queda-bolsa-recua-pacote-fiscal/"
   },
   {
    "short": "SBT News",
    "name": "SBT News, « Ibovespa recua e dólar perde força após anúncio de pacote fiscal » (7 décembre 2026)",
    "url": "https://sbtnews.sbt.com.br/noticia/economia/ibovespa-recua-e-dolar-perde-forca-apos-anuncio-de-pacote-fiscal"
   },
   {
    "short": "Estado de Minas",
    "name": "Estado de Minas, « Governo Lula anuncia pacote fiscal de R$ 100 bilhões para 2027 » (7 décembre 2026)",
    "url": "https://em.com.br/politica/2026/12/7550575-governo-lula-anuncia-pacote-fiscal-de-rs-100-bilhoes-para-2027.html"
   },
   {
    "short": "O Tempo",
    "name": "O Tempo, « Lula diz que anunciará novos ministros nesta semana e conversará com partidos aliados » (6 décembre 2026)",
    "url": "https://www.otempo.com.br/politica/governo/2026/12/6/lula-diz-que-anunciara-novos-ministros-nesta-semana-e-conversara-com-partidos-aliados"
   }
  ]
 },
 {
  "id": "2026-12-09-mexique-sheinbaum-accord-douanier-trump-g20",
  "date": "2026-12-09",
  "region": "Amériques",
  "theme": "mix",
  "zones": [
   "Amérique latine",
   "Amérique du Nord"
  ],
  "geo": [
   {
    "coords": [
     -99.1332,
     19.4326
    ],
    "name": "Mexico, Mexique",
    "label": "Mexique"
   },
   {
    "coords": [
     -80.3554,
     25.8134
    ],
    "name": "Doral (Miami), États-Unis",
    "label": "États-Unis"
   }
  ],
  "title": "Voitures, acier, aluminium : Sheinbaum ne verra Trump au G20 de Miami que si un accord douanier provisoire est prêt",
  "summary": "Mercredi 9 décembre, la présidente mexicaine Claudia Sheinbaum a déclaré que sa rencontre avec Donald Trump au sommet du G20, en Floride, dépendait d'un accord commercial provisoire. Le Mexique veut faire baisser les droits de douane américains sur ses voitures, son acier et son aluminium. « On est très avancés », dit-elle [1][2].",
  "points": [
   "Claudia Sheinbaum a résumé l'état des discussions : « On est très avancés, mais il reste des points sur lesquels nous ne sommes pas d'accord » [1].",
   "Elle a précisé mardi que les négociations continueraient même sans accord au sommet [1]. Le G20 se tient à Doral, près de Miami, à partir du 14 décembre [4].",
   "Le Mexique demande un allègement des droits de douane dits « 232 », que Washington impose au nom de la sécurité nationale sur les voitures, l'acier et l'aluminium [2][3].",
   "L'industrie automobile mexicaine veut que la taxe américaine sur les véhicules fabriqués au Mexique passe de 25 % à 15 %, en gardant les déductions pour les pièces fabriquées aux États-Unis [3].",
   "L'ambassadeur du Mexique à Washington juge un accord possible vers la mi-décembre, si les États-Unis baissent ces droits et exemptent le Mexique des futures taxes prévues par la « section 301 » contre les pratiques commerciales jugées déloyales [3]. Les discussions du ministre de l'Économie Marcelo Ebrard avec le représentant au Commerce Jamieson Greer et le ministre Howard Lutnick ont été jugées encourageantes [3].",
   "Cet accord serait distinct de la révision de l'accord de libre-échange nord-américain (ACEUM) [2]. Un économiste mexicain cité par Reuters estime ses chances à environ 50 % [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : le Mexique joue gros. Sans accord, ses usines automobiles restent pénalisées par une taxe de 25 % à l'entrée du marché américain, et son acier et son aluminium par d'autres droits de douane [2][3].",
   "Les droits « 232 » sont un outil prisé par Donald Trump : ils permettent de taxer des importations au nom de la sécurité nationale. Le Mexique cherche aussi à se protéger d'avance contre les futures taxes « 301 », visant les pratiques jugées déloyales [3].",
   "En faisant de l'accord une condition de la rencontre, Claudia Sheinbaum évite une photo avec Trump sans résultat, tout en gardant la porte ouverte : les discussions continueront après le G20 [1].",
   "La révision de l'ACEUM, qui encadre les échanges entre États-Unis, Mexique et Canada, reste un dossier à part et plus long [2]."
  ],
  "forMe": "Une baisse des droits de douane sur les voitures mexicaines compterait pour tous les constructeurs qui y assemblent des véhicules destinés aux États-Unis, y compris des groupes européens présents dans ton épargne. Et un accord au G20 montrerait qu'on peut encore négocier avec Trump.",
  "figures": [
   {
    "value": "25 % → 15 %",
    "label": "la baisse de la taxe américaine sur les voitures mexicaines demandée par l'industrie",
    "src": 3
   },
   {
    "value": "≈ 50 %",
    "label": "les chances d'un accord provisoire selon un économiste mexicain",
    "src": 2
   },
   {
    "value": "14 déc.",
    "label": "ouverture du sommet du G20 à Doral, près de Miami",
    "src": 4
   }
  ],
  "dossiers": [
   "droits-de-douane"
  ],
  "culture": [],
  "next": [
   {
    "when": "2026-12-14",
    "what": "Sommet du G20 à Doral (Floride), où Sheinbaum et Trump pourraient signer l'accord provisoire [4]."
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Claudia_Sheinbaum_in_2025.jpg/1280px-Claudia_Sheinbaum_in_2025.jpg",
   "alt": "La présidente mexicaine Claudia Sheinbaum pendant sa conférence de presse du matin, en août 2025",
   "caption": "Claudia Sheinbaum lors de sa conférence de presse matinale (« mañanera »), à Mexico, le 14 août 2025",
   "credit": "Photo : Eneas, CC BY 4.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Reuters (Investing.com)",
    "name": "Investing.com (Reuters), « US-Mexico meeting at G20 hinges on trade deal, Sheinbaum says » (9 décembre 2026)",
    "url": "https://www.investing.com/news/economy-news/usmexico-meeting-at-g20-hinges-on-trade-deal-sheinbaum-says-5076925"
   },
   {
    "short": "Reuters (US News)",
    "name": "U.S. News & World Report (Reuters), « Mexico's Sheinbaum Optimistic on US Tariff Relief on Autos, Metals Ahead of G20 » (3 décembre 2026)",
    "url": "https://www.usnews.com/news/world/articles/2026-12-03/mexicos-sheinbaum-optimistic-on-us-tariff-relief-on-autos-metals-ahead-of-g20"
   },
   {
    "short": "BNN Bloomberg",
    "name": "BNN Bloomberg, « Mexico wants lower U.S. autos, metals tariffs, exemptions from future duties, envoy says » (3 décembre 2026)",
    "url": "https://www.bnnbloomberg.ca/tariffs/2026/12/03/mexico-wants-lower-us-autos-metals-tariffs-exemptions-from-future-duties-envoy-says/"
   },
   {
    "short": "Sociedad Media",
    "name": "Sociedad Media, « Sheinbaum, Trump Could Sign Interim Trade Deal in Miami » (décembre 2026)",
    "url": "https://www.sociedadmedia.com/sheinbaum-trump-interim-trade-agreement-g20-doral-december-14-usmca/"
   },
   {
    "short": "Mexico News Daily",
    "name": "Mexico News Daily, « Sheinbaum 'optimistic' as Mexico, US near interim trade deal: Thursday's mañanera recapped » (3 décembre 2026)",
    "url": "https://mexiconewsdaily.com/politics/sheinbaum-us-interim-trade-deal-december-3-mananera/"
   }
  ]
 },
 {
  "id": "2026-12-09-egypte-alerte-frontiere-est-soudan",
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/7/70/Badr_Abdelatty_2025_%28cropped%29.jpg",
   "alt": "Portrait du ministre égyptien des Affaires étrangères Badr Abdelatty (photo de 2025)",
   "caption": "Badr Abdelatty, ministre égyptien des Affaires étrangères, au département d'État à Washington, le 30 juillet 2025",
   "credit": "Photo : Freddie Everett / U.S. Department of State, domaine public, via Wikimedia Commons"
  },
  "date": "2026-12-09",
  "region": "Afrique",
  "theme": "geo",
  "zones": [
   "Afrique",
   "Moyen-Orient"
  ],
  "geo": [
   {
    "coords": [
     31.2357,
     30.0444
    ],
    "name": "Le Caire, Égypte",
    "label": "Égypte"
   },
   {
    "coords": [
     35.3833,
     14.0333
    ],
    "name": "Gedaref, Soudan",
    "label": "Soudan"
   }
  ],
  "title": "L'Égypte convoque les ambassadeurs du Conseil de sécurité : elle craint une nouvelle guerre à la frontière entre le Soudan et l'Éthiopie",
  "summary": "Le 7 décembre, l'Égypte a réuni en urgence au Caire les ambassadeurs des pays du Conseil de sécurité de l'ONU. Elle s'alarme des combats sur le front du Nil Bleu et d'une forte concentration de troupes à la frontière est du Soudan, près de l'Éthiopie, qui menacerait selon elle « la paix régionale et internationale » [1][2][3].",
  "points": [
   "Le ministre égyptien des Affaires étrangères, Badr Abdelatty, a chargé son adjoint pour le Soudan, Hany Salah Mostafa Ahmed, de réunir au Caire les ambassadeurs des pays membres du Conseil de sécurité, ainsi que l'ambassadeur du Burundi, Omar Ntezimbere, dont le pays préside l'Union africaine. Le chargé d'affaires soudanais était présent [3].",
   "Le ministère dit suivre « avec une profonde inquiétude » les combats sur le front du Nil Bleu et une « intense » concentration militaire dans l'est du Soudan, une zone qui touche l'Éthiopie et l'Érythrée [2]. Selon l'agence turque Anadolu, Le Caire estime que cette escalade fait peser de « réelles menaces » sur la paix régionale et internationale [1].",
   "L'Égypte ne nomme aucun pays responsable [2][3]. Elle a déjà dit être prête à prendre les mesures permises par le droit international et par son accord de défense commune avec le Soudan [3].",
   "Badr Abdelatty a abordé le sujet avec son homologue turc Hakan Fidan et avec Massad Boulos, conseiller américain, qu'il a mis en garde contre toute atteinte à la souveraineté du Soudan [2][4].",
   "Côté soudanais, l'armée affirme que l'« ennemi » masse des troupes à Abdurafi et Gondar, dans la région éthiopienne de l'Amhara, pour attaquer Gedaref ; des médias ont évoqué environ 10 000 combattants des Forces de soutien rapide (FSR) près d'al-Fashaga [5][6].",
   "Un responsable du ministère soudanais de la Défense a indiqué au journal Asharq Al-Awsat que l'armée avait envoyé des renforts vers Gedaref et al-Fashaga [5].",
   "Khartoum accuse l'Éthiopie de soutenir les FSR, ce qu'Addis-Abeba dément ; ces concentrations de troupes n'ont pas été vérifiées de façon indépendante [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : la guerre du Soudan menace de s'ouvrir sur un nouveau front, à l'est, et l'Égypte prévient qu'elle ne restera pas spectatrice.",
   "Depuis 2023, l'armée soudanaise combat les Forces de soutien rapide, un groupe paramilitaire. Selon des analystes cités par Asharq Al-Awsat, les FSR pourraient chercher à ouvrir un front à l'est pour épuiser l'armée, qui se bat déjà dans l'État du Nil Bleu [5].",
   "Pour Le Caire, la sécurité du Soudan « fait partie intégrante » de la sécurité nationale égyptienne [3]. L'Égypte, l'Éthiopie et le Soudan sont aussi liés par le Nil, et les relations entre Le Caire et Addis-Abeba sont tendues depuis des années.",
   "Le fait de s'adresser directement aux membres du Conseil de sécurité montre que l'Égypte veut internationaliser l'affaire avant qu'elle ne dégénère. Aucune nouvelle étape datée n'a été annoncée [3]."
  ],
  "forMe": "La France est membre permanent du Conseil de sécurité : son ambassadeur au Caire faisait partie des diplomates prévenus. Une extension de la guerre du Soudan vers l'Éthiopie pousserait encore plus de réfugiés sur les routes, et pèserait sur la mer Rouge, par où passe une partie des marchandises qui arrivent en Europe.",
  "figures": [
   {
    "value": "10 000",
    "label": "combattants des FSR signalés par des médias près d'al-Fashaga (non vérifié)",
    "src": 6
   },
   {
    "value": "7 décembre",
    "label": "réunion d'urgence au Caire avec les ambassadeurs des membres du Conseil de sécurité",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Anadolu",
    "name": "Anadolu, « Egypt warns that escalation along Sudan’s eastern border threatens regional and international peace » (7 décembre 2026)",
    "url": "https://aa.com.tr/en/africa/egypt-warns-that-escalation-along-sudan-s-eastern-border-threatens-regional-and-international-peace/4151233"
   },
   {
    "short": "The Defense Post",
    "name": "The Defense Post, « Egypt Warns Against Escalation on Sudan's Eastern Border » (9 décembre 2026)",
    "url": "https://thedefensepost.com/2026/12/09/egypt-warns-escalation-sudan/"
   },
   {
    "short": "Egypt Independent",
    "name": "Egypt Independent, « Egypt intensifies diplomatic efforts amid military build-up on Sudan borders with Ethiopia » (décembre 2026)",
    "url": "https://www.egyptindependent.com/egypt-intensifies-diplomatic-efforts-amid-military-build-up-on-sudan-borders-with-ethiopia/"
   },
   {
    "short": "Addis Standard",
    "name": "Addis Standard, « Egypt warns against escalation on Sudan’s Blue Nile front, military buildup along eastern borders adjoining Ethiopia » (décembre 2026)",
    "url": "https://addisstandard.com/egypt-warns-against-escalation-on-sudans-blue-nile-front-military-buildup-along-eastern-borders-adjoining-ethiopia/"
   },
   {
    "short": "Asharq Al-Awsat",
    "name": "Asharq Al-Awsat, « Reports of RSF Military Buildup Raise Fears of Escalation in Eastern Sudan » (9 décembre 2026)",
    "url": "https://english.aawsat.com/arab-world/5350719-reports-rsf-military-buildup-raise-fears-escalation-eastern-sudan"
   },
   {
    "short": "Sudan Tribune",
    "name": "Sudan Tribune, « Sudan army says it detected military buildups along Ethiopian border near Gedaref » (2 décembre 2026)",
    "url": "https://sudantribune.com/article/321900"
   }
  ]
 },
 {
  "id": "2026-12-09-gambie-barrow-reelu-troisieme-mandat",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Adama_Barrow%2C_President%2C_Republic_of_the_Gambia_-_2018_%28cropped%29.jpg/1280px-Adama_Barrow%2C_President%2C_Republic_of_the_Gambia_-_2018_%28cropped%29.jpg",
   "alt": "Le président gambien Adama Barrow s'exprimant à Chatham House (photo de 2018)",
   "caption": "Adama Barrow, président de la Gambie, lors d'une conférence à Chatham House, à Londres, le 18 avril 2018",
   "credit": "Photo : Chatham House, CC BY 2.0, via Wikimedia Commons"
  },
  "date": "2026-12-09",
  "region": "Afrique",
  "theme": "geo",
  "zones": [
   "Afrique"
  ],
  "geo": [
   {
    "coords": [
     -16.5779,
     13.4549
    ],
    "name": "Banjul, Gambie",
    "label": "Gambie"
   }
  ],
  "title": "Gambie : Adama Barrow décroche un troisième mandat avec 39 % des voix, son rival reconnaît sa défaite",
  "summary": "Le président sortant Adama Barrow a remporté la présidentielle du 5 décembre en Gambie avec 39,3 % des voix, contre 34,5 % pour l'opposant historique Ousainou Darboe. La commission électorale l'a proclamé le 6 décembre. Selon le parti au pouvoir, Darboe a appelé Barrow pour reconnaître sa défaite [1][2][3].",
  "points": [
   "« Je déclare Adama Barrow dûment élu président de la République de Gambie », a annoncé le 6 décembre Joseph Colley, président de la Commission électorale indépendante (IEC) [4].",
   "Barrow, candidat du Parti national du peuple (NPP), a obtenu 309 774 voix (39,25 %), contre 272 222 (34,50 %) pour Ousainou Darboe, du Parti démocratique uni (UDP) ; six candidats lui faisaient face [2][4].",
   "La participation a atteint 68,8 % ; selon Joseph Colley, le vote s'est déroulé dans « une atmosphère paisible et ordonnée » [4]. Les Gambiens votent en glissant une bille dans un tambour aux couleurs de chaque candidat [5].",
   "Selon un communiqué du NPP, Ousainou Darboe a téléphoné au président dans les heures suivant la proclamation pour reconnaître sa défaite et a appelé à l'unité nationale [3]. L'UDP n'avait pas publié son propre communiqué le soir du 6 décembre [3].",
   "Barrow est critiqué pour avoir brigué ce troisième mandat alors qu'il avait promis d'instaurer une limite à deux mandats [1]. La Constitution de 1997 ne prévoit aucune limite, et l'IEC a validé sa candidature le 16 novembre [6].",
   "La campagne a été tendue : le cortège de Barrow et des partisans de l'UDP se sont affrontés quelques jours avant le vote, faisant plusieurs blessés selon AP [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : la Gambie confirme une alternance pacifique rare dans la région, mais avec un président élu à la majorité relative, moins de quatre électeurs sur dix.",
   "Barrow, arrivé au pouvoir en 2016 en battant le dictateur Yahya Jammeh, avait gagné en 2021 avec 53 % des voix [7]. Cette fois, son score a fondu de près de 14 points. Le scrutin était vu comme un test de la consolidation démocratique après l'ère Jammeh [8].",
   "La colère sociale a pesé : les longues coupures d'électricité de cette année ont déclenché des manifestations où des habitants réclamaient son départ [8].",
   "La reconnaissance rapide de la défaite tranche avec 2021, quand l'UDP avait saisi la Cour suprême pour faire annuler le résultat, sans succès [9]."
  ],
  "forMe": "La Gambie est une destination touristique pour les Européens et un pays d'émigration vers l'Europe. Un scrutin calme et accepté par l'opposition, c'est une source d'instabilité en moins en Afrique de l'Ouest.",
  "figures": [
   {
    "value": "39,3 % contre 34,5 %",
    "label": "Adama Barrow face à Ousainou Darboe",
    "src": 2
   },
   {
    "value": "68,8 %",
    "label": "de participation",
    "src": 4
   },
   {
    "value": "53 %",
    "label": "le score de Barrow en 2021, contre 39 % cette fois",
    "src": 7
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « The Gambia’s incumbent Barrow re-elected for third presidential term » (6 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/6/the-gambias-incumbent-barrow-re-elected-for-third-presidential-term"
   },
   {
    "short": "Anadolu",
    "name": "Anadolu, « Barrow reelected as Gambia's president » (6 décembre 2026)",
    "url": "https://aa.com.tr/en/africa/barrow-reelected-as-gambia-s-president/4149963"
   },
   {
    "short": "IntelliNews",
    "name": "IntelliNews, « Gambia's Barrow wins third term after breaking single-term pledge » (décembre 2026)",
    "url": "https://www.intellinews.com/gambias-barrow-wins-third-term-after-breaking-single-term-pledge/"
   },
   {
    "short": "Washington Post (AP)",
    "name": "The Washington Post (AP), « President Adama Barrow secures controversial third term in Gambia’s election » (6 décembre 2026)",
    "url": "https://www.washingtonpost.com/world/2026/12/06/gambia-election/5e1e69ec-f1a2-11f1-86fa-1c77a3d526b5_story.html"
   },
   {
    "short": "France 24",
    "name": "France 24, « Gambians vote with marbles for the next president as Barrow seeks third term » (5 décembre 2026)",
    "url": "https://www.france24.com/en/africa/20261205-gambians-to-vote-with-marbles-as-barrow-seeks-third-term"
   },
   {
    "short": "US News (AP)",
    "name": "US News (AP), « Polls Close in Gambia, Where Voters Use Marbles Not Ballots and President Barrow Seeks a Third Term » (5 décembre 2026)",
    "url": "https://www.usnews.com/news/world/articles/2026-12-05/gambians-vote-with-marbles-for-the-next-president-with-incumbent-barrow-seeking-a-3rd-term"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Gambia’s President Barrow Wins Election With 53% of the Vote » (6 décembre 2021)",
    "url": "https://www.bloomberg.com/news/articles/2021-12-06/gambia-s-president-barrow-wins-election-with-53-of-the-vote"
   },
   {
    "short": "Ahram Online (AFP)",
    "name": "Ahram Online (AFP), « Gambia's Barrow clinches third presidential term: Electoral commission » (6 décembre 2026)",
    "url": "https://english.ahram.org.eg/News/585253.aspx"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Gambia court rejects challenge to Barrow election victory » (28 décembre 2021)",
    "url": "https://www.aljazeera.com/news/2021/12/28/gambia-court-rejects-challenge-to-barrow-election-victory"
   }
  ]
 },
 {
  "id": "2026-12-09-somalie-baidoa-combats-laftagareen",
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Baidoa_Somalia.jpg",
   "alt": "Vue de la ville de Baidoa, en Somalie (photo de 2018)",
   "caption": "La ville de Baidoa, capitale de l'État du Sud-Ouest de la Somalie, en mai 2018",
   "credit": "Photo : Zahra Qorane, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "date": "2026-12-09",
  "region": "Afrique",
  "theme": "geo",
  "zones": [
   "Afrique"
  ],
  "geo": [
   {
    "coords": [
     43.6498,
     3.1138
    ],
    "name": "Baidoa, Somalie",
    "label": "Somalie"
   }
  ],
  "title": "Somalie : les forces d'un ex-dirigeant régional prennent l'essentiel de Baidoa à l'armée, des dizaines de morts",
  "summary": "Depuis le 6 décembre, les combattants fidèles à Abdiaziz Laftagareen, ex-président de l'État du Sud-Ouest, affrontent l'armée fédérale à Baidoa. Ils contrôlent désormais l'essentiel de la ville, selon des habitants. Le bilan va d'au moins 40 morts à 100 selon les sources, sur fond de bras de fer électoral avec Mogadiscio [1][2][3].",
  "points": [
   "Les combats ont éclaté le dimanche 6 décembre à Baidoa, capitale de l'État du Sud-Ouest, entre l'armée fédérale et les forces d'Abdiaziz Hassan Mohamed Laftagareen [1][4].",
   "Le 7 décembre au soir, les troupes fédérales et régionales ne tenaient plus qu'une enclave autour du palais présidentiel, de l'université et de l'aéroport de Shaati Guduud, selon des habitants cités par Reuters, qui n'a pas pu le confirmer de façon indépendante [2]. Des soldats éthiopiens de la mission de l'Union africaine (AUSSOM) protègent cette zone [5].",
   "Un commerçant qui a aidé à ramasser les corps a compté au moins 40 morts, surtout des soldats et des combattants ; un ancien évoque 50 morts [2]. Des sources militaires et médicales citées par Al Jazeera parlent de 100 morts [3].",
   "Les versions s'opposent : le ministère de la Défense affirme avoir tué plus de 100 combattants d'al-Shabaab, le groupe djihadiste ; le camp Laftagareen nie tout lien avec lui [2]. Un policier du Sud-Ouest qualifie de « mensonge et propagande » la prise de la ville [5].",
   "Selon l'AFP, le 8 décembre, la ville était surtout calme sous le contrôle des forces de Laftagareen, mais beaucoup d'habitants n'avaient plus d'électricité, d'eau ni de téléphone [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : ce n'est pas une attaque djihadiste, mais une guerre entre le pouvoir central et une région, à quelques mois d'une élection décisive.",
   "En mars, Laftagareen a rompu avec le gouvernement central ; l'armée fédérale a alors pris Baidoa et il a démissionné sous la pression, avant de revendiquer à nouveau le pouvoir [2][6]. Des affrontements avaient déjà eu lieu en août et septembre [6].",
   "Le fond du conflit : le président Hassan Sheikh Mohamud veut remplacer le système de désignation par les clans par une élection au suffrage direct. Ses opposants y voient une tentative de concentrer le pouvoir aux dépens des régions, avant le scrutin de mai 2027 [7].",
   "Baidoa accueille des centaines de milliers de déplacés qui ont fui la guerre et la faim ailleurs ; c'est un centre humanitaire majeur [2]. Chaque jour de combats y affaiblit aussi la lutte contre al-Shabaab."
  ],
  "forMe": "La Somalie borde la route maritime du golfe d'Aden, par où passent les navires entre l'Asie et l'Europe. Un État central affaibli, c'est plus d'espace pour al-Shabaab et la piraterie.",
  "figures": [
   {
    "value": "40 à 100",
    "label": "morts selon les sources depuis le 6 décembre",
    "src": 2
   },
   {
    "value": "Mai 2027",
    "label": "élection au suffrage direct au cœur de la crise",
    "src": 7
   }
  ],
  "dossiers": [
   "routes-maritimes"
  ],
  "culture": [],
  "next": [
   {
    "when": "Mai 2027",
    "what": "Élections en Somalie, au cœur du conflit entre Mogadiscio et les régions [7]."
   }
  ],
  "sources": [
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « One killed, 28 wounded in Somalia clashes » (6 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/6/one-killed-28-wounded-in-somalia-clashes"
   },
   {
    "short": "The Defense Post (Reuters)",
    "name": "The Defense Post (Reuters), « Rival Forces Seize Most of Somalia’s Baidoa, Residents Say » (8 décembre 2026)",
    "url": "https://thedefensepost.com/2026/12/08/rival-forces-seize-somalia-baidoa/"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Dozens reported killed in clashes in Somalia’s Baidoa » (7 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/7/dozens-reported-killed-in-second-day-of-clashes-in-somalia"
   },
   {
    "short": "The Star",
    "name": "The Star (Kenya), « Baidoa on edge as Laftagareen loyalists clash with Somali army » (7 décembre 2026)",
    "url": "https://www.the-star.co.ke/news/africa/2026-12-07-baidoa-on-edge-as-laftagareen-loyalists-clash-with-somali-army"
   },
   {
    "short": "Arab News (AFP)",
    "name": "Arab News (AFP), « Somali anti-government forces seize much of key city after days of clashes » (8 décembre 2026)",
    "url": "https://www.arabnews.com/world/somali-anti-government-forces-seize-much-of-key-city-after-days-of-clashes-3015697"
   },
   {
    "short": "Garowe Online",
    "name": "Garowe Online, « Laftagareen's forces claim Xaseey base as Baidoa fighting continues » (décembre 2026)",
    "url": "https://www.garoweonline.com/en/live/heavy-fighting-in-baidoa"
   },
   {
    "short": "Somali Guardian",
    "name": "Somali Guardian, « Opposition forces take most of Somalia’s Baidoa on second day of fighting » (8 décembre 2026)",
    "url": "https://www.somaliguardian.com/news/somalia-news/opposition-forces-take-most-somalia-baidoa-second-day-fighting/"
   }
  ]
 },
 {
  "id": "2026-12-09-ghana-coupe-electricite-voisins",
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/3/38/Akosombo_Dam_hydroelectric_plant.jpg",
   "alt": "Le barrage hydroélectrique d'Akosombo sur la Volta, au Ghana (photo de 2007)",
   "caption": "Le barrage d'Akosombo, principale centrale hydroélectrique du Ghana, vu depuis l'hôtel Volta, en juillet 2007",
   "credit": "Photo : Allison Stillwell, CC BY 3.0, via Wikimedia Commons"
  },
  "date": "2026-12-09",
  "region": "Afrique",
  "theme": "eco",
  "zones": [
   "Afrique"
  ],
  "geo": [
   {
    "coords": [
     -0.187,
     5.6037
    ],
    "name": "Accra, Ghana",
    "label": "Ghana"
   },
   {
    "coords": [
     1.2228,
     6.1319
    ],
    "name": "Lomé, Togo",
    "label": "Togo"
   }
  ],
  "title": "Le Ghana coupe presque toute l'électricité qu'il vend à ses voisins aux heures de pointe : Togo, Bénin et Burkina dans le noir",
  "summary": "Pour éviter les pannes chez lui, le Ghana a ramené ses exportations d'électricité aux heures de pointe de 370 à 40 mégawatts, soit 89 % de moins. Le Burkina Faso, le Togo et le Bénin ne reçoivent plus rien à ces heures, et la Côte d'Ivoire voit sa part fondre de 56 % [1][2][3].",
  "points": [
   "Selon les prévisions du réseau ghanéen du 2 décembre, il manquerait 331 mégawatts (MW) aux heures de pointe ; Accra a donc réduit ses exportations programmées de 370 à 40 MW [1][2].",
   "La société d'électricité du Burkina Faso, la SONABEL, perd ses 150 MW, et la Communauté électrique du Bénin (CEB), qui alimente le Bénin et le Togo, ses 130 MW ; la Côte d'Ivoire passe de 90 à 40 MW [1][3].",
   "Richmond Rockson, porte-parole du ministère ghanéen de l'Énergie, explique la situation par la maintenance de plusieurs centrales, qui doit durer une à deux semaines et rendre 500 à 600 MW au réseau. Le ministère nie tout déficit de production [2][4].",
   "Le ministère togolais de l'Énergie a confirmé le 4 décembre la suspension des livraisons à la CEB aux heures de pointe, de 17 h à minuit ; des livraisons partielles restent prévues le reste du temps [5].",
   "Au Togo, le directeur général de la société d'électricité CEET, Ilagou Ayéva, a évoqué des difficultés d'approvisionnement, liées aussi à la baisse des livraisons du Nigeria, et prépare un programme de délestage [6].",
   "Aucune date de reprise des exportations n'a été annoncée [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : quand le courant manque, chaque pays se sert d'abord, et les voisins qui dépendent de lui se retrouvent dans le noir.",
   "Le Burkina Faso est le plus exposé : en 2025, il a importé 1 183,5 gigawattheures d'électricité du Ghana, environ 37 % de son approvisionnement, selon l'annuaire de son ministère de l'Énergie [1].",
   "Ce n'est pas une première cette année : en avril, après un incident au barrage d'Akosombo, le Ghana avait déjà suspendu ses exportations vers les trois pays à partir du 25 avril [1].",
   "La demande grimpe au Ghana même : sa Commission de l'énergie prévoit un pic de consommation de 4 581 MW ce mois-ci [1]. Les coupures pèsent sur les usines, les commerces et les hôpitaux de toute la région."
  ],
  "forMe": "Des entreprises françaises sont très présentes en Côte d'Ivoire, au Togo et au Bénin (ports, banques, télécoms) : les délestages freinent leur activité. Cette crise montre aussi pourquoi l'Afrique de l'Ouest investit dans des interconnexions et des centrales : un sujet où la France et l'Europe financent de nombreux projets.",
  "figures": [
   {
    "value": "370 → 40 MW",
    "label": "exportations du Ghana aux heures de pointe, soit −89 %",
    "src": 3
   },
   {
    "value": "37 %",
    "label": "de l'électricité du Burkina Faso venait du Ghana en 2025",
    "src": 1
   },
   {
    "value": "331 MW",
    "label": "déficit prévu au Ghana aux heures de pointe",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "Mi-décembre 2026",
    "what": "Fin prévue des travaux de maintenance au Ghana, censés rendre 500 à 600 MW au réseau, selon le ministère de l'Énergie [2]."
   }
  ],
  "sources": [
   {
    "short": "Ecofin",
    "name": "Agence Ecofin, « Ghana: Rising domestic demand forces Accra to cut electricity exports » (7 décembre 2026)",
    "url": "https://www.ecofinagency.com/news-industry/0712-61558-ghana-rising-domestic-demand-forces-accra-to-cut-electricity-exports"
   },
   {
    "short": "GhanaWeb",
    "name": "GhanaWeb, « Ghana cuts power exports to neighbours amid local outages » (décembre 2026)",
    "url": "https://www.ghanaweb.com/GhanaHomePage/business/Ghana-cuts-power-exports-to-neighbours-amid-local-outages-2065158"
   },
   {
    "short": "La Nouvelle Tribune",
    "name": "La Nouvelle Tribune, « Ghana : les exportations d’électricité en Afrique de l’Ouest chutent de 89 %, le Bénin concerné » (décembre 2026)",
    "url": "https://lanouvelletribune.info/2026/12/ghana-les-exportations-delectricite-en-afrique-de-louest-chutent-de-89-le-benin-concerne/"
   },
   {
    "short": "3News",
    "name": "3News, « Ghana cuts power exports to Burkina Faso, Togo and Benin to keep the lights on at home » (décembre 2026)",
    "url": "https://3news.com/business/energy/ghana-cuts-power-exports-burkina-togo-benin"
   },
   {
    "short": "Togo First",
    "name": "Togo First, « Togo : le Ghana suspend ses livraisons d’électricité à la CEB aux heures de pointe » (8 décembre 2026)",
    "url": "https://www.togofirst.com/fr/energies/0812-20888-togo-le-ghana-suspend-ses-livraisons-d-electricite-a-la-ceb-aux-heures-de-pointe"
   },
   {
    "short": "Togo First",
    "name": "Togo First, « Ghana's Power Export Cuts Add to Electricity Shortages in Togo » (8 décembre 2026)",
    "url": "https://www.togofirst.com/en/energy/0812-20889-ghanas-power-export-cuts-add-to-electricity-shortages-in-togo"
   }
  ]
 },
 {
  "id": "2026-12-09-vestas-pale-cassee-action-chute",
  "date": "2026-12-09",
  "region": "Europe",
  "theme": "fin",
  "geo": [
   {
    "coords": [
     10.2039,
     56.1629
    ],
    "name": "Aarhus, Danemark",
    "label": "Danemark"
   },
   {
    "coords": [
     4.2,
     52.5
    ],
    "name": "Hollandse Kust West, Pays-Bas",
    "label": "Pays-Bas"
   }
  ],
  "title": "Une pale d'éolienne se brise en mer du Nord : Vestas perd 18,5 % en Bourse, sa pire séance depuis 2017",
  "summary": "Lundi 7 décembre, le danois Vestas, premier fabricant européen d'éoliennes, a vu son action s'effondrer de 18,5 % après la rupture d'une pale sur une turbine géante du parc néerlandais Hollandse Kust West. C'est le deuxième incident de ce type sur ce modèle cette année [1][2][3].",
  "points": [
   "Vestas a annoncé qu'une turbine V236 de 15 mégawatts du parc Hollandse Kust West, au large des Pays-Bas, a eu une pale cassée en fonctionnement, dont des morceaux se sont détachés [1].",
   "Une seule pale d'une seule turbine est touchée. Personne n'a été blessé et le site a été sécurisé, selon le groupe [1].",
   "Vestas a lancé une enquête sur les causes avec le développeur du parc, Ecowende, et cherche à limiter l'impact sur l'environnement avant de relancer la production [1]. L'enquête pourrait durer trois à quatre mois [2].",
   "L'action a perdu jusqu'à 14,47 % vers 10 h 20 GMT [2], puis a fini en baisse de 18,5 %, sa plus forte chute en une séance depuis 2017 [3][4].",
   "C'est le deuxième incident sur une V236 cette année : une pale avait déjà cassé en juillet au parc allemand He Dreiht, un cas que Vestas avait qualifié d'isolé [2].",
   "Un analyste cité par Reuters estime le coût à « quelques dizaines de millions d'euros, dans le haut de la fourchette », réparti entre le quatrième trimestre et le premier semestre 2027 [2]. Un autre évoque une pale abîmée pendant le transport ou l'installation, sans preuve à ce stade [2].",
   "Le même jour, l'indice européen Stoxx 600 a reculé de 0,25 % et l'allemand RENK, fabricant de transmissions de blindés, a perdu 6,4 % après une dégradation par JPMorgan [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : le marché craint moins le coût de cette pale que la possibilité d'un défaut sur tout un modèle, la V236, l'éolienne en mer la plus puissante de Vestas [2][5].",
   "Un incident isolé coûte quelques dizaines de millions d'euros ; un défaut répété peut obliger à inspecter, réparer ou remplacer des pales sur de nombreux parcs, et retarder les livraisons prévues [2].",
   "Hollandse Kust West est présenté comme le parc éolien en mer le plus « écologique » du monde [6] : l'incident touche un projet vitrine de la transition énergétique européenne."
  ],
  "forMe": "Vestas fait partie des grandes valeurs européennes de l'énergie verte, souvent présentes dans les fonds « climat » ou ISR proposés en assurance-vie : ces fonds ont pu perdre un peu lundi. Pour ta facture d'électricité, rien ne change à court terme ; mais des retards sur l'éolien en mer pèsent à terme sur la production d'électricité bas carbone en Europe [2][3].",
  "figures": [
   {
    "value": "-18,5 %",
    "label": "la chute de l'action Vestas lundi 7 décembre",
    "src": 3
   },
   {
    "value": "2e",
    "label": "pale cassée sur une turbine V236 en 2026, après He Dreiht en juillet",
    "src": 2
   },
   {
    "value": "3 à 4 mois",
    "label": "la durée possible de l'enquête",
    "src": 2
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : pourquoi un seul accident peut coûter des milliards en Bourse",
    "text": "Le prix d'une action reflète les bénéfices que les investisseurs attendent sur de longues années. La réparation d'une pale coûte peu à l'échelle d'un groupe comme Vestas : un analyste parle de quelques dizaines de millions d'euros [2]. Mais si l'incident révèle un défaut de série, le fabricant peut devoir payer des garanties, inspecter des dizaines de turbines et subir des retards. Les investisseurs intègrent tout de suite ce scénario du pire dans le prix : la chute de 18,5 % de lundi représente bien plus que le coût d'une pale [3]. Si l'enquête conclut à un problème ponctuel, comme le transport ou l'installation, l'action peut regagner une partie du terrain [2]."
   }
  },
  "past": {
   "title": "Les précédents de Vestas",
   "items": [
    {
     "when": "Juillet 2026",
     "what": "Une pale de V236 casse au parc éolien allemand He Dreiht ; Vestas parle d'un événement isolé [2].",
     "lesson": "Le deuxième incident, cinq mois plus tard, a ruiné cette explication aux yeux des investisseurs : c'est la répétition qui fait peur [2]."
    },
    {
     "when": "Novembre 2021",
     "what": "Dernière séance comparable pour Vestas : lundi, l'action était en route vers sa pire journée depuis novembre 2021 [2].",
     "lesson": "Ces chutes brutales sont rares pour un leader du secteur : elles signalent un changement de regard du marché sur le risque technique [2]."
    },
    {
     "when": "2017",
     "what": "Il faut remonter à 2017 pour trouver une baisse en une séance aussi forte que les 18,5 % de lundi [3].",
     "lesson": "Pour un fabricant d'équipements, la confiance dans la fiabilité du produit pèse autant que les commandes [3]."
    }
   ]
  },
  "next": [
   {
    "when": "Printemps 2027 (estimation)",
    "what": "Résultats de l'enquête sur la cause de la rupture, attendus dans trois à quatre mois selon une source citée par Baird Maritime [2]."
   }
  ],
  "dossiers": [],
  "culture": [],
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Vestas",
     "ticker": "VWS",
     "move": "-18,5 %",
     "why": "-18,5 % lundi après la rupture d'une pale à Hollandse Kust West, sa pire séance depuis 2017 [3]."
    },
    {
     "name": "RENK",
     "move": "-6,4 %",
     "why": "-6,4 % le même jour après le passage de JPMorgan de « surpondérer » à « neutre » [3]."
    }
   ]
  },
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/The_Hollandse_Kust_wind_farm%2C_the_Netherlands_%28Copernicus_2024-10-03%29.png/1280px-The_Hollandse_Kust_wind_farm%2C_the_Netherlands_%28Copernicus_2024-10-03%29.png",
   "alt": "Image satellite radar des parcs éoliens Hollandse Kust au large des Pays-Bas, en septembre 2024",
   "caption": "Les parcs éoliens Hollandse Kust, au large des Pays-Bas, vus par le satellite Sentinel-1 le 29 septembre 2024",
   "credit": "Photo : European Union, Copernicus Sentinel-1 imagery, Attribution, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "offshoreWIND.biz",
    "name": "offshoreWIND.biz, « Blade breaks on Vestas turbine at Hollandse Kust West offshore wind farm » (7 décembre 2026)",
    "url": "https://www.offshorewind.biz/2026/12/07/blade-breaks-on-vestas-turbine-at-hollandse-kust-west-offshore-wind-farm"
   },
   {
    "short": "Baird Maritime (Reuters)",
    "name": "Baird Maritime (Reuters), « Vestas shares sink after second turbine blade break this year » (7 décembre 2026)",
    "url": "https://www.bairdmaritime.com/offshore/renewables/offshore-wind/vestas-shares-sink-after-second-turbine-blade-break-this-year"
   },
   {
    "short": "Euronext (Reuters)",
    "name": "Euronext (Reuters), « European shares retreat as RENK, Vestas slide; Fed in focus » (7 décembre 2026)",
    "url": "https://live.euronext.com/en/financial-news/european-shares-retreat-renk-vestas-slide-fed-focus"
   },
   {
    "short": "Devdiscourse",
    "name": "Devdiscourse, « European shares retreat as RENK, Vestas slide; Fed in focus » (7 décembre 2026)",
    "url": "https://www.devdiscourse.com/article/international/4017888-european-shares-retreat-as-renk-vestas-slide-fed-in-focus"
   },
   {
    "short": "Oilprice",
    "name": "Oilprice.com, « Vestas Shares Plunge 15% as Another V236 Blade Breaks at Sea » (7 décembre 2026)",
    "url": "https://oilprice.com/Latest-Energy-News/World-News/Vestas-Shares-Plunge-15-as-Another-V236-Blade-Breaks-at-Sea.html"
   },
   {
    "short": "RenewEconomy",
    "name": "RenewEconomy, « Blade breaks at world's most ecological offshore wind farm » (décembre 2026)",
    "url": "https://reneweconomy.com.au/blade-breaks-at-worlds-most-ecological-offshore-wind-farm/amp/"
   },
   {
    "short": "Placera",
    "name": "Placera (Finwire), « Vestas rasar 12 procent efter rotorbladsincident – JP Morgan ser risk för höga kostnader » (7 décembre 2026)",
    "url": "https://www.placera.se/telegram/vestas-wind-systems-vestas-rasar-12-procent-efter-rotorbladsincident-jp-morgan-ser-risk-for-hoga-kostnader-20261207"
   },
   {
    "short": "Saur Energy",
    "name": "Saur Energy, « Vestas shares plunge 15% after second blade failure raises fresh questions over flagship offshore turbine » (décembre 2026)",
    "url": "https://www.saurenergy.com/solar-energy-news/vestas-shares-plunge-15-after-second-blade-failure-raises-fresh-questions-over-flagship-offshore-turbine-12875668"
   }
  ],
  "analyse": {
   "intro": "Ce qu'il faut regarder : pour un investisseur, la question n'est pas le prix d'une pale, mais de savoir si le défaut touche toute la V236, la grande turbine en mer de Vestas. C'est le deuxième incident sur ce modèle cette année [2].",
   "graph": [
    {
     "sym": "VWS.CO",
     "name": "Vestas, à Copenhague",
     "bench": "^STOXX",
     "at": "2026-12-07"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "JPMorgan",
      "stance": "achat",
      "what": "juge peu probable un défaut de conception : le premier prototype de V236 a été installé il y a plus de quatre ans. La banque chiffre le coût à quelques dizaines de millions d'euros, dans le haut de la fourchette, étalés du quatrième trimestre 2026 au premier semestre 2027 [2][7]."
     },
     {
      "who": "Un autre analyste cité par Reuters",
      "stance": "achat",
      "what": "évoque une pale abîmée pendant le transport ou l'installation, sans preuve à ce stade [2] : un accident, pas un défaut de série."
     },
     {
      "who": "Les vendeurs du 7 décembre",
      "role": "le marché",
      "stance": "vente",
      "what": "ont fait perdre 18,5 % à l'action, sa pire séance depuis 2017 [3] : deux pales cassées sur des V236 en cinq mois, après He Dreiht en juillet, font craindre un problème de série [2][8]."
     }
    ],
    "lecture": "Personne ne connaît encore la cause : l'enquête doit durer trois à quatre mois [2]. Les analystes parient sur un incident isolé, le marché fait payer le doute. C'est souvent la nouvelle suivante, la cause trouvée, qui donne raison à l'un ou à l'autre."
   },
   "risques": [
    "Si l'enquête trouve un défaut de série, le coût ne serait plus de quelques dizaines de millions : toutes les V236 installées seraient concernées (lecture Geonomix).",
    "La mise en service de Hollandse Kust West pourrait prendre du retard, selon une banque citée par Saur Energy [8]."
   ]
  }
 },
 {
  "id": "2026-12-09-tokyo-electron-chute-accord-nvidia-pekin",
  "date": "2026-12-09",
  "region": "Asie",
  "theme": "fin",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "coords": [
     139.6917,
     35.6895
    ],
    "name": "Tokyo, Japon",
    "label": "Japon"
   }
  ],
  "title": "Tokyo Electron chute de 8,3 % : les valeurs japonaises des puces rattrapées par l'accord secret de Nvidia avec Pékin",
  "summary": "Mercredi 9 décembre, la Bourse de Tokyo a reculé de 1,1 %, plombée par les fabricants de puces : Tokyo Electron a perdu 8,3 % et Kioxia 6,3 %. En cause, selon l'AP, les doutes autour de Nvidia, dont un accord resté confidentiel avec les autorités chinoises vient d'être révélé [1].",
  "points": [
   "Le Nikkei 225 a cédé 1,1 % à 59 313,58 points et le Kospi sud-coréen 1 % à 5 273,30, malgré un rebond des valeurs technologiques la veille à Wall Street [1].",
   "Tokyo Electron, fabricant d'équipements pour produire des puces, a chuté de 8,3 %, et le producteur de mémoires Kioxia de 6,3 % [1]. D'autres relevés donnent 8 % et 5,7 % [2].",
   "Selon l'AP, la pression vient de Nvidia : comptes trimestriels retardés et révélations, lundi, d'un accord secret avec les régulateurs chinois pour faire approuver un rachat [1].",
   "Selon une enquête de CBS News fondée sur des documents chinois, Nvidia a conclu en 2020 un accord avec Pékin pour faire accepter le rachat de l'israélien Mellanox ; une clause, révélée par le juriste en chef de Nvidia, promettait de ne jamais transférer cette technologie aux États-Unis [3].",
   "Le régulateur chinois avait posé sept conditions : cinq publiées, deux gardées confidentielles [3]. Jensen Huang, patron de Nvidia, a déclaré aux sénateurs : « C'est un accord non public », expliquant vouloir garder les ingénieurs de Mellanox en Israël [3].",
   "Les documents montrent qu'en mai 2024, Greattown, société détenue majoritairement par un fonds d'État chinois, a déployé environ 1 000 puces H800 reliées par la technologie de Mellanox. Nvidia affirme avoir respecté toutes les règles d'exportation [3][4].",
   "Une analyse note qu'aucune annonce négative de Tokyo Electron n'explique sa chute, qui suit la faiblesse des valeurs américaines des semi-conducteurs [7]."
  ],
  "why": [
   "Ce qu'il faut retenir : quand le leader mondial des puces d'IA est dans la tourmente, toute sa chaîne de fournisseurs asiatiques baisse avec lui, même sans mauvaise nouvelle propre [1][7].",
   "L'enjeu de l'accord Mellanox est géopolitique : Washington limite la vente de puces avancées à la Chine, et les documents suggèrent que l'accord a aidé des entreprises publiques chinoises à continuer d'acheter des puces Nvidia [3][4].",
   "Pour Tokyo, le poids des semi-conducteurs dans le Nikkei rend l'indice très sensible à ces nouvelles : il avait déjà reculé de 0,54 % lundi 7 décembre, à 59 623,36 points, sur des ventes de valeurs liées à l'IA [8]."
  ],
  "forMe": "Les fonds « Japon » ou « Asie » et les ETF mondiaux contiennent souvent Tokyo Electron et d'autres valeurs des puces : ils ont reculé mercredi. Tant que l'affaire Nvidia n'est pas tirée au clair, attends-toi à des séances agitées sur ces placements [1][3].",
  "figures": [
   {
    "value": "-8,3 %",
    "label": "la chute de Tokyo Electron mercredi 9 décembre",
    "src": 1
   },
   {
    "value": "7 dont 2 secrètes",
    "label": "conditions posées par Pékin en 2020 au rachat de Mellanox par Nvidia",
    "src": 3
   },
   {
    "value": "-1,1 %",
    "label": "le recul du Nikkei 225, à 59 313,58 points",
    "src": 1
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : pourquoi un fournisseur baisse quand son client vacille",
    "text": "Tokyo Electron vend les machines qui servent à fabriquer les puces ; ses revenus dépendent des investissements des fabricants, eux-mêmes portés par la demande en puces d'IA dont Nvidia est le symbole. Quand Nvidia inquiète, les investisseurs anticipent moins de commandes en bout de chaîne et vendent les fournisseurs, même sans annonce de leur part [7]. Les fonds qui gèrent des paniers de valeurs « IA » vendent aussi tout le panier d'un coup, ce qui accentue le mouvement. C'est ce qu'on appelle la contagion sectorielle : à Tokyo, Séoul ou Taïwan, les valeurs des puces suivent souvent la séance précédente de Wall Street [1][7]."
   }
  },
  "past": {
   "title": "L'accord Mellanox et les secousses de l'IA en Asie",
   "items": [
    {
     "when": "Avril 2020",
     "what": "Le régulateur chinois de la concurrence approuve, sous conditions, le rachat de Mellanox par Nvidia, d'environ 7 milliards de dollars, malgré l'opposition de concurrents [5][6].",
     "lesson": "Les conditions confidentielles de ce feu vert ressurgissent six ans plus tard et pèsent sur Nvidia et ses fournisseurs [3]."
    },
    {
     "when": "Décembre 2024 - septembre 2025",
     "what": "Pékin ouvre une enquête antitrust contre Nvidia, puis conclut à titre préliminaire en septembre 2025 que le groupe a violé les conditions du rachat ; la décision finale n'a pas été annoncée [3].",
     "lesson": "Pékin garde un moyen de pression sur Nvidia, un risque que les marchés surveillent [3]."
    },
    {
     "when": "25-27 novembre 2026",
     "what": "Lors d'une nouvelle vague de ventes sur l'IA, le Kospi chute de plus de 5 % et le Nikkei de près de 3 % en séance [9] ; deux jours plus tard, le Nikkei regagne 0,7 % et le Kospi 2,2 % [10].",
     "lesson": "Ces chutes liées à l'IA ont souvent été suivies de rebonds rapides, mais la volatilité reste forte [10]."
    }
   ]
  },
  "next": [
   {
    "when": "Date non fixée",
    "what": "Publication des comptes trimestriels retardés de Nvidia, après l'enquête interne en cours [1]."
   }
  ],
  "dossiers": [
   "semi-conducteurs",
   "sanctions"
  ],
  "culture": [],
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Tokyo Electron",
     "ticker": "8035",
     "move": "-8,3 %",
     "why": "-8,3 % mercredi à Tokyo, dans le sillage des inquiétudes sur Nvidia [1]."
    },
    {
     "name": "Kioxia",
     "move": "-6,3 %",
     "why": "-6,3 % mercredi selon l'AP (-5,7 % selon d'autres relevés) [1][2]."
    },
    {
     "name": "Nvidia",
     "ticker": "NVDA",
     "why": "Visé par les révélations sur l'accord de 2020 avec Pékin et par le retard de ses comptes [1][3]."
    }
   ]
  },
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/TOKYO_ELECTRON_TECHNOLOGY_SOLUTIONS_LIMITED_Nirasaki_City.jpg/1280px-TOKYO_ELECTRON_TECHNOLOGY_SOLUTIONS_LIMITED_Nirasaki_City.jpg",
   "alt": "Le site de Tokyo Electron Technology Solutions à Nirasaki, au Japon, en mai 2025",
   "caption": "Le site de Tokyo Electron Technology Solutions à Nirasaki (préfecture de Yamanashi, Japon), le 5 mai 2025",
   "credit": "Photo : U-8 wiki, CC0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "AP (Seattle Times)",
    "name": "The Seattle Times (AP), « Asian stocks fall despite a rebound in technology shares on Wall Street » (9 décembre 2026)",
    "url": "https://www.seattletimes.com/business/asian-stocks-fall-despite-a-rebound-in-technology-shares-on-wall-street/"
   },
   {
    "short": "AP (Click2Houston)",
    "name": "Click2Houston (AP), « Asian stocks mostly fall despite a rebound in technology shares on Wall Street » (9 décembre 2026)",
    "url": "https://www.click2houston.com/business/2026/12/09/asian-stocks-mostly-fall-despite-a-rebound-in-technology-shares-on-wall-street/"
   },
   {
    "short": "CBS News",
    "name": "CBS News, enquête sur l'accord secret de Nvidia avec la Chine (décembre 2026)",
    "url": "https://cbsnews.com/news/nvidia-secret-agreement-china-jensen-huang"
   },
   {
    "short": "Crypto Briefing",
    "name": "Crypto Briefing, « Chinese filings detail Nvidia's 2020 deal with Beijing over Mellanox » (décembre 2026)",
    "url": "https://cryptobriefing.com/nvidia-2020-china-agreement-mellanox-filings/"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Nvidia's Mellanox Deal Won China OK in Face of Rival Opposition » (27 avril 2020)",
    "url": "https://www.bloomberg.com/news/articles/2020-04-27/nvidia-s-mellanox-deal-won-china-ok-in-face-of-rival-opposition"
   },
   {
    "short": "The Register",
    "name": "The Register, « Nvidia's Mellanox acquisition signed off by China regulator » (17 avril 2020)",
    "url": "https://www.theregister.co.uk/2020/04/17/nvidias_mellanox_acquisition_signed_off_by_china_regulator/"
   },
   {
    "short": "Kalkine",
    "name": "Kalkine, « Why Did Tokyo Electron Sink About 8% as Asia's Chip Stocks Followed the US Lower? » (9 décembre 2026)",
    "url": "https://kalkine.com/news/technology/why-did-tokyo-electron-sink-about-8-as-asias-chip-stocks-followed-the-us-lower-and-what-does-it-mean-for-japanese-semiconductor-equipment-shares"
   },
   {
    "short": "Minkabu",
    "name": "Minkabu, « 日経平均 大引け | 続落、朝高もAI・半導体関連の一角が売られる » (7 décembre 2026)",
    "url": "https://minkabu.jp/news/4679961"
   },
   {
    "short": "Kotak Neo",
    "name": "Kotak Neo, « Asian Markets Fall as Kospi Slides Over 5% and Nikkei Drops Nearly 3% Amid Renewed AI Sell-Off » (25 novembre 2026)",
    "url": "https://www.kotakneo.com/news/global-markets/asian-markets-fall-as-kospi-drops-53-percent-and-nikkei-slides-amid-ai-selloff-and-us-tariff-fears"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Asian stock markets rise after earlier tech rout » (27 novembre 2026)",
    "url": "https://aljazeera.com/economy/2026/11/27/asian-stock-markets-rise-after-earlier-tech-rout"
   }
  ],
  "analyse": {
   "graph": [
    {
     "sym": "8035.T",
     "name": "Tokyo Electron, à Tokyo",
     "bench": "^N225",
     "at": "2026-12-08"
    }
   ]
  }
 },
 {
  "id": "2026-12-09-fed-hausse-marches-bce-boj",
  "date": "2026-12-09",
  "region": "Amériques",
  "theme": "fin",
  "impact": "monde",
  "zones": [
   "Amérique du Nord",
   "Europe",
   "Asie"
  ],
  "geo": [
   {
    "coords": [
     -77.0459,
     38.8928
    ],
    "name": "Washington, États-Unis",
    "label": "États-Unis"
   }
  ],
  "title": "La Fed relève ses taux comme prévu : les Bourses l'avaient anticipé, la BCE et la Banque du Japon pourraient suivre",
  "summary": "Mercredi 9 décembre, la Réserve fédérale américaine a relevé son taux d'un quart de point, à 4-4,25 %, comme l'attendaient les marchés [9]. Depuis lundi, les Bourses reculaient : -1,02 % pour le S&P 500, -0,25 % pour le Stoxx 600, puis -1,1 % mercredi pour le Nikkei [1][2][3]. La BCE et la Banque du Japon pourraient suivre en décembre [5][6].",
  "points": [
   "Lundi 7 décembre, à New York, le Dow Jones a perdu 0,67 %, le S&P 500 1,02 % et le Nasdaq 1,49 % ; le VIX, l'indice de la peur, a pris 9 % à 23,64 [1].",
   "En Europe, le Stoxx 600 a cédé 0,25 % à 654,96 points, après deux semaines de hausse, avec des investisseurs prudents avant la Fed [2].",
   "Mercredi 9 décembre, le Nikkei japonais a reculé de 1,1 % à 59 313,58 points et le Kospi sud-coréen de 1 % [3].",
   "Fin octobre, la plupart des économistes prévoyaient déjà une hausse d'un quart de point en décembre [4] ; mercredi, la Fed l'a votée à l'unanimité, en passant de 3,75-4 % à 4-4,25 % [9].",
   "C'est la deuxième hausse sous la présidence de Kevin Warsh, après celle du 16 septembre [9] ; en octobre, la Fed avait fait une pause, mais Lisa Cook et Beth Hammack avaient voté pour une hausse [4].",
   "Les autres banques centrales suivent : la Banque du Japon aurait prévenu le gouvernement qu'elle comptait relever son taux de 1,25 % à 1,5 % les 17 et 18 décembre [5], et Commerzbank attend une hausse du taux de dépôt de la BCE de 2,50 % à 2,75 % le 17 décembre [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : après des années de baisse, les grandes banques centrales remontent leurs taux pour freiner l'inflation, et les marchés s'y préparent [4][5][6].",
   "Une hausse de taux rend l'argent plus cher : les entreprises empruntent plus cher et les obligations rapportent davantage, ce qui rend les actions moins attractives par comparaison. Les valeurs technologiques, valorisées sur des bénéfices lointains, y sont les plus sensibles [1].",
   "Le ton de Kevin Warsh comptait autant que la décision : les prévisions des responsables de la Fed placent le taux à 4,6 % fin 2027, soit deux nouvelles hausses d'un quart de point [10]. Pour les marchés, c'est le signal que l'argent restera cher plus longtemps aux États-Unis [10]."
  ],
  "forMe": "Si la BCE suit le 17 décembre, les taux des crédits immobiliers en France pourraient remonter, mais les livrets et fonds euros rapporter un peu plus [6]. Un dollar mieux rémunéré peut aussi peser sur l'euro, et donc renchérir ce que l'Europe achète en dollars, à commencer par le pétrole.",
  "figures": [
   {
    "value": "4-4,25 %",
    "label": "la nouvelle fourchette du taux de la Fed après la hausse du 9 décembre",
    "src": 9
   },
   {
    "value": "+9 %",
    "label": "la hausse du VIX, l'indice de la peur, lundi 7 décembre",
    "src": 1
   },
   {
    "value": "1,5 %",
    "label": "le taux visé par la Banque du Japon les 17 et 18 décembre",
    "src": 5
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : pourquoi une hausse de taux fait baisser les Bourses",
    "text": "Le taux directeur de la Fed fixe le prix de l'argent au jour le jour pour les banques, puis, par ricochet, celui des crédits et le rendement des obligations. Quand il monte, un placement sans risque comme une obligation d'État rapporte davantage : les investisseurs exigent alors un meilleur rendement des actions, ce qui fait baisser leur prix. Les marchés anticipent : une hausse « intégrée dans les prix » ne fait pas forcément chuter la Bourse le jour J [4]. Ce qui compte, c'est la surprise : une hausse plus forte, ou l'annonce d'autres hausses à venir, ferait baisser les actions ; un ton plus prudent pourrait les faire rebondir [4]."
   }
  },
  "past": {
   "title": "La Fed de Kevin Warsh, réunion après réunion",
   "items": [
    {
     "when": "17 juin 2026",
     "what": "Pour la première réunion de Kevin Warsh, la Fed laisse ses taux inchangés [7] et abandonne l'idée de futures baisses dans son communiqué [8].",
     "lesson": "Ce changement de ton a ouvert la voie aux anticipations de hausse [8]."
    },
    {
     "when": "16 septembre 2026",
     "what": "Première hausse de taux sous Kevin Warsh [9] ; en octobre, la Fed fait une pause, avec deux votes dissidents en faveur d'une hausse [4].",
     "lesson": "Les votes dissidents annonçaient le mouvement suivant : les marchés ont parié sur décembre, et la hausse du 9 décembre était déjà intégrée dans les prix [4][9]."
    }
   ]
  },
  "next": [
   {
    "when": "2026-12-17",
    "what": "Réunion de la BCE, hausse du taux de dépôt à 2,75 % attendue par Commerzbank [6]."
   },
   {
    "when": "2026-12-18",
    "what": "Fin de la réunion de la Banque du Japon, hausse à 1,5 % attendue [5]."
   }
  ],
  "dossiers": [
   "inflation-taux",
   "dollar"
  ],
  "culture": [],
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "S&P 500",
     "move": "-1,02 %",
     "why": "-1,02 % lundi à 7 222,54 points, avec Tesla et l'attente de la Fed [1]."
    },
    {
     "name": "Stoxx 600",
     "move": "-0,25 %",
     "why": "-0,25 % lundi à 654,96 points, après deux semaines de hausse [2]."
    },
    {
     "name": "Nikkei 225",
     "move": "-1,1 %",
     "why": "-1,1 % mercredi à 59 313,58 points [3]."
    }
   ]
  },
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Marriner_S._Eccles_Federal_Reserve_Board_Building.jpg/1280px-Marriner_S._Eccles_Federal_Reserve_Board_Building.jpg",
   "alt": "Le bâtiment Marriner S. Eccles, siège de la Réserve fédérale à Washington, en août 2008",
   "caption": "Le siège de la Réserve fédérale (Eccles Building) à Washington, le 13 août 2008",
   "credit": "Photo : AgnosticPreachersKid, CC BY-SA 3.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Anadolu",
    "name": "Anadolu, « US stocks close lower on Tesla-SpaceX fallout, Nvidia delay » (7 décembre 2026)",
    "url": "https://aa.com.tr/en/economy/us-stocks-close-lower-on-tesla-spacex-fallout-nvidia-delay/4151203"
   },
   {
    "short": "Euronext (Reuters)",
    "name": "Euronext (Reuters), « European shares retreat as RENK, Vestas slide; Fed in focus » (7 décembre 2026)",
    "url": "https://live.euronext.com/en/financial-news/european-shares-retreat-renk-vestas-slide-fed-focus"
   },
   {
    "short": "AP (Seattle Times)",
    "name": "The Seattle Times (AP), « Asian stocks fall despite a rebound in technology shares on Wall Street » (9 décembre 2026)",
    "url": "https://www.seattletimes.com/business/asian-stocks-fall-despite-a-rebound-in-technology-shares-on-wall-street/"
   },
   {
    "short": "Portfolio Adviser",
    "name": "Portfolio Adviser, « Warsh sticks to the script as Fed holds rates but December hike highly likely » (octobre 2026)",
    "url": "https://portfolio-adviser.com/warsh-sticks-to-the-script-as-fed-holds-rates-but-december-hike-highly-likely/"
   },
   {
    "short": "Disruption Banking",
    "name": "Disruption Banking, « Yen stays weak as markets price a slower BoJ tightening path ahead » (7 décembre 2026)",
    "url": "https://www.disruptionbanking.com/2026/12/07/yen-stays-weak-as-markets-price-a-slower-boj-tightening-path-ahead/"
   },
   {
    "short": "Deutsche Börse",
    "name": "Deutsche Börse, « Weekly outlook: AI concerns and the next interest rate hike » (décembre 2026)",
    "url": "https://live.deutsche-boerse.com/news/weekly-outlook-ai-concerns-and-the-next-interest-rate-hike"
   },
   {
    "short": "Axios",
    "name": "Axios, « Fed leaves rates steady in Warsh's first meeting » (17 juin 2026)",
    "url": "https://www.axios.com/2026/06/17/fed-warsh-interest-rates"
   },
   {
    "short": "Capital Brief",
    "name": "Capital Brief, « US Fed holds rates steady at Warsh's first meeting, drops bias towards cuts » (juin 2026)",
    "url": "https://www.capitalbrief.com/briefing/us-fed-holds-rates-steady-at-warshs-first-meeting-drops-bias-towards-cuts-40acddb1-ab32-4441-a792-a730666027c5/"
   },
   {
    "short": "Reuters (Yahoo Finance)",
    "name": "Yahoo Finance (Reuters), « Fed unanimously raises rates; Treasury yields pull back » (9 décembre 2026)",
    "url": "https://finance.yahoo.com/economy/policy/articles/instant-view-fed-unanimously-raises-191427709.html"
   },
   {
    "short": "AP (Yahoo Finance)",
    "name": "Yahoo Finance (AP), « Federal Reserve raises rates again, with 2 more hikes expected in 2027 » (9 décembre 2026)",
    "url": "https://finance.yahoo.com/economy/policy/articles/federal-expected-raise-interest-rates-101238447.html"
   }
  ],
  "analyse": {
   "graph": [
    {
     "sym": "^TNX",
     "kind": "rate",
     "name": "Taux de l'État américain à 10 ans",
     "at": "2026-12-09",
     "why": "Le taux à 10 ans ne suit pas mécaniquement la Fed : il reflète ce que les investisseurs attendent pour les dix prochaines années, inflation comprise (lecture Geonomix)."
    },
    {
     "sym": "^GSPC",
     "name": "S&P 500",
     "at": "2026-12-09"
    }
   ]
  }
 },
 {
  "id": "2026-12-09-verizon-rachete-fidium-fibre",
  "date": "2026-12-09",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "coords": [
     -74.5463,
     40.7062
    ],
    "name": "Basking Ridge, États-Unis",
    "label": "États-Unis"
   }
  ],
  "title": "Verizon met 8 milliards de dollars sur la table pour la fibre et les fréquences, dont 6,5 milliards pour Fidium",
  "summary": "Lundi 7 décembre, l'opérateur américain Verizon a annoncé le rachat de Fidium, ex-Consolidated Communications, pour environ 6,5 milliards de dollars, et l'achat de fréquences mobiles à Array Digital Infrastructure pour 1,5 milliard. Il ajoute environ 2 millions de foyers raccordables à la fibre dans 13 États [1][2][4].",
  "points": [
   "Le prix de Fidium représente environ 9,5 fois l'excédent brut d'exploitation (Ebitda) estimé pour 2027, une fois comptées les économies attendues et les avantages fiscaux, selon Verizon [1].",
   "Fidium apporte environ 2 millions de logements raccordables à la fibre dans 13 États, et 2,5 millions au total en comptant les accès non fibrés. Verizon proposera alors la fibre dans 39 États [1].",
   "Verizon prévoit de finaliser le rachat de Fidium début 2028, après le feu vert des autorités [1][2].",
   "Le second accord, de 1,5 milliard de dollars, porte sur des licences de fréquences mobiles « bande moyenne » dans 98 marchés, achetées à Array Digital Infrastructure, l'ancien U.S. Cellular [2][6].",
   "Cet achat de fréquences doit être approuvé par la FCC, le régulateur des télécoms, et par les autorités de la concurrence ; chaque partie peut se retirer s'il n'est pas bouclé le 3 décembre 2028, avec jusqu'à un an de prolongation [6].",
   "Le patron de Verizon a comparé ce prix au rachat de Ziply par Bell Canada en 2025, payé 7 milliards de dollars canadiens et 14,5 fois l'Ebitda ajusté, nettement plus cher [2].",
   "En novembre, la presse spécialisée évoquait des discussions autour de 6 milliards de dollars [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : Verizon parie que la fibre jusqu'au domicile et les fréquences mobiles sont les deux actifs qui feront la valeur d'un opérateur dans les années à venir [1][2].",
   "L'opération prolonge le rachat de Frontier, d'environ 20 milliards de dollars, finalisé plus tôt en 2026 : Verizon empile les réseaux fibre pour vendre à la fois l'internet fixe et le mobile aux mêmes foyers [2][6].",
   "En insistant sur le multiple de 9,5 fois, contre 14,5 fois pour Ziply, Verizon veut convaincre ses actionnaires qu'il n'a pas surpayé [1][2]."
  ],
  "forMe": "Pas d'effet direct en France. Mais c'est un bon exemple de ce que font aussi Orange, SFR, Bouygues ou Free : la valeur d'un opérateur dépend du nombre de foyers que sa fibre peut raccorder. Si tu as des actions d'opérateurs dans un fonds, c'est l'indicateur que regardent les analystes [1].",
  "figures": [
   {
    "value": "6,5 Md$",
    "label": "le prix de Fidium, plus 1,5 Md$ pour les fréquences d'Array",
    "src": 1
   },
   {
    "value": "9,5 contre 14,5",
    "label": "multiple d'Ebitda payé par Verizon contre celui du rachat de Ziply par Bell en 2025",
    "src": 2
   },
   {
    "value": "39 États",
    "label": "où Verizon proposera la fibre après l'opération",
    "src": 1
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : le « multiple d'Ebitda », l'étalon des rachats",
    "text": "Pour juger si un rachat est cher, les financiers comparent le prix payé à l'Ebitda, c'est-à-dire ce que l'entreprise gagne avec son activité avant les intérêts de la dette, les impôts et l'usure de ses équipements. Payer « 9,5 fois l'Ebitda » signifie verser 9,5 années de ce bénéfice d'exploitation [1]. Plus le multiple est bas, plus l'acheteur se rembourse vite, et moins il risque d'avoir surpayé. Verizon calcule le sien en incluant les économies prévues et les avantages fiscaux, ce qui le fait baisser [1]. La comparaison avec Bell Canada, qui a payé 14,5 fois pour Ziply, sert à montrer aux actionnaires que l'opération se fait à bon prix [2]."
   }
  },
  "past": {
   "title": "La course aux réseaux fibre en Amérique du Nord",
   "items": [
    {
     "when": "2023",
     "what": "Les propriétaires de Fidium, alors appelé Consolidated Communications, s'accordent pour retirer la société de la Bourse, pour une valeur d'environ 3,1 milliards de dollars dette comprise [3].",
     "lesson": "Trois ans plus tard, l'entreprise est revendue environ 6,5 milliards : le prix des réseaux fibre a fortement monté [1][3]."
    },
    {
     "when": "2025",
     "what": "Bell Canada rachète l'américain Ziply pour 7 milliards de dollars canadiens, à 14,5 fois l'Ebitda ajusté [2].",
     "lesson": "Ce prix sert désormais de référence pour juger les opérations suivantes, comme celle de Verizon [2]."
    },
    {
     "when": "2026",
     "what": "Verizon finalise le rachat de Frontier, d'environ 20 milliards de dollars [2][6].",
     "lesson": "Une fois un gros rachat digéré, les opérateurs enchaînent avec des acquisitions plus petites pour étendre leur couverture [2]."
    }
   ]
  },
  "next": [
   {
    "when": "Début 2028",
    "what": "Finalisation prévue du rachat de Fidium, après les autorisations réglementaires [1]."
   },
   {
    "when": "3 décembre 2028",
    "what": "Date limite de l'accord sur les fréquences d'Array, prolongeable d'un an [6]."
   }
  ],
  "dossiers": [],
  "culture": [],
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Verizon",
     "ticker": "VZ",
     "why": "Acheteur : 6,5 milliards de dollars pour Fidium et 1,5 milliard pour les fréquences d'Array [1][2]."
    },
    {
     "name": "Array Digital Infrastructure",
     "why": "Vendeur de licences de fréquences dans 98 marchés pour 1,5 milliard de dollars [2][6]."
    }
   ]
  },
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/One_Verizon_Way_in_Basking_Ridge%2C_NJ.jpg/1280px-One_Verizon_Way_in_Basking_Ridge%2C_NJ.jpg",
   "alt": "Vue aérienne du siège opérationnel de Verizon à Basking Ridge, dans le New Jersey, en juin 2024",
   "caption": "Le siège opérationnel de Verizon, One Verizon Way, à Basking Ridge (New Jersey), le 20 juin 2024",
   "credit": "Photo : Mmsass, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Verizon",
    "name": "Verizon, communiqué sur l'acquisition de Fidium et de fréquences d'Array Digital Infrastructure (7 décembre 2026)",
    "url": "https://www.verizon.com/about/news/verizon-acquires-fidium-array-digital-infrastructure-spectrum"
   },
   {
    "short": "Fierce Network",
    "name": "Fierce Network, « Verizon buys Fidium for $6.5B and mid-band spectrum from Array Digital for $1.5B » (7 décembre 2026)",
    "url": "https://www.fierce-network.com/broadband/verizon-buys-fidium-65b-and-mid-band-spectrum-array-digital-15b"
   },
   {
    "short": "Light Reading",
    "name": "Light Reading, « Verizon splashes $6.5B on Fidium and $1.5B on Array spectrum » (7 décembre 2026)",
    "url": "https://www.lightreading.com/fttx/verizon-splashes-6-5b-on-fidium-and-1-5b-on-array-spectrum"
   },
   {
    "short": "Investing.com (Reuters)",
    "name": "Investing.com (Reuters), « Verizon to acquire fiber-optic broadband operator Fidium in $6.5 billion deal » (7 décembre 2026)",
    "url": "https://investing.com/news/stock-market-news/verizon-to-acquire-fiberoptic-broadband-operator-fidium-in-65-billion-deal-5071177"
   },
   {
    "short": "Light Reading",
    "name": "Light Reading, « Verizon in talks to bulk up with $6B Fidium Fiber buy » (novembre 2026)",
    "url": "https://www.lightreading.com/fttx/verizon-in-talks-to-bulk-up-with-6b-fidium-fiber-buy"
   },
   {
    "short": "Stock Analysis",
    "name": "Stock Analysis, « Verizon agrees to buy fiber provider Fidium for $6.5B and Array's C-band spectrum for $1.5B » (7 décembre 2026)",
    "url": "https://stockanalysis.com/news/verizon-buys-fidium-array-spectrum-8b/"
   },
   {
    "short": "Journal Arta",
    "name": "Journal Arta, « Verizon share price sits on its $48.72 ceiling after $8 billion fiber and spectrum push » (8 décembre 2026)",
    "url": "https://journalarta.com/en/2026/12/08/verizon-share-price-sits-on-its-48-72-ceiling-after-8-billion-fiber-and-spectrum-push/"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, Verizon Communications (VZ), historique des cours (séance du 8 décembre 2026)",
    "url": "https://finance.yahoo.com/quote/VZ/history/"
   },
   {
    "short": "Börse Global",
    "name": "Börse Global, « Verizon Aktie: HSBC schraubt Kursziel auf 49 Dollar hoch » (décembre 2026)",
    "url": "https://www.boerse-global.de/verizon-aktie-hsbc-schraubt-kursziel-auf-49-dollar-hoch/849225"
   },
   {
    "short": "Fierce Network",
    "name": "Fierce Network, « $6B is too high for Verizon to buy Fidium, says BNP analyst » (novembre 2026)",
    "url": "https://www.fierce-network.com/broadband/6b-too-high-verizon-buy-fidium-says-bnp-analyst"
   },
   {
    "short": "Beinsure",
    "name": "Beinsure, « Verizon stock price forecast: investment bank targets for 2027 » (29 octobre 2026)",
    "url": "https://beinsure.com/news/verizon-nysevz-stock-forecast-new-wall-street-price-targets/"
   },
   {
    "short": "Parameter",
    "name": "Parameter, « Is Verizon (VZ) stock a buy after its $8 billion fiber and spectrum deals? » (décembre 2026)",
    "url": "https://parameter.io/is-verizon-vz-stock-a-buy-after-its-8-billion-fiber-and-spectrum-deals/"
   }
  ],
  "analyse": {
   "intro": "Ce qu'il faut regarder : Verizon paie 6,5 milliards de dollars pour Fidium, soit 9,5 fois l'Ebitda attendu en 2027 [1]. La Bourse n'a pas sanctionné l'achat : l'action a fini en hausse lundi puis mardi [7][8]. Reste à savoir si ce prix sera remboursé : c'est ce que mesurent la VAN et le TRI, à refaire toi-même ci-dessous.",
   "cours": {
    "name": "Verizon (VZ), en dollars",
    "unit": "$",
    "points": [
     {
      "d": "4 déc.",
      "v": 48.45,
      "src": 7
     },
     {
      "d": "7 déc.",
      "v": 48.72,
      "src": 7
     },
     {
      "d": "8 déc.",
      "v": 49.03,
      "src": 8
     }
    ],
    "ref": {
     "label": "Objectif HSBC",
     "v": 49,
     "src": 9
    },
    "note": "Lundi 7 décembre, jour de l'annonce, l'action a clôturé à 48,72 dollars, en hausse de 0,56 % [7] ; le cours du 4 décembre est recalculé à partir de cette hausse. Mardi, elle a fini à 49,03 dollars [8], juste au-dessus de l'objectif de cours relevé à 49 dollars par HSBC [9]."
   },
   "valo": [
    {
     "value": "9,5 ×",
     "label": "l'Ebitda 2027 estimé de Fidium, économies et avantages fiscaux compris : le prix annoncé par Verizon [1]."
    },
    {
     "value": "14,5 ×",
     "label": "le multiple payé par Bell Canada pour Ziply en 2025 : le point de comparaison choisi par Verizon [2]."
    },
    {
     "value": "≈ 3 250 $",
     "label": "payés par foyer raccordable à la fibre (6,5 milliards pour environ 2 millions de logements) : calcul Geonomix à partir du communiqué [1]."
    },
    {
     "value": "× 2,1",
     "label": "le prix de Fidium face à la valeur de 3,1 milliards retenue lors du retrait de la Bourse de Consolidated Communications en 2023 [1][3]."
    }
   ],
   "calc": {
    "unit": "Md$",
    "price": 6.5,
    "priceLabel": "Prix payé pour Fidium",
    "base": 0.684,
    "baseLabel": "Ebitda 2027 estimé (prix ÷ 9,5)",
    "years": 10,
    "rate": 7,
    "growth": 2,
    "conv": 50,
    "exit": 9.5,
    "text": "On suppose que Verizon garde Fidium dix ans puis le revend. Chaque année, une partie de l'Ebitda reste en cash une fois payés les travaux sur le réseau et les impôts. Le point de départ, environ 684 millions de dollars d'Ebitda, se déduit du prix et du multiple annoncés [1].",
    "scenarios": [
     {
      "name": "Prudent",
      "tone": "down",
      "what": "Pas de croissance, moins de cash, revente moins chère",
      "set": {
       "rate": 7,
       "growth": 0,
       "conv": 40,
       "exit": 7
      }
     },
     {
      "name": "Central",
      "what": "Hypothèses de départ",
      "set": {
       "rate": 7,
       "growth": 2,
       "conv": 50,
       "exit": 9.5
      }
     },
     {
      "name": "Optimiste",
      "tone": "up",
      "what": "Les clients prennent la fibre et le mobile ensemble",
      "set": {
       "rate": 7,
       "growth": 4,
       "conv": 60,
       "exit": 11
      }
     }
    ],
    "hyp": [
     "Rendement exigé de 7 % par an : hypothèse Geonomix pour un grand opérateur télécom, à faire varier.",
     "Croissance de 2 % par an et 50 % de l'Ebitda en cash : hypothèses Geonomix ; la fibre demande encore beaucoup d'investissements.",
     "Revente au bout de dix ans au même multiple de 9,5 fois : hypothèse Geonomix. Le rachat ne sera bouclé que début 2028 [1] : le calcul ignore ce délai."
    ]
   },
   "risques": [
    "Le feu vert des autorités : la finalisation n'est attendue que début 2028 [1].",
    "Le multiple de 9,5 fois compte les économies espérées et les avantages fiscaux : sans eux, le prix paraît plus élevé [1].",
    "Verizon digère déjà le rachat de Frontier, d'environ 20 milliards de dollars [2]."
   ],
   "graph": [
    {
     "sym": "VZ",
     "name": "Verizon",
     "bench": "^GSPC",
     "at": "2026-12-07"
    },
    {
     "sym": "^TNX",
     "kind": "rate",
     "name": "Taux de l'État américain à 10 ans",
     "why": "Pourquoi regarder l'obligation : Verizon est souvent acheté pour son dividende, presque comme une obligation. Quand le taux de l'État à 10 ans monte, l'action devient moins attirante, et le rendement exigé dans le calcul de VAN ci-dessous monte avec lui (lecture Geonomix)."
    }
   ],
   "pros": {
    "items": [
     {
      "who": "HSBC",
      "stance": "achat",
      "rating": "objectif 49 $",
      "what": "a relevé son objectif de cours à 49 dollars après la signature [9]."
     },
     {
      "who": "Raymond James",
      "stance": "achat",
      "what": "rappelle que les trois plus grands marchés de Fidium étaient autrefois des territoires de Verizon : l'opérateur rachète un terrain qu'il connaît [12]."
     },
     {
      "who": "Sam McHugh",
      "role": "BNP Paribas Exane",
      "stance": "neutre",
      "rating": "objectif 45 $",
      "what": "avait jugé en novembre que 6 milliards de dollars, c'était trop cher pour Fidium, tout en notant qu'à cette taille, payer trop ne pèserait pas beaucoup sur Verizon [10]. Son objectif de cours, ramené de 46 à 45 dollars fin octobre, reste sous le cours actuel [11][8]."
     }
    ],
    "lecture": "Un objectif de cours est l'avis d'une banque à douze mois, pas une prévision sûre. Ici, les avis se tiennent entre 45 et 49 dollars, autour d'un cours d'environ 49 dollars [8][9][11] : personne n'y voit une affaire en or ni un désastre. Le vrai test viendra après 2028, quand on saura si Fidium rapporte ce qu'annoncent les 9,5 fois l'Ebitda [1]."
   }
  }
 },
 {
  "id": "2026-12-09-japon-pib-revise-contraction",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Bank_of_Japan_Head_Office%2C_Tokyo_-_Aug_29%2C_2011.jpg/1280px-Bank_of_Japan_Head_Office%2C_Tokyo_-_Aug_29%2C_2011.jpg",
   "alt": "Le bâtiment en pierre du siège de la Banque du Japon, à Tokyo",
   "caption": "Le siège de la Banque du Japon, dans le quartier de Nihonbashi à Tokyo, le 29 août 2011",
   "credit": "Photo : yt_siden, CC BY-SA 2.0, via Wikimedia Commons"
  },
  "date": "2026-12-09",
  "region": "Asie",
  "theme": "eco",
  "zones": [
   "Asie"
  ],
  "geo": [
   {
    "coords": [
     139.6917,
     35.6895
    ],
    "name": "Tokyo, Japon",
    "label": "Japon"
   }
  ],
  "title": "Japon : l'économie a reculé plus que prévu cet été, mais la Banque du Japon devrait quand même relever ses taux",
  "summary": "Mardi 8 décembre, le gouvernement japonais a revu à la baisse sa croissance de juillet à septembre : le PIB a reculé de 0,2 % sur le trimestre, soit 0,8 % en rythme annuel, au lieu de 0,1 % annoncé en novembre. La Banque du Japon reste attendue sur une hausse de taux en décembre [1][3][5].",
  "points": [
   "Selon la deuxième estimation du Bureau du Cabinet, le PIB réel (corrigé de la hausse des prix) a baissé de 0,2 % au troisième trimestre par rapport au deuxième. Projeté sur un an, cela fait -0,8 % [1][3][4].",
   "La première estimation, publiée mi-novembre, ne montrait qu'un recul de 0,1 % en rythme annuel. Les marchés attendaient une révision vers une croissance nulle : le chiffre est donc moins bon que prévu [4][5].",
   "Les exportations, les stocks des entreprises, l'investissement public et la construction de logements ont été revus en baisse. Les hausses révisées de l'investissement des entreprises et de la consommation n'ont pas suffi à compenser [2][3].",
   "Le commerce extérieur (exportations moins importations) a retiré à lui seul 0,7 point à la croissance du trimestre [5].",
   "Point positif relevé par l'agence Jiji : les ventes de voitures se sont redressées [6]. La révision intègre aussi les comptes annuels définitifs de l'exercice 2025, qui modifient les chiffres passés [3].",
   "Le 30 novembre à Nagoya, le gouverneur de la Banque du Japon, Kazuo Ueda, a laissé entendre qu'une hausse des taux était possible en décembre [7]. Les économistes interrogés par Reuters attendent une hausse de 1,25 % à 1,50 % [8]."
  ],
  "why": [
   "Ce qu'il faut retenir : le Japon a connu un mauvais trimestre, surtout à cause de ses ventes à l'étranger, mais pas au point de faire changer d'avis sa banque centrale.",
   "Un pays qui exporte beaucoup de voitures, de machines et de composants souffre dès que ses clients achètent moins. C'est ce qui s'est passé cet été : le recul vient d'abord du commerce extérieur, pas des ménages, dont la consommation a même été revue en hausse [2][5].",
   "La Banque du Japon a longtemps gardé des taux proches de zéro. Elle les remonte depuis pour freiner l'inflation et soutenir le yen. Une économie qui recule pourrait la pousser à attendre, mais les signaux envoyés par Kazuo Ueda montrent qu'elle regarde surtout les salaires et les prix [7][8].",
   "Une hausse à 1,50 % rendrait les crédits plus chers pour les entreprises et les ménages japonais, et l'argent placé au Japon un peu plus rémunérateur [8]."
  ],
  "forMe": "Le Japon pèse lourd dans la finance mondiale : quand ses taux montent, des investisseurs japonais rapatrient leur argent placé à l'étranger, ce qui peut faire bouger les marchés, jusqu'aux taux d'emprunt en Europe. Pour un voyage au Japon, un yen qui se raffermit rendrait le séjour un peu plus cher.",
  "figures": [
   {
    "value": "-0,8 %",
    "label": "PIB du Japon au 3e trimestre 2026 en rythme annuel, contre -0,1 % en première estimation",
    "src": 1
   },
   {
    "value": "0,7 point",
    "label": "de croissance retiré par le commerce extérieur sur le trimestre",
    "src": 5
   },
   {
    "value": "1,25 % → 1,50 %",
    "label": "hausse de taux attendue de la Banque du Japon en décembre",
    "src": 8
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [],
  "sources": [
   {
    "short": "Jiji Press",
    "name": "Jiji Press, « Japan's July-Sept. GDP Falls Revised 0.8 Pct at Annual Rate » (8 décembre 2026)",
    "url": "https://jen.jiji.com/business/economy/2026120800224/"
   },
   {
    "short": "Nikkei",
    "name": "Nikkei, « 実質GDP年率0.8%減に下方修正 7〜9月改定値、住宅や輸出が下振れ » (8 décembre 2026)",
    "url": "https://www.nikkei.com/article/DGXZQOUA0777U0X01C26A2000000/"
   },
   {
    "short": "NHK",
    "name": "NHK, « 7-9月期GDP改定値 年率-0.8％ 速報値から下方修正 » (8 décembre 2026)",
    "url": "https://news.web.nhk/newsweb/na/nd-20261208de88105"
   },
   {
    "short": "Kyodo",
    "name": "Yahoo! Japan (Kyodo), « 7～9月GDP、年0.8％減に下方修正 » (8 décembre 2026)",
    "url": "https://news.yahoo.co.jp/articles/cea944a93e576c7d26ceed7fdd188635116dd705"
   },
   {
    "short": "The Star (Reuters)",
    "name": "The Star (Reuters), « Japan's Q3 GDP contracts more than initially estimated on weak exports » (8 décembre 2026)",
    "url": "https://www.thestar.com.my/business/business-news/2026/12/08/japan039s-q3-gdp-contracts-more-than-initially-estimated-on-weak-exports"
   },
   {
    "short": "Jiji",
    "name": "Infoseek (Jiji), « 実質ＧＤＰ、年０．８％減に下方修正＝車販売回復も、公共投資下振れ » (8 décembre 2026)",
    "url": "https://news.infoseek.co.jp/article/jiji_2026120800226/"
   },
   {
    "short": "Khaleej Times",
    "name": "Khaleej Times, « Bank of Japan chief signals strong chance of December rate hike » (1er décembre 2026)",
    "url": "https://www.khaleejtimes.com/business/bank-of-japan-chief-signals-strong-chance-of-december-rate-hike"
   },
   {
    "short": "GV Wire (Reuters)",
    "name": "GV Wire (Reuters), « BOJ to raise rates to 1.50% in December, sticking to quarterly pace: Reuters poll » (20 octobre 2026)",
    "url": "https://gvwire.com/2026/10/20/boj-to-raise-rates-to-1-50-in-december-sticking-to-quarterly-pace-reuters-poll/"
   }
  ],
  "level": 2
 },
 {
  "id": "2026-12-09-australie-rba-pause-taux",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/RBA_Building_August_2025.jpg/1280px-RBA_Building_August_2025.jpg",
   "alt": "La tour du siège de la Banque de réserve d'Australie, à Sydney",
   "caption": "Le siège de la Banque de réserve d'Australie, à Sydney, le 7 août 2025",
   "credit": "Photo : Nick-D, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "date": "2026-12-09",
  "region": "Asie",
  "theme": "eco",
  "zones": [
   "Océanie"
  ],
  "geo": [
   {
    "coords": [
     151.2093,
     -33.8688
    ],
    "name": "Sydney, Australie",
    "label": "Australie"
   }
  ],
  "title": "Australie : après cinq hausses en un an, la banque centrale fait une pause à 4,85 %, sans exclure de remonter encore ses taux",
  "summary": "Mardi 8 décembre, la Banque de réserve d'Australie a laissé son taux directeur à 4,85 %, à l'unanimité, après cinq hausses depuis janvier. Sa gouverneure, Michele Bullock, ne sait pas encore si ce niveau suffira à faire reculer l'inflation, qui devrait rester au-dessus de 3 % la majeure partie de 2027 [1][2][3].",
  "points": [
   "Le conseil de politique monétaire a décidé de ne pas toucher au taux directeur, le taux auquel la banque centrale prête aux banques, qui guide tous les crédits du pays [2].",
   "La décision a été prise à l'unanimité. En novembre, le conseil s'était divisé à 6 voix contre 3 pour relever les taux [1].",
   "Dans son communiqué, la banque écrit que les conditions financières sont « restrictives » à cause des hausses depuis le début de l'année, et que cela « pèse sur l'activité ». Elle ajoute que le chômage « a augmenté un peu plus que prévu » et devrait encore monter [2].",
   "L'inflation « devrait revenir dans la fourchette cible fin de l'année prochaine, mais restera au-dessus de 3 % pendant la majeure partie de 2027 », selon le communiqué [1][2].",
   "En conférence de presse, Michele Bullock a résumé le dilemme : « Nous pensons être restrictifs. Sommes-nous assez restrictifs ? C'est la question clé. » Une nouvelle hausse ? « Ce n'est pas clair, je pense, à ce stade » [3].",
   "La banque Westpac maintient sa prévision : la première baisse des taux n'arriverait qu'en août 2027 [4]. Le prochain conseil se tiendra en février [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'Australie est l'un des rares pays riches où les taux montent encore fortement en 2026, et la pause de décembre n'est pas un retournement.",
   "Une banque centrale relève ses taux pour freiner les prix : les crédits coûtent plus cher, les ménages et les entreprises dépensent moins, et la demande ralentit. Le revers, c'est le chômage, qui commence à monter selon la banque elle-même [2].",
   "Le choix est donc délicat. Remonter encore risquerait d'affaiblir l'emploi ; s'arrêter trop tôt laisserait l'inflation s'installer. La division du conseil en novembre, puis l'unanimité pour attendre, montrent qu'il veut d'abord observer l'effet des cinq hausses déjà décidées [1][3].",
   "Pour les Australiens, dont beaucoup ont des prêts immobiliers à taux variable, aucune baisse de mensualités n'est en vue avant la fin de l'été 2027, selon Westpac [4]."
  ],
  "forMe": "Pour toi, c'est un exemple concret de ce que fait une banque centrale face à l'inflation, comme la BCE l'a fait en Europe en 2022-2023. Si tu as des placements en dollars australiens ou un projet de séjour en Australie, des taux élevés soutiennent en général la monnaie du pays.",
  "figures": [
   {
    "value": "4,85 %",
    "label": "taux directeur de la Banque de réserve d'Australie, inchangé",
    "src": 2
   },
   {
    "value": "5",
    "label": "hausses de taux en 2026 avant cette pause",
    "src": 1
   },
   {
    "value": "6 contre 3",
    "label": "le vote du conseil pour la hausse de novembre, contre l'unanimité en décembre",
    "src": 1
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "Février 2027",
    "what": "Prochaine réunion du conseil de la Banque de réserve d'Australie [1]."
   }
  ],
  "sources": [
   {
    "short": "ABC News",
    "name": "ABC News (Australie), « Reserve Bank board leaves cash rate on hold at 4.85pc in December in unanimous decision » (8 décembre 2026)",
    "url": "https://www.abc.net.au/news/2026-12-08/reserve-bank-december-interest-rates-on-hold/107474602"
   },
   {
    "short": "RBA",
    "name": "Reserve Bank of Australia, « Statement by the Monetary Policy Board: Monetary Policy Decision » (8 décembre 2026)",
    "url": "https://www.rba.gov.au/media-releases/2026/mr-26-33.html"
   },
   {
    "short": "RBA (conférence)",
    "name": "Reserve Bank of Australia, « Media Conference: Monetary Policy Decision » (8 décembre 2026)",
    "url": "https://www.rba.gov.au/speeches/2026/mc-gov-2026-12-08.html"
   },
   {
    "short": "Westpac",
    "name": "Westpac IQ, « RBA on a “hold hold” as inflation mindset downplays growth risks » (8 décembre 2026)",
    "url": "https://www.westpaciq.com.au/economics/2026/12/rba-decision-8-december-2026"
   }
  ],
  "level": 2
 },
 {
  "id": "2026-12-09-espagne-pp-vox-programme",
  "date": "2026-12-09",
  "level": 2,
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "coords": [
     -3.7038,
     40.4168
    ],
    "name": "Madrid, Espagne",
    "label": "Espagne"
   }
  ],
  "title": "Espagne : la droite et Vox veulent un programme commun avant le 23 décembre, les ministères attendront",
  "summary": "Dix jours après leur victoire aux législatives du 29 novembre, le Parti populaire (PP) d'Alberto Núñez Feijóo et l'extrême droite de Vox négocient d'abord un programme de gouvernement. Le partage des ministères est repoussé ; l'objectif est un accord avant le 23 décembre [2][3][4].",
  "points": [
   "Le PP a eu 132 sièges (32,5 %), Vox 52 (16,1 %, +19), le PSOE socialiste 116 (28,9 %) [2].",
   "PP et Vox totalisent 184 sièges sur 350, au-dessus des 176 de la majorité absolue [2].",
   "Ester Muñoz (PP) et Rocío de Meer (Vox) confirment que la répartition des ministères est reportée [3].",
   "Le 23 décembre, les nouvelles Cortes (Parlement) se réunissent : l'élection du bureau du Congrès servira de test [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : Feijóo n'a pas besoin d'autres partis, mais il dépend de Vox, qui veut imposer ses priorités avant de parler de postes [2][3].",
   "Pedro Sánchez a quitté la tête du PSOE moins de 24 heures après le scrutin [2]. Reste à savoir si Vox entrera au gouvernement : un commentateur de la radio COPE évoque des ministres Vox sans son chef Santiago Abascal, sans confirmation [4]."
  ],
  "forMe": "L'Espagne est la quatrième économie de la zone euro et un voisin direct. Un gouvernement avec l'extrême droite changerait sa voix à Bruxelles, sur l'immigration comme sur le climat.",
  "figures": [
   {
    "value": "184 sur 350",
    "label": "les sièges du PP et de Vox au Congrès",
    "src": 2
   },
   {
    "value": "23 déc.",
    "label": "la date visée pour l'accord de programme",
    "src": 4
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "2026-12-23",
    "what": "Réunion des nouvelles Cortes et élection du bureau du Congrès des députés [4]."
   }
  ],
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/2/24/Alberto_N%C3%BA%C3%B1ez_Feij%C3%B3o_2025.jpg",
   "alt": "Alberto Núñez Feijóo lors d'une réunion du Parti populaire européen",
   "caption": "Alberto Núñez Feijóo, chef du Parti populaire, lors d'une réunion du PPE le 17 janvier 2025",
   "credit": "Photo : European People's Party, CC BY 2.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Euronews",
    "name": "Euronews, « Spain's Popular Party wins election, secures majority with far-right Vox » (29 novembre 2026)",
    "url": "https://www.euronews.com/2026/11/29/spains-popular-party-wins-election-secures-majority-with-far-right-vox"
   },
   {
    "short": "LSE",
    "name": "LSE European Politics, « What happened in Spain’s 2026 general election? » (1er décembre 2026)",
    "url": "https://blogs.lse.ac.uk/europpblog/2026/12/01/what-happened-in-spains-2026-general-election/"
   },
   {
    "short": "Vozpópuli",
    "name": "Vozpópuli, « Negociaciones entre PP y Vox, en directo » (décembre 2026)",
    "url": "https://www.vozpopuli.com/espana/politica/negociaciones-entre-pp-y-vox-en-directo-feijoo-y-abascal-avanzan-para-formar-gobierno-el-psoe-prepara-su-gestora-y-pedraz-decide-sobre-santos-cerdan.html"
   },
   {
    "short": "COPE",
    "name": "COPE, « Ángel Expósito : Me soplan la posibilidad de que Vox entre en el Gobierno… » (9 décembre 2026)",
    "url": "https://cope.es/programas/herrera-en-cope/el-paseillo-del-tron/audios/angel-exposito-me-soplan-posibilidad-vox-gobierno-ministros-abascal-quede-fuera-consejo-ministros-proposito-estrategia-no-me-extranaria-20261209_3490061.html"
   }
  ]
 },
 {
  "id": "2026-12-09-italie-decret-armes-ukraine",
  "date": "2026-12-09",
  "level": 2,
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "coords": [
     12.4964,
     41.9028
    ],
    "name": "Rome, Italie",
    "label": "Italie"
   }
  ],
  "title": "Italie : le gouvernement Meloni prolongera les livraisons d'armes à l'Ukraine en 2027, malgré la Ligue",
  "summary": "Mardi 8 décembre, Giovanbattista Fazzolari, proche conseiller de Giorgia Meloni, a assuré que le décret qui autorise l'envoi d'armes à l'Ukraine « sera renouvelé » pour 2027, alors que la Ligue de Matteo Salvini s'y oppose [1][2].",
  "points": [
   "Fazzolari s'exprimait au festival Atreju de Fratelli d'Italia, à Rome ; le décret actuel expire en fin d'année [1].",
   "Selon lui, le soutien total au peuple ukrainien « attaqué par la Russie » fait partie du programme de la droite [1].",
   "La Ligue refuse de nouvelles livraisons ; Fratelli d'Italia et Forza Italia les soutiennent [2].",
   "Le renouvellement passe par une décision du Conseil des ministres puis un vote des deux chambres [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'aide militaire italienne à Kiev devient un sujet de dispute dans la coalition, à l'approche des élections générales [1].",
   "Ce n'est pas nouveau : le décret pour 2026, adopté le 29 décembre 2025, avait été un compromis, la Ligue obtenant des formulations moins « militaires » sans changer le fond [3]."
  ],
  "forMe": "L'Italie est l'un des grands soutiens européens de l'Ukraine. Si Rome hésitait, la charge pèserait davantage sur les autres pays, dont la France.",
  "figures": [
   {
    "value": "Fin 2026",
    "label": "l'expiration du décret actuel sur les armes",
    "src": 1
   },
   {
    "value": "2 contre 1",
    "label": "les partis de la coalition favorables (FdI, FI) contre la Ligue",
    "src": 2
   }
  ],
  "dossiers": [
   "sanctions"
  ],
  "culture": [],
  "next": [],
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/9/93/Senato_XIX_-_Fazzolari%2C_Giovanbattista.jpg",
   "alt": "Portrait officiel de Giovanbattista Fazzolari au Sénat italien",
   "caption": "Giovanbattista Fazzolari, sous-secrétaire à la présidence du Conseil, portrait officiel du Sénat (XIXe législature)",
   "credit": "Photo : Senato della Repubblica, CC BY 3.0 IT, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Meloni Government to Extend Ukraine Arms Decree, Fazzolari Confirms » (8 décembre 2026)",
    "url": "https://www.bloomberg.com/news/articles/2026-12-08/italy-will-renew-law-enabling-arms-for-ukraine-says-meloni-ally"
   },
   {
    "short": "Decode39",
    "name": "Decode39, « Italy to renew military support for Ukraine in 2027, Undersecretary Fazzolari confirms » (décembre 2026)",
    "url": "https://decode39.com/17819/italy-to-renew-military-support-for-ukraine-in-2027-fazzolari-confirms/"
   },
   {
    "short": "Il Post",
    "name": "Il Post, « Approvato il decreto armi all'Ucraina » (29 décembre 2025)",
    "url": "https://www.ilpost.it/2025/12/29/approvato-decreto-armi-ucraina-lega-matteo-salvini/"
   }
  ]
 },
 {
  "id": "2026-12-09-canada-banque-centrale-hausse-taux",
  "date": "2026-12-09",
  "level": 2,
  "region": "Amériques",
  "theme": "eco",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "coords": [
     -75.6972,
     45.4215
    ],
    "name": "Ottawa, Canada",
    "label": "Canada"
   }
  ],
  "title": "Canada : la banque centrale relève encore son taux, à 2,75 %, car l'inflation est trop haute",
  "summary": "Mercredi 9 décembre, la Banque du Canada a relevé son taux directeur de 0,25 point, à 2,75 %. C'est sa deuxième hausse d'affilée. Le gouverneur Tiff Macklem invoque une inflation trop forte et une économie plus solide que prévu [1][2].",
  "points": [
   "Le taux d'escompte passe à 3 % et le taux de rémunération des dépôts à 2,70 % [1].",
   "« D'abord, l'inflation est trop élevée. Ensuite, l'économie canadienne est plus forte », a résumé Macklem [2].",
   "La croissance des trois premiers trimestres de 2026 est révisée à 2,4 % [2].",
   "Le conseil a envisagé une pause, mais il y avait un « consensus clair » pour monter [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : à 2,75 %, le taux est au milieu de la zone « neutre », ni stimulant ni freinant l'économie, selon la banque [2].",
   "La suite dépendra des chiffres : la banque ne donne pas de direction, et la banque CIBC s'attend à une pause à la prochaine réunion, le 27 janvier [2][3]."
  ],
  "forMe": "Après le Japon et l'Australie, le Canada montre que l'inflation repart dans plusieurs pays riches. De quoi faire réfléchir la BCE, dont les taux pèsent sur ton crédit.",
  "figures": [
   {
    "value": "2,75 %",
    "label": "le taux directeur canadien",
    "src": 1
   },
   {
    "value": "2e",
    "label": "hausse d'affilée",
    "src": 2
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "2027-01-27",
    "what": "Prochaine décision de taux de la Banque du Canada [3]."
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Ottawa_-_ON_-_Bank_of_Canada.jpg/1280px-Ottawa_-_ON_-_Bank_of_Canada.jpg",
   "alt": "Le siège de la Banque du Canada à Ottawa",
   "caption": "Le siège de la Banque du Canada à Ottawa, le 14 mai 2009",
   "credit": "Photo : Wladyslaw, CC BY-SA 3.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Banque du Canada",
    "name": "Banque du Canada, « Bank of Canada raises the policy rate by 25 basis points to 2¾% » (9 décembre 2026)",
    "url": "https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/"
   },
   {
    "short": "Banque du Canada",
    "name": "Banque du Canada, « Monetary Policy Decision Press Conference Opening Statement » (9 décembre 2026)",
    "url": "https://www.bankofcanada.ca/2026/12/opening-statement-2026-12-09/"
   },
   {
    "short": "CBC",
    "name": "CBC, « Bank of Canada raises key interest rate to 2.75% amid inflation concerns » (9 décembre 2026)",
    "url": "https://www.cbc.ca/news/business/livestory/interest-rates-announcement-benchmark-bank-tiff-macklem-9.7453822"
   }
  ]
 },
 {
  "id": "2026-12-09-mexique-salaire-minimum-2027",
  "date": "2026-12-09",
  "level": 2,
  "region": "Amériques",
  "theme": "eco",
  "zones": [
   "Amérique latine"
  ],
  "geo": [
   {
    "coords": [
     -99.1332,
     19.4326
    ],
    "name": "Mexico, Mexique",
    "label": "Mexique"
   }
  ],
  "title": "Mexique : le salaire minimum augmentera de 10,5 % en 2027, et la semaine de travail raccourcit",
  "summary": "Lundi 7 décembre, la présidente Claudia Sheinbaum a annoncé une hausse de 10,5 % du salaire minimum au 1er janvier 2027, à environ 348 pesos par jour, et de 5 % dans la zone frontalière du nord [1][2].",
  "points": [
   "Le minimum général passe de 315,04 à environ 348 pesos par jour, soit autour de 10 588 pesos par mois, plus de 10 000 pesos pour la première fois [1][3].",
   "Près de la frontière avec les États-Unis, il passe de 440,87 à 462,91 pesos par jour [2].",
   "Au 1er janvier, la semaine légale passe aussi de 48 à 46 heures [4].",
   "Selon une analyse, les deux mesures réunies renchérissent l'heure de travail au minimum d'environ 15 % [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : le salaire minimum mexicain dépasse pour la première fois 10 000 pesos par mois, et cette hausse s'ajoute à la baisse du temps de travail [3][4].",
   "Pour les entreprises, payer plus pour moins d'heures fait grimper le coût du travail : elles doivent revoir leurs calculs et gagner en productivité [4]."
  ],
  "forMe": "Le Mexique est un grand atelier pour l'industrie automobile mondiale, y compris européenne. Des salaires plus élevés y renchérissent un peu la production.",
  "figures": [
   {
    "value": "+10,5 %",
    "label": "la hausse du salaire minimum en 2027",
    "src": 1
   },
   {
    "value": "46 h",
    "label": "la nouvelle durée légale hebdomadaire",
    "src": 4
   }
  ],
  "dossiers": [
   "ascenseur-social"
  ],
  "culture": [],
  "next": [
   {
    "when": "2027-01-01",
    "what": "Entrée en vigueur du nouveau salaire minimum et de la semaine de 46 heures [4]."
   }
  ],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Claudia_Sheinbaum_in_2025.jpg/1280px-Claudia_Sheinbaum_in_2025.jpg",
   "alt": "Claudia Sheinbaum lors de sa conférence de presse du matin",
   "caption": "Claudia Sheinbaum lors de sa « mañanera » (conférence de presse du matin), à Mexico, le 14 août 2025",
   "credit": "Photo : Eneas, CC BY 4.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Expansión",
    "name": "Expansión, « El salario mínimo 2027 aumenta 10.5%, confirma Claudia Sheinbaum » (7 décembre 2026)",
    "url": "https://politica.expansion.mx/mexico/2026/12/07/salario-minimo-2027-aumenta-10-5"
   },
   {
    "short": "El Imparcial",
    "name": "El Imparcial, « Sheinbaum anuncia aumento al salario mínimo de 10.5% y 5% en la frontera norte para 2027 » (7 décembre 2026)",
    "url": "https://www.elimparcial.com/mexico/2026/12/07/sheinbaum-anuncia-aumento-al-salario-minimo-de-105-para-2027-asi-quedara-el-ingreso-de-los-trabajadores/"
   },
   {
    "short": "Mexico News Daily",
    "name": "Mexico News Daily, « Sheinbaum announces minimum wage increase of 10.5%: Monday's mañanera recapped » (7 décembre 2026)",
    "url": "https://mexiconewsdaily.com/politics/sheinbaum-minimum-wage-increase-mondays-mananera-recapped/"
   },
   {
    "short": "Mexico Business News",
    "name": "Mexico Business News, « 2027 Wage Hike and 46-Hour Week: How Firms Model Labor Costs » (décembre 2026)",
    "url": "https://mexicobusiness.news/talent/news/2027-wage-hike-and-46-hour-week-how-firms-model-labor-costs"
   }
  ]
 },
 {
  "id": "2026-12-09-turquie-exportations-defense",
  "date": "2026-12-09",
  "level": 2,
  "region": "Europe",
  "theme": "mix",
  "zones": [
   "Moyen-Orient",
   "Europe"
  ],
  "geo": [
   {
    "coords": [
     32.8597,
     39.9334
    ],
    "name": "Ankara, Turquie",
    "label": "Turquie"
   }
  ],
  "title": "Turquie : les ventes d'armes bondissent de 66 % en un an, Erdoğan vante la dissuasion",
  "summary": "Après le Conseil des ministres du 7 décembre à Ankara, Recep Tayyip Erdoğan a mis en avant des exportations de défense et d'aéronautique de 1,24 milliard de dollars en novembre, 66 % de plus qu'un an plus tôt [1][2][3].",
  "points": [
   "Être fort militairement est « une nécessité plutôt qu'un choix » pour la Turquie, a déclaré le président, citant ses drones [3].",
   "De janvier à novembre, ces exportations atteignent 9,3 milliards de dollars (+25 %), selon Haluk Görgün, chef de l'agence de l'industrie de défense [2].",
   "Sur douze mois, elles s'élèvent à 11,85 milliards (+41 %) ; elles avaient fait 10,05 milliards en 2025 [2].",
   "Toutes exportations confondues, novembre atteint 24,56 milliards de dollars (+9,1 %), un record pour ce mois [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : la Turquie devient un vendeur d'armes qui compte, notamment de drones, ce qui lui donne du poids diplomatique [2][3].",
   "Erdoğan affirme que la dépendance de son industrie de défense à l'étranger est tombée d'environ 80 % à environ 20 % ; ce chiffre est le sien, pas vérifié de façon indépendante [1]."
  ],
  "forMe": "La Turquie est membre de l'OTAN et concurrente de l'industrie française de défense sur plusieurs marchés, du Golfe à l'Afrique.",
  "figures": [
   {
    "value": "+66 %",
    "label": "les exportations de défense turques en novembre, sur un an",
    "src": 2
   },
   {
    "value": "9,3 Md$",
    "label": "les ventes de janvier à novembre",
    "src": 2
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [],
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Bayraktar_TB2_S-IHA_TurkishArmy_Teknofest2021_%282%29.jpg/1280px-Bayraktar_TB2_S-IHA_TurkishArmy_Teknofest2021_%282%29.jpg",
   "alt": "Un drone turc Bayraktar TB2 exposé au salon Teknofest à Istanbul",
   "caption": "Un drone Bayraktar TB2 de l'armée turque exposé au salon Teknofest, à l'aéroport Atatürk d'Istanbul, le 24 septembre 2021",
   "credit": "Photo : CeeGee, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "sources": [
   {
    "short": "Hürriyet",
    "name": "Hürriyet, « Cumhurbaşkanı Erdoğan: Savunma sanayinde kendimizle yarışıyoruz » (7 décembre 2026)",
    "url": "https://hurriyet.com.tr/gundem/son-dakika-cumhurbaskani-erdogandan-onemli-aciklamalar-43405315"
   },
   {
    "short": "IntelliNews",
    "name": "IntelliNews (d'après Anadolu), « Turkey’s defence, aerospace exports rise 25% y/y to $9.3bn in Jan-Nov » (décembre 2026)",
    "url": "https://www.intellinews.com/turkeys-defence-aerospace-exports-rise-25-y-y-to-9-3bn-in-jan-nov/"
   },
   {
    "short": "TRT World",
    "name": "TRT World, « Strong defence industry, deterrence necessity for Türkiye: Erdogan » (7 décembre 2026)",
    "url": "https://www.trtworld.com/article/513d4d621469"
   }
  ]
 },
 {
  "id": "2026-10-07-rdc-cobalt",
  "date": "2026-10-07",
  "theme": "geo",
  "region": "Afrique",
  "title": "RDC : le pays du cobalt ferme le robinet pour faire monter les prix",
  "summary": "La République démocratique du Congo, premier producteur mondial de cobalt, limite ses exportations. Le métal des batteries a flambé.",
  "geo": [
   {
    "name": "Kolwezi (RDC)",
    "label": "RD Congo",
    "coords": [
     25.47,
     -10.71
    ]
   }
  ],
  "points": [
   "Après avoir suspendu ses exportations en 2025, la RDC les plafonne à 87 000 tonnes par an en 2026 et 2027, soit 7 250 tonnes par mois [1].",
   "Fin juin, l'autorité congolaise a même supprimé les quotas du deuxième trimestre non utilisés, retirant 15 000 à 20 000 tonnes du marché [3].",
   "Le cobalt a commencé 2026 au-dessus de 56 000 dollars la tonne, un niveau plus vu depuis 2022 [2]."
  ],
  "why": [
   "Le cobalt est indispensable aux batteries des téléphones et de nombreuses voitures électriques. La RDC en produit plus de la moitié du monde. En limitant l'offre, Kinshasa a réussi à faire remonter des prix qui s'étaient effondrés [1].",
   "C'est le paradoxe de la RDC : un sous-sol parmi les plus riches de la planète (cobalt, cuivre, coltan), mais une population parmi les plus pauvres, et un est du pays déchiré par la guerre autour des mines."
  ],
  "forMe": "Ton smartphone contient probablement du cobalt congolais. Quand son prix monte, celui des batteries suit, et la course aux voitures électriques devient une course aux minerais.",
  "figures": [
   {
    "value": "87 000 t",
    "label": "de cobalt exportables par an en 2026-2027",
    "src": 1
   },
   {
    "value": "≈ 56 400 $",
    "label": "la tonne de cobalt début 2026",
    "src": 2
   }
  ],
  "culture": [],
  "dossiers": [
   "semi-conducteurs"
  ],
  "sources": [
   {
    "short": "Benchmark",
    "name": "Benchmark Mineral Intelligence, « DRC to lift cobalt export ban and impose quotas through 2027 »",
    "url": "https://source.benchmarkminerals.com/article/drc-to-lift-cobalt-export-ban-and-impose-quotas-through-2027"
   },
   {
    "short": "SunSirs",
    "name": "SunSirs, « Cobalt prices surged in 2025, and here's the outlook for 2026 »",
    "url": "https://www.sunsirs.com/m/page/commodity-news-detail/commodity-news-detail-29434.html"
   },
   {
    "short": "Fastmarkets",
    "name": "Fastmarkets, « DRC may reduce cobalt quota if market needs rebalancing, ARECOMS says »",
    "url": "https://www.fastmarkets.com/insights/drc-may-reduce-cobalt-quota-if-market-needs-rebalancing-arecoms-says-exclusive/"
   }
  ]
 },
 {
  "id": "2026-10-07-indonesie-nickel",
  "date": "2026-10-07",
  "theme": "eco",
  "region": "Asie",
  "title": "Indonésie : le pays du nickel serre la vis",
  "summary": "Premier producteur mondial de nickel, l'Indonésie réduit sa production et contrôle davantage ses exportations. Les prix remontent.",
  "geo": [
   {
    "name": "Sulawesi (Indonésie)",
    "label": "Indonésie",
    "coords": [
     121.9,
     -2.8
    ]
   }
  ],
  "points": [
   "L'Indonésie a réduit d'environ un tiers son quota de production de minerai de nickel pour 2026 [1].",
   "À partir du 1er janvier 2027, certains produits du nickel ne pourront plus être exportés que par des entreprises d'État [2].",
   "Le prix du nickel a dépassé 18 000 dollars la tonne, au plus haut depuis deux ans [3]."
  ],
  "why": [
   "Depuis 2020, l'Indonésie interdit d'exporter son minerai brut : elle oblige les industriels à construire des usines de transformation sur place, souvent avec des capitaux chinois. Le pays est ainsi devenu un géant du nickel [3].",
   "En limitant maintenant la production, Jakarta fait comme l'OPEP avec le pétrole : moins de volume pour des prix plus élevés."
  ],
  "forMe": "Le nickel entre dans l'acier inoxydable de ta cuisine et dans beaucoup de batteries de voitures électriques. Quand l'Indonésie bouge, ces prix bougent.",
  "figures": [
   {
    "value": "≈ -1/3",
    "label": "de quota de production de nickel en 2026",
    "src": 1
   },
   {
    "value": "> 18 000 $",
    "label": "la tonne de nickel, au plus haut depuis deux ans",
    "src": 3
   }
  ],
  "culture": [],
  "dossiers": [],
  "sources": [
   {
    "short": "Argus",
    "name": "Argus Media, « Indonesia to cut nickel mining quota in 2026 »",
    "url": "https://www.argusmedia.com/news-and-insights/latest-market-news/2787275-indonesia-to-cut-nickel-mining-quota-in-2026"
   },
   {
    "short": "SMM",
    "name": "SMM, « Indonesia government officially releases new export controls on FeNi and NPI » (juil. 2026)",
    "url": "https://news.metal.com/newscontent/103996838-smm-tin-nhanh-niken-chính-phủ-indonesia-chính-thức-công-bố-các-biện-pháp-kiểm-soát-xuất-khẩu-mới-đối-với-feni-và-npi"
   },
   {
    "short": "The Oregon Group",
    "name": "The Oregon Group, « Can nickel prices hit $25,000 in 2026? »",
    "url": "https://theoregongroup.com/commodities/nickel/can-nickel-prices-hit-25000-in-2026/"
   }
  ]
 },
 {
  "id": "2026-10-07-chine-terres-rares",
  "date": "2026-10-07",
  "theme": "geo",
  "region": "Asie",
  "title": "Terres rares : la Chine tient le monde entier, échéance le 10 novembre",
  "summary": "Pékin a suspendu pour un an ses restrictions les plus dures sur les terres rares. La trêve expire dans un mois.",
  "geo": [
   {
    "name": "Baotou (Chine)",
    "label": "Chine",
    "coords": [
     109.84,
     40.66
    ]
   }
  ],
  "points": [
   "Annoncées en octobre 2025, les nouvelles restrictions chinoises à l'export de terres rares sont suspendues jusqu'au 10 novembre 2026 [1].",
   "En juin 2026, la Chine a ajouté dix entreprises américaines à sa liste noire, dont le principal producteur de terres rares des États-Unis [2].",
   "Les contrôles plus anciens sur le tungstène, le bismuth ou l'indium restent en vigueur [1]."
  ],
  "why": [
   "Les terres rares sont 17 métaux indispensables aux aimants des moteurs électriques, des éoliennes, des smartphones et des missiles. La Chine domine l'essentiel du raffinage mondial, ce qui lui donne un énorme moyen de pression [3].",
   "C'est la réponse de Pékin aux restrictions américaines sur les puces électroniques : chacun bloque ce dont l'autre a besoin. Le sommet Trump-Xi du 24 septembre n'a pas encore réglé la question [3]."
  ],
  "forMe": "Sans terres rares, pas de voitures électriques ni d'éoliennes en Europe. Les industriels européens surveillent la date du 10 novembre de très près.",
  "figures": [
   {
    "value": "17",
    "label": "métaux forment la famille des terres rares"
   },
   {
    "value": "10 nov.",
    "label": "fin de la suspension des restrictions chinoises",
    "src": 1
   }
  ],
  "culture": [],
  "dossiers": [
   "semi-conducteurs",
   "droits-de-douane"
  ],
  "sources": [
   {
    "short": "Clark Hill",
    "name": "Clark Hill, « China hits pause on rare-earth export controls and what it means for supply chains »",
    "url": "https://www.clarkhill.com/news-events/news/china-hits-pause-on-rare-earth-export-controls-and-what-it-means-for-supply-chains/"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « China adds 10 US firms, including rare-earth miner, to export control list » (22 juin 2026)",
    "url": "https://www.aljazeera.com/news/2026/6/22/china-adds-10-us-firms-including-rare-earth-miner-to-export-control-list"
   },
   {
    "short": "Rare Earth Exchanges",
    "name": "Rare Earth Exchanges, « China rare earth export controls: November 2026 deadline explained »",
    "url": "https://rareearthexchanges.com/news/china-rare-earth-controls-trump-xi-deadline/"
   }
  ]
 },
 {
  "id": "2026-10-07-guinee-simandou",
  "date": "2026-10-07",
  "theme": "eco",
  "region": "Afrique",
  "title": "Guinée : Simandou, la montagne de fer qui fait trembler l'Australie",
  "summary": "Le plus grand gisement de fer inexploité du monde exporte enfin vers la Chine. Un tournant pour la Guinée et pour le marché de l'acier.",
  "geo": [
   {
    "name": "Simandou (Guinée)",
    "label": "Guinée",
    "coords": [
     -8.9,
     8.6
    ]
   }
  ],
  "points": [
   "La première cargaison de minerai de Simandou est partie début décembre 2025 [3].",
   "En mai 2026, les exportations ont atteint environ 2,2 millions de tonnes sur le mois, un record [2].",
   "Wood Mackenzie prévoit environ 16 millions de tonnes exportées en 2026, pour une capacité finale de 120 millions de tonnes par an [1]."
  ],
  "why": [
   "Le projet, porté notamment par Rio Tinto et des groupes chinois, a nécessité plus de 600 km de voie ferrée et un nouveau port. Son minerai très riche intéresse la Chine, qui veut moins dépendre du fer australien [1].",
   "Pour la Guinée, l'un des pays les plus pauvres du monde, c'est une chance historique, à condition que les revenus profitent vraiment à la population."
  ],
  "forMe": "Le fer sert à faire l'acier de nos voitures, immeubles et ponts. Une nouvelle source géante peut faire baisser son prix mondial et changer les rapports de force entre la Chine et l'Australie.",
  "figures": [
   {
    "value": "120 Mt",
    "label": "de capacité annuelle visée",
    "src": 1
   },
   {
    "value": "≈ 16 Mt",
    "label": "d'exportations prévues en 2026",
    "src": 1
   }
  ],
  "culture": [],
  "dossiers": [
   "routes-maritimes"
  ],
  "sources": [
   {
    "short": "Wood Mackenzie",
    "name": "Wood Mackenzie, « Simandou iron ore 2026 »",
    "url": "https://www.woodmac.com/press-releases/simandou-iron-ore-2026/"
   },
   {
    "short": "Miningmx",
    "name": "Miningmx, « Simandou iron ore exports surge in ramp-up milestone »",
    "url": "https://www.miningmx.com/news/ferrous-metals/65528-simandou-iron-ore-exports-surge-in-ramp-up-milestone/"
   },
   {
    "short": "S&P Global",
    "name": "S&P Global, première cargaison de Simandou arrivée en Chine (janv. 2026)",
    "url": "https://www.spglobal.com/energy/en/news-research/latest-news/metals/011926-simandous-first-shipment-with-200000-mt-high-grade-iron-ore-arrives-in-china"
   }
  ]
 }
];
