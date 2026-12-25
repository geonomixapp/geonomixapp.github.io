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
  "id": "2026-12-25-trump-signera-loi-puces-chine-terres-rares",
  "date": "2026-12-25",
  "region": "Asie",
  "theme": "mix",
  "zones": [
   "Asie",
   "Amérique du Nord",
   "Europe"
  ],
  "impact": "monde",
  "geo": [
   {
    "name": "Pékin, Chine",
    "label": "Chine",
    "coords": [
     116.4074,
     39.9042
    ]
   },
   {
    "name": "Washington, États-Unis",
    "label": "États-Unis",
    "coords": [
     -77.0369,
     38.9072
    ]
   }
  ],
  "title": "Puces : Trump va signer la loi qui vise la Chine, Pékin réfléchit à couper les terres rares",
  "summary": "Jeudi 24 décembre, Donald Trump a annoncé à la chaîne NBC qu'il signera la loi qui prive la Chine des puces les plus puissantes. La veille, l'agence Reuters révélait que Pékin étudie une riposte très lourde : de nouvelles limites sur les terres rares, voire une interdiction totale d'en vendre [1][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/RE_mine_in_Baiyun_Ebo%2C_Inner_Mongolia.jpg/1280px-RE_mine_in_Baiyun_Ebo%2C_Inner_Mongolia.jpg",
   "alt": "La mine de terres rares de Bayan Obo vue par satellite",
   "caption": "La mine de Bayan Obo, en Mongolie-Intérieure, dans le nord de la Chine, l'un des plus grands sites de terres rares du monde, vue par satellite le 30 juin 2006",
   "credit": "Photo : NASA/METI (satellite Terra), domaine public, via Wikimedia Commons"
  },
  "points": [
   "« Je pense que cette loi peut causer beaucoup de problèmes, mais je vais la signer », a dit le président au téléphone. Il ajoute : « Je ne mettrai pas de veto » [1].",
   "Deux jours plus tôt, il répondait seulement « on verra ». Il avait même prévenu que ce texte pouvait déclencher « une guerre commerciale à grande échelle » [2][1].",
   "La loi a été votée sans une seule voix contre : unanimité au Sénat, 331 voix à 0 à la Chambre [4].",
   "Donald Trump garde une marge : « beaucoup de détails dépendent du président », dit-il [5].",
   "Selon deux personnes informées, citées par Reuters, la Chine envisage des limites très larges sur ses terres rares, jusqu'à l'embargo. L'agence n'a pas pu établir si une décision est prise [3].",
   "Pékin réfléchit aussi à contrôler des machines fabriquées à l'étranger, dès qu'elles contiennent des terres rares chinoises [6].",
   "Dans le même temps, le ministère chinois du Commerce a confirmé jeudi la trêve commerciale jusqu'au 10 juillet 2027. Les règles d'application seront publiées plus tard [7]."
  ],
  "why": [
   "Ce qu'il faut retenir : la trêve et la loi se contredisent. Les deux pays promettent de ne plus se frapper, et l'un des deux s'apprête à signer un texte que l'autre considère comme un coup.",
   "Les terres rares sont 17 métaux utilisés dans les aimants, les moteurs électriques, les éoliennes et les missiles. Aujourd'hui, la Chine exige déjà une autorisation pour en exporter sept [3]. Passer à dix-sept, ou à zéro vente, ce serait changer d'échelle.",
   "L'Europe est prise au milieu. Le néerlandais ASML fabrique les machines qui gravent les puces, avec des pièces qui contiennent ces métaux. Le Premier ministre des Pays-Bas, Rob Jetten, dit avoir expliqué à Donald Trump que c'était « une mauvaise, mauvaise loi » [8].",
   "Pourquoi Pékin laisse-t-il fuiter cette menace maintenant ? Sans doute pour peser sur la façon dont la loi sera appliquée, puisque le président américain garde la main sur les détails (lecture Geonomix)."
  ],
  "forMe": "Une voiture, un aspirateur ou un téléphone contiennent des aimants à terres rares. En cas de coupure, les usines européennes tourneraient d'abord sur leurs stocks, puis les délais et les prix monteraient. Rien ne bouge tant que la loi n'est pas signée et que Pékin n'a rien annoncé.",
  "figures": [
   {
    "value": "331 contre 0",
    "label": "le vote de la loi sur les puces à la Chambre américaine",
    "src": 4
   },
   {
    "value": "7 sur 17",
    "label": "terres rares déjà soumises à une autorisation chinoise",
    "src": 3
   },
   {
    "value": "10 juillet 2027",
    "label": "la fin de la trêve commerciale, confirmée par Pékin",
    "src": 7
   }
  ],
  "dossiers": [
   "semi-conducteurs",
   "droits-de-douane"
  ],
  "culture": [],
  "next": [
   {
    "when": "Vers le 1er janvier 2027",
    "what": "Fin du délai laissé à Donald Trump pour signer la loi, reçue le 21 décembre [4]."
   },
   {
    "when": "10 juillet 2027",
    "what": "Fin de la trêve commerciale entre les deux pays [7]."
   }
  ],
  "sources": [
   {
    "short": "UPI",
    "name": "UPI, « Trump says he will sign AI chip export control bill into law » (24 décembre 2026)",
    "url": "https://www.upi.com/Top_News/US/2026/12/24/trump-will-sign-export-control-bill/7491798143013"
   },
   {
    "short": "ABC News",
    "name": "ABC News, « Trump says he'll sign chip export control bill that Congress passed unanimously » (24 décembre 2026)",
    "url": "https://abcnews.com/Politics/trump-hell-sign-chip-export-control-bill-congress/story?id=139175009"
   },
   {
    "short": "Reuters (Investing.com)",
    "name": "Investing.com (Reuters), « Exclusive-China weighs broader rare earth export curbs in showdown over US chip bill, sources say » (23 décembre 2026)",
    "url": "https://www.investing.com/news/stock-market-news/exclusivechina-weighs-broader-rare-earth-export-curbs-in-showdown-over-us-chip-bill-sources-say-5102036"
   },
   {
    "short": "Canadian Mining Report",
    "name": "Canadian Mining Report, « House Chip Export Vote and China's Countermeasure Warning » (décembre 2026)",
    "url": "https://www.canadianminingreport.com/blog/house-passes-chip-export-controls-331-0-what-china-s-commerce-ministry-said-on-countermeasures-and-which-critical-mineral-controls-are-paused-until-january-2027"
   },
   {
    "short": "The Hill",
    "name": "The Hill, « Trump says he'll sign chip export bill, but 'details' are up to him » (24 décembre 2026)",
    "url": "https://thehill.com/homenews/administration/6301918-trump-chip-export-controls-signature-details/"
   },
   {
    "short": "Tech Times",
    "name": "Tech Times, « China Weighs Rare Earth Curbs Reaching Foreign-Made Chip Tools Over US Bill » (24 décembre 2026)",
    "url": "https://www.techtimes.com/articles/332976/20261224/china-weighs-rare-earth-curbs-reaching-foreign-made-chip-tools-over-us-bill.htm"
   },
   {
    "short": "Asia Times",
    "name": "Asia Times, « US-China trade truce extension dispels fears of rare earth ban » (décembre 2026)",
    "url": "https://asiatimes.com/2026/12/us-china-trade-truce-extension-dispels-fears-of-rare-earth-ban/"
   },
   {
    "short": "Reuters (CTV News)",
    "name": "CTV News (Reuters), « China weighs broader rare earth export curbs in showdown over U.S. chip bill, sources say » (décembre 2026)",
    "url": "https://www.ctvnews.ca/sci-tech/article/china-weighs-broader-rare-earth-export-curbs-in-showdown-over-us-chip-bill-sources-say-reuters-exclusive/"
   }
  ]
 },
 {
  "id": "2026-12-25-oman-petrolier-frappe-marins-indiens-disparus-ormuz",
  "date": "2026-12-25",
  "region": "Moyen-Orient",
  "theme": "mix",
  "zones": [
   "Moyen-Orient",
   "Asie",
   "Europe"
  ],
  "impact": "monde",
  "geo": [
   {
    "name": "Sohar, Oman",
    "label": "Oman",
    "coords": [
     56.7,
     24.5
    ]
   },
   {
    "name": "Détroit d'Ormuz",
    "label": "Détroit d'Ormuz",
    "coords": [
     56.3,
     26.6
    ]
   }
  ],
  "title": "Au large d'Oman, un pétrolier frappé à l'ancre : deux marins indiens disparus, et le baril ne bouge presque plus",
  "summary": "Un projectile a touché jeudi 24 décembre le MT Al Tarf, un pétrolier à l'ancre dans le golfe d'Oman. Treize Indiens étaient à bord : trois sont blessés, deux sont portés disparus. Le même jour, l'Iran a affirmé que quatre autres pétroliers avaient sauté sur des mines à Ormuz [1][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/US_Navy_040322-N-2060K-004_Motor_Vessel_Everton_ablaze_off_the_coast_of_Oman.jpg/1280px-US_Navy_040322-N-2060K-004_Motor_Vessel_Everton_ablaze_off_the_coast_of_Oman.jpg",
   "alt": "Un navire en feu au large d'Oman, en 2004",
   "caption": "Photo d'archives : le navire Everton en feu au large d'Oman, le 22 mars 2004, bien avant la guerre actuelle",
   "credit": "Photo : U.S. Navy, domaine public, via Wikimedia Commons"
  },
  "points": [
   "Le navire bat pavillon du Nicaragua. Huit marins indiens et un Bangladais ont été secourus. Les garde-côtes omanais cherchent encore les deux disparus [2].",
   "L'agence maritime britannique UKMTO a d'abord signalé deux pétroliers touchés, l'un près de Shinas, l'autre à 22 milles nautiques au nord de Sohar. Elle a ensuite précisé qu'à Shinas, c'est un remorqueur attaché au navire qui a été atteint [1][4].",
   "Une autre attaque a été signalée dans l'après-midi, à 19 milles au nord-est de Khasab. L'équipage est sain et sauf [5].",
   "L'armée iranienne dit que les quatre pétroliers en feu traversaient une « zone interdite ». Cela porterait à 11 le nombre de navires touchés en deux jours, selon Téhéran, sans confirmation indépendante [3].",
   "L'Inde condamne l'attaque et demande la fin des tirs sur les navires de commerce [2].",
   "Le baril de Brent s'échangeait jeudi autour de 90,6 dollars, presque stable, après une chute de 3,25 dollars la veille [6][7]."
  ],
  "why": [
   "Ce qu'il faut retenir : les navires brûlent, et le pétrole ne monte pas. Le marché écoute Donald Trump, qui dit n'avoir « aucun plan immédiat » contre l'Iran, plus que les explosions [6].",
   "La chaîne concrète commence avec les équipages. Au 27 octobre, l'Organisation maritime internationale comptait déjà 121 attaques et 24 marins tués dans la zone depuis le début de la guerre [8]. Beaucoup de ces marins viennent d'Inde ou des Philippines.",
   "Un bateau à l'ancre qui se fait toucher, c'est nouveau dans les têtes : attendre devant le détroit n'est plus une façon d'être à l'abri. Les armateurs demanderont plus cher, ou iront charger ailleurs (lecture Geonomix).",
   "Le gaz raconte la même détente fragile. En Europe, il valait environ 68 euros le mégawattheure mercredi, 20 % de moins qu'au début du mois [9], mais il était monté près de 104 euros fin octobre [10]. Il suffit d'un navire de gaz visé pour repartir dans l'autre sens (lecture Geonomix)."
  ],
  "forMe": "À la pompe et sur la facture de gaz, l'effet est limité pour l'instant : les prix ont baissé cette semaine. Mais ils tiennent à une phrase de Donald Trump. Si les attaques touchent un port ou un grand navire de gaz, la hausse serait rapide.",
  "figures": [
   {
    "value": "2 disparus",
    "label": "parmi les 13 marins indiens du MT Al Tarf",
    "src": 1
   },
   {
    "value": "11 navires",
    "label": "touchés par des mines en deux jours, selon l'Iran",
    "src": 3
   },
   {
    "value": "90,6 $",
    "label": "le baril de Brent jeudi, presque stable",
    "src": 6
   }
  ],
  "dossiers": [
   "routes-maritimes"
  ],
  "culture": [],
  "next": [
   {
    "when": "1er janvier 2027",
    "what": "L'Iran veut fermer Ormuz aux navires passés par des ports israéliens [11]."
   }
  ],
  "sources": [
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Two Indian crew missing after tankers struck off Oman coast » (24 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/24/two-indian-crew-missing-after-tankers-struck-off-oman-coast"
   },
   {
    "short": "The Tribune",
    "name": "The Tribune (Inde), « Two Indian seafarers missing after projectile attack on oil tanker in Gulf of Oman » (décembre 2026)",
    "url": "https://www.tribuneindia.com/news/world/two-indian-seafarers-missing-after-projectile-attack-on-oil-tanker-in-gulf-of-oman-sonowal"
   },
   {
    "short": "Euronews",
    "name": "Euronews, « Iran says four oil tankers hit sea mines and caught fire in Strait of Hormuz » (24 décembre 2026)",
    "url": "https://www.euronews.com/2026/12/24/iran-says-four-oil-tankers-hit-sea-mines-and-caught-fire-in-strait-of-hormuz"
   },
   {
    "short": "gCaptain",
    "name": "gCaptain, « Two Tankers Attacked Off Oman, UKMTO Says » (24 décembre 2026)",
    "url": "https://gcaptain.com/two-tankers-attacked-off-oman-ukmto-says/"
   },
   {
    "short": "APA",
    "name": "APA, « UKMTO reports another tanker attack in Strait of Hormuz » (24 décembre 2026)",
    "url": "https://en.apa.az/asia/ukmto-reports-another-tanker-attack-in-strait-of-hormuz-544341"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Oil steadies as Trump eases Iran fears amid tanker attacks » (24 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/24/oil-price-today-wti-brent-hormuz.html"
   },
   {
    "short": "Admiral Markets",
    "name": "Admiral Markets, « Oil Price 24 December 2026: Brent Near $90 After 3.5% Drop » (24 décembre 2026)",
    "url": "https://admiralmarkets.com/analytics/traders-blog/oil-price-today-24-december-2026"
   },
   {
    "short": "Seatrade Maritime",
    "name": "Seatrade Maritime, « Iran war 8 months on: 121 vessels attacked, 24 seafarers killed » (automne 2026)",
    "url": "https://www.seatrade-maritime.com/security/iran-war-8-months-on-121-vessels-attacked-24-seafarers-killed"
   },
   {
    "short": "Econostrum",
    "name": "Econostrum, « Gaz : les prix dégringolent en Europe » (23 décembre 2026)",
    "url": "https://econostrum.info/belgique/gaz-les-prix-degringolent-en-europe/"
   },
   {
    "short": "La DH",
    "name": "La DH, « Le prix du gaz européen passe sous 70 euros le MWh » (16 décembre 2026)",
    "url": "https://www.dhnet.be/dernieres-depeches/2026/12/16/prix-de-lenergie-le-prix-du-gaz-europeen-passe-sous-70-euros-le-mwh-RR25JQYSXZD6RFBBRML3HJ4AFE/"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Iran's 24-month Hormuz ban on ships visiting Israeli ports: What we know » (11 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/11/irans-24-month-hormuz-ban-on-ships-visiting-israeli-ports-what-we-know"
   }
  ]
 },
 {
  "id": "2026-12-25-cuba-trump-decision-deux-semaines-frappes",
  "date": "2026-12-25",
  "region": "Amériques",
  "theme": "mix",
  "zones": [
   "Amérique latine",
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "La Havane, Cuba",
    "label": "Cuba",
    "coords": [
     -82.3666,
     23.1136
    ]
   }
  ],
  "title": "Attaquer Cuba ou non : Trump se donne deux semaines, l'île passe Noël sans courant ni médicaments",
  "summary": "Jeudi 24 décembre, Donald Trump a déclaré à NBC News que son gouvernement décidera « dans les deux prochaines semaines » s'il utilise la force contre Cuba. Le Pentagone met ses plans à jour. Sur l'île, le blocus américain du carburant a déjà fait s'effondrer l'économie [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/AvMalecon-LaHabanaCuba-04735.jpg/1280px-AvMalecon-LaHabanaCuba-04735.jpg",
   "alt": "L'avenue du Malecón, au bord de la mer, à La Havane",
   "caption": "L'avenue du Malecón, le front de mer de La Havane, à Cuba, en janvier 2017",
   "credit": "Photo : Ezarate, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "points": [
   "« Nous ne savons pas, mais dans les deux prochaines semaines nous trancherons », a dit le président. Selon lui, il faut d'abord savoir si Cuba fabrique des armes [1][4].",
   "De hauts responsables du Pentagone se sont réunis cette semaine pour revoir les plans. L'un d'eux précise que ce n'est pas le signe d'une attaque imminente [2].",
   "Parmi les options : frapper la flotte de drones cubaine et la défense aérienne. Des centaines de Marines et de forces spéciales sont envoyés à la base de Guantánamo, à l'est de l'île [5].",
   "Le Wall Street Journal rapporte que plusieurs proches conseillers du président demandent la prudence [6].",
   "Le président cubain Miguel Díaz-Canel promet une défense acharnée, mais se dit ouvert à un « dialogue sérieux et responsable » [7].",
   "La Chine prévient qu'elle prendra « toutes les mesures nécessaires » pour protéger Cuba [8]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'arme économique est déjà utilisée. Depuis janvier 2026, après la capture du Vénézuélien Nicolás Maduro, Washington bloque le carburant destiné à Cuba, qui vivait surtout du pétrole du Venezuela [9].",
   "Le résultat se mesure. L'économie cubaine devrait reculer de plus de 11 % en 2026, selon la commission économique de l'ONU pour l'Amérique latine. Les coupures de courant ont dépassé 30 heures, les compagnies aériennes sont parties [3].",
   "Dans la vie de tous les jours : 80 % des médicaments manquent, plus de 100 000 malades attendent une opération et 2,5 millions d'habitants n'ont pas l'eau courante [3].",
   "Donald Trump reconnaît lui-même que l'île n'offre pas la même récompense que le Venezuela : « Cuba n'a pas de pétrole » [10]. L'enjeu est donc surtout politique, tout près de la Floride, avec un risque réel : une vague de départs par la mer (lecture Geonomix)."
  ],
  "forMe": "Si tu pensais à un voyage à Cuba, c'est le moment de regarder les conseils aux voyageurs du ministère des Affaires étrangères : le carburant manque et beaucoup de vols sont supprimés. Pour ton portefeuille, l'effet direct est faible, l'île pèse peu dans le commerce mondial.",
  "figures": [
   {
    "value": "2 semaines",
    "label": "le délai que Donald Trump se donne pour décider",
    "src": 1
   },
   {
    "value": "−11 %",
    "label": "l'économie cubaine en 2026, selon une commission de l'ONU",
    "src": 3
   },
   {
    "value": "80 %",
    "label": "des médicaments introuvables sur l'île",
    "src": 3
   }
  ],
  "dossiers": [
   "sanctions"
  ],
  "culture": [],
  "next": [
   {
    "when": "Vers le 7 janvier 2027",
    "what": "Fin du délai de deux semaines évoqué par Donald Trump [1]."
   }
  ],
  "sources": [
   {
    "short": "Voz",
    "name": "Voz, « 'We don't know': Trump will evaluate a possible military intervention in Cuba in the coming weeks » (25 décembre 2026)",
    "url": "https://voz.us/en/politics/261225/1001590/we-don-t-know-trump-will-assess-the-possibility-of-military-intervention-in-cuba-in-the-co.html"
   },
   {
    "short": "ABC News",
    "name": "ABC News, « Pentagon ramps up military planning for potential operation targeting Cuba: US officials » (décembre 2026)",
    "url": "https://abcnews.com/International/pentagon-ramps-military-planning-potential-operation-targeting-cuba/story?id=139050930"
   },
   {
    "short": "AP (ABC News)",
    "name": "ABC News (AP), « Cubans find little to celebrate this holiday season as hardships mount » (24 décembre 2026)",
    "url": "https://abcnews.com/International/wireStory/cubans-find-celebrate-holiday-season-hardships-mount-sanctions-139173970"
   },
   {
    "short": "Nacionale",
    "name": "Nacionale, « What did Trump say about Cuba on Christmas Eve? » (24 décembre 2026)",
    "url": "https://www.nacionale.com/en/articles/what-did-trump-say-about-cuba-christmas-eve-military-action-decision-couple-of-weeks"
   },
   {
    "short": "The Seattle Times",
    "name": "The Seattle Times, « U.S. ramps up planning for possible strikes on Cuba » (décembre 2026)",
    "url": "https://www.seattletimes.com/nation-world/u-s-ramps-up-planning-for-possible-strikes-on-cuba/"
   },
   {
    "short": "Wall Street Journal (To Vima)",
    "name": "To Vima (Wall Street Journal), « Trump Is Weighing Military Strikes in Cuba as Top Advisers Urge Caution » (décembre 2026)",
    "url": "https://www.tovima.com/wsj/trump-is-weighing-military-strikes-in-cuba-as-top-advisers-urge-caution"
   },
   {
    "short": "Common Dreams",
    "name": "Common Dreams, « 'Cuba Is Not a Threat to Anyone': Invasion Fears Grow as Pentagon Conducts Training Exercises » (décembre 2026)",
    "url": "https://www.commondreams.org/news/cuba-military-exercises"
   },
   {
    "short": "Yahoo News",
    "name": "Yahoo News, « China warns US it will take 'all necessary measures' to protect Cuba » (décembre 2026)",
    "url": "https://www.yahoo.com/news/world/articles/china-warns-us-necessary-measures-173841120.html"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Is Trump planning to invade Cuba? What we know » (23 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/23/is-trump-planning-to-invade-cuba-what-we-know"
   },
   {
    "short": "CiberCuba",
    "name": "CiberCuba, « Trump explains to The Wall Street Journal a difference between Cuba and Venezuela: 'Cuba doesn't have oil' » (24 décembre 2026)",
    "url": "https://en.cibercuba.com/noticias/2026-12-24-u1-e208933-s27061-nid349058-trump-explica-diferencia-cuba-venezuela-cuba-tiene"
   }
  ]
 },
 {
  "id": "2026-12-25-macron-pezeshkian-actions-hostiles-frigos",
  "date": "2026-12-25",
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe",
   "Moyen-Orient"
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
    "name": "Téhéran, Iran",
    "label": "Iran",
    "coords": [
     51.389,
     35.6892
    ]
   }
  ],
  "title": "Frigos piratés : Macron appelle le président iranien et exige la fin des « actions hostiles » contre la France",
  "summary": "Emmanuel Macron a téléphoné jeudi 24 décembre à son homologue iranien Massoud Pezeshkian. Il lui a demandé de faire cesser « impérativement » les « actions hostiles » contre la France. Paris accuse Téhéran d'avoir saboté à distance les réfrigérateurs d'environ 700 magasins en octobre. L'Iran dément [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/14040616_Masoud_Pezeshkian.jpg/1280px-14040616_Masoud_Pezeshkian.jpg",
   "alt": "Le président iranien Massoud Pezeshkian",
   "caption": "Le président iranien Massoud Pezeshkian lors d'une réunion du gouvernement avec le guide suprême, le 7 septembre 2025",
   "credit": "Photo : khamenei.ir, CC BY 4.0, via Wikimedia Commons"
  },
  "points": [
   "Dans son message sur le réseau X, le président condamne des actes « contraires aux règles élémentaires des relations entre États ». Il ne précise pas lesquels [2][4].",
   "Massoud Pezeshkian a nié toute implication de son pays dans des cyberattaques contre la France [1].",
   "Le contexte : dans la nuit du 11 au 12 octobre, des pirates ont pris la main sur les systèmes de froid de supermarchés. La température est montée, une quinzaine de départs de feu ont suivi [1].",
   "Les enseignes touchées sont notamment Système U, Intermarché et E.Leclerc [3]. Les pertes se comptent en dizaines de millions d'euros, selon le ministère des Affaires étrangères [5].",
   "Le 9 novembre, le ministre Jean-Noël Barrot a accusé les Gardiens de la révolution, l'armée d'élite iranienne, et convoqué l'ambassadeur [6].",
   "Le parquet de Paris a ouvert une information judiciaire. Elle vise une unité spécialisée dans les attaques informatiques [7].",
   "Les deux présidents ont aussi parlé d'Ormuz et du retour des inspecteurs du nucléaire [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : on peut détruire des stocks de nourriture sans envoyer un seul missile. Il suffit d'un boîtier de réglage relié à internet et mal protégé.",
   "Ces boîtiers permettent au réparateur de surveiller les frigos à distance. C'est pratique, c'est moins cher, et c'est une porte d'entrée. Les magasins ne sont pas les seuls concernés : hôpitaux, entrepôts et usines utilisent le même genre d'outils (lecture Geonomix).",
   "Pourquoi appeler, au lieu de rompre ? Parce que Paris a besoin de Téhéran sur deux dossiers : la liberté de passer par le détroit d'Ormuz, et la reprise des contrôles de l'agence de l'énergie atomique [1]. Emmanuel Macron hausse le ton sans fermer la porte.",
   "La vraie réponse se jouera en Europe. Jean-Noël Barrot a promis des sanctions européennes contre les responsables [6]. Il faut pour cela l'accord des Vingt-Sept (lecture Geonomix)."
  ],
  "forMe": "Si ton magasin a vidé ses rayons frais en octobre, tu as déjà vu cette crise de près. La leçon vaut aussi à la maison : une caméra, un thermostat ou un frigo connecté se protège avec un vrai mot de passe et des mises à jour.",
  "figures": [
   {
    "value": "700 magasins",
    "label": "environ, visés par la cyberattaque d'octobre",
    "src": 1
   },
   {
    "value": "15 départs de feu",
    "label": "environ, causés par des frigos déréglés",
    "src": 1
   }
  ],
  "dossiers": [
   "sanctions"
  ],
  "culture": [],
  "sources": [
   {
    "short": "France 24",
    "name": "France 24, « Emmanuel Macron presse le président iranien de faire cesser les \"actions hostiles\" contre la France » (24 décembre 2026)",
    "url": "https://www.france24.com/fr/france/20261224-emmanuel-macron-presse-le-pr%C3%A9sident-iranien-de-faire-cesser-les-actions-hostiles-contre-la-france"
   },
   {
    "short": "Franceinfo",
    "name": "Franceinfo, « Emmanuel Macron annonce avoir demandé au président iranien de faire cesser \"impérativement\" les \"actions hostiles\" » (24 décembre 2026)",
    "url": "https://www.franceinfo.fr/monde/iran/emmanuel-macron-annonce-avoir-demande-au-president-iranien-de-faire-cesser-imperativement-les-actions-hostiles-contre-la-france_8342969.html"
   },
   {
    "short": "France 24",
    "name": "France 24, « Cyberattaques contre des frigos de supermarchés : la France accuse l'Iran » (9 novembre 2026)",
    "url": "https://www.france24.com/fr/europe/20261109-cyberattaques-r%C3%A9frig%C3%A9rateurs-supermarch%C3%A9s-france-pointe-doigt-iran"
   },
   {
    "short": "Sud Radio",
    "name": "Sud Radio, « Macron Iran : Paris réclame la fin des actions hostiles » (24 décembre 2026)",
    "url": "https://www.sudradio.fr/societe/macron-dit-avoir-demande-au-president-iranien-de-faire-cesser-les-actions-hostiles-contre-la-france"
   },
   {
    "short": "Euronews",
    "name": "Euronews, « France says Iran behind cyberattacks on supermarket fridges » (9 novembre 2026)",
    "url": "https://www.euronews.com/2026/11/09/france-says-iran-behind-cyberattacks-on-supermarket-fridges"
   },
   {
    "short": "Europe 1",
    "name": "Europe 1, « Cyberattaque dans les supermarchés : l'Iran est \"responsable\", assure Jean-Noël Barrot » (novembre 2026)",
    "url": "https://www.europe1.fr/police-justice/cyberattaque-dans-les-supermarches-liran-est-responsable-assure-jean-noel-barrot-des-responsables-du-groupe-iranien-shahid-kaveh-vises-1220516"
   },
   {
    "short": "ICI",
    "name": "ICI, « Cyberattaque contre des frigos de supermarchés : la France accuse l'Iran d'être responsable, une enquête ouverte » (novembre 2026)",
    "url": "https://www.ici.fr/infos/faits-divers-justice/cyberattaque-contre-des-frigos-de-supermarches-la-justice-soupconne-l-Iran-une-information-judiciaire-ouverte-1328699"
   }
  ]
 },
 {
  "id": "2026-12-25-bhv-marais-fermeture-definitive-27-decembre",
  "date": "2026-12-25",
  "region": "Europe",
  "theme": "eco",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "BHV Marais, Paris, France",
    "label": "France",
    "coords": [
     2.3533,
     48.8575
    ]
   }
  ],
  "title": "Le BHV baisse le rideau dimanche : 170 ans d'histoire et environ 650 emplois emportés",
  "summary": "La direction du BHV l'a annoncé jeudi 24 décembre à l'AFP : le grand magasin du Marais, face à l'Hôtel de Ville de Paris, fermera pour toujours dimanche 27 décembre à 19 heures. Celui de Parly 2, dans les Yvelines, aussi. Aucun repreneur n'a été retenu [1][2].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/BHV_-_Paris.jpg/1280px-BHV_-_Paris.jpg",
   "alt": "Le grand magasin BHV vu depuis le parvis de l'Hôtel de Ville de Paris",
   "caption": "Le BHV, vu depuis le parvis de l'Hôtel de Ville de Paris, en mars 2012",
   "credit": "Photo : Marianne Casamance, CC BY-SA 3.0, via Wikimedia Commons"
  },
  "points": [
   "Le magasin devait rester ouvert jusqu'au 11 janvier, jour où le tribunal rendra sa décision. La fermeture arrive donc deux semaines plus tôt que prévu [1].",
   "Environ 650 salariés vont perdre leur emploi [2]. D'autres décomptes parlent de 660 personnes [3].",
   "Les offres de reprise ont été examinées le 18 décembre. Aucune ne remplissait les conditions pour continuer l'activité [1].",
   "La direction, menée par Karl-Stéphane Cottendin, accuse le manque de trésorerie. Elle l'explique par un conflit avec Brookfield, le fonds canadien propriétaire des murs [4][2].",
   "Brookfield conteste devoir de l'argent au BHV. Il reproche au magasin de ne pas avoir mis ses locaux aux normes [2].",
   "Le magasin avait rouvert le 5 décembre seulement, après presque un mois de fermeture lié à un problème d'assurance [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : le BHV n'est pas mort d'un seul coup. Il a changé deux fois de mains en trois ans, et chaque changement a coûté de l'argent et de la confiance.",
   "En 2023, les Galeries Lafayette le cèdent à la Société des Grands Magasins de Frédéric Merlin [6]. Fin 2025, ce dernier fait entrer Shein, le géant chinois de la mode à bas prix, ce qui déclenche une vive polémique. En juin 2026, il revend à perte à des dirigeants de l'entreprise [2][7].",
   "Le détail qui compte, c'est la séparation entre le magasin et ses murs. Quand le vendeur n'est pas propriétaire, il paie un loyer même les mauvais mois. Au moindre conflit avec le propriétaire, l'argent se bloque et les fournisseurs prennent peur (lecture Geonomix).",
   "Le BHV vendait du bricolage, de la décoration et de la mode en plein centre. Ce modèle souffre partout : on commande en ligne ou on va en périphérie. Reste une question pour Paris : que faire d'un immeuble géant face à la mairie (lecture Geonomix) ?"
  ],
  "forMe": "Tu as une carte cadeau, un avoir ou une commande au BHV ? Utilise-les avant dimanche soir. Après la liquidation, il faudra déclarer ta créance auprès du liquidateur, et les clients passent en général loin derrière les salariés et l'État (lecture Geonomix).",
  "figures": [
   {
    "value": "27 décembre",
    "label": "à 19 heures, la fermeture définitive",
    "src": 1
   },
   {
    "value": "650 emplois",
    "label": "environ, supprimés avec les deux magasins",
    "src": 2
   },
   {
    "value": "3 ans",
    "label": "entre la vente par les Galeries Lafayette et la fin",
    "src": 6
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "11 janvier 2027",
    "what": "Le tribunal des activités économiques de Paris rend sa décision sur la liquidation [1][8]."
   }
  ],
  "sources": [
   {
    "short": "Sud Radio (AFP)",
    "name": "Sud Radio (avec AFP), « BHV Marais ferme définitivement dimanche à 19 heures » (24 décembre 2026)",
    "url": "https://www.sudradio.fr/societe/le-bhv-fermera-definitivement-ses-portes-le-27-decembre-au-soir-annonce-la-direction-2"
   },
   {
    "short": "Franceinfo (Shango Media)",
    "name": "Shango Media (Franceinfo), « Le BHV, emblématique grand magasin de Paris, fermera définitivement ses portes le 27 décembre au soir » (24 décembre 2026)",
    "url": "https://www.shango.media/france-info-le-bhv-emblematique-grand-magasin-de-paris-fermera-definitivement-ses-portes-le-27-decembre-au-soir-12178994"
   },
   {
    "short": "Faire.fr",
    "name": "Faire.fr, « Liquidation annoncée du BHV à Paris : quel avenir pour les 660 salariés ? » (décembre 2026)",
    "url": "https://www.faire.fr/liquidation-annoncee-du-bhv-a-paris-quel-avenir-pour-les-660-salaries"
   },
   {
    "short": "Retail Insight Network",
    "name": "Retail Insight Network, « BHV Marais moves into liquidation after Brookfield negotiations collapse » (décembre 2026)",
    "url": "https://www.retail-insight-network.com/news/bhv-marais-moves-liquidation/"
   },
   {
    "short": "L'Express Franchise",
    "name": "L'Express Franchise, « Le BHV Marais rouvre ce samedi 5 décembre 2026 » (décembre 2026)",
    "url": "https://lexpress-franchise.com/actualites/bhv-marais-reouverture-2-decembre-2026/"
   },
   {
    "short": "Wikipédia",
    "name": "Wikipedia, « BHV (department store) », consulté le 25 décembre 2026",
    "url": "https://en.wikipedia.org/wiki/BHV_(department_store)"
   },
   {
    "short": "Entrevue",
    "name": "Entrevue, « Après 170 ans d'histoire, le BHV (Marais et Parly 2) ferme définitivement ses portes » (24 décembre 2026)",
    "url": "https://entrevue.fr/economie/apres-170-ans-dhistoire-le-bhv-marais-et-parly-2-ferme-definitivement/"
   },
   {
    "short": "Europe Business News",
    "name": "Europe Business News, « Fermeture BHV : aucune reprise, liquidation le 11 janvier » (21 décembre 2026)",
    "url": "https://europe-business-news.com/21/12/2026/fermeture-bhv-liquidation-judiciaire-tribunal/"
   }
  ]
 },
 {
  "id": "2026-12-25-presidentielle-2027-avancee-11-25-avril",
  "date": "2026-12-25",
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Palais de l'Élysée, Paris, France",
    "label": "France",
    "coords": [
     2.3167,
     48.8704
    ]
   }
  ],
  "title": "C'est officiel : la présidentielle est avancée d'une semaine, premier tour le 11 avril, second tour le 25",
  "summary": "L'Élysée a annoncé mercredi 23 décembre que les Français voteront les dimanches 11 et 25 avril 2027, et non plus les 18 avril et 2 mai. Le but : éviter un second tour au lendemain des défilés du 1er mai. Plusieurs candidats crient à l'improvisation [1][2].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Palais_%C3%89lys%C3%A9e_-_Paris_VIII_%28FR75%29_-_2021-08-23_-_1.jpg/1280px-Palais_%C3%89lys%C3%A9e_-_Paris_VIII_%28FR75%29_-_2021-08-23_-_1.jpg",
   "alt": "Le palais de l'Élysée, à Paris",
   "caption": "Le palais de l'Élysée, résidence du président de la République, à Paris, le 23 août 2021",
   "credit": "Photo : Chabe01, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "points": [
   "Les premières dates avaient été fixées en Conseil des ministres le 1er juillet 2026. L'Élysée parle d'« une nouvelle consultation des forces politiques » pour expliquer le changement [1][3].",
   "Une partie des électeurs votera un samedi, les 10 et 24 avril : Guadeloupe, Martinique, Guyane, Saint-Pierre-et-Miquelon, Saint-Barthélemy, Saint-Martin et Polynésie française. C'est à cause du décalage horaire [4].",
   "Jean-Luc Mélenchon (LFI) dénonce une situation « insupportable » [5]. Marine Tondelier (Les Écologistes) réagit : « Quelle plaisanterie » [3].",
   "Au Rassemblement national, le député Yoann Gillet critique « l'amateurisme » de l'exécutif, mais juge que l'essentiel est que tout redevienne normal [6].",
   "À droite, Bruno Retailleau se contente d'un « mieux vaut tard que jamais » [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : une semaine paraît peu, mais tout le calendrier avance avec elle, des 500 signatures de maires au dépôt des comptes de campagne (lecture Geonomix).",
   "Il n'y avait presque pas de choix. La Constitution impose de voter entre 20 et 35 jours avant la fin du mandat, qui tombe le 13 mai 2027. Avec deux semaines entre les tours, seuls deux couples de dates étaient possibles : 11 et 25 avril, ou 18 avril et 2 mai [7].",
   "Pourquoi le 1er mai posait-il problème ? Un second tour le 2 mai aurait placé les grands défilés syndicaux la veille du vote, un jour où la campagne est interdite. Après les manifestations de décembre contre la vie chère, le risque de tension était dans toutes les têtes (lecture Geonomix).",
   "Pour l'économie, l'enjeu est ailleurs. Le prochain président héritera d'un déficit visé à 5 % du PIB en 2027 [8] et d'une croissance que le gouvernement ne voit qu'à 0,5 % [9]. Les prêteurs regarderont donc les programmes de près, et une semaine plus tôt."
  ],
  "forMe": "Note les 11 et 25 avril, et vérifie si tu es en vacances ces jours-là. Si tu dois donner une procuration, fais-le dès que possible. Pour t'inscrire sur les listes électorales, passe par le site officiel service-public.fr, qui affiche la date limite.",
  "figures": [
   {
    "value": "11 avril",
    "label": "le premier tour, au lieu du 18",
    "src": 1
   },
   {
    "value": "25 avril",
    "label": "le second tour, au lieu du 2 mai",
    "src": 1
   },
   {
    "value": "13 mai 2027",
    "label": "la fin du mandat d'Emmanuel Macron",
    "src": 7
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [
   {
    "when": "11 avril 2027",
    "what": "Premier tour de l'élection présidentielle, le 10 avril dans une partie de l'outre-mer [1][4]."
   }
  ],
  "sources": [
   {
    "short": "LCP",
    "name": "LCP, « Présidentielle 2027 : les dates de l'élection avancées aux 11 et 25 avril, annonce l'Élysée » (décembre 2026)",
    "url": "https://lcp.fr/actualites/presidentielle-2027-les-dates-de-l-election-avancees-aux-11-et-25-avril-annonce-l-elysee"
   },
   {
    "short": "info.gouv.fr",
    "name": "Gouvernement (info.gouv.fr), « Présidentielle 2027 : les dates officielles » (décembre 2026)",
    "url": "https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles"
   },
   {
    "short": "Franceinfo",
    "name": "Franceinfo, direct sur les réactions au changement de dates de la présidentielle (décembre 2026)",
    "url": "https://www.franceinfo.fr/elections/direct-presidentielle-2027-les-dates-de-l-election-avancees-d-une-semaine-suivez-les-reactions-politiques_8341616.html"
   },
   {
    "short": "Outre-mer La 1ère",
    "name": "Outre-mer La 1ère, « Le premier tour de la présidentielle 2027 avancé aux 10 et 11 avril » (décembre 2026)",
    "url": "https://la1ere.franceinfo.fr/martinique/le-premier-tour-de-la-presidentielle-2027-avance-aux-10-et-11-avril-le-second-tour-aux-24-et-25-avril-annonce-l-elysee-1768442.html"
   },
   {
    "short": "Le JDD",
    "name": "Le JDD, « Présidentielle 2027 : Mélenchon et Tondelier vent debout contre les nouvelles dates » (décembre 2026)",
    "url": "https://www.lejdd.fr/politique/presidentielle-2027-melenchon-et-tondelier-vent-debout-contre-les-nouvelles-dates-192126"
   },
   {
    "short": "Yahoo Actualités",
    "name": "Yahoo Actualités, « Présidentielle 2027 : Comment les candidats réagissent-ils au changement de date ? » (décembre 2026)",
    "url": "https://fr.news.yahoo.com/sport/pr%C3%A9sidentielle-2027-candidats-r%C3%A9agissent-au-173507738.html"
   },
   {
    "short": "Blog Landot & associés",
    "name": "Blog du cabinet Landot, « Dates de la présidentielle : […] ce sera 11 ou 18 avril et rien d'autre » (9 décembre 2026)",
    "url": "https://blog.landot-avocats.net/2026/12/09/dates-de-la-presidentielle-le-gouvernement-rouvre-le-dossier-mais-ce-sera-11-ou-18-avril-et-rien-dautre-sauf-demission/"
   },
   {
    "short": "CNews",
    "name": "CNews, « Assemblée : le budget de l'État 2027 définitivement adopté » (18 décembre 2026)",
    "url": "https://www.cnews.fr/france/2026-12-18/assemblee-le-budget-de-letat-2027-definitivement-adopte-apres-celui-de-la"
   },
   {
    "short": "AFP (Bourse Direct)",
    "name": "Bourse Direct (AFP), « Le gouvernement abaisse sa prévision de croissance à 0,2 % en 2026 et 0,5 % en 2027 » (décembre 2026)",
    "url": "https://www.boursedirect.fr/fr/actualites/categorie/economie/le-gouvernement-abaisse-sa-prevision-de-croissance-a-0-2-en-2026-et-0-5-en-2027-lescure-afp-b514406918b31b9379ca7eadcf79fb329a8c21fb"
   }
  ]
 },
 {
  "id": "2026-12-25-ukraine-treve-de-noel-violations-prolongation",
  "date": "2026-12-25",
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
  "title": "Trêve de Noël en Ukraine : 346 violations selon Moscou, plus de 100 selon Kiev, mais les missiles se sont tus",
  "summary": "Le cessez-le-feu de 48 heures entre la Russie et l'Ukraine a commencé dans la nuit du 23 au 24 décembre. Chaque camp accuse l'autre de le violer près du front. Mais les frappes à longue distance ont cessé, reconnaît Volodymyr Zelensky, qui veut une trêve continue jusqu'en janvier [1][2].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Christmas_trees_in_Kyiv_2023_%2816%29.jpg/1280px-Christmas_trees_in_Kyiv_2023_%2816%29.jpg",
   "alt": "Le grand sapin de Noël de la place Sainte-Sophie, à Kiev",
   "caption": "Le grand sapin de Noël de la place Sainte-Sophie, à Kiev, en décembre 2023, déjà en pleine guerre",
   "credit": "Photo : Mairie de Kiev (КМДА), CC BY 4.0, via Wikimedia Commons"
  },
  "points": [
   "Le ministère russe de la Défense dit avoir compté 346 violations ukrainiennes, surtout dans le sud. L'armée ukrainienne en compte plus de 100 du côté russe [1].",
   "Vladimir Poutine parle d'incidents mineurs et estime que la trêve est globalement respectée [1].",
   "Volodymyr Zelensky confirme que Moscou a suspendu ses frappes lointaines. Il demande de ne pas s'arrêter entre les trois pauses prévues [2].",
   "Les dernières heures avant la trêve ont été meurtrières : au moins 23 morts dans tout le pays [3].",
   "Un drone a touché le siège du Comité international de la Croix-Rouge à Kiev mercredi. Un employé a été légèrement blessé. Le bâtiment était signalé et sa position connue, rappelle l'organisation [4].",
   "« Cela ne peut pas continuer », proteste le CICR, qui a perdu l'usage d'une partie de ses bureaux [4][5].",
   "Les États-Unis, qui ont négocié l'accord, surveillent le respect de la trêve [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : une trêve imparfaite vaut mieux que pas de trêve. Les tirs près du front continuent, mais les villes dorment, et c'est là que vivent la plupart des civils.",
   "Compter les violations est aussi une arme. Celui qui veut reprendre la guerre a besoin de montrer que l'autre a triché. Si Poutine minimise, c'est peut-être qu'il ne cherche pas la rupture tout de suite (lecture Geonomix).",
   "Le calendrier est serré. Deux autres pauses sont prévues : du 31 décembre au 2 janvier, puis du 6 au 8 janvier, pour le Noël orthodoxe [6]. Entre les deux, rien n'interdit les bombardements. C'est ce trou que Kiev veut boucher.",
   "L'entourage d'Emmanuel Macron espère aller au-delà du 8 janvier, vers un armistice et de vraies négociations [7]. Le chancelier allemand Friedrich Merz et d'autres dirigeants européens soutiennent aussi une prolongation [8]."
  ],
  "forMe": "Une trêve qui dure pèserait sur les prix que tu paies : le gaz et les céréales réagissent vite aux nouvelles d'Ukraine. À l'inverse, si les missiles repartent après le 25 au soir, l'espoir d'un accord en janvier s'éloignera.",
  "figures": [
   {
    "value": "346 contre 100",
    "label": "violations comptées par Moscou et par Kiev, plus de 100 pour ce dernier",
    "src": 1
   },
   {
    "value": "23 morts",
    "label": "au moins, dans les frappes juste avant la trêve",
    "src": 3
   },
   {
    "value": "3 pauses",
    "label": "de 48 heures prévues d'ici au 8 janvier",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "Vendredi 25 décembre au soir",
    "what": "Fin de la première trêve de 48 heures [1]."
   },
   {
    "when": "31 décembre",
    "what": "Début de la deuxième trêve, jusqu'au 2 janvier [6]."
   }
  ],
  "sources": [
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Ukraine and Russia accuse each other of violating Christmas ceasefire » (24 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/24/russia-ukraine-begin-christmas-ceasefire-after-a-day-of-deadly-strikes"
   },
   {
    "short": "NPR",
    "name": "NPR, « Russia and Ukraine accuse each other of violating Christmas ceasefire » (24 décembre 2026)",
    "url": "https://www.npr.org/2026/12/24/nx-s1-6091208/russia-and-ukraine-accuse-each-other-of-violating-christmas-ceasefire"
   },
   {
    "short": "AP (ABC7)",
    "name": "ABC7 (AP), « Ukraine, Russia both allege Christmas ceasefire violations as truce begins » (24 décembre 2026)",
    "url": "https://abc7.com/story/ukraine-russia-both-allege-christmas-ceasefire-violations-truce-begins/20193196/"
   },
   {
    "short": "Free Malaysia Today",
    "name": "Free Malaysia Today, « ICRC 'strongly condemns' drone strike on Kyiv HQ » (24 décembre 2026)",
    "url": "https://www.freemalaysiatoday.com/category/world/2026/12/24/icrc-strongly-condemns-drone-strike-on-kyiv-hq"
   },
   {
    "short": "Kyiv Post",
    "name": "Kyiv Post, « 'This Cannot Continue': ICRC Condemns Drone Strike on Kyiv Headquarters » (décembre 2026)",
    "url": "https://www.kyivpost.com/post/93793"
   },
   {
    "short": "Yahoo Actualités",
    "name": "Yahoo Actualités, « En Ukraine, Moscou prêt à deux courtes trêves et un échange important de prisonniers » (décembre 2026)",
    "url": "https://fr.news.yahoo.com/sport/ukraine-moscou-pr%C3%AAt-%C3%A0-deux-204207780.html"
   },
   {
    "short": "La Libre",
    "name": "La Libre, « La trêve entre l'Ukraine et la Russie a débuté » (23 décembre 2026)",
    "url": "https://lalibre.be/international/europe/guerre-ukraine-russie/2026/12/23/zelensky-promet-de-repondre-a-toute-violation-de-la-treve-de-noel-par-la-russie-YCIZYRKLOBFUJBRKGNORISMTDY"
   },
   {
    "short": "Deutschland Kompakt",
    "name": "Deutschland Kompakt, « Nachrichten vom 24. Dezember 2026 » (24 décembre 2026)",
    "url": "https://blog.muenzkauf.de/Deutschland-Kompakt-Nachrichten-vom-24-Dezember-2026-24122026"
   }
  ]
 },
 {
  "id": "2026-12-25-pays-bas-justice-interdit-lunettes-meta",
  "date": "2026-12-25",
  "region": "Europe",
  "theme": "eco",
  "zones": [
   "Europe",
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Amsterdam, Pays-Bas",
    "label": "Pays-Bas",
    "coords": [
     4.9041,
     52.3676
    ]
   }
  ],
  "title": "Lunettes à caméra : la justice néerlandaise interdit à Meta de les vendre, une première dans un pays",
  "summary": "Le tribunal d'Amsterdam a ordonné jeudi 24 décembre à Meta d'arrêter tout de suite la vente de ses lunettes à caméra aux Pays-Bas. Selon les juges, elles servent aussi à filmer des gens qui ne le savent pas. Meta va faire appel, et son action a quand même monté [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Camera_of_Meta_Glasses.jpg/1280px-Camera_of_Meta_Glasses.jpg",
   "alt": "Gros plan sur la caméra d'une paire de lunettes Meta",
   "caption": "La caméra logée dans la monture des lunettes Meta, dans un magasin de Nagoya, au Japon, le 8 octobre 2026",
   "credit": "Photo : Kyu3a, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "points": [
   "L'interdiction vise les modèles Ray-Ban, Oakley et Meta cités dans le dossier, y compris quand ils sont vendus par d'autres magasins [2].",
   "Meta n'a plus le droit d'utiliser les images d'habitants des Pays-Bas pour entraîner ses intelligences artificielles [1].",
   "À partir du 18 janvier 2027, chaque jour de retard coûterait 100 000 euros, avec un plafond annoncé à 10 millions [4][5].",
   "L'affaire a été lancée par deux fondations, Offlimits et The Firewall [2].",
   "Les demandes contre EssilorLuxottica, le groupe franco-italien qui fabrique les lunettes avec Meta, ont été rejetées [4].",
   "Meta juge que la décision repose sur « une mauvaise compréhension » de ses produits et de ses protections [1].",
   "Ceux qui possèdent déjà ces lunettes peuvent les garder et s'en servir [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : ce n'est pas l'objet qui est jugé, c'est le regard des autres. Celui qui porte les lunettes a accepté les règles. Celui qui passe devant n'a rien signé.",
   "Le tribunal estime que le risque est « à grande échelle et structurel » [2]. Une petite lumière s'allume quand on filme. En août, Meta a modifié l'appareil pour que cacher la lumière coupe la caméra [6]. Les juges n'ont pas trouvé cela suffisant.",
   "L'enjeu dépasse les Pays-Bas. Les règles européennes sur les données sont les mêmes partout. Une fondation allemande, belge ou française peut reprendre le même raisonnement devant son propre juge (lecture Geonomix). Déjà en octobre, l'opticien néerlandais Hans Anders avait retiré ces lunettes de ses rayons [6].",
   "Pour EssilorLuxottica, c'est une alerte. La banque Barclays estime que le groupe tient 60 % du marché des lunettes connectées [6]. Il échappe à la condamnation, mais il fabrique un produit qu'un pays vient d'interdire."
  ],
  "forMe": "En France, ces lunettes restent en vente. Si quelqu'un te filme avec, tu peux demander l'effacement des images, comme pour un téléphone. Si tu en portes, préviens les gens autour de toi : la loi protège leur image, même dans la rue.",
  "figures": [
   {
    "value": "100 000 €",
    "label": "par jour de retard à partir du 18 janvier",
    "src": 4
   },
   {
    "value": "60 %",
    "label": "du marché des lunettes connectées pour EssilorLuxottica, selon Barclays",
    "src": 6
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "18 janvier 2027",
    "what": "Début des amendes si Meta vend encore ses lunettes aux Pays-Bas [4]."
   }
  ],
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Meta",
     "ticker": "META",
     "why": "L'action a atteint son plus haut depuis deux mois pendant la séance de jeudi, malgré le jugement [3]."
    },
    {
     "name": "EssilorLuxottica",
     "ticker": "EL",
     "why": "Le partenaire industriel de Meta a été mis hors de cause par le tribunal [4]."
    }
   ]
  },
  "sources": [
   {
    "short": "AP (ABC News)",
    "name": "ABC News (AP), « Dutch court bans sales of Meta glasses in the Netherlands, citing privacy concerns » (24 décembre 2026)",
    "url": "https://abcnews.com/International/wireStory/dutch-court-bans-sales-meta-glasses-netherlands-citing-139164747"
   },
   {
    "short": "The Next Web",
    "name": "The Next Web, « Dutch court bans Meta from selling its smart glasses over privacy » (décembre 2026)",
    "url": "https://thenextweb.com/news/dutch-court-bans-meta-smart-glasses-sales-netherlands"
   },
   {
    "short": "Benzinga",
    "name": "Benzinga, « Meta Stock Continues to Climb Despite Dutch Smart Glasses Ruling » (décembre 2026)",
    "url": "https://www.benzinga.com/trading-ideas/movers/26/12/64436877/meta-stock-continues-to-climb-despite-dutch-smart-glasses-ruling"
   },
   {
    "short": "Next Reality",
    "name": "Next Reality, « Meta Smart Glasses Ban Explained: Dutch Court's Ruling » (décembre 2026)",
    "url": "https://virtual.reality.news/news/meta-smart-glasses-ban-explained-dutch-courts-ruling/"
   },
   {
    "short": "PetaPixel",
    "name": "PetaPixel, « Dutch Court Orders Meta to Halt Smart Glasses Sales Over Privacy Fears » (24 décembre 2026)",
    "url": "https://petapixel.com/2026/12/24/dutch-court-orders-meta-to-halt-smart-glasses-sales-over-privacy-fears/"
   },
   {
    "short": "Shattered",
    "name": "Shattered, « Smart Glasses Privacy Pushback Grows, Shipments Up 212% » (29 novembre 2026)",
    "url": "https://shattered.io/smart-glasses-privacy-pushback-worldwide-shipments-212-percent-nov-29/"
   }
  ]
 },
 {
  "id": "2026-12-25-kinshasa-inondations-115-morts",
  "date": "2026-12-25",
  "region": "Afrique",
  "theme": "mix",
  "zones": [
   "Afrique"
  ],
  "geo": [
   {
    "name": "Kinshasa, République démocratique du Congo",
    "label": "RD Congo",
    "coords": [
     15.3136,
     -4.3317
    ]
   }
  ],
  "title": "Kinshasa sous l'eau : au moins 115 morts en quelques jours dans une ville bâtie trop vite",
  "summary": "Des pluies diluviennes ont tué au moins 115 personnes cette semaine à Kinshasa, la capitale de la République démocratique du Congo. Douze autres sont portées disparues. La nuit du 23 au 24 décembre a été la pire : 81 morts à elle seule, selon les autorités provinciales [1][2][3].",
  "points": [
   "Le bilan vient d'un rapport des services de santé de la province, consulté par l'agence Reuters et par AP [1][2].",
   "Le gouverneur Daniel Bumba cite des murs qui s'effondrent, des glissements de terrain et des rivières sorties de leur lit. Certaines victimes ont été noyées, d'autres électrocutées [1][2].",
   "Au moins 5 600 foyers sont touchés, surtout le long des rivières N'djili, Funa et Lukunga [2][4].",
   "Un premier relevé, le 22 décembre, comptait déjà 3 867 maisons inondées et 1 046 détruites, dans 21 communes [5].",
   "Au moins dix établissements de santé sont abîmés, ainsi que des puits et des latrines [1].",
   "Le rapport demande d'agir vite pour éviter une épidémie de choléra [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : la pluie tue surtout là où la ville a poussé sans égouts. Le même scénario s'était produit en décembre 2022, avec au moins 120 morts à Kinshasa [6].",
   "Des familles s'installent au bord des rivières et sur les pentes parce que c'est là que le terrain est abordable. Quand l'eau monte, il n'y a ni canal pour l'évacuer, ni arbre pour tenir la terre. Le drainage est jugé insuffisant depuis des années [2].",
   "L'eau sale est la deuxième vague. Quand les puits et les latrines débordent ensemble, le choléra peut suivre en quelques jours. Or les centres de santé sont eux-mêmes sous l'eau (lecture Geonomix).",
   "Tout cela tombe sur un État déjà débordé. À l'est du pays, il se bat contre des groupes armés et contre une épidémie d'Ebola qui avait fait 6 800 morts au dernier décompte que nous avons publié [7]. Chaque crise prend l'argent et les médecins de l'autre (lecture Geonomix)."
  ],
  "forMe": "La RD Congo fournit une grande partie du cobalt des batteries de nos téléphones et voitures. Les mines sont loin de Kinshasa et ne sont pas touchées. Mais un pays riche en métaux dont la capitale n'a pas d'égouts, cela dit où va, ou ne va pas, l'argent des mines.",
  "figures": [
   {
    "value": "115 morts",
    "label": "au moins à Kinshasa, et 12 disparus",
    "src": 1
   },
   {
    "value": "81 morts",
    "label": "dans la seule nuit du 23 au 24 décembre",
    "src": 3
   },
   {
    "value": "5 600 foyers",
    "label": "touchés par les inondations",
    "src": 2
   }
  ],
  "dossiers": [],
  "culture": [],
  "sources": [
   {
    "short": "Reuters (US News)",
    "name": "US News (Reuters), « Floods Kill 115 in Congo's Capital This Week, Health Ministry Report Shows » (24 décembre 2026)",
    "url": "https://www.usnews.com/news/world/articles/2026-12-24/floods-kill-115-in-congos-capital-this-week-health-ministry-report-shows"
   },
   {
    "short": "AP (US News)",
    "name": "US News (AP), « At Least 115 People Killed in Congo During Days of Flooding in the Capital Kinshasa » (24 décembre 2026)",
    "url": "https://www.usnews.com/news/world/articles/2026-12-24/at-least-115-people-killed-in-congo-during-days-of-flooding-in-the-capital-kinshasa"
   },
   {
    "short": "Mbote",
    "name": "Mbote, « Inondations à Kinshasa : le bilan s'alourdit à 115 morts et 12 disparus » (décembre 2026)",
    "url": "https://mbote.cd/buzz/inondations-a-kinshasa-le-bilan-salourdit-a-115-morts-et-12-disparus/210988/"
   },
   {
    "short": "Quartz",
    "name": "Quartz, « Les inondations à Kinshasa ont tué au moins 115 personnes, 12 portées disparues » (24 décembre 2026)",
    "url": "https://fr.qz.com/flooding-congo-kinshasa-115-killed-12-missing-122426"
   },
   {
    "short": "ONU (ReliefWeb)",
    "name": "ReliefWeb (ONU), « Les inondations dans la ville de Kinshasa en République démocratique du Congo » (22 décembre 2026)",
    "url": "https://reliefweb.int/report/democratic-republic-congo/cod-inondation-12-2026-les-inondations-dans-la-ville-de-kinshasa-en-republique-democratique-du-congo-2026-12-22"
   },
   {
    "short": "Inquirer",
    "name": "Inquirer, « Floods kill at least 120 in Congolese capital » (décembre 2022)",
    "url": "https://newsinfo.inquirer.net/1705005/floods-kill-at-least-120-in-congolese-capital"
   },
   {
    "short": "AP (Washington Times)",
    "name": "The Washington Times (AP), « WHO chief tells AP violence means Congo's Ebola outbreak could last at least until vaccine is ready » (21 décembre 2026)",
    "url": "https://www.washingtontimes.com/news/2026/dec/21/who-chief-tells-ap-violence-means-ebola-outbreak-congo-could-last/"
   }
  ]
 },
 {
  "id": "2026-12-25-bangladesh-20-chasseurs-chinois-j10",
  "date": "2026-12-25",
  "region": "Asie",
  "theme": "mix",
  "zones": [
   "Asie"
  ],
  "geo": [
   {
    "name": "Dacca, Bangladesh",
    "label": "Bangladesh",
    "coords": [
     90.4125,
     23.8103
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
  "title": "Le Bangladesh achète 20 avions de chasse chinois pour 2,3 milliards de dollars, l'Inde se crispe",
  "summary": "L'armée de l'air du Bangladesh a signé jeudi 24 décembre à Dacca l'achat de 20 chasseurs chinois J-10CE. L'ensemble est estimé à environ 2,3 milliards de dollars, avec la formation et l'entretien. C'est le même avion que celui du Pakistan, le grand rival de l'Inde [1][2][3].",
  "points": [
   "Le contrat est signé d'État à État, avec le groupe public chinois CATIC. Son président, Zhong Sijun, a fait le déplacement [1].",
   "Le chef de l'armée de l'air, Hasan Mahmud Khan, y voit « un pas décisif » vers la modernisation de ses forces [1].",
   "Les paiements pourraient s'étaler jusqu'à l'exercice 2035-2036 [2].",
   "Le Premier ministre Tarique Rahman avait relancé le dossier en juin, lors d'une visite à Pékin où il a rencontré Xi Jinping [4].",
   "Des experts indiens craignent des liens plus étroits entre Pékin, Islamabad et Dacca. Ils s'attendent à plus de surveillance sur la frontière est de l'Inde [5].",
   "D'autres relativisent : vingt appareils ne changent pas le rapport de force avec une armée bien plus grande [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : un avion de chasse, c'est un mariage de trente ans. Pièces, missiles, logiciels, instructeurs : pendant tout ce temps, le Bangladesh aura besoin de la Chine (lecture Geonomix).",
   "Le J-10 a gagné sa réputation en mai 2025, pendant le bref affrontement entre l'Inde et le Pakistan [6]. Depuis, Pékin s'en sert comme vitrine face aux avions français et américains (lecture Geonomix).",
   "Le pari est délicat, car le Bangladesh vit de ses ventes de vêtements à l'Occident. Un accord commercial signé en février avec Washington contient des clauses qui limitent ses achats d'armes à des pays comme la Chine, selon plusieurs analyses. Il ne les interdit pas clairement [7].",
   "Le moment est explosif. L'ancienne Première ministre Sheikh Hasina, condamnée à mort par contumace et réfugiée en Inde, promet de rentrer ce week-end. Un responsable de son parti parle maintenant d'un vol le 27 décembre [8]. Dacca et New Delhi n'avaient pas besoin d'un sujet de dispute de plus."
  ],
  "forMe": "Regarde l'étiquette de tes T-shirts : beaucoup viennent du Bangladesh. Si Washington décidait de punir cet achat par des droits de douane, les usines de Dacca perdraient des commandes. Pour l'Europe, l'effet serait d'abord indirect.",
  "figures": [
   {
    "value": "20 avions",
    "label": "J-10CE commandés à la Chine",
    "src": 1
   },
   {
    "value": "2,3 Md$",
    "label": "le coût estimé, formation et entretien compris",
    "src": 2
   },
   {
    "value": "2035-2036",
    "label": "la fin possible des paiements",
    "src": 2
   }
  ],
  "dossiers": [
   "droits-de-douane"
  ],
  "culture": [],
  "next": [
   {
    "when": "27 ou 28 décembre",
    "what": "Retour annoncé de Sheikh Hasina, par avion ou par la route [8]."
   }
  ],
  "sources": [
   {
    "short": "The Daily Star",
    "name": "The Daily Star (Bangladesh), « Bangladesh signs deal with China to buy 20 J-10CE fighter jets » (décembre 2026)",
    "url": "https://www.thedailystar.net/news/news/bangladesh-signs-deal-china-buy-20-j-10ce-fighter-jets-4368501"
   },
   {
    "short": "The Pioneer",
    "name": "The Pioneer, « Bangladesh signs $2.3 billion deal with China to buy 20 J-10CE fighter jets » (décembre 2026)",
    "url": "https://dailypioneer.com/world/bangladesh-signs-23-billion-deal-with-china-to-buy-20-j-10ce-fighter-jets"
   },
   {
    "short": "The Print",
    "name": "The Print, « After Pakistan, Bangladesh Air Force to fly China's J-10CE as it signs $2.3-bn deal for 20 jets » (décembre 2026)",
    "url": "https://theprint.in/defence/after-pakistan-bangladesh-air-force-to-fly-chinas-j-10ce-as-it-signs-2-3-bn-deal-for-20-jets/3135322/"
   },
   {
    "short": "Dhaka Stream",
    "name": "Dhaka Stream, « PM's China visit gives fresh momentum to fighter jet talks » (juin 2026)",
    "url": "https://www.dhakastream.net/economy/pms-china-visit-gives-fresh-momentum-fighter-jet-talks-196262"
   },
   {
    "short": "Deccan Herald",
    "name": "Deccan Herald, « As Hasina eyes Dec 27 return, Bangladesh's fighter jet deal with China puts India on edge » (décembre 2026)",
    "url": "https://www.deccanherald.com/world/asia/as-hasina-eyes-dec-27-return-bangladeshs-fighter-jet-deal-with-china-puts-india-on-edge-4267061"
   },
   {
    "short": "Defense News",
    "name": "Defense News, « Bangladesh air force gets nod to spend billions on multirole fighters » (7 octobre 2025)",
    "url": "https://www.defensenews.com/global/asia-pacific/2025/10/07/bangladesh-air-force-gets-nod-to-spend-billions-on-multirole-fighters/"
   },
   {
    "short": "The Hawk",
    "name": "The Hawk, « Dhaka's China pact will test resilience of its US treaty, reshape South Asia's strategic balance » (juin 2026)",
    "url": "https://www.thehawk.in/news/world/dhakas-china-pact-will-test-resilience-of-its-us-treaty-reshape-south-asias-strategic-balance"
   },
   {
    "short": "India TV",
    "name": "India TV (PTI), « Sheikh Hasina may return to Bangladesh on December 27 via flight; land route is Plan B » (25 décembre 2026)",
    "url": "https://www.indiatvnews.com/news/world/sheikh-hasina-may-return-to-bangladesh-on-december-27-flight-route-likely-land-route-is-plan-b-2026-12-25-1062793"
   }
  ]
 },
 {
  "id": "2026-12-25-nigeria-atiku-candidature-cour-appel",
  "date": "2026-12-25",
  "region": "Afrique",
  "theme": "geo",
  "zones": [
   "Afrique"
  ],
  "geo": [
   {
    "name": "Abuja, Nigeria",
    "label": "Nigeria",
    "coords": [
     7.3986,
     9.0765
    ]
   }
  ],
  "title": "Nigeria : à trois semaines de la présidentielle, le principal opposant ne sait plus s'il est candidat",
  "summary": "La cour d'appel d'Abuja a confirmé mercredi 23 décembre un jugement qui annule la direction du parti ADC et le processus qui a désigné Atiku Abubakar comme candidat. Son parti jure qu'il reste en course. Le vote a lieu le 16 janvier, dans le pays le plus peuplé d'Afrique [1][2][3].",
  "points": [
   "Les trois juges ont été unanimes. Ils confirment une décision du 5 novembre de la Haute Cour fédérale [2].",
   "Le parti ADC lit la décision autrement : la cour aurait refusé d'annuler explicitement la candidature de qui que ce soit [3].",
   "Le nom d'Atiku Abubakar figure toujours sur le site de la commission électorale, en attendant une décision définitive [4].",
   "L'ADC va saisir la Cour suprême [3]. Une autre plainte sur le même dossier doit être examinée le 29 janvier, soit après le vote [5].",
   "Une coalition d'opposition menace d'organiser des manifestations dans tout le pays et des actions de désobéissance civile non violente [6].",
   "Le parti du président Bola Tinubu, l'APC, se dit prêt à affronter tous ses rivaux, dont Peter Obi, le 16 janvier [7]."
  ],
  "why": [
   "Ce qu'il faut retenir : au Nigeria, l'élection se joue aussi devant les juges. Un candidat peut faire campagne, imprimer ses affiches, puis perdre son nom sur le bulletin à cause d'une querelle interne au parti.",
   "L'enjeu est concret pour le président sortant. Bloomberg Economics a imaginé trois scénarios. Dans l'un d'eux, Atiku Abubakar l'emporte, s'il reste sur le bulletin et si la participation augmente [7]. Sans lui, l'opposition perd son poids lourd ou se regroupe derrière Peter Obi (lecture Geonomix).",
   "Le débat de fond porte sur le coût de la vie. Atiku Abubakar promet de remettre une aide publique sur l'essence pour faire baisser les prix [8]. Le camp de Bola Tinubu répond que ni lui ni Peter Obi n'ont de chemin vers la victoire [7].",
   "Le pire scénario serait un vote contesté des deux côtés : des électeurs qui choisissent un candidat annulé ensuite, ou un président élu contre un adversaire écarté. Dans les deux cas, la rue peut s'en mêler (lecture Geonomix)."
  ],
  "forMe": "Le Nigeria exporte du pétrole et du gaz, notamment vers l'Europe, qui en a besoin cet hiver. Une crise politique longue pourrait gêner ces livraisons. Si tu as de la famille là-bas, évite les rassemblements autour du 16 janvier.",
  "figures": [
   {
    "value": "16 janvier",
    "label": "l'élection présidentielle et les législatives",
    "src": 7
   },
   {
    "value": "3 contre 0",
    "label": "le vote des juges de la cour d'appel",
    "src": 2
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "16 janvier 2027",
    "what": "Élection présidentielle et législatives au Nigeria [7]."
   },
   {
    "when": "29 janvier 2027",
    "what": "Une autre plainte sur la direction de l'ADC revient devant la justice [5]."
   }
  ],
  "sources": [
   {
    "short": "Nigeria Info FM",
    "name": "Nigeria Info FM, « Appeal Court Upholds Decision Nullifying Atiku's ADC Presidential Ticket » (décembre 2026)",
    "url": "https://www.nigeriainfo.fm/news/2027-elections/appeal-court-upholds-decision-nullifying-atikus-adc-presidential-ticket/"
   },
   {
    "short": "First Daily",
    "name": "First Daily News, « Appeal Court Upholds Ruling Nullifying Atiku's ADC Candidacy » (décembre 2026)",
    "url": "https://firstdaily.ng/appeal-court-upholds-ruling-nullifying-atikus-adc-candidacy/"
   },
   {
    "short": "P.M. News",
    "name": "P.M. News, « 2027: ADC insists Atiku still in presidential race despite appeal court judgment » (24 décembre 2026)",
    "url": "https://pmnewsnigeria.com/2026/12/24/2027-adc-insists-atiku-still-in-presidential-race-despite-appeal-court-judgment/"
   },
   {
    "short": "News Ghana",
    "name": "News Ghana, « Appeal court backs ruling that voids Atiku's ADC ticket » (décembre 2026)",
    "url": "https://newsghana.com.gh/atiku-adc-nomination-appeal-court/"
   },
   {
    "short": "Africa Briefing",
    "name": "Africa Briefing, « Nigeria's 2027 election caught in court » (décembre 2026)",
    "url": "https://africabriefing.com/nigerias-2027-election-caught-in-court/"
   },
   {
    "short": "Opinion Nigeria",
    "name": "Opinion Nigeria, « Atiku: Opposition coalition vows nationwide protests, civil disobedience » (décembre 2026)",
    "url": "https://www.opinionnigeria.com/atiku-opposition-coalition-vows-nationwide-protests-civil-disobedience-over-2027-election-concerns/"
   },
   {
    "short": "allAfrica",
    "name": "allAfrica, « APC Campaign Faults Bloomberg Report, Says Atiku, Obi Have No Path to Victory » (21 décembre 2026)",
    "url": "https://allafrica.com/stories/202612210265.html"
   },
   {
    "short": "Vanguard",
    "name": "Vanguard, « 2027 Election: Atiku will defeat Tinubu outright — Kenneth Okonkwo » (décembre 2026)",
    "url": "https://www.vanguardngr.com/2026/12/2027-election-atiku-will-defeat-tinubu-outright-kenneth-okonkwo/"
   }
  ]
 },
 {
  "id": "2026-12-25-syrie-damas-taxi-piege-mezzeh",
  "date": "2026-12-25",
  "region": "Moyen-Orient",
  "theme": "geo",
  "zones": [
   "Moyen-Orient"
  ],
  "geo": [
   {
    "name": "Damas, Syrie",
    "label": "Syrie",
    "coords": [
     36.2765,
     33.5138
    ]
   }
  ],
  "title": "Damas : un taxi explose dans le quartier des ambassades, trois morts deux ans après la chute d'Assad",
  "summary": "Un taxi a explosé jeudi 24 décembre dans le quartier de Mezzeh, à Damas, tout près d'un point de contrôle de la police. Trois personnes sont mortes, dont une femme, et sept sont blessées, selon le ministère de la Santé. Personne n'a revendiqué l'attaque [1][2][3].",
  "points": [
   "L'explosion a eu lieu place al-Houda, dans un quartier qui abrite des ambassades et des bureaux de l'ONU [1][4].",
   "Une source de sécurité a dit à l'AFP qu'une bombe était cachée dans le coffre du taxi. Le ministère de l'Intérieur ne l'a pas confirmé et a ouvert une enquête [2][3].",
   "L'un des blessés est dans un état critique [1].",
   "L'Arabie saoudite, la Jordanie et l'Égypte ont condamné l'attaque [1].",
   "C'est la dernière d'une longue série. En juillet, une bombe dans un café de Damas avait tué dix personnes [3].",
   "Le même mois, des explosions pendant la visite d'Emmanuel Macron avaient fait un mort et des dizaines de blessés. Les autorités avaient accusé une cellule liée au groupe État islamique [3].",
   "En novembre, une voiture piégée a tué deux personnes, dont un enfant, à Jaramana, en banlieue [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : le nouveau pouvoir syrien a gagné la guerre, pas encore la sécurité. Des bombes qui reviennent régulièrement dans la capitale suffisent à faire hésiter ceux qui voudraient revenir ou investir.",
   "Le lieu n'est pas choisi au hasard. Mezzeh est l'adresse des diplomates et de l'ONU. Frapper là, c'est parler aux étrangers : vous n'êtes pas à l'abri ici (lecture Geonomix).",
   "La Syrie cherche justement à attirer ces étrangers. Depuis la chute de Bachar al-Assad en décembre 2024, elle doit reconstruire ses villes, son réseau électrique et ses routes. Assureurs et banques regardent chaque attentat avant de s'engager (lecture Geonomix).",
   "L'attaque tombe aussi pendant une discussion délicate. Donald Trump pousse Israël à réduire ses opérations en Syrie et à chercher un accord de sécurité avec Damas. Aucun calendrier n'est fixé [5]. Un pouvoir qui paraît fragile négocie moins bien (lecture Geonomix)."
  ],
  "forMe": "Des Syriens installés en France et en Allemagne se demandent s'ils peuvent rentrer. Chaque attentat repousse ces retours. Pour les voyageurs, la règle ne change pas : consulte les conseils du ministère des Affaires étrangères avant tout projet dans la région.",
  "figures": [
   {
    "value": "3 morts",
    "label": "et sept blessés dans l'explosion du taxi",
    "src": 1
   },
   {
    "value": "10 morts",
    "label": "dans l'attentat d'un café de Damas en juillet",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "sources": [
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Three killed, seven injured in car explosion in Syria's Damascus » (24 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/24/several-injured-in-car-explosion-in-the-syrias-damascus"
   },
   {
    "short": "Euronews",
    "name": "Euronews, « Three dead, seven injured in Damascus taxi explosion » (24 décembre 2026)",
    "url": "https://www.euronews.com/2026/12/24/three-dead-seven-injured-in-damascus-taxi-explosion"
   },
   {
    "short": "The New Arab",
    "name": "The New Arab, « Three killed after car explodes in Syrian capital Damascus » (décembre 2026)",
    "url": "https://www.newarab.com/news/three-killed-after-car-explodes-syrian-capital-damascus"
   },
   {
    "short": "Rudaw",
    "name": "Rudaw, « Three killed, seven injured in taxi explosion in Damascus: Health ministry » (décembre 2026)",
    "url": "https://www.rudaw.net/english/categories/syria/1080761/three-killed-seven-injured-in-taxi-explosion-in-damascus-health-ministry"
   },
   {
    "short": "Al-Monitor",
    "name": "Al-Monitor, « Trump-Eisenkot trade-off: Israel to give ground in Syria, win opening for new Gaza op » (décembre 2026)",
    "url": "https://www.al-monitor.com/originals/2026/12/trump-eisenkot-trade-israel-give-ground-syria-win-opening-new-gaza-op"
   }
  ]
 },
 {
  "id": "2026-12-25-colombie-salaire-minimum-hausse-10-accord",
  "date": "2026-12-25",
  "region": "Amériques",
  "theme": "eco",
  "zones": [
   "Amérique latine"
  ],
  "geo": [
   {
    "name": "Bogota, Colombie",
    "label": "Colombie",
    "coords": [
     -74.0721,
     4.711
    ]
   }
  ],
  "title": "Colombie : le salaire minimum grimpe de 10,1 %, et pour une fois patrons et syndicats sont d'accord",
  "summary": "Le gouvernement d'Abelardo de la Espriella a signé le 23 décembre le décret qui fixe le salaire minimum 2027 : 1 927 746 pesos par mois, soit 10,1 % de plus. C'est la première fois depuis trois ans que le montant vient d'un accord entre l'État, les entreprises et les syndicats [1][2].",
  "points": [
   "Le salaire passe de 1 750 905 à 1 927 746 pesos au 1er janvier [1].",
   "L'aide au transport monte encore plus vite, de 18,1 %, à 294 254 pesos. Avec elle, un salarié au minimum touchera 2 222 000 pesos par mois [3].",
   "L'accord a été trouvé le 15 décembre. Le décret, qui porte le numéro 1985, l'a rendu officiel huit jours plus tard [4][5].",
   "Pour 2024, 2025 et 2026, faute d'entente, le gouvernement avait décidé seul [6].",
   "La dernière hausse, d'environ 23 %, avait fini devant les juges : le Conseil d'État l'avait suspendue provisoirement en février [7]."
  ],
  "why": [
   "Ce qu'il faut retenir : le chiffre compte moins que la méthode. Une hausse négociée est plus solide, parce que personne n'a envie de l'attaquer en justice le lendemain.",
   "Le souvenir de l'an dernier est encore frais. Le gouvernement précédent avait imposé une hausse d'environ 23 %, contestée jusqu'au Conseil d'État [7]. Pour une petite entreprise, ne pas savoir quel salaire payer en janvier, c'est le pire des casse-têtes.",
   "Une hausse de 10 % n'est pas neutre pour autant. Si les prix montent moins vite, le salarié gagne vraiment du pouvoir d'achat. Mais un petit patron qui ne peut pas suivre embauche au noir ou n'embauche plus, un problème ancien en Colombie (lecture Geonomix).",
   "Pour Abelardo de la Espriella, c'est aussi un calcul politique. Dans la nuit du 20 au 21 décembre, le Congrès a voté des hausses d'impôts et une coupe de 20 % des dépenses de personnel de l'État en 2028 [8]. Un salaire minimum relevé avec l'accord des syndicats adoucit la potion (lecture Geonomix)."
  ],
  "forMe": "Compare avec la France : le Smic y est relevé selon une formule automatique, liée aux prix et aux salaires. En Colombie, on négocie chaque année autour d'une table. Si tu achètes des fleurs, du café ou des bananes de Colombie, le coût du travail entre dans leur prix.",
  "figures": [
   {
    "value": "+10,1 %",
    "label": "le salaire minimum colombien au 1er janvier 2027",
    "src": 1
   },
   {
    "value": "+18,1 %",
    "label": "l'aide mensuelle au transport",
    "src": 3
   },
   {
    "value": "3 ans",
    "label": "sans accord entre patrons et syndicats, avant celui-ci",
    "src": 6
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "1er janvier 2027",
    "what": "Le nouveau salaire minimum entre en vigueur [1]."
   }
  ],
  "sources": [
   {
    "short": "Présidence de Colombie",
    "name": "Présidence de la Colombie, décret n° 1985 du 23 décembre 2026 (salaire minimum 2027) (.gov.co)",
    "url": "https://dapre.presidencia.gov.co/normativa/normativa/DECRETO%20No.%201985%20DEL%2023%20DE%20DICIEMBRE%20DE%202026.pdf"
   },
   {
    "short": "El Tiempo",
    "name": "El Tiempo, « Gobierno de De La Espriella expidió decreto que oficializa aumento del salario mínimo para 2027 » (décembre 2026)",
    "url": "https://www.eltiempo.com/economia/sectores/gobierno-de-de-la-espriella-expidio-decreto-que-oficializa-aumento-del-salario-minimo-para-2027-en-colombia-asi-quedo-y-fecha-desde-la-que-aplicara-3611671"
   },
   {
    "short": "ABC Economía",
    "name": "ABC Economía, « Salario mínimo 2027 queda en $2.222.000 » (24 décembre 2026)",
    "url": "https://abceconomia.co/2026/12/24/salario-minimo-2027-colombia-decretos/"
   },
   {
    "short": "Bloomberg Línea",
    "name": "Bloomberg Línea, « Salario mínimo en Colombia subirá 10,1% en 2027 » (décembre 2026)",
    "url": "https://www.bloomberglinea.com/latinoamerica/colombia/salario-minimo-en-colombia-subira-101-en-2027-de-la-espriella-anuncia-acuerdo-con-empresarios-y-trabajadores/"
   },
   {
    "short": "CW+",
    "name": "CW+, « Salario mínimo 2027: el decreto ya es oficial y sube 10,10 % » (24 décembre 2026)",
    "url": "https://cwmas.com.co/poder/2026/12/24/salario-minimo-2027-decreto/"
   },
   {
    "short": "Actualícese",
    "name": "Actualícese, « Gobierno, empresarios y sindicatos acuerdan alza del 10,1 % en el salario mínimo para 2027 » (décembre 2026)",
    "url": "https://actualicese.com/gobierno-empresarios-y-sindicatos-acuerdan-alza-del-101-en-el-salario-minimo-para-2027/"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Consejo de Estado de Colombia suspende provisionalmente decreto de aumento de 23% del salario mínimo » (13 février 2026)",
    "url": "https://www.bloomberg.com/news/articles/2026-02-13/tribunal-colombia-suspende-decreto-aumento-de-23-salario-minimo"
   },
   {
    "short": "Infobae",
    "name": "Infobae, « Congreso aprobó la Ley de Rescate Económico: qué quedó aprobado, qué cambió y qué medidas se eliminaron » (21 décembre 2026)",
    "url": "https://www.infobae.com/colombia/2026/12/21/congreso-aprobo-la-ley-de-rescate-economico-que-quedo-aprobado-que-cambio-y-que-medidas-se-eliminaron/"
   }
  ]
 },
 {
  "id": "2026-12-25-nouvelle-zelande-sans-gouvernement-a-noel",
  "date": "2026-12-25",
  "region": "Asie",
  "theme": "geo",
  "zones": [
   "Océanie"
  ],
  "geo": [
   {
    "name": "Wellington, Nouvelle-Zélande",
    "label": "Nouvelle-Zélande",
    "coords": [
     174.7762,
     -41.2865
    ]
   }
  ],
  "title": "Nouvelle-Zélande : sept semaines après le vote, toujours pas de gouvernement, et tout tient à un siège",
  "summary": "Le Premier ministre sortant Christopher Luxon l'a reconnu jeudi 24 décembre : il n'y aura pas d'accord de coalition avant Noël. Les élections du 7 novembre l'ont laissé à un siège de la majorité. Il dépend d'un petit parti qui refuse de voir Winston Peters aux Affaires étrangères [1][2][3].",
  "points": [
   "Le résultat final donne 65 sièges sur 130 à l'ancienne coalition : 40 pour National, 13 pour ACT et 12 pour New Zealand First. Il en faut 66 [2].",
   "Le parti centriste Opportunity, avec sept élus, est donc l'arbitre. Avec lui, la coalition monterait à 72 sièges [2].",
   "Sa cheffe, Qiulae Wong, ne soutiendra pas un gouvernement où Winston Peters, le patron de New Zealand First, dirige la diplomatie. Les deux partis ne se sont même pas parlé [3].",
   "Christopher Luxon assure que près de 600 engagements ont déjà été passés en revue [4].",
   "David Seymour, le chef d'ACT, parle lui aussi de points « importants » et « difficiles » encore ouverts [1].",
   "Les travaillistes de Chris Hipkins (36 sièges) ne participent pas aux discussions et reconnaissent ne pas pouvoir gouverner [2][3].",
   "Les négociations reprennent le 27 décembre. Le Parlement doit s'ouvrir avant le 14 janvier [4][3]."
  ],
  "why": [
   "Ce qu'il faut retenir : dans un Parlement coupé en deux, sept élus pèsent plus que quarante. Le plus petit parti choisit presque le ministre des autres.",
   "Le pays n'est pas à l'arrêt pour autant. L'équipe sortante expédie les affaires courantes, mais elle ne peut ni lancer de grandes dépenses ni nommer aux postes importants [3]. Les entreprises, elles, attendent : la confiance a reculé en décembre [5].",
   "L'économie n'aide pas à patienter. La croissance n'a été que de 0,3 % au troisième trimestre, contre 0,5 % attendu [6]. Dans le même temps, la banque centrale vient de relever son taux d'un quart de point pour calmer les prix [7].",
   "La diplomatie est au cœur du blocage, et ce n'est pas un détail. La Nouvelle-Zélande vend surtout à la Chine et se protège avec l'Australie et les États-Unis. Le choix du ministre des Affaires étrangères dit de quel côté le pays va pencher (lecture Geonomix)."
  ],
  "forMe": "Beurre, agneau, kiwis : la Nouvelle-Zélande est un petit pays, mais un grand vendeur de nourriture. Un gouvernement qui tarde n'y change rien tout de suite. L'épisode ressemble à ce que vivent la France ou l'Espagne : gouverner sans majorité devient la règle.",
  "figures": [
   {
    "value": "65 sièges sur 130",
    "label": "pour l'ancienne coalition, à un siège de la majorité",
    "src": 2
   },
   {
    "value": "7 élus",
    "label": "pour Opportunity, le parti arbitre",
    "src": 2
   },
   {
    "value": "600 mesures",
    "label": "environ, déjà étudiées dans les négociations",
    "src": 4
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "27 décembre",
    "what": "Reprise des négociations entre les quatre partis [4]."
   },
   {
    "when": "14 janvier 2027",
    "what": "Date limite pour l'ouverture du nouveau Parlement [3]."
   }
  ],
  "sources": [
   {
    "short": "1News",
    "name": "1News, « No govt by Xmas: Luxon, Seymour say 'important', 'difficult' issues remain » (24 décembre 2026)",
    "url": "https://1news.co.nz/2026/12/24/no-govt-by-xmas-luxon-seymour-say-important-difficult-issues-remain"
   },
   {
    "short": "ABC (Australie)",
    "name": "ABC News (Australie), « New Zealand's incumbent government fails to secure majority from election result » (27 novembre 2026)",
    "url": "https://www.abc.net.au/news/2026-11-27/official-results-of-new-zealand-s-national-election-announced/107434326"
   },
   {
    "short": "News Wire",
    "name": "News Wire, « No coalition deal before Christmas, Luxon says » (décembre 2026)",
    "url": "https://newswire.co.nz/2026/12/no-coalition-deal-before-christmas-luxon-new-zealand-government-talks-resume/"
   },
   {
    "short": "Otago Daily Times",
    "name": "Otago Daily Times, « 'Real progress' but no coalition deal before Christmas — Luxon » (décembre 2026)",
    "url": "https://odt.co.nz/news/national/real-progress-but-no-coalition-deal-before-christmas-luxon-qb7g25z5"
   },
   {
    "short": "Trading Economics",
    "name": "Trading Economics, actualités économiques de la Nouvelle-Zélande (décembre 2026)",
    "url": "https://tradingeconomics.com/new-zealand/news"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « New Zealand GDP Misses Estimates as Spending, Investment Slow » (16 décembre 2026)",
    "url": "https://www.bloomberg.com/news/articles/2026-12-16/new-zealand-economy-grew-less-than-forecast-on-soft-spending"
   },
   {
    "short": "ANZ",
    "name": "ANZ, « ANZ Data Wrap » (décembre 2026)",
    "url": "https://www.anz.co.nz/about-us/economic-markets-research/data-wrap/"
   }
  ]
 },
 {
  "id": "2026-12-25-imperial-brands-conseil-pret-a-dire-oui",
  "date": "2026-12-25",
  "region": "Europe",
  "theme": "fin",
  "zones": [
   "Europe",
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
     139.7454,
     35.6654
    ]
   }
  ],
  "title": "Imperial Brands prêt à dire oui à 40 livres : les acheteurs gagnent trois semaines pour boucler 30 milliards",
  "summary": "Le conseil d'Imperial Brands s'est dit jeudi 24 décembre « disposé à recommander » l'offre finale d'Altria et de Japan Tobacco : 40 livres par action, soit 30,2 milliards de livres. L'arbitre britannique des rachats repousse la date limite au 15 janvier. L'accord n'est pas encore ferme [1][2].",
  "points": [
   "C'est un renversement : le conseil avait refusé quatre offres de suite, à 36,40, 37,40, 38 et 38,50 livres [1].",
   "Le délai a été demandé par Imperial lui-même. Sans lui, Altria et Japan Tobacco devaient s'engager ou partir jeudi à 17 heures [1].",
   "Le conseil veut des garanties solides sur deux points : les autorisations des autorités et la capacité d'aller au bout [1].",
   "L'action a fini la séance autour de 38,35 livres, contre 36,57 la veille [3].",
   "Le plan : Altria prendrait tout hors des États-Unis, Japan Tobacco la partie américaine [4].",
   "L'entreprise prévient qu'il n'y a aucune certitude qu'une offre ferme soit déposée [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : regarde l'écart. Mercredi, il manquait 3,43 livres entre le cours et l'offre. Jeudi, il n'en manque plus que 1,65 (calcul Geonomix [3]). Le doute a été divisé par deux en une séance.",
   "« Disposé à recommander » n'est pas « d'accord ». En droit britannique, le conseil dit : si vous venez avec un dossier solide, je dirai oui à mes actionnaires. Il garde une porte de sortie si les autorités font peur (lecture Geonomix).",
   "Le découpage sert justement à rassurer ces autorités. Altria vend déjà Marlboro aux États-Unis. S'il reprenait aussi les cigarettes américaines d'Imperial, il deviendrait trop gros dans son pays. Japan Tobacco prend donc ce morceau (lecture Geonomix) [4].",
   "Pourquoi se battre pour un produit que l'on fume de moins en moins ? Parce que le tabac rapporte encore beaucoup d'argent liquide, et que grossir permet de supprimer des coûts en double (lecture Geonomix)."
  ],
  "forMe": "Un fonds de retraite ou une assurance-vie en actions européennes peut contenir un peu d'Imperial sans que tu le saches. Pour le fumeur, le prix du paquet dépend d'abord des taxes. Pour les salariés, un rachat suivi d'un découpage annonce souvent des doublons à supprimer.",
  "figures": [
   {
    "value": "40 £",
    "label": "par action, l'offre finale que le conseil est prêt à soutenir",
    "src": 1
   },
   {
    "value": "38,35 £",
    "label": "le cours jeudi : l'écart avec l'offre se referme",
    "src": 3
   },
   {
    "value": "15 janvier",
    "label": "la nouvelle date limite",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "15 janvier 2027, 17 heures à Londres",
    "what": "Offre ferme ou retrait d'Altria et de Japan Tobacco [1]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : l'écart entre le cours et l'offre",
    "text": "Quand une offre est annoncée, l'action monte vers le prix proposé, mais rarement jusqu'au bout. L'écart paie deux choses : l'attente, car l'argent n'arrive que des mois plus tard, et le risque que tout s'arrête. Des fonds spécialisés achètent l'action pour empocher cet écart. S'il est petit, le marché croit à l'accord. S'il s'élargit d'un coup, quelqu'un a pris peur (lecture Geonomix)."
   }
  },
  "past": {
   "title": "Quand les cigarettiers se marient",
   "items": [
    {
     "when": "Janvier 2017",
     "what": "British American Tobacco rachète les 57,8 % de Reynolds American qu'il ne possède pas, à 59,64 dollars par action, pour environ 49,4 milliards de dollars [5].",
     "lesson": "Le but annoncé était d'économiser au moins 400 millions de dollars par an avant la fin de la troisième année [5]."
    },
    {
     "when": "Avant 2017",
     "what": "Reynolds avait lui-même avalé son rival Lorillard et sa marque Newport pour 27,4 milliards de dollars [6].",
     "lesson": "Dans le tabac, la proie d'aujourd'hui est souvent l'acheteur d'hier (lecture Geonomix)."
    },
    {
     "when": "Septembre 2022",
     "what": "Le fonds Thoma Bravo renonce à racheter le britannique Darktrace : l'action perd 33 % en début de séance [7].",
     "lesson": "Tant que l'offre n'est pas ferme, le cours peut retomber (lecture Geonomix)."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Imperial Brands",
     "ticker": "IMB",
     "move": "+4,9 %",
     "why": "L'action est passée de 36,57 à 38,35 livres jeudi, soit +4,9 % (calcul Geonomix) [3]."
    },
    {
     "name": "Altria",
     "ticker": "MO",
     "why": "Le fabricant de Marlboro reprendrait Imperial hors des États-Unis [4]."
    },
    {
     "name": "Japan Tobacco",
     "ticker": "2914",
     "why": "Le japonais, propriétaire de Camel, prendrait la partie américaine [4]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : l'écart entre le cours et l'offre, qui mesure le risque restant.",
   "cours": {
    "name": "Imperial Brands",
    "unit": "£",
    "points": [
     {
      "d": "23 déc.",
      "v": 36.57,
      "src": 3
     },
     {
      "d": "24 déc.",
      "v": 38.35,
      "src": 3
     }
    ],
    "ref": {
     "label": "Offre finale",
     "v": 40,
     "src": 1
    },
    "note": "Cours de clôture relevés sur le site de la Bourse de Londres."
   },
   "graph": [
    {
     "sym": "IMB.L",
     "name": "Imperial Brands",
     "bench": "^FTSE",
     "at": "2026-12-24"
    }
   ],
   "valo": [
    {
     "value": "30,2 Md£",
     "label": "la valeur d'Imperial à 40 livres par action [1]"
    },
    {
     "value": "4,3 %",
     "label": "ce qui manque entre le cours de jeudi et l'offre (calcul Geonomix) [3]"
    },
    {
     "value": "38,5 Md$",
     "label": "le montant de l'offre en dollars, selon Reuters [2]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Le conseil d'Imperial",
      "stance": "achat",
      "rating": "40 £ par action",
      "what": "est prêt, à l'unanimité, à recommander l'offre si elle devient ferme et réalisable [1]."
     },
     {
      "who": "Le marché",
      "stance": "neutre",
      "what": "laisse encore 4,3 % entre le cours et l'offre : le risque n'a pas disparu [3]."
     }
    ],
    "lecture": "Le conseil parle du prix, le marché parle du calendrier et des autorités. Les deux peuvent avoir raison en même temps (lecture Geonomix) [1][3]."
   },
   "risques": [
    "Les autorités de la concurrence peuvent bloquer ou retarder l'opération [1].",
    "L'offre reste sans engagement : elle peut ne jamais devenir ferme [2].",
    "Altria et Japan Tobacco se sont interdit de monter leur prix, sauf concurrent [8]."
   ]
  },
  "sources": [
   {
    "short": "Imperial Brands",
    "name": "Imperial Brands, communiqué « Response to Statement from Altria, acting together with Japan Tobacco, and PUSU extension » (24 décembre 2026)",
    "url": "https://www.imperialbrandsplc.com/news/key-announcements/2026/imperial-brands-response-to-statement-from-altria--acting-togeth1"
   },
   {
    "short": "Reuters (MarketScreener)",
    "name": "MarketScreener (Reuters), « Imperial provisionally backs 'final' $38.5 billion Altria, Japan Tobacco offer » (24 décembre 2026)",
    "url": "https://www.marketscreener.com/news/imperial-brands-supports-38-bln-takeover-bid-by-altria-japan-tobacco-ce7959dbd98af720"
   },
   {
    "short": "Bourse de Londres",
    "name": "London Stock Exchange, cours d'Imperial Brands (24 décembre 2026)",
    "url": "https://www.londonstockexchange.com/en/quote/equity/IMB/imperial-brands-plc"
   },
   {
    "short": "Quartz",
    "name": "Quartz, « Imperial Brands is inclined to back £30.2 billion Altria bid » (24 décembre 2026)",
    "url": "https://qz.com/imperial-brands-altria-japan-tobacco-takeover-board-122426"
   },
   {
    "short": "BAT",
    "name": "British American Tobacco, « BAT announces agreement to acquire Reynolds » (17 janvier 2017)",
    "url": "https://www.bat.com/media/press-releases/_2017/january/Jan_17_BAT_announces_agreement_to_acquire_Reynolds"
   },
   {
    "short": "The Christian Science Monitor",
    "name": "The Christian Science Monitor, « Tobacco companies announce $49-billion merger – will others follow? » (17 janvier 2017)",
    "url": "https://www.csmonitor.com/Business/2017/0117/Tobacco-companies-announce-49-billion-merger-will-others-follow"
   },
   {
    "short": "Yahoo Finance UK",
    "name": "Yahoo Finance UK, « FTSE: Darktrace shares plummet after failed takeover bid » (2022)",
    "url": "https://uk.finance.yahoo.com/news/ftse-darktrace-shares-failed-takeover-bid-123759004.html"
   },
   {
    "short": "Quartz",
    "name": "Quartz, « Altria and Japan Tobacco raise Imperial Brands bid to £40 a share and call it final » (23 décembre 2026)",
    "url": "https://qz.com/altria-japan-tobacco-imperial-brands-final-bid-122326"
   }
  ]
 },
 {
  "id": "2026-12-25-wall-street-paris-rallye-de-noel",
  "date": "2026-12-25",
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
   },
   {
    "name": "Paris, France",
    "label": "France",
    "coords": [
     2.3522,
     48.8566
    ]
   }
  ],
  "title": "Le Père Noël passe à Wall Street et à Paris : +0,9 % pour le Dow Jones, mais l'État américain emprunte à 5 %",
  "summary": "Pour sa séance raccourcie du 24 décembre, le Dow Jones a gagné 0,86 % à 50 539 points et le S&P 500 0,71 % à 7 431 points. À Paris, le CAC 40 a pris 2,79 % en quatre jours. La trêve commerciale avec la Chine rassure, les taux d'intérêt beaucoup moins [1][2].",
  "points": [
   "Le Nasdaq, l'indice des valeurs technologiques, a gagné 0,63 % à 25 187 points [1].",
   "Sur la semaine, le S&P 500 prend 1,8 % et le Dow Jones 1,9 % [3].",
   "Il y avait peu de monde : 10,42 milliards d'actions échangées, contre 18,6 milliards en moyenne [4].",
   "Le CAC 40 a terminé à 8 382 points, en hausse de 0,32 %. Moins de 700 millions d'euros ont été échangés [2][5].",
   "Depuis janvier, l'indice parisien n'a pris que 2,86 %, contre 8,04 % pour l'Euro Stoxx 50 et 10,22 % pour Londres [5].",
   "Le taux à dix ans de l'État américain est monté à 5,03 % [6].",
   "Le marché voit environ 85 % de chances que la Fed relève encore son taux le 27 janvier [7]."
  ],
  "why": [
   "Ce qu'il faut retenir : cette hausse tient sur peu d'acheteurs. Quand les grands investisseurs sont en vacances, il faut peu d'argent pour faire bouger les prix, dans un sens comme dans l'autre.",
   "Le vrai sujet est le taux à 5 %. Prêter à l'État américain, sans risque ou presque, rapporte autant que beaucoup d'actions espèrent gagner. Plus ce taux monte, plus les entreprises doivent promettre de bénéfices pour rester attirantes (lecture Geonomix).",
   "L'inflation explique ce niveau. Les prix américains ont augmenté de 3,8 % sur un an en novembre, et de 3,4 % sans l'énergie ni l'alimentation [7]. La Fed vise 2 %. Elle n'a donc pas de raison de baisser la garde (lecture Geonomix).",
   "Pour Paris, le retard sur Londres et sur le reste de la zone euro raconte autre chose : une France en récession technique, un déficit élevé et une présidentielle dans moins de quatre mois (lecture Geonomix)."
  ],
  "forMe": "Si tu as un plan d'épargne en actions, décembre a rattrapé une partie de l'année. Ne tire pas de leçon d'une séance de quatre heures. Regarde plutôt le taux à dix ans : s'il reste à 5 %, les crédits du monde entier, y compris le tien, resteront chers.",
  "figures": [
   {
    "value": "50 539",
    "label": "points pour le Dow Jones, +0,86 % jeudi",
    "src": 1
   },
   {
    "value": "+2,79 %",
    "label": "le CAC 40 sur la semaine de Noël",
    "src": 2
   },
   {
    "value": "5,03 %",
    "label": "le taux d'emprunt de l'État américain à dix ans",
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
    "when": "27 janvier 2027",
    "what": "Décision de la Fed ; le marché attend une hausse d'un quart de point, vers 4,25 à 4,50 % [7]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : le « rallye de Noël »",
    "text": "À Wall Street, on appelle « Santa Claus rally » les cinq dernières séances de décembre et les deux premières de janvier. En moyenne, le S&P 500 y gagne 1,3 % depuis 1950 [8]. Les explications : peu de vendeurs, des primes de fin d'année à placer, des gérants qui embellissent leurs comptes. Mais une moyenne n'est pas une promesse : le rallye n'est pas venu les trois dernières années [1]."
   }
  },
  "past": {
   "title": "Le Père Noël ne vient pas toujours",
   "items": [
    {
     "when": "Depuis 1950",
     "what": "La période du rallye de Noël a rapporté 1,3 % en moyenne au S&P 500 [8].",
     "lesson": "C'est un petit avantage, pas un placement : les frais et un mauvais jour suffisent à l'effacer (lecture Geonomix)."
    },
    {
     "when": "Fin 2024",
     "what": "Entre le 24 décembre 2024 et le 3 janvier 2025, le S&P 500 perd plus de 1,5 % [9].",
     "lesson": "Le trimestre suivant a été mauvais aussi, avec une baisse de 4,6 % [10]."
    },
    {
     "when": "2023, 2024 et 2025",
     "what": "Trois années de suite, le rallye n'est pas au rendez-vous [1].",
     "lesson": "Une habitude de marché que tout le monde connaît finit souvent par s'user (lecture Geonomix)."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Meta",
     "ticker": "META",
     "why": "Avec Alphabet, l'action a tiré le secteur de la communication, en hausse de 1,2 % [4]."
    },
    {
     "name": "Anthropic",
     "ticker": "ANT",
     "move": "+2,7 %",
     "why": "L'action a fini en hausse de 2,7 %, après un nouveau record en début de séance [4]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : la hausse des actions face au taux sans risque.",
   "cours": {
    "name": "S&P 500",
    "unit": "pts",
    "points": [
     {
      "d": "23 déc.",
      "v": 7378.5,
      "src": 1
     },
     {
      "d": "24 déc.",
      "v": 7430.93,
      "src": 1
     }
    ],
    "note": "Le niveau du 23 décembre est recalculé à partir de la hausse de 0,71 % (calcul Geonomix)."
   },
   "graph": [
    {
     "sym": "^GSPC",
     "name": "S&P 500",
     "bench": "^FCHI",
     "at": "2026-12-24"
    },
    {
     "sym": "^TNX",
     "kind": "rate",
     "name": "Taux de l'État américain à 10 ans",
     "why": "il sert de point de comparaison à tous les placements (lecture Geonomix)"
    }
   ],
   "valo": [
    {
     "value": "5,03 %",
     "label": "ce que rapporte un prêt de dix ans à l'État américain [6]"
    },
    {
     "value": "−44 %",
     "label": "le volume d'échanges de jeudi face à la moyenne (calcul Geonomix) [4]"
    },
    {
     "value": "+2,86 %",
     "label": "le CAC 40 depuis le 1er janvier, loin derrière Londres [5]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Les acheteurs",
      "stance": "achat",
      "what": "saluent la trêve commerciale prolongée avec la Chine [4]."
     },
     {
      "who": "Le marché des taux",
      "stance": "vente",
      "what": "parie à environ 85 % sur une nouvelle hausse de la Fed en janvier [7]."
     }
    ],
    "lecture": "Les actions regardent la trêve, les obligations regardent l'inflation. En général, les deux ne peuvent pas avoir raison longtemps (lecture Geonomix) [4][7]."
   },
   "risques": [
    "Une hausse de taux surprise ou plus forte que prévu en janvier [7].",
    "Une riposte chinoise sur les terres rares si la loi sur les puces est signée [11].",
    "Des échanges très faibles, qui grossissent chaque mouvement [4]."
   ]
  },
  "sources": [
   {
    "short": "CNBC",
    "name": "CNBC, « Stocks close higher in shortened session, fueling hopes for Santa Claus rally into year-end » (24 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/23/stock-market-today-live-updates.html"
   },
   {
    "short": "Boursorama (AFP)",
    "name": "Boursorama (AFP), « La Bourse de Paris termine en hausse avant de prendre congé pour Noël » (24 décembre 2026)",
    "url": "https://www.boursorama.com/bourse/actualites/la-bourse-de-paris-termine-en-hausse-avant-de-prendre-conge-pour-noel-6ca0f8b90848085204289f673e94b0ec"
   },
   {
    "short": "The Bay Area Brief",
    "name": "The Bay Area Brief, « Wall Street closes higher on Christmas Eve as Dow tops 50,539 » (24 décembre 2026)",
    "url": "https://thebayareabrief.com/articles/wall-street-christmas-eve-close-dow-50539-sp500-7430-santa-claus-rally-dec-2026"
   },
   {
    "short": "Reuters (Kitco)",
    "name": "Kitco (Reuters), « Wall Street ends higher on Christmas Eve on trade optimism, megacap gains » (24 décembre 2026)",
    "url": "https://www.kitco.com/news/off-the-wire/2026-12-24/wall-street-ends-higher-christmas-eve-trade-optimism-megacap-gains"
   },
   {
    "short": "MoneyVox",
    "name": "MoneyVox, « Rallye de Noël pour le CAC 40 : le Journal de la bourse du jeudi 24 décembre 2026 » (24 décembre 2026)",
    "url": "https://www.moneyvox.fr/bourse/actualites/111897/rallye-de-noel-pour-le-cac-40-le-journal-de-la-bourse-du-jeudi-24-decembre-2026"
   },
   {
    "short": "The Motley Fool",
    "name": "The Motley Fool, « Stock Market Today, Dec. 24: Stocks Keep Climbing as Easing Trade Tensions Fuel a Santa Claus Rally » (24 décembre 2026)",
    "url": "https://www.fool.com/coverage/stock-market-today/2026/12/24/stock-market-today-dec-24-stocks-keep-climbing-as-easing-trade-tensions-fuel-a-santa-claus-rally/"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Wall Street is Betting On a January Fed Rate Hike » (décembre 2026)",
    "url": "https://finance.yahoo.com/economy/policy/articles/wall-street-betting-january-fed-142826297.html"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « What a Santa Claus rally means for investors » (9 décembre 2022)",
    "url": "https://www.cnbc.com/2022/12/09/what-a-santa-claus-rally-means-for-investors.html"
   },
   {
    "short": "Fidelity",
    "name": "Fidelity, « What happened to the Santa Claus rally this year? » (2025)",
    "url": "https://fidelity.com/insights/markets-economy/santa-claus-rally"
   },
   {
    "short": "The Motley Fool (AOL)",
    "name": "AOL (The Motley Fool), « I'm Watching the Santa Claus Rally Closely » (décembre 2025)",
    "url": "https://www.aol.com/finance/im-watching-santa-claus-rally-130547729.html"
   },
   {
    "short": "Reuters (Investing.com)",
    "name": "Investing.com (Reuters), « Exclusive-China weighs broader rare earth export curbs in showdown over US chip bill, sources say » (23 décembre 2026)",
    "url": "https://www.investing.com/news/stock-market-news/exclusivechina-weighs-broader-rare-earth-export-curbs-in-showdown-over-us-chip-bill-sources-say-5102036"
   }
  ]
 },
 {
  "id": "2026-12-25-xplr-ares-rachat-energie-verte-double",
  "date": "2026-12-25",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Juno Beach, Floride, États-Unis",
    "label": "États-Unis",
    "coords": [
     -80.0534,
     26.8798
    ]
   }
  ],
  "title": "Éolien et solaire : le fonds Ares paie le double du cours pour XPLR, l'enfant malade du géant NextEra",
  "summary": "Le fonds américain Ares a annoncé jeudi 24 décembre le rachat de XPLR Infrastructure, propriétaire de parcs éoliens et solaires, à 11 dollars par part. La veille, la part valait 5,51 dollars. L'opération coûte environ 1 milliard de dollars et sert surtout à éteindre une dette très lourde [1][2].",
  "points": [
   "La prime est d'environ 100 %. En séance, la part a bondi de 97 % [1][3].",
   "Ares détiendra environ 70 % de la société qui possède les parcs. Les 30 % restants reviennent à NextEra Energy, le fondateur [1].",
   "D'où vient l'argent ? 1,5 milliard de dollars apporté par Ares, et 1,9 milliard emprunté [1].",
   "Où va-t-il ? 3,3 milliards serviront à rembourser des investisseurs qui avaient prêté en échange d'un droit de devenir propriétaires [1].",
   "NextEra continue de gérer les parcs au quotidien [1].",
   "NextEra a promis ses votes. La fin de l'opération est attendue au deuxième trimestre 2027, et aucun dividende ne sera versé d'ici là [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : payer le double ne veut pas dire que c'est cher. Le cours était écrasé par la peur de la dette. Celui qui apporte l'argent pour l'effacer peut offrir beaucoup et faire quand même une bonne affaire (lecture Geonomix).",
   "XPLR s'appelait NextEra Energy Partners. Son principe était simple : acheter des parcs, distribuer presque tout l'argent gagné [4]. Quand les taux ont monté, emprunter pour acheter de nouveaux parcs est devenu trop coûteux (lecture Geonomix).",
   "En janvier 2025, l'entreprise a arrêté de verser ses dividendes. Ce jour-là, la part avait perdu environ 30 % [4]. Ceux qui l'avaient achetée pour toucher un revenu régulier sont partis.",
   "Le timing dit quelque chose du secteur. Mercredi encore, nous racontions que Shell vendait ses fermes solaires américaines au fonds Apollo. Les industriels sortent, les fonds entrent : l'électricité rapporte, mais il faut de l'argent patient (lecture Geonomix)."
  ],
  "forMe": "Un placement qui promet un gros revenu régulier cache parfois une dette. Avant d'acheter, demande-toi d'où vient l'argent distribué : des bénéfices, ou de nouveaux emprunts ? Ceux qui ont gardé XPLR depuis 2025 récupèrent une partie de leur mise, pas forcément tout.",
  "figures": [
   {
    "value": "+100 %",
    "label": "environ, la prime offerte sur le cours de la veille",
    "src": 1
   },
   {
    "value": "11 $",
    "label": "par part, contre 5,51 dollars la veille",
    "src": 1
   },
   {
    "value": "3,3 Md$",
    "label": "de financements anciens à rembourser",
    "src": 1
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "Deuxième trimestre 2027",
    "what": "Fin prévue du rachat, puis sortie de la Bourse de New York [1][2]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : la « yieldco »",
    "text": "Une « yieldco » est une société créée pour distribuer un revenu. Une grande entreprise d'énergie construit des parcs, puis les vend à cette petite sœur cotée en Bourse. La petite sœur encaisse le prix de l'électricité, fixé par contrat pour des années, et le reverse. Pour grandir, elle doit sans cesse trouver de l'argent neuf. Si son cours baisse ou si les taux montent, la machine se grippe (lecture Geonomix)."
   }
  },
  "past": {
   "title": "Les machines à dividendes qui se sont enrayées",
   "items": [
    {
     "when": "Janvier 2025",
     "what": "XPLR suspend ses versements pour une durée indéterminée : la part plonge d'environ 30 % [4].",
     "lesson": "Supprimer un revenu fait fuir ceux qui étaient venus pour lui (lecture Geonomix)."
    },
    {
     "when": "Avril 2016",
     "what": "Le géant solaire SunEdison fait faillite. Ses deux yieldcos, TerraForm, n'en font pas partie. En juillet, leurs cours ont repris plus de 40 % [5].",
     "lesson": "Les parcs continuent de produire, même quand la maison mère tombe (lecture Geonomix)."
    },
    {
     "when": "Mars 2017",
     "what": "Le canadien Brookfield investit 622 millions de dollars dans TerraForm Power et passe de 12,1 à 51 % du capital, à 11,46 dollars l'action [6].",
     "lesson": "Déjà, un investisseur patient ramassait des parcs solides au milieu d'une crise de dette (lecture Geonomix)."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "XPLR Infrastructure",
     "ticker": "XIFR",
     "move": "+97 %",
     "why": "La part a bondi jusqu'à 97,1 % jeudi, tout près du prix offert [3]."
    },
    {
     "name": "NextEra Energy",
     "ticker": "NEE",
     "why": "Le fondateur garde environ 30 % et la gestion des parcs [1]."
    },
    {
     "name": "Ares Management",
     "ticker": "ARES",
     "why": "Son fonds d'infrastructures apporte 1,5 milliard de dollars [1]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : moins le prix par part que la dette effacée derrière.",
   "cours": {
    "name": "XPLR Infrastructure",
    "unit": "$",
    "points": [
     {
      "d": "23 déc.",
      "v": 5.51,
      "src": 1
     },
     {
      "d": "24 déc. (plus haut)",
      "v": 10.86,
      "src": 3
     }
    ],
    "ref": {
     "label": "Offre d'Ares",
     "v": 11,
     "src": 1
    },
    "note": "Le plus haut du 24 décembre est recalculé à partir de la hausse de 97,1 % (calcul Geonomix)."
   },
   "graph": [
    {
     "sym": "XIFR",
     "name": "XPLR Infrastructure",
     "bench": "^GSPC",
     "at": "2026-12-24"
    }
   ],
   "valo": [
    {
     "value": "≈ 1 Md$",
     "label": "le prix de toutes les parts cotées [2]"
    },
    {
     "value": "3,4 Md$",
     "label": "l'argent réuni : 1,5 d'Ares et 1,9 d'emprunt (addition Geonomix) [1]"
    },
    {
     "value": "70 / 30",
     "label": "le partage final entre Ares et NextEra, en % [1]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Le conseil de XPLR",
      "stance": "achat",
      "rating": "11 $ par part",
      "what": "a approuvé l'offre, avec l'accord de NextEra qui votera pour [1]."
     },
     {
      "who": "Le marché",
      "stance": "neutre",
      "what": "a porté la part juste sous 11 dollars : il croit à l'accord et n'attend pas de surenchère [3]."
     }
    ],
    "lecture": "L'écart est minuscule parce que l'actionnaire clé a déjà dit oui (lecture Geonomix) [1][3]."
   },
   "risques": [
    "Les autorités et les actionnaires doivent encore donner leur feu vert [1].",
    "1,9 milliard de dollars de dette nouvelle, alors que les taux sont élevés [1].",
    "Aucun dividende d'ici à la fin de l'opération [1]."
   ]
  },
  "sources": [
   {
    "short": "XPLR (PR Newswire)",
    "name": "PR Newswire, communiqué « XPLR Infrastructure to be acquired by Ares for $11.00 per common unit in cash » (24 décembre 2026)",
    "url": "https://www.prnewswire.com/news-releases/xplr-infrastructure-to-be-acquired-by-ares-for-11-00-per-common-unit-in-cash-302974781.html"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Ares Fund to Acquire Clean Energy Backer XPLR for $1 Billion » (24 décembre 2026)",
    "url": "https://bloomberg.com/news/articles/2026-12-24/ares-fund-to-acquire-green-energy-investor-xplr-for-1-billion"
   },
   {
    "short": "Nasdaq",
    "name": "Nasdaq, « Why XPLR Infrastructure Stock Nearly Doubled Today » (24 décembre 2026)",
    "url": "https://www.nasdaq.com/articles/why-xplr-infrastructure-stock-nearly-doubled-today"
   },
   {
    "short": "Reuters (StreetInsider)",
    "name": "StreetInsider (Reuters), « XPLR Infrastructure shares tank on distribution suspension » (28 janvier 2025)",
    "url": "https://www.streetinsider.com/Reuters/XPLR+Infrastructure+shares+tank+on+distribution+suspension/24256303.html"
   },
   {
    "short": "Recharge",
    "name": "Recharge, « SunEdison's TerraForm Power opts for poison pill to fend off Brookfield » (juillet 2016)",
    "url": "https://www.rechargenews.com/solar/1183117/sunedisons-terraform-power-opts-for-poison-pill-to-fend-off-brookfield"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « SunEdison to Sell Stakes in TerraForm Yieldcos to Brookfield » (7 mars 2017)",
    "url": "https://www.bloomberg.com/news/articles/2017-03-07/brookfield-renewable-to-buy-controlling-stake-in-terraform-power"
   }
  ]
 },
 {
  "id": "2026-12-25-terres-rares-actions-critical-metals-mp-materials",
  "date": "2026-12-25",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord",
   "Asie"
  ],
  "geo": [
   {
    "name": "Mountain Pass, Californie, États-Unis",
    "label": "États-Unis",
    "coords": [
     -115.532,
     35.478
    ]
   }
  ],
  "title": "Terres rares : +36 %, puis +14 %, l'action Critical Metals fait le yoyo sur une seule information venue de Pékin",
  "summary": "Mercredi 23 décembre, l'agence Reuters écrit que la Chine envisage de bloquer ses terres rares. À New York, Critical Metals s'envole de près de 36 %, USA Rare Earth de 19 %. Quelques heures plus tard, l'essentiel est effacé. Jeudi, tout repart. Leçon de prudence en trois actes [1][2].",
  "points": [
   "Acte 1, mercredi après-midi : Critical Metals +35,9 %, USA Rare Earth +19,1 %, MP Materials +7,4 % [1].",
   "Acte 2, mercredi à la clôture : Critical Metals ne garde que 14,3 %, USA Rare Earth 4,3 %, et MP Materials finit en baisse de 1,8 % [2].",
   "Entre les deux, Washington et Pékin ont annoncé six mois de trêve en plus, ce qui éloigne la menace [3].",
   "Acte 3, jeudi : les actions ouvrent en baisse, puis remontent. MP Materials gagne 3,69 % à 41,56 dollars [4]. USA Rare Earth prend 4,73 % à 6,10 dollars [5].",
   "Le déclic de jeudi : Donald Trump promet de signer la loi sur les puces, ce qui rend une riposte chinoise plus probable [2].",
   "Malgré ces secousses, MP Materials a perdu environ 20 % en 2026 [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : ces entreprises ne valent presque pas ce qu'elles vendent aujourd'hui, mais ce qu'elles vendraient si la Chine fermait le robinet. Leur cours est un thermomètre de la peur (lecture Geonomix).",
   "MP Materials exploite la mine de Mountain Pass, en Californie. Les deux autres développent surtout des projets. Une entreprise qui vend peu a une valeur très sensible à la moindre nouvelle, bonne ou mauvaise (lecture Geonomix).",
   "L'histoire incite à la prudence. En 2010, la Chine avait réduit ses ventes et les prix s'étaient envolés. L'américain Molycorp avait tout misé sur cette hausse. Cinq ans plus tard, les prix étaient retombés et il était en faillite [7].",
   "La différence avec 2010, c'est que les États soutiennent maintenant ces mines pour des raisons militaires. Cela met un plancher sous le secteur, pas sous chaque action (lecture Geonomix)."
  ],
  "forMe": "Si une action gagne 36 % en une après-midi, demande-toi qui vend à ce prix. Celui qui a acheté Critical Metals au plus haut mercredi perdait déjà environ 16 % le soir (calcul Geonomix). Une bonne histoire géopolitique ne fait pas toujours un bon prix d'achat.",
  "figures": [
   {
    "value": "+35,9 %",
    "label": "Critical Metals mercredi en séance",
    "src": 1
   },
   {
    "value": "+14,3 %",
    "label": "la même action à la clôture",
    "src": 2
   },
   {
    "value": "−20 %",
    "label": "environ, MP Materials en 2026",
    "src": 6
   }
  ],
  "dossiers": [
   "droits-de-douane",
   "semi-conducteurs"
  ],
  "culture": [],
  "next": [
   {
    "when": "Vers le 1er janvier 2027",
    "what": "Signature attendue de la loi sur les puces, puis réponse éventuelle de Pékin [2]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : l'action qui dépend d'une décision politique",
    "text": "Le cours d'une action additionne des scénarios. Imagine une mine qui vaut 5 dollars si la Chine vend normalement, et 20 dollars si elle bloque tout. Si le marché croit au blocage à 10 %, l'action vaut 6,50 dollars. S'il y croit à 30 %, elle vaut 9,50. La mine n'a pas changé, seule la probabilité a bougé. C'est pour cela qu'une phrase suffit à faire bondir le cours (exemple Geonomix)."
   }
  },
  "past": {
   "title": "Quand la Chine serre, puis desserre",
   "items": [
    {
     "when": "2010",
     "what": "Après un incident naval près d'îles disputées, la Chine est accusée de couper ses ventes au Japon. Elle réduit aussi ses quotas et les prix flambent [8].",
     "lesson": "Le Japon a signé dès novembre 2010 avec l'australien Lynas, qui lui fournit environ 30 % de ses besoins [8]."
    },
    {
     "when": "Juin 2015",
     "what": "La Chine a levé ses quotas, les prix sont retombés : l'américain Molycorp fait faillite, avec 1,7 milliard de dollars de dette [7].",
     "lesson": "Son usine a ensuite été vendue 20,5 millions de dollars [7]. Celui qui produit cher ne survit pas quand la Chine baisse ses prix (lecture Geonomix)."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Critical Metals",
     "ticker": "CRML",
     "move": "+14,3 %",
     "why": "Hausse de mercredi à la clôture, après +35,9 % en séance [1][2]."
    },
    {
     "name": "USA Rare Earth",
     "ticker": "USAR",
     "move": "+4,73 %",
     "why": "L'action a fini à 6,10 dollars jeudi [5]."
    },
    {
     "name": "MP Materials",
     "ticker": "MP",
     "move": "+3,69 %",
     "why": "L'action a fini à 41,56 dollars jeudi [4]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : l'écart entre le plus haut du jour et la clôture.",
   "cours": {
    "name": "MP Materials",
    "unit": "$",
    "points": [
     {
      "d": "22 déc.",
      "v": 40.81,
      "src": 2
     },
     {
      "d": "23 déc.",
      "v": 40.08,
      "src": 4
     },
     {
      "d": "24 déc.",
      "v": 41.56,
      "src": 4
     }
    ],
    "note": "Les cours des 22 et 23 décembre sont recalculés à partir des variations de −1,8 % et +3,69 % (calcul Geonomix)."
   },
   "graph": [
    {
     "sym": "MP",
     "name": "MP Materials",
     "bench": "^GSPC",
     "at": "2026-12-23"
    },
    {
     "sym": "CRML",
     "name": "Critical Metals",
     "bench": "^GSPC",
     "at": "2026-12-23"
    }
   ],
   "valo": [
    {
     "value": "−16 %",
     "label": "entre le plus haut signalé et la clôture de Critical Metals mercredi (calcul Geonomix) [1][2]"
    },
    {
     "value": "7 sur 17",
     "label": "terres rares déjà soumises à autorisation en Chine [9]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Un analyste cité par 24/7 Wall St.",
      "stance": "achat",
      "rating": "+55 % attendu pour MP Materials",
      "what": "pense que les terres rares vont rebondir [6]."
     },
     {
      "who": "Le marché",
      "stance": "neutre",
      "what": "a rendu l'essentiel des gains en quelques heures mercredi [2]."
     }
    ],
    "lecture": "L'analyste parie sur la rareté, le marché se méfie des annonces qui ne durent qu'un jour (lecture Geonomix) [2][6]."
   },
   "risques": [
    "Pékin peut ne rien faire : Reuters n'a pas pu confirmer de décision [9].",
    "La trêve jusqu'au 10 juillet réduit la probabilité d'un blocage [3].",
    "Des prix qui retombent, comme entre 2010 et 2015 [7]."
   ]
  },
  "sources": [
   {
    "short": "Reuters (Yahoo Finance)",
    "name": "Yahoo Finance (Reuters), « US rare earth miners rally after Reuters report on China export curbs » (23 décembre 2026)",
    "url": "https://finance.yahoo.com/markets/commodities/articles/us-rare-earth-miners-rally-184423567.html"
   },
   {
    "short": "Conservative Daily News",
    "name": "Conservative Daily News, « Rare Earth Stocks Rally, Then Fade on China Export Threat » (décembre 2026)",
    "url": "https://conservativedailynews.com/2026/12/rare-earth-stocks-rally-then-fade-as-china-weighs-export-curbs-in-showdown-over-chip-bill/"
   },
   {
    "short": "Asia Times",
    "name": "Asia Times, « US-China trade truce extension dispels fears of rare earth ban » (décembre 2026)",
    "url": "https://asiatimes.com/2026/12/us-china-trade-truce-extension-dispels-fears-of-rare-earth-ban/"
   },
   {
    "short": "The Company Chronicle",
    "name": "The Company Chronicle, « Rare earth stocks sank on the China truce, then closed higher. MP ended up 3.7% » (24 décembre 2026)",
    "url": "https://thecompanychronicle.com/story/rare-earth-stocks-fall-then-close-higher-december-24-2026"
   },
   {
    "short": "The Motley Fool",
    "name": "The Motley Fool, « Stock Market Today, Dec. 24: USA Rare Earth Rises as U.S.-China Trade Remains in Focus » (24 décembre 2026)",
    "url": "https://www.fool.com/coverage/stock-market-today/2026/12/24/stock-market-today-dec-24-usa-rare-earth-rises-as-u-s-china-trade-remains-in-focus/"
   },
   {
    "short": "24/7 Wall St.",
    "name": "24/7 Wall St., « MP Materials Shed 20% in 2026: This Analyst Says Rare Earths Will Rebound » (24 décembre 2026)",
    "url": "https://247wallst.com/investing/2026/12/24/mp-materials-shed-20-in-2026-this-analyst-says-rare-earths-will-rebound-and-mp-shares-will-gain-55/"
   },
   {
    "short": "FPRI",
    "name": "Foreign Policy Research Institute, « China's Monopoly on Rare Earth Elements—and Why We Should Care » (octobre 2020)",
    "url": "https://www.fpri.org/article/2020/10/chinas-monopoly-on-rare-earth-elements-and-why-we-should-care"
   },
   {
    "short": "Wharton",
    "name": "Knowledge at Wharton, « Catch-22: Rare Earths Trade Poses Challenges for China and Japan »",
    "url": "https://knowledge.wharton.upenn.edu/article/catch-22-rare-earths-trade-poses-challenges-for-china-and-japan/"
   },
   {
    "short": "Reuters (Investing.com)",
    "name": "Investing.com (Reuters), « Exclusive-China weighs broader rare earth export curbs in showdown over US chip bill, sources say » (23 décembre 2026)",
    "url": "https://www.investing.com/news/stock-market-news/exclusivechina-weighs-broader-rare-earth-export-curbs-in-showdown-over-us-chip-bill-sources-say-5102036"
   }
  ]
 },
 {
  "id": "2026-12-25-yen-161-intervention-budget-dette-3-9",
  "date": "2026-12-25",
  "region": "Asie",
  "theme": "fin",
  "zones": [
   "Asie",
   "Amérique du Nord"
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
  "title": "Yen à 161 pour un dollar : Tokyo menace d'intervenir, pendant que sa dette lui coûte de plus en plus cher",
  "summary": "Le yen vaut à peine mieux que son plus bas depuis quarante ans : il fallait 161,75 yens pour un dollar jeudi 24 décembre. Le gouvernement japonais promet une « action décisive ». Le lendemain, il a adopté un budget où la dette coûtera un montant record de 34 700 milliards de yens [1][2].",
  "points": [
   "Le plus bas date de fin juillet : 163,99 yens pour un dollar. Tokyo avait alors dépensé 15 400 milliards de yens, soit 95 milliards de dollars, pour défendre sa monnaie [3].",
   "La ministre des Finances Satsuki Katayama et le principal responsable des changes répètent qu'ils agiront contre des mouvements trop brusques [1].",
   "À Tokyo, les prix hors produits frais ont augmenté de 3,1 % sur un an en décembre, le rythme le plus vif depuis un an et demi [4].",
   "La banque centrale a pourtant relevé son taux à 1,5 % le 18 décembre, un sommet depuis 31 ans. Le yen n'a pas suivi [5].",
   "Le budget 2027 atteint 151 700 milliards de yens. Il suppose un taux d'intérêt de 3,9 % sur la dette [2].",
   "La Bourse de Tokyo cédait environ 0,3 % vendredi matin [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : on emprunte là où l'argent est bon marché et on place là où il rapporte. À 1,5 % au Japon contre plus de 4 % aux États-Unis, l'argent quitte le yen (lecture Geonomix).",
   "Tokyo est coincé. Pour soutenir le yen, il faudrait monter les taux plus vite. Mais chaque hausse alourdit la facture de la dette publique, déjà record : 34 700 milliards de yens en 2027, contre 31 300 cette année [2].",
   "Reste l'intervention : l'État vend ses dollars et achète des yens. Cela fait mal aux spéculateurs, surtout pendant les fêtes, quand il y a peu d'échanges. L'agence Reuters souligne que ce risque augmente justement entre Noël et le Nouvel An [3].",
   "Koji Hamada, de Daiwa Securities, juge très optimiste la prévision de recettes fiscales du gouvernement [2]. Si l'argent des impôts manque, il faudra emprunter davantage, et le yen pourrait souffrir encore (lecture Geonomix)."
  ],
  "forMe": "Un voyage au Japon n'a presque jamais été aussi abordable pour un Européen. En revanche, si Tokyo achète des yens d'un coup, ton hôtel peut coûter plusieurs pour cent de plus en une nuit. Tu peux payer une partie du séjour à l'avance pour bloquer le prix.",
  "figures": [
   {
    "value": "161,75",
    "label": "yens pour un dollar jeudi",
    "src": 1
   },
   {
    "value": "95 Md$",
    "label": "dépensés en juillet pour défendre le yen",
    "src": 3
   },
   {
    "value": "34 700 Md¥",
    "label": "le coût de la dette japonaise en 2027, un record",
    "src": 2
   }
  ],
  "dossiers": [
   "dollar",
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "22 janvier 2027",
    "what": "Première décision de taux de l'année à la Banque du Japon ; le marché attend une hausse avec environ 85 % de probabilité [5]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : défendre sa monnaie",
    "text": "Un pays garde des réserves, surtout en dollars. Quand sa monnaie tombe trop, il vend ces dollars et achète sa propre monnaie : la demande monte, le cours aussi. Mais ses réserves sont limitées, alors que le marché des changes est immense. L'intervention donne donc du temps. Elle ne change pas la cause, c'est-à-dire l'écart entre les taux d'intérêt des deux pays (lecture Geonomix)."
   }
  },
  "past": {
   "title": "Tokyo contre le marché, trois manches",
   "items": [
    {
     "when": "Automne 2022",
     "what": "Le Japon dépense environ 9 200 milliards de yens en septembre et octobre [6].",
     "lesson": "C'étaient ses plus grosses opérations de soutien avant 2024 (lecture Geonomix)."
    },
    {
     "when": "Avril-mai 2024",
     "what": "Nouveau record : 9 788 milliards de yens, soit 62 milliards de dollars, en un mois [7].",
     "lesson": "L'effet n'a pas duré : le yen est vite revenu près de 160 pour un dollar [6]."
    },
    {
     "when": "Fin juillet 2026",
     "what": "À 163,99 yens pour un dollar, Tokyo met 15 400 milliards de yens sur la table [3].",
     "lesson": "Cinq mois plus tard, le yen est revenu à 161,75 : l'argent a acheté du temps, pas une solution (lecture Geonomix) [1]."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Exportateurs japonais (Toyota, Sony)",
     "why": "Un yen faible gonfle leurs ventes à l'étranger une fois converties, mais renchérit l'énergie importée (lecture Geonomix)."
    },
    {
     "name": "Nikkei 225",
     "ticker": "N225",
     "move": "−0,3 %",
     "why": "L'indice cédait environ 0,3 % vendredi matin, pesé par les valeurs des puces [4]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : la distance entre le cours et le seuil où Tokyo est intervenu.",
   "cours": {
    "name": "Yens pour un dollar",
    "unit": "¥",
    "points": [
     {
      "d": "fin juil.",
      "v": 163.99,
      "src": 3
     },
     {
      "d": "24 déc.",
      "v": 161.75,
      "src": 1
     }
    ],
    "ref": {
     "label": "Seuil surveillé",
     "v": 164,
     "src": 5
    },
    "note": "Plus le chiffre est haut, plus le yen est faible."
   },
   "graph": [
    {
     "sym": "JPY=X",
     "name": "Dollar en yens",
     "at": "2026-12-24"
    }
   ],
   "valo": [
    {
     "value": "1,4 %",
     "label": "ce qui sépare le cours de jeudi du plus bas de juillet (calcul Geonomix) [1][3]"
    },
    {
     "value": "3,9 %",
     "label": "le taux d'intérêt supposé dans le budget 2027 [2]"
    },
    {
     "value": "+11 %",
     "label": "la hausse du coût de la dette sur un an (calcul Geonomix) [2]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Le ministère japonais des Finances",
      "stance": "achat",
      "what": "promet une « action décisive » contre les mouvements excessifs [1]."
     },
     {
      "who": "Koji Hamada",
      "role": "Daiwa Securities",
      "stance": "vente",
      "what": "juge les prévisions de recettes de l'État très optimistes [2]."
     },
     {
      "who": "Les économistes",
      "stance": "neutre",
      "what": "voient le taux du Japon à 1,75 % d'ici à fin mars [5]."
     }
    ],
    "lecture": "Une hausse des taux aide le yen, mais fait peur pour la dette. C'est ce qui départage les avis (lecture Geonomix) [2][5]."
   },
   "risques": [
    "Une intervention surprise pendant les fêtes [3].",
    "Une hausse de la Fed fin janvier, qui renforcerait le dollar [5].",
    "Des recettes fiscales plus faibles que prévu [2]."
   ]
  },
  "sources": [
   {
    "short": "FinScans",
    "name": "FinScans, « USD/JPY Slips to 161.75 as Japan Officials Warn Against Yen Volatility » (24 décembre 2026)",
    "url": "https://finscans.com/news/2026/12/24/usdjpy-slips-to-16175-as-japan-officials-warn-against-yen"
   },
   {
    "short": "Reuters (Yahoo Finance)",
    "name": "Yahoo Finance (Reuters), « Japan's cabinet approves record budget, raising sustainability questions » (25 décembre 2026)",
    "url": "https://finance.yahoo.com/economy/policy/articles/japans-cabinet-approves-record-budget-001938899.html"
   },
   {
    "short": "Reuters (Investing.com)",
    "name": "Investing.com (Reuters), « Explainer-Japan's yen intervention dilemma: When to act, and will it work? » (décembre 2026)",
    "url": "https://www.investing.com/news/economy-news/explainerjapans-yen-intervention-dilemma-when-to-act-and-will-it-work-5091557"
   },
   {
    "short": "Kaohoon International",
    "name": "Kaohoon International, « Japan's Nikkei Slips as Tokyo Inflation Accelerates, Shanghai Gains in Christmas Trading » (25 décembre 2026)",
    "url": "https://www.kaohooninternational.com/markets/597173"
   },
   {
    "short": "FXStreet",
    "name": "FXStreet, « Japanese Yen weakens as BoJ lifts rates to 31-year high » (21 décembre 2026)",
    "url": "https://www.fxstreet.com/news/japanese-yen-weakens-as-boj-lifts-rates-to-31-year-high-202612210152"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Japan Spent Record $62 Billion to Prop Up Yen in Past Month » (31 mai 2024)",
    "url": "https://www.bloomberg.com/news/articles/2024-05-31/japan-spent-record-62-billion-in-past-month-on-yen-intervention"
   },
   {
    "short": "Ministère japonais des Finances",
    "name": "Ministère japonais des Finances, opérations de change d'avril à juin 2024",
    "url": "https://www.mof.go.jp/english/policy/international_policy/reference/feio/quarter/2024_2Qe.html"
   }
  ]
 },
 {
  "id": "2026-12-25-hub-group-auditeur-ey-part-action-chute",
  "date": "2026-12-25",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Oak Brook, Illinois, États-Unis",
    "label": "États-Unis",
    "coords": [
     -87.9289,
     41.8328
    ]
   }
  ],
  "title": "Quand le gardien des comptes s'en va : Hub Group perd jusqu'à 19 % après le départ de son auditeur EY",
  "summary": "Le transporteur américain Hub Group a révélé le 22 décembre que son auditeur, Ernst & Young (EY), ne veut plus contrôler ses comptes. EY met en doute l'indépendance de nouveaux administrateurs. Mercredi, l'action a chuté jusqu'à 19 %, à 16,60 dollars, avant de limiter la casse [1][2].",
  "points": [
   "EY a prévenu l'entreprise le 17 décembre. Ses trois reproches : une enquête comptable en cours, le renvoi des administrateurs indépendants qui la suivaient et des corrections trop lentes [2][3].",
   "L'affaire a commencé en février, avec une erreur de 77 millions de dollars. Depuis, Hub Group doit refaire ses comptes de 2023 et 2024 [2].",
   "À la clôture de mercredi, la baisse était ramenée à près de 12 % [4].",
   "La banque Raymond James a retiré son conseil d'achat [4].",
   "Hub Group a choisi BDO pour remplacer EY, mais le cabinet n'a pas encore confirmé [3].",
   "Le Nasdaq peut exclure l'action si les comptes en retard n'arrivent pas à temps. L'entreprise demande un délai jusqu'au 26 février [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : un auditeur est payé par l'entreprise pour vérifier ses comptes. Quand il renonce à ce client, il dit au marché : je ne veux plus mettre mon nom sur ces chiffres (lecture Geonomix).",
   "Hub Group organise le transport de marchandises par train et par camion aux États-Unis. L'activité continue. Ce qui a disparu, c'est la confiance dans les nombres : personne ne peut calculer la valeur d'une entreprise dont les bénéfices passés vont changer (lecture Geonomix).",
   "Le détail le plus grave n'est pas l'erreur de 77 millions. C'est le départ des administrateurs indépendants, ceux qui surveillaient l'enquête. EY doute que les nouveaux soient assez libres face à la direction [2].",
   "Pour les autres entreprises de taille moyenne, c'est un avertissement. Avec des taux élevés, les banques prêtent moins facilement à celles dont les comptes sont en retard (lecture Geonomix)."
  ],
  "forMe": "Avant de mettre ton argent dans une action, tape son nom avec « auditeur » ou « comptes en retard ». Un changement d'auditeur ne prouve pas une fraude. Mais un départ au milieu d'une enquête, avec des reproches écrits, est l'un des signaux les plus sérieux qui existent.",
  "figures": [
   {
    "value": "−19 %",
    "label": "au plus bas mercredi, à 16,60 dollars",
    "src": 1
   },
   {
    "value": "77 M$",
    "label": "l'erreur comptable révélée en février",
    "src": 2
   },
   {
    "value": "3 ans",
    "label": "de comptes à revoir par EY, de 2023 à 2025",
    "src": 3
   }
  ],
  "dossiers": [
   "morale-marches"
  ],
  "culture": [],
  "next": [
   {
    "when": "31 décembre 2026",
    "what": "Date limite fixée par le Nasdaq pour rendre les comptes en retard ; l'entreprise demande jusqu'au 26 février 2027 [5]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : le rôle de l'auditeur",
    "text": "Une entreprise cotée écrit elle-même ses comptes. Un cabinet extérieur, l'auditeur, les vérifie : il compte les stocks, interroge les banques, teste les factures. Puis il signe. Sans signature, pas de comptes valables. Et sans comptes valables, la Bourse peut exclure l'action et les banques peuvent réclamer leur argent. C'est pour cela que son départ fait plus peur qu'une mauvaise année (lecture Geonomix)."
   }
  },
  "past": {
   "title": "Quand EY ferme la porte",
   "items": [
    {
     "when": "30 octobre 2024",
     "what": "EY démissionne chez Super Micro, fabricant américain de serveurs : l'action perd 33 % dans la journée, à 33,07 dollars [6].",
     "lesson": "Le lendemain, elle recule encore de 16 % [7]. La première chute n'est pas toujours la dernière (lecture Geonomix)."
    },
    {
     "when": "18 juin 2020",
     "what": "EY refuse de signer les comptes de l'allemand Wirecard : 1,9 milliard d'euros sont introuvables. L'action perd plus de 60 % [8].",
     "lesson": "Une semaine plus tard, le 25 juin, Wirecard dépose le bilan. L'argent n'avait jamais existé [9]."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Hub Group",
     "ticker": "HUBG",
     "move": "−12 %",
     "why": "L'action a fini mercredi en baisse de près de 12 %, après avoir perdu jusqu'à 19 % [1][4]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : la date des comptes, avant tout calcul de valeur.",
   "cours": {
    "name": "Hub Group",
    "unit": "$",
    "points": [
     {
      "d": "22 déc.",
      "v": 20.54,
      "src": 1
     },
     {
      "d": "23 déc. (plus bas)",
      "v": 16.6,
      "src": 1
     }
    ],
    "note": "Le cours du 22 décembre est recalculé à partir de la baisse de 3,94 dollars (calcul Geonomix)."
   },
   "graph": [
    {
     "sym": "HUBG",
     "name": "Hub Group",
     "bench": "^GSPC",
     "at": "2026-12-23"
    }
   ],
   "valo": [
    {
     "value": "Aucun multiple fiable",
     "label": "les bénéfices de 2023 et 2024 vont être corrigés [2]"
    },
    {
     "value": "12 mars 2027",
     "label": "la limite absolue que le Nasdaq peut accorder [5]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Raymond James",
      "stance": "neutre",
      "rating": "conseil abaissé à « performance de marché »",
      "what": "ne recommande plus d'acheter l'action [4]."
     },
     {
      "who": "EY",
      "stance": "vente",
      "what": "refuse de continuer après cette année, à cause de l'enquête et du conseil d'administration [2]."
     }
    ],
    "lecture": "L'un juge l'action, l'autre juge la maison. Quand l'auditeur s'inquiète, l'avis de l'analyste passe au second plan (lecture Geonomix) [2][4]."
   },
   "risques": [
    "Une exclusion du Nasdaq si le délai n'est pas accordé [5].",
    "De nouvelles erreurs découvertes dans les anciens comptes [2].",
    "BDO qui refuserait finalement la mission [3]."
   ]
  },
  "sources": [
   {
    "short": "Seeking Alpha",
    "name": "Seeking Alpha, « Hub Group slumps 19% amid auditor departure over accounting concerns » (23 décembre 2026)",
    "url": "https://seekingalpha.com/news/4686229-hub-group-slumps-19-percent-amid-auditor-departure-over-accounting-concerns"
   },
   {
    "short": "Startup Fortune",
    "name": "Startup Fortune, « Hub Group stock sinks after EY quits as auditor over accounting probe » (décembre 2026)",
    "url": "https://startupfortune.com/hub-group-stock-sinks-after-ey-quits-as-auditor-over-accounting-probe/"
   },
   {
    "short": "Wiseek",
    "name": "Wiseek, « EY Declines Hub Group Reappointment; BDO Approval Subject to Acceptance », d'après le document 8-K déposé à la SEC (décembre 2026)",
    "url": "https://wiseek.ai/ticker/hubg/ey-declines-hub-group-reappointment-bdo-approval-subject-to-acceptance-company-revises-nasdaq-request-000119312526506924/"
   },
   {
    "short": "The Motley Fool",
    "name": "The Motley Fool, « Why Hub Group Stock Dived by Almost 12% Today » (23 décembre 2026)",
    "url": "https://fool.com/investing/2026/12/23/why-hub-group-stock-dived-by-almost-12-today"
   },
   {
    "short": "GuruFocus",
    "name": "GuruFocus, « Hub Group (HUBG) Misses Nasdaq Filing Deadline, Seeks Extension Amid Restatement » (décembre 2026)",
    "url": "https://www.gurufocus.com/news/9252459/hub-group-hubg-misses-nasdaq-filing-deadline-seeks-extension-amid-restatement"
   },
   {
    "short": "AP (ABC News)",
    "name": "ABC News (AP), « Super Micro Computer's shares plunge 33% after server maker's accounting firm quits » (30 octobre 2024)",
    "url": "https://abcnews.go.com/Business/wireStory/super-micro-computers-shares-plunge-after-accounting-firm-115309047"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Super Micro Shares Turn Negative for 2024 After Auditor Resignation » (31 octobre 2024)",
    "url": "https://www.bloomberg.com/news/articles/2024-10-31/super-micro-turns-negative-for-2024-after-auditor-resignation"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Wirecard shares punished as fintech searches for missing $2bn » (18 juin 2020)",
    "url": "https://www.aljazeera.com/ajimpact/wirecard-shares-punished-fintech-searches-missing-2bn-200618140358039.html"
   },
   {
    "short": "ANSA (AFP)",
    "name": "ANSA (AFP), « Accused of 'elaborate' fraud, Wirecard files for insolvency » (25 juin 2020)",
    "url": "https://www.ansa.it/nuova_europa/en/news/sections/news/2020/06/25/accused-of-elaborate-fraud-wirecard-files-for-insolvency_a4a1b0fc-056e-4976-881e-4cf0cd64eb7c.html"
   }
  ]
 },
 {
  "id": "2026-12-25-france-logements-sociaux-sru-sanctions-allegees",
  "date": "2026-12-25",
  "region": "Europe",
  "theme": "eco",
  "level": 2,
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
  "title": "Logement social : l'État demande aux préfets de punir moins fort les communes en retard",
  "summary": "Le ministère du Logement a demandé aux préfets de limiter les sanctions contre les villes qui ne construisent pas assez de logements sociaux. L'amende serait majorée de 100 % au plus, alors que la loi permet d'aller jusqu'à 400 %. Une association juge la consigne illégale [1][2].",
  "points": [
   "La loi SRU oblige certaines communes à atteindre un quota de logements sociaux. Plus des deux tiers d'entre elles, 68 %, ont raté leur objectif pour 2023-2025 [1].",
   "Les préfets doivent signer leurs décisions avant le 30 décembre [3].",
   "Le ministère ne retirera pas non plus aux maires le droit de délivrer les permis de construire, une sanction pourtant prévue [1].",
   "Manuel Domergue, de la Fondation pour le logement, parle de consignes « totalement illégales » [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : une règle sans sanction devient un conseil. Pour une ville riche, payer une amende réduite peut coûter moins cher, politiquement, que construire (lecture Geonomix).",
   "Le ministère défend une position équilibrée : être ferme avec les maires qui refusent, souple avec ceux qui essaient [3]. Beaucoup expliquent que les terrains manquent et que les chantiers coûtent trop cher (lecture Geonomix)."
  ],
  "forMe": "Si tu attends un logement social, la décision compte dans les communes les plus en retard, souvent proches des emplois. Tu peux demander à ta mairie si elle respecte son quota : le bilan est public.",
  "figures": [
   {
    "value": "68 %",
    "label": "des communes concernées ont raté leur objectif 2023-2025",
    "src": 1
   },
   {
    "value": "100 % au lieu de 400 %",
    "label": "la majoration maximale de l'amende",
    "src": 2
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "sources": [
   {
    "short": "Boursorama (AFP)",
    "name": "Boursorama (AFP), « Logements sociaux : le gouvernement demande aux préfets de limiter les sanctions » (24 décembre 2026)",
    "url": "https://www.boursorama.com/immobilier/actualites/logements-sociaux-le-gouvernement-demande-aux-prefets-de-limiter-les-sanctions-a-l-encontre-des-communes-qui-ne-respectent-pas-la-loi-sru-9562b6de58fd06cbb10419568d5e93ec"
   },
   {
    "short": "Libération (NewsAgent)",
    "name": "NewsAgent (Libération), « Loi SRU : le ministère du Logement a demandé aux préfets de limiter les sanctions » (décembre 2026)",
    "url": "https://newsagentdata.com/news/a/1484811178-loi-sru-le-minist-re-du-logement-a-demand-aux-pr-fets-de"
   },
   {
    "short": "Zimo",
    "name": "Zimo, « Loi SRU : le bilan triennal 2023-2025 entre dans sa phase décisive » (2026)",
    "url": "https://www.zimo.fr/blog/immobilier/article/loi-sru-bilan-triennal-2023-2025-arretes-carence-decembre-2026-communes-deficitaires"
   }
  ]
 },
 {
  "id": "2026-12-25-allemagne-plafond-prix-carburant-6-janvier",
  "date": "2026-12-25",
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
  "title": "Allemagne : dès le 6 janvier, l'État fixera lui-même le prix maximum du litre d'essence",
  "summary": "Dans douze jours, les stations-service allemandes ne pourront plus dépasser un prix fixé par l'État. Le Bundesrat, la chambre des régions, a validé la loi le 18 décembre. Le plafond remplace la baisse de taxe en place depuis octobre, qui s'arrête fin décembre [1][2].",
  "points": [
   "Il concerne le diesel, le Super E5 et le Super E10, dans toutes les stations ouvertes au public [1].",
   "Une agence publique calculera le prix maximum chaque jour ouvré. La marge des stations sera limitée : 16,1 centimes par litre pour le diesel et 15,3 pour le Super E5 [2].",
   "Sur l'autoroute, 35 centimes de plus par litre seront autorisés [2].",
   "Le dispositif doit durer jusqu'à fin mars et peut être prolongé [1].",
   "La fédération du secteur, en2x, répond que cela ne règle pas la cause : la crise du détroit d'Ormuz [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'Allemagne, longtemps la première à défendre la liberté des prix, choisit le contrôle. C'est un signe de l'inquiétude politique autour du carburant (lecture Geonomix).",
   "La France a pris un autre chemin, avec la vente à prix coûtant. Le risque du plafond est connu : si le prix permis passe sous le coût réel, des stations ferment ou se retrouvent à sec (lecture Geonomix)."
  ],
  "forMe": "Si tu habites près de la frontière ou si tu traverses l'Allemagne en janvier, compare les prix des deux côtés. Et fais le plein avant l'autoroute : la différence peut atteindre 35 centimes par litre.",
  "figures": [
   {
    "value": "6 janvier",
    "label": "premiers prix maximums dans les stations allemandes",
    "src": 1
   },
   {
    "value": "16,1 centimes",
    "label": "la marge maximale par litre de diesel",
    "src": 2
   }
  ],
  "dossiers": [
   "role-etat",
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "6 janvier 2027",
    "what": "Entrée en application des premiers prix plafonds [1]."
   }
  ],
  "sources": [
   {
    "short": "Rhein-Ruhr aktuell",
    "name": "Rhein-Ruhr aktuell, « Spritpreisbremse beschlossen: Bundesrat gibt grünes Licht » (décembre 2026)",
    "url": "https://rheinruhraktuell.de/spritpreisbremse-beschlossen-bundesrat-gibt-gruenes-licht-fuer-hoechstpreise-an-tankstellen-bonpflicht-faellt-ab-2028/"
   },
   {
    "short": "teltarif.de",
    "name": "teltarif.de, « Spritpreisdeckel beschlossen: Diese Regeln gelten ab Januar 2027 » (décembre 2026)",
    "url": "https://www.teltarif.de/spritpreisdeckel-2027-bundesregierung-spritpreise-tanken/news/107240.html"
   },
   {
    "short": "Bundestag",
    "name": "Bundestag, « Spritpreisdeckel ersetzt Tankrabatt » (décembre 2026)",
    "url": "https://www.bundestag.de/presse/hib/kurzmeldungen-1246444"
   }
  ]
 },
 {
  "id": "2026-12-25-pologne-budget-2027-deficit-281-milliards",
  "date": "2026-12-25",
  "region": "Europe",
  "theme": "eco",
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
  "title": "Pologne : le président signe à contrecœur un budget au déficit record de 281 milliards de zlotys",
  "summary": "Le président polonais Karol Nawrocki a signé le 23 décembre le budget 2027 du gouvernement de Donald Tusk. Il prévoit 977,6 milliards de zlotys de dépenses pour 696,4 milliards de recettes. Son porte-parole précise que cette signature ne vaut pas approbation [1][2].",
  "points": [
   "Le déficit autorisé, 281,2 milliards de zlotys, dépasse de 9,5 milliards celui prévu par la loi de 2026 [2].",
   "Le budget parie sur une croissance de 3 % et une inflation de 2,8 % [2].",
   "La présidence rappelle que la Constitution polonaise ne permet pas de bloquer un budget par un veto [1].",
   "Karol Nawrocki réclame un plan crédible pour redresser les comptes. Le ministre des Finances, Andrzej Domański, défend un budget « des gens, de la sécurité et du développement » [1][3]."
  ],
  "why": [
   "Ce qu'il faut retenir : pour 100 zlotys dépensés, l'État polonais n'en encaisse qu'environ 71 (calcul Geonomix à partir de [2]). Le reste est emprunté.",
   "La Pologne paie cher sa sécurité face à la Russie, avec l'un des plus gros efforts militaires d'Europe. Tant que la croissance reste forte, les prêteurs suivent. Le bras de fer entre le président et Donald Tusk peut les rendre nerveux (lecture Geonomix)."
  ],
  "forMe": "La Pologne est devenue un grand fournisseur de l'Europe : électroménager, batteries, meubles. Une crise budgétaire y toucherait des usines qui travaillent pour nos magasins.",
  "figures": [
   {
    "value": "281,2 Md PLN",
    "label": "le déficit maximal prévu en 2027",
    "src": 2
   },
   {
    "value": "+9,5 Md PLN",
    "label": "par rapport au déficit prévu pour 2026",
    "src": 2
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "sources": [
   {
    "short": "Polskie Radio 24",
    "name": "Polskie Radio 24, « Nawrocki podpisał budżet na 2027 rok. Stawia rządowi warunek » (décembre 2026)",
    "url": "https://polskieradio24.pl/polska/nawrocki-podpisal-budzet-na-2027-rok-stawia-rzadowi-warunek"
   },
   {
    "short": "Bankier.pl",
    "name": "Bankier.pl, « 281,2 mld zł deficytu i rekordowe wydatki. Budżet na 2027 r. z podpisem prezydenta » (décembre 2026)",
    "url": "https://www.bankier.pl/wiadomosc/2812-mld-zl-deficytu-i-rekordowe-wydatki-budzet-na-2027-r-z-podpisem-prezydenta-9243804.html"
   },
   {
    "short": "Wprost",
    "name": "Wprost, « Nawrocki podpisał budżet na 2027 rok. Przedstawił swoje oczekiwania » (décembre 2026)",
    "url": "https://www.wprost.pl/kraj/12541651/nawrocki-podpisal-budzet-na-2027-rok-przedstawil-swoje-oczekiwania.html"
   }
  ]
 },
 {
  "id": "2026-12-25-portugal-greves-fetes-ryanair-trains",
  "date": "2026-12-25",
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
  "title": "Portugal : avions, trains, métro, courrier, les grèves s'enchaînent entre Noël et le Nouvel An",
  "summary": "Les agents au sol qui travaillent pour Ryanair au Portugal cessent le travail les 27 et 28 décembre. Le gouvernement a imposé un service minimum de 86 vols, trop selon leur syndicat. Trains et métros sont aussi menacés jusqu'au réveillon [1][2][3].",
  "points": [
   "Le service minimum couvre les aéroports de Lisbonne, Porto, Faro et Funchal. Le syndicat Sitava estime qu'il représente plus de 30 % de l'activité de la compagnie ces jours-là [1].",
   "Selon le syndicat, Ryanair propose au mieux 2 % d'augmentation, alors que l'inflation est estimée à 3,2 % pour 2026 [1].",
   "Une grève des heures supplémentaires court du 25 décembre au 31 janvier [4].",
   "Un arrêt de travail de 24 heures est annoncé au métro de Lisbonne le 31 décembre [3].",
   "Le courrier, les ordures et le ménage dans les hôpitaux sont aussi touchés pendant les fêtes [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : partout la même demande, un salaire qui suit les prix. Une hausse de 2 % avec 3,2 % d'inflation, c'est une baisse déguisée.",
   "Le moment est choisi pour peser. Le tourisme fait vivre une bonne partie du Portugal, et un avion cloué au sol le 27 décembre se remarque plus qu'en février (lecture Geonomix)."
  ],
  "forMe": "Tu voyages au Portugal dans les prochains jours ? Vérifie ton vol la veille et prends un bagage cabine : ce sont les agents au sol qui font grève. En Europe, un vol annulé donne droit à un remboursement ou à un autre trajet.",
  "figures": [
   {
    "value": "86 vols",
    "label": "protégés par le service minimum les 27 et 28 décembre",
    "src": 1
   },
   {
    "value": "2 % contre 3,2 %",
    "label": "la hausse proposée face à l'inflation, selon le syndicat",
    "src": 1
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "27 et 28 décembre",
    "what": "Grève totale des agents au sol de Ryanair [1]."
   },
   {
    "when": "31 décembre",
    "what": "Grève de 24 heures au métro de Lisbonne [3]."
   }
  ],
  "sources": [
   {
    "short": "Renascença",
    "name": "Renascença, « Sitava critica serviços mínimos definidos pelo Governo para greve da Ryanair » (24 décembre 2026)",
    "url": "https://rr.pt/noticia/pais/2026/12/24/sitava-critica-servicos-minimos-definidos-pelo-goveno-para-greve-da-ryanair/498846/"
   },
   {
    "short": "Diário de Notícias",
    "name": "Diário de Notícias, « Quadra festiva em Portugal marcada por onda de greves » (décembre 2026)",
    "url": "https://www.dn.pt/sociedade/quadra-festiva-em-portugal-marcada-por-onda-de-greves-nos-transportes-e-nos-servios-pblicos"
   },
   {
    "short": "Euronews",
    "name": "Euronews, « Greves ameaçam viagens de Natal e Ano Novo » (21 décembre 2026)",
    "url": "https://pt.euronews.com/2026/12/21/greves-ameacam-viagens-de-natal-e-ano-novo-saiba-com-o-que-pode-contar-em-portugal"
   },
   {
    "short": "ECO",
    "name": "ECO, « Ryanair e EasyJet obrigadas a fazer 204 voos na greve » (24 décembre 2026)",
    "url": "https://eco.sapo.pt/2026/12/24/ryanair-e-easyjet-obrigadas-a-fazer-204-voos-na-greve-sindicato-considera-despacho-vergonhoso"
   }
  ]
 },
 {
  "id": "2026-12-25-italie-ex-ilva-tarente-arvedi-jindal",
  "date": "2026-12-25",
  "region": "Europe",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Europe",
   "Asie"
  ],
  "geo": [
   {
    "name": "Tarente, Italie",
    "label": "Italie",
    "coords": [
     17.247,
     40.4644
    ]
   }
  ],
  "title": "Italie : à Tarente, l'aciérie géante cherche un sauveur, et les habitants descendent dans la rue",
  "summary": "Une centaine d'habitants de Tarente ont manifesté le 23 décembre contre la vente de l'ancienne Ilva au groupe italien Arvedi. Ils veulent la dépollution du site avant de nouveaux fours. Rome négocie seulement avec Arvedi, mais l'indien Jindal vient de revenir avec une offre plus grosse [1][2].",
  "points": [
   "Le 16 décembre, le ministre Adolfo Urso a annoncé une négociation exclusive avec Arvedi. L'État veut vendre d'ici à juillet [3].",
   "Le plan d'Arvedi garderait jusqu'à 5 200 salariés, contre environ 11 500 emplois directs aujourd'hui, selon les syndicats [3].",
   "Jindal Steel International a répondu avec un plan de 7,5 milliards d'euros et 6 000 emplois [2].",
   "La justice a aussi confirmé en octobre l'arrêt des installations à chaud les plus polluantes [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : quel que soit le gagnant, il restera environ la moitié des emplois. Le débat porte sur qui paie la dépollution et qui paie les départs.",
   "L'acier est partout, des voitures aux ponts. L'Europe veut en produire sans charbon, avec des fours électriques. Tarente est le test : peut-on fermer l'ancien sans tuer la ville (lecture Geonomix) ?"
  ],
  "forMe": "L'acier italien entre dans des voitures et des appareils vendus en France. L'affaire rappelle aussi nos propres débats, à Dunkerque ou à Fos : garder l'usine, mais plus propre, et avec quel argent public ?",
  "figures": [
   {
    "value": "5 200 sur 11 500",
    "label": "emplois gardés avec le plan d'Arvedi, selon les syndicats",
    "src": 3
   },
   {
    "value": "7,5 Md€",
    "label": "le plan proposé par l'indien Jindal",
    "src": 2
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "sources": [
   {
    "short": "Il Fatto Quotidiano",
    "name": "Il Fatto Quotidiano, « Protesta ex Ilva Taranto: sit-in contro Arvedi e nuovi forni elettrici » (23 décembre 2026)",
    "url": "https://www.ilfattoquotidiano.it/2026/12/23/ex-ilva-taranto-protesta-arvedi-notizie/8611401/"
   },
   {
    "short": "Primapagina News",
    "name": "Primapagina News, « Ex Ilva, Arvedi tratta in esclusiva ma Jindal rilancia con 6mila posti » (décembre 2026)",
    "url": "https://www.primapaginanews.it/economia/ex-ilva-arvedi-tratta-in-esclusiva-ma-jindal-rilancia-con-6mila-post-24680/"
   },
   {
    "short": "Il Dubbio",
    "name": "Il Dubbio, « Ex Ilva, cessione ad Arvedi entro luglio: i tagli » (décembre 2026)",
    "url": "https://www.ildubbio.news/news/politica/53878/ex-ilva-arvedi-trattativa-esclusiva-taranto-sindacati.html"
   }
  ]
 },
 {
  "id": "2026-12-25-libye-tripoli-rejette-saddam-haftar",
  "date": "2026-12-25",
  "region": "Afrique",
  "theme": "geo",
  "level": 2,
  "zones": [
   "Afrique",
   "Europe"
  ],
  "geo": [
   {
    "name": "Tripoli, Libye",
    "label": "Libye",
    "coords": [
     13.1913,
     32.8872
    ]
   }
  ],
  "title": "Libye : Tripoli refuse Saddam Haftar comme chef de l'armée, Washington l'applaudit",
  "summary": "Le Haut Conseil d'État, basé à Tripoli, a rejeté la nomination de Saddam Haftar à la tête de l'armée. Il dénonce un pouvoir militaire « héréditaire ». Les États-Unis, eux, saluent une chance d'unifier le pays. Le fils avait reçu le commandement de son père le 21 décembre [1][2].",
  "points": [
   "La décision vient du Parlement de l'est du pays, qui a suivi la proposition du maréchal Khalifa Haftar [3].",
   "Le Haut Conseil d'État parle d'une mesure unilatérale qui aggrave les divisions [1].",
   "Il demande à l'ONU et au Conseil de sécurité de ne pas la reconnaître [1].",
   "Les forces armées égyptiennes, elles, ont envoyé leurs félicitations [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : la Libye a deux pouvoirs, l'un à l'est, l'autre à l'ouest. Nommer un chef unique sans l'accord de l'autre camp, c'est afficher une unité qui n'existe pas.",
   "Washington voit en Saddam Haftar un interlocuteur capable de tenir les champs pétroliers. Le risque : si Tripoli se sent mis de côté, les vannes peuvent redevenir une arme, comme sur l'oléoduc rouvert cette semaine (lecture Geonomix)."
  ],
  "forMe": "La Libye vend du pétrole à l'Europe, et c'est aussi un point de départ de bateaux de migrants. Quand les deux camps se disputent, les deux sujets finissent par arriver sur nos côtes et à nos pompes.",
  "figures": [
   {
    "value": "21 décembre",
    "label": "le jour où Khalifa Haftar propose son fils",
    "src": 3
   },
   {
    "value": "2 pouvoirs",
    "label": "se disputent le pays, à l'est et à l'ouest",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "sources": [
   {
    "short": "The Libya Observer",
    "name": "The Libya Observer, « HCS rejects Saddam Haftar's appointment, warns against hereditary military power » (décembre 2026)",
    "url": "https://libyaobserver.ly/news/hcs-rejects-saddam-haftars-appointment-warns-against-hereditary-military-power"
   },
   {
    "short": "Daily News Egypt",
    "name": "Daily News Egypt, « US Welcomes Saddam Haftar's Appointment as Libya's Army Chief Amid Political Dispute » (décembre 2026)",
    "url": "https://africa.dailynewsegypt.com/us-welcomes-saddam-haftars-appointment-as-libyas-army-chief-amid-political-dispute/"
   },
   {
    "short": "The Express Gazette",
    "name": "The Express Gazette, « Saddam Haftar named commander of eastern Libya's army as US pushes for unified force » (décembre 2026)",
    "url": "https://www.express-gazette.com/world/saddam-haftar-named-commander-of-eastern-libya-s-army-as-us-pushes-for-unified-force-324198"
   },
   {
    "short": "Germa",
    "name": "Germa ltd, « Libya: News Highlights 2026 » (décembre 2026)",
    "url": "https://germa2026.substack.com/p/libya-news-highlights-2026-419"
   }
  ]
 },
 {
  "id": "2026-12-25-canada-quebec-economie-croissance-nulle",
  "date": "2026-12-25",
  "region": "Amériques",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Québec, Canada",
    "label": "Canada",
    "coords": [
     -71.2082,
     46.8139
    ]
   }
  ],
  "title": "Canada : l'économie du Québec cale, au pire moment, juste avant l'échéance des droits de douane",
  "summary": "L'économie du Québec n'a pas progressé du tout au troisième trimestre 2026, selon les chiffres publiés cette semaine par l'institut statistique de la province. Dans le même temps, le Canada a gagné 0,5 %. Et la fin du trimestre était encore moins bonne [1].",
  "points": [
   "Le recul s'est accentué : −0,1 % en août, puis −0,3 % en septembre [1].",
   "Les ménages ont pourtant tenu bon, avec 0,5 % de dépenses en plus. Ce sont les entreprises qui ont vidé leurs stocks au lieu de produire [1].",
   "Sur neuf mois, le Québec grandit de 0,4 %, contre 1 % pour tout le Canada [1].",
   "La banque TD prévoit seulement 0,5 % de croissance pour la province en 2026, la plus faible du pays [2].",
   "Le nouveau gouvernement québécois a baissé la taxe sur le carburant de 7 cents par litre depuis le 21 décembre [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : une entreprise qui puise dans ses stocks attend de voir. Elle n'investit pas et n'embauche pas tant qu'elle ne sait pas ce que Washington décidera (lecture Geonomix).",
   "Donald Trump menace de porter à 50 % les droits de douane sur les voitures canadiennes au 1er janvier [4]. L'Ontario serait le premier touché, mais le Québec fournit de l'aluminium et des pièces aux mêmes usines (lecture Geonomix)."
  ],
  "forMe": "Tu penses à un programme vacances-travail ou à des études à Montréal ? Le marché de l'emploi y ralentit. En revanche, un dollar canadien fragile rend le séjour moins cher pour quelqu'un payé en euros (lecture Geonomix).",
  "figures": [
   {
    "value": "0 %",
    "label": "la croissance du Québec au troisième trimestre 2026",
    "src": 1
   },
   {
    "value": "+0,5 %",
    "label": "celle du Canada sur la même période",
    "src": 1
   }
  ],
  "dossiers": [
   "droits-de-douane"
  ],
  "culture": [],
  "next": [
   {
    "when": "1er janvier 2027",
    "what": "Hausse prévue à 50 % des droits américains sur les voitures canadiennes, sauf accord ou report [4]."
   }
  ],
  "sources": [
   {
    "short": "Canada News Media",
    "name": "Canada News Media, « Quebec economy stalled in third quarter, trailing Canada » (décembre 2026)",
    "url": "https://canadanewsmedia.ca/quebec-economy-stalled-third-quarter-gdp"
   },
   {
    "short": "BNN Bloomberg",
    "name": "BNN Bloomberg, « TD releases 2027 economic outlook for each province » (22 décembre 2026)",
    "url": "https://www.bnnbloomberg.ca/business/economics/2026/12/22/frosty-outlook-begins-to-thaw-td-releases-2027-economic-forecast-for-each-province/"
   },
   {
    "short": "Gouvernement du Québec",
    "name": "Gouvernement du Québec, « Update on Québec's Economic and Financial Situation » (décembre 2026)",
    "url": "https://www.quebec.ca/en/news/actualites/detail/update-on-quebecs-economic-and-financial-situation-73466"
   },
   {
    "short": "US News (Reuters)",
    "name": "US News (Reuters), « Trump Could Delay 50% Tariffs on Canadian Vehicles, US Ambassador Says » (17 décembre 2026)",
    "url": "https://www.usnews.com/news/us/articles/2026-12-17/trump-could-delay-50-tariffs-on-canadian-vehicles-us-ambassador-says"
   }
  ]
 },
 {
  "id": "2026-12-25-azerbaidjan-bilasuvar-plus-grande-centrale-solaire-caucase",
  "date": "2026-12-25",
  "region": "Europe",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Europe",
   "Moyen-Orient"
  ],
  "geo": [
   {
    "name": "Bilasuvar, Azerbaïdjan",
    "label": "Azerbaïdjan",
    "coords": [
     48.54,
     39.46
    ]
   }
  ],
  "title": "Azerbaïdjan : le pays du pétrole ouvre la plus grande centrale solaire du Caucase pour vendre plus de gaz",
  "summary": "Le président Ilham Aliyev a inauguré jeudi 24 décembre la centrale solaire de Bilasuvar, dans le sud de l'Azerbaïdjan. Avec 445 mégawatts, c'est la plus grande du Caucase du Sud. Elle a été construite par l'émirati Masdar et le groupe pétrolier public SOCAR [1][2].",
  "points": [
   "Elle doit produire plus de 961 millions de kilowattheures par an, de quoi alimenter plus de 320 000 foyers [1][3].",
   "Elle économisera environ 195 millions de mètres cubes de gaz chaque année [1].",
   "Le financement vient notamment de la Berd, la banque européenne pour la reconstruction, et de deux banques de développement asiatiques. Il avait été bouclé à la COP29 de Bakou, en novembre 2024 [2].",
   "Deux autres projets suivent : 315 mégawatts de solaire à Neftchala et 200 mégawatts d'éolien à Absheron [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : un pays pétrolier n'installe pas du solaire seulement pour le climat. Chaque mètre cube de gaz qu'il ne brûle pas chez lui peut être vendu ailleurs (lecture Geonomix).",
   "L'acheteur est tout trouvé. L'Europe cherche du gaz qui ne vienne ni de Russie ni d'Ormuz, et l'Azerbaïdjan lui en livre déjà par gazoduc. Le volume libéré par cette centrale reste toutefois modeste (lecture Geonomix)."
  ],
  "forMe": "Une petite partie du gaz qui chauffe l'Europe vient de la mer Caspienne. Plus Bakou produit d'électricité avec le soleil, plus il peut en envoyer. L'effet sur ta facture sera minuscule, mais il va dans le bon sens.",
  "figures": [
   {
    "value": "445 MW",
    "label": "la puissance de la centrale de Bilasuvar",
    "src": 1
   },
   {
    "value": "195 M m³",
    "label": "de gaz économisés chaque année",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "sources": [
   {
    "short": "Masdar",
    "name": "Masdar, « Masdar and SOCAR Green inaugurate Azerbaijan's largest solar plant » (24 décembre 2026)",
    "url": "https://masdar.ae/en/news/newsroom/masdar-and-socar-green-inaugurate-azerbaijans-largest-solar-plant"
   },
   {
    "short": "GCC Business News",
    "name": "GCC Business News, « Masdar and SOCAR Green inaugurate Azerbaijan's largest solar plant » (décembre 2026)",
    "url": "https://www.gccbusinessnews.com/masdar-socar-azerbaijan-solar-plant/"
   },
   {
    "short": "Report",
    "name": "Report (Azerbaïdjan), « Bilasuvar solar plant expected to generate enough power for more than 320,000 households » (24 décembre 2026)",
    "url": "https://report.az/en/energy/bilasuvar-solar-plant-expected-to-generate-enough-power-for-more-than-320-000-households"
   }
  ]
 },
 {
  "id": "2026-12-24-etats-unis-chine-treve-prolongee-10-juillet",
  "date": "2026-12-24",
  "region": "Amériques",
  "theme": "mix",
  "zones": [
   "Amérique du Nord",
   "Asie",
   "Europe"
  ],
  "impact": "monde",
  "geo": [
   {
    "name": "Washington, États-Unis",
    "label": "États-Unis",
    "coords": [
     -77.0369,
     38.9072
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
  "title": "États-Unis et Chine se donnent six mois de plus : la trêve commerciale court jusqu'au 10 juillet, Pékin reste vague sur la date",
  "summary": "Le secrétaire américain au Trésor Scott Bessent et le représentant au Commerce Jamieson Greer ont annoncé mercredi 23 décembre que la trêve commerciale avec la Chine est prolongée de six mois. Elle devait s'éteindre le 10 janvier. Elle ira jusqu'au 10 juillet 2027 [1][2].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/President_Donald_Trump_greets_Chinese_President_Xi_Jinping_before_a_bilateral_meeting_at_the_Gimhae_International_Airport_terminal_%2854890669668%29.jpg/1280px-President_Donald_Trump_greets_Chinese_President_Xi_Jinping_before_a_bilateral_meeting_at_the_Gimhae_International_Airport_terminal_%2854890669668%29.jpg",
   "alt": "Donald Trump serre la main de Xi Jinping avant leur rencontre à l'aéroport international de Gimhae, en Corée du Sud, le 30 octobre 2025",
   "caption": "Donald Trump accueille Xi Jinping à l'aéroport de Gimhae, à Busan, en Corée du Sud, le 30 octobre 2025, jour de l'accord prolongé aujourd'hui",
   "credit": "Photo : The White House, domaine public, via Wikimedia Commons"
  },
  "points": [
   "Le texte de base s'appelle l'accord de Busan. Il date d'octobre 2025 et avait déjà été prolongé en septembre [2].",
   "Le marché est simple. Washington s'abstient de nouvelles restrictions technologiques contre la Chine. Pékin s'abstient de bloquer ses exportations de terres rares [2].",
   "La prolongation « évite des perturbations inutiles pour l'économie, pendant que nous intensifions nos efforts pour rétablir des industries essentielles », écrivent les deux responsables américains [1].",
   "Le ministère chinois du Commerce a confirmé une nouvelle prolongation, mais sans donner la date de fin annoncée par Washington [3].",
   "L'annonce surprend : le 15 décembre, Jamieson Greer disait ne pas s'attendre à une prolongation [4].",
   "Dans l'accord d'origine, la Chine s'engageait à acheter au moins 25 millions de tonnes de soja américain par an, de 2026 à 2028 [5].",
   "Les Bourses ont apprécié : le Dow Jones a repassé les 50 000 points mercredi, et le Nikkei japonais gagnait 0,7 % jeudi matin [6][7]."
  ],
  "why": [
   "Ce qu'il faut retenir : les deux premières économies du monde n'ont pas fait la paix, elles ont repoussé la date de la dispute. Les terres rares contre la technologie : chacun garde la main sur le robinet dont l'autre a besoin.",
   "Le vrai danger est ailleurs, sur le bureau de Donald Trump. Le Congrès a voté lundi, à 331 voix contre 0 à la Chambre, une loi qui coupe la Chine des puces d'intelligence artificielle les plus puissantes. Le président répond seulement « on verra » quand on lui demande s'il va la signer [8]. Il craint une « guerre commerciale à grande échelle » [9].",
   "Pékin a prévenu mardi qu'il prendrait des contre-mesures si les États-Unis persistent [8]. Signer cette loi pourrait donc vider la trêve de son contenu, une semaine après l'avoir prolongée (lecture Geonomix).",
   "Pour l'Europe, c'est du temps gagné. Ses usines de voitures, d'éoliennes et d'électronique utilisent des aimants à base de terres rares chinoises. Quand Pékin ferme le robinet pour punir Washington, elles attendent aussi (lecture Geonomix)."
  ],
  "forMe": "Téléphone, voiture électrique, casque audio : tous contiennent des aimants ou des puces pris dans ce bras de fer. Six mois de trêve, c'est six mois de plus sans rupture ni hausse brutale venue de ce côté-là. Mais un gros achat prévu pour l'été 2027 tombera pile à la prochaine échéance.",
  "figures": [
   {
    "value": "6 mois",
    "label": "de trêve en plus, du 10 janvier au 10 juillet 2027",
    "src": 1
   },
   {
    "value": "331 contre 0",
    "label": "le vote de la loi sur les puces, l'autre bombe à retardement",
    "src": 8
   },
   {
    "value": "25 millions de t",
    "label": "de soja américain que la Chine s'est engagée à acheter chaque année",
    "src": 5
   }
  ],
  "dossiers": [
   "droits-de-douane",
   "semi-conducteurs"
  ],
  "culture": [],
  "next": [
   {
    "when": "Vers le 1er janvier 2027",
    "what": "Fin du délai de dix jours laissé à Donald Trump pour signer ou bloquer la loi sur les puces, reçue le 21 décembre [8][9]."
   },
   {
    "when": "10 juillet 2027",
    "what": "Nouvelle fin de la trêve, selon Washington [1]."
   }
  ],
  "sources": [
   {
    "short": "CNBC",
    "name": "CNBC, « Trump's U.S.-China trade truce extended by six months, Bessent says » (23 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html"
   },
   {
    "short": "UPI",
    "name": "UPI, « China, United States extend trade truce by six months » (23 décembre 2026)",
    "url": "https://www.upi.com/Top_News/US/2026/12/23/china-agree-to-extend-trade-truce/2741798064945"
   },
   {
    "short": "Supply Chain Dive",
    "name": "Supply Chain Dive, « US, China extend trade truce by six months as talks continue » (décembre 2026)",
    "url": "https://www.supplychaindive.com/news/us-china-extend-trade-truce-by-six-months-as-talks-continue/886770/"
   },
   {
    "short": "The Daily Letter",
    "name": "The Daily Letter, « Bessent and Greer Extend the China Trade Truce Six Months to July 10, 2027, and Beijing Stays Silent » (23 décembre 2026)",
    "url": "https://dailyletter.us/story/bessent-greer-extend-china-trade-truce-six-months-july-10-2027"
   },
   {
    "short": "China Briefing",
    "name": "China Briefing, « US-China Relations in the Trump 2.0 Era: A Timeline »",
    "url": "https://www.china-briefing.com/news/us-china-relations-in-the-trump-2-0-implications/"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Dow Closes Above 50,000 as Nvidia Rebounds and U.S.-China Truce Is Extended » (23 décembre 2026)",
    "url": "https://finance.yahoo.com/markets/stocks/articles/dow-closes-above-50-000-231032945.html"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Asia stocks gain as U.S.-China trade truce extension lifts sentiment » (24 décembre 2026)",
    "url": "https://investing.com/news/stock-market-news/asia-stocks-gain-as-uschina-trade-truce-extension-lifts-sentiment-5103642"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Trump leaves open whether he'll sign AI chip export control bill » (22 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/22/trump-ai-chip-export-controls-bill-china-nvidia.html"
   },
   {
    "short": "Quartz",
    "name": "Quartz, « Trump warns AI chip export bill could spark a trade war » (23 décembre 2026)",
    "url": "https://qz.com/trump-warns-ai-chip-export-bill-trade-war-122326"
   }
  ]
 },
 {
  "id": "2026-12-24-qatar-methanier-al-shamal-gaz-europe",
  "date": "2026-12-24",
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
    "name": "Doha, Qatar",
    "label": "Qatar",
    "coords": [
     51.531,
     25.2854
    ]
   },
   {
    "name": "Détroit d'Ormuz",
    "label": "Ormuz",
    "coords": [
     56.4,
     26.55
    ]
   }
  ],
  "title": "Un troisième navire de gaz qatari frappé en deux semaines : Doha accuse l'Iran, l'Europe entre en hiver avec des réserves au plus bas",
  "summary": "Le méthanier qatari Al Shamal a été touché mardi 22 décembre dans le Golfe par un projectile, sans faire de blessé. Le Qatar accuse l'Iran et dénonce un « acte hostile ». En Europe, le gaz est brièvement repassé au-dessus de 71 euros le mégawattheure [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/The_Strait_of_Hormuz_connects_the_Gulf_of_Oman_with_the_Persian_Gulf.jpg/1280px-The_Strait_of_Hormuz_connects_the_Gulf_of_Oman_with_the_Persian_Gulf.jpg",
   "alt": "Vue satellite du détroit d'Ormuz, entre la côte iranienne et la péninsule de Musandam (photo de 2022)",
   "caption": "Le détroit d'Ormuz, qui relie le golfe d'Oman au golfe Persique, vu depuis l'espace (photo de la NASA, août 2022)",
   "credit": "Photo : NASA, domaine public, via Wikimedia Commons"
  },
  "points": [
   "L'Al Shamal appartient au qatari Nakilat. C'est un « Q-Flex », un géant fait pour transporter du gaz naturel liquéfié, le GNL [1].",
   "L'armateur parle d'un « objet non identifié » et n'accuse personne. Le ministère qatari des Affaires étrangères, lui, désigne l'Iran et se réserve le droit de prendre « toutes les mesures nécessaires » [2][4].",
   "C'est la troisième attaque contre un navire de Nakilat en un peu plus de deux semaines, après l'Al Kharsaah et l'Umm Slal [3].",
   "Le prix européen du gaz, le TTF, a pris environ 1,7 % mercredi matin, puis il est redescendu sous 70 euros quand Donald Trump a dit n'avoir « aucun plan immédiat » contre l'Iran [3][5].",
   "Le même mercredi, l'Iran affirme qu'au moins quatre pétroliers ont sauté sur des mines à Ormuz. L'armée américaine conteste souvent ce type d'annonce [6][7].",
   "Les réserves de gaz de l'Union européenne étaient pleines à 55,7 % le 19 décembre, le niveau le plus bas pour la saison depuis au moins 2017 [8][9]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'Europe n'achète presque plus de gaz au Qatar, mais elle paie quand même le prix de ces attaques. Le GNL se vend au plus offrant. Quand un bateau manque en Asie, les acheteurs asiatiques se tournent vers les cargaisons américaines que l'Europe comptait recevoir.",
   "Les chiffres le montrent. La part du Qatar dans le GNL importé par l'Europe est tombée à 0,3 % au deuxième trimestre, contre 10,1 % fin 2025. Les États-Unis en fournissent maintenant 60 % [10]. Et pourtant le gaz a coûté presque 70 % de plus entre mars et octobre 2026 qu'un an plus tôt, selon l'Agence internationale de l'énergie [11].",
   "La facture arrive en France. Le prix repère de la Commission de régulation de l'énergie est passé de 194,90 à 206,26 euros le mégawattheure au 1er décembre, soit 5,8 % de plus en un mois [11].",
   "Pour Doha, c'est un virage. Le Qatar joue d'habitude les médiateurs et parle avec Téhéran. L'accuser publiquement réduit encore le nombre de pays capables de négocier une sortie de crise (lecture Geonomix)."
  ],
  "forMe": "Si tu te chauffes au gaz avec un contrat indexé, ta facture suit ces attaques avec un ou deux mois de retard. Regarde si ton contrat est à prix fixe ou variable. Avec des réserves à moitié pleines fin décembre, un coup de froid en février ferait plus mal que l'an dernier.",
  "figures": [
   {
    "value": "3 méthaniers",
    "label": "de Nakilat touchés en un peu plus de deux semaines",
    "src": 3
   },
   {
    "value": "55,7 %",
    "label": "le remplissage des réserves de gaz européennes au 19 décembre",
    "src": 8
   },
   {
    "value": "+5,8 %",
    "label": "la hausse du prix repère du gaz en France en décembre",
    "src": 11
   }
  ],
  "dossiers": [
   "routes-maritimes",
   "inflation-taux"
  ],
  "culture": [],
  "deep": {
   "numbers": {
    "title": "Ce que ça coûte",
    "items": [
     {
      "value": "≈ 70 €",
      "label": "le mégawattheure de gaz en Europe le 23 décembre [5]",
      "src": 5
     },
     {
      "value": "206,26 €",
      "label": "le mégawattheure pour un ménage français au 1er décembre, taxes comprises [11]",
      "src": 11
     },
     {
      "value": "60 %",
      "label": "du GNL importé par l'UE vient désormais des États-Unis [10]",
      "src": 10
     }
    ]
   }
  },
  "sources": [
   {
    "short": "TradeWinds",
    "name": "TradeWinds, « Iranian attack hits third Nakilat LNG carrier in Gulf this month » (décembre 2026)",
    "url": "https://www.tradewindsnews.com/gas/iranian-attack-hits-third-nakilat-lng-carrier-in-gulf-this-month/2-1-2093052"
   },
   {
    "short": "Thursday Times",
    "name": "The Thursday Times, « Qatar accuses Iran of attacking LNG carrier Al Shamal, calls it hostile act » (24 décembre 2026)",
    "url": "https://thursdaytimes.com/2026/12/24/news/international/qatar-accuses-iran-attack-lng-carrier-al-shamal/"
   },
   {
    "short": "FinScans",
    "name": "FinScans, « European Gas Prices Rally Above €71/MWh After LNG Tanker Attacks Near Hormuz » (23 décembre 2026)",
    "url": "https://finscans.com/news/2026/12/23/european-gas-prices-rally-above-71mwh-after-lng-tanker"
   },
   {
    "short": "Al Bawaba",
    "name": "Al Bawaba, « Qatari LNG tanker Al Shamal hit by unidentified projectile in Arabian Gulf » (décembre 2026)",
    "url": "https://www.albawaba.com/news/qatari-lng-tanker-al-shamal-hit-1643936"
   },
   {
    "short": "Unbiased Headlines",
    "name": "Unbiased Headlines, « European Gas Hovers Near €70/MWh After Two LNG Carriers Are Hit Near Hormuz, Third Nakilat Ship Struck in Two Weeks » (23 décembre 2026)",
    "url": "https://unbiasedheadlines.com/article/european-gas-hovers-near-70mwh-after-two-lng-carriers-are-hit-near-hormuz-third"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, direct « Iran war live: Houthi drones target Riyadh; 4 tankers ablaze in Hormuz » (24 décembre 2026)",
    "url": "https://www.aljazeera.com/news/liveblog/2026/12/24/iran-war-live-houthi-drones-target-riyadh-four-tankers-ablaze-in-hormuz"
   },
   {
    "short": "OilPrice",
    "name": "OilPrice, « Iran Reports Another Oil Tanker Ablaze Near the Strait of Hormuz » (décembre 2026)",
    "url": "https://oilprice.com/Latest-Energy-News/World-News/Iran-Reports-Another-Oil-Tanker-Ablaze-Near-the-Strait-of-Hormuz.html"
   },
   {
    "short": "Gaslevel.eu",
    "name": "Gaslevel.eu, remplissage des stockages de gaz de l'UE d'après Gas Infrastructure Europe (19 décembre 2026)",
    "url": "https://www.gaslevel.eu/"
   },
   {
    "short": "ENGIE EnergyScan",
    "name": "ENGIE EnergyScan, « Europe gas storage levels: weekly fullness rate tracker and analysis » (décembre 2026)",
    "url": "https://energyscan.engie.com/trackers/europe-gas-storage-levels-weekly-fullness-rate-tracker-and-analysis/"
   },
   {
    "short": "ObservAlgérie",
    "name": "ObservAlgérie, « Gaz naturel : comment l'Algérie compense le recul du Qatar en Europe », d'après Eurostat (22 septembre 2026)",
    "url": "https://observalgerie.com/2026/09/22/economie/gaz-naturel-comment-lalgerie-compense-le-recul-du-qatar-en-europe"
   },
   {
    "short": "Économie Matin",
    "name": "Économie Matin, « Gaz : les méthaniers du Qatar repartent, mais le prix repère augmente de 5,8 % en décembre », d'après la CRE et l'AIE (décembre 2026)",
    "url": "https://www.economiematin.fr/gaz-decembre-2026-prix-repere-58-hausse-ormuz"
   }
  ]
 },
 {
  "id": "2026-12-24-ukraine-frappes-treve-de-noel-commence",
  "date": "2026-12-24",
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe",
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
   }
  ],
  "title": "Ukraine : au moins 20 morts sous les missiles russes, puis le silence. La trêve de Noël a commencé dans la nuit",
  "summary": "Quelques heures avant la trêve de Noël, la Russie a lancé mercredi 23 décembre l'une de ses grosses attaques sur l'Ukraine : au moins 20 morts, à Kiev et dans d'autres villes. Le cessez-le-feu de 48 heures est entré en vigueur dans la soirée, à 23 h 01 heure de Kiev [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/National_Opera_of_Ukraine_P1150634.jpg/1280px-National_Opera_of_Ukraine_P1150634.jpg",
   "alt": "La façade de l'Opéra national d'Ukraine, rue Volodymyrska, à Kiev, en septembre 2015",
   "caption": "L'Opéra national d'Ukraine, dans le centre de Kiev, le 12 septembre 2015 (photo d'archives, avant la guerre à grande échelle)",
   "credit": "Photo : Posterrr, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "points": [
   "Volodymyr Zelensky, le président ukrainien, compte 36 missiles balistiques, 40 missiles de croisière ou tirés d'avions et plus de 240 drones [2].",
   "À Kiev, au moins sept personnes sont mortes et 30 ont été blessées. Des quartiers ont perdu le courant, le chauffage et l'eau [4].",
   "Les bureaux du Comité international de la Croix-Rouge, au centre de la capitale, ont été touchés. L'organisation condamne la frappe et signale un blessé léger [4].",
   "Peu de missiles balistiques ont été arrêtés, faute d'intercepteurs, reconnaît Volodymyr Zelensky [4].",
   "La trêve dure jusqu'au vendredi 25 décembre au soir. C'est la première de trois pauses de 48 heures négociées avec les États-Unis, avec le Nouvel An et le Noël orthodoxe, du 6 au 8 janvier [3][5].",
   "Les deux camps menacent déjà. Dmitri Peskov, porte-parole du Kremlin, promet une réponse « massive » et « immédiate » en cas de violation. Zelensky dit que l'Ukraine « répondra de la même façon » [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : une trêve de deux jours ne met pas fin à une guerre, mais elle sert de test. Si trois pauses tiennent d'ici le 8 janvier, l'idée d'un arrêt plus long devient crédible. Kiev propose déjà de continuer après cette date [6].",
   "Le passé invite à la prudence. En avril 2025, pour Pâques, Moscou avait annoncé une trêve. Zelensky avait accusé la Russie de la violer presque aussitôt, et Vladimir Poutine avait reproché à l'Ukraine plus de cent attaques [7].",
   "Pourquoi frapper si fort juste avant ? Une hypothèse : chacun veut entrer dans la pause en position de force. En visant l'électricité et le chauffage en plein hiver, Moscou fait aussi durer les effets de l'attaque pendant la trêve (lecture Geonomix).",
   "Le point faible de l'Ukraine reste la défense contre les missiles balistiques. Les intercepteurs coûtent cher, sont produits en petit nombre, et la guerre avec l'Iran en consomme aussi beaucoup au Moyen-Orient (lecture Geonomix)."
  ],
  "forMe": "L'aide à l'Ukraine pèse sur les budgets européens, donc sur le tien. Une trêve qui s'installe ferait baisser le prix du blé, de l'énergie et le besoin d'armes. Une trêve ratée ferait l'inverse. La réponse se lira dès ce week-end.",
  "figures": [
   {
    "value": "20 morts",
    "label": "au moins, dans les heures qui ont précédé la trêve",
    "src": 1
   },
   {
    "value": "76 missiles",
    "label": "dont 36 balistiques, plus de 240 drones en une attaque",
    "src": 2
   },
   {
    "value": "48 heures",
    "label": "la durée de la première des trois trêves",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "25 décembre au soir",
    "what": "Fin de la première trêve de 48 heures [3]."
   },
   {
    "when": "6 au 8 janvier",
    "what": "Troisième pause prévue, pour le Noël orthodoxe [5]."
   }
  ],
  "sources": [
   {
    "short": "Reuters (Yahoo)",
    "name": "Yahoo News (Reuters), « Russian missile attacks on Ukraine kill at least 20 people, hours before Christmas ceasefire » (23 décembre 2026)",
    "url": "https://www.yahoo.com/news/world/articles/russia-launches-heavy-missile-attack-090558152.html"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Russian strikes kill at least 20 across Ukraine before Christmas ceasefire » (23 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/23/russian-strikes-kill-at-least-7-in-kyiv-hours-before-christmas-ceasefire"
   },
   {
    "short": "Gulf News",
    "name": "Gulf News, « Ukraine and Russia Begin Fragile Christmas Truce Amid Escalating Tensions » (24 décembre 2026)",
    "url": "https://gulfnews.com/world/europe/ukraine-truce-starts-after-day-of-massive-russian-attacks-1.500794507"
   },
   {
    "short": "Kyiv Independent",
    "name": "The Kyiv Independent, « 'Utterly senseless evil' — Russia pounds Kyiv in waves of attacks » (23 décembre 2026)",
    "url": "https://kyivindependent.com/fires-blackouts-reported-across-kyiv-as-russia-strikes-ahead-of-christmas-truce/"
   },
   {
    "short": "AOL",
    "name": "AOL, « Russian attacks on Ukraine kill at least 10 ahead of Christmas truce, officials say » (23 décembre 2026)",
    "url": "https://www.aol.co.uk/articles/russian-attacks-ukraine-kill-least-063842000.html"
   },
   {
    "short": "France 24",
    "name": "France 24, direct « Christmas ceasefire begins after hourslong Russian barrage on Ukraine » (23 décembre 2026)",
    "url": "https://www.france24.com/en/europe/20261223-live-russian-ballistic-missiles-strike-kyiv-and-zaporizhzhia-ahead-of-holiday-ceasefires"
   },
   {
    "short": "Malay Mail",
    "name": "Malay Mail, « Ceasefire in question: Zelensky says Russian forces continue shelling and assaults despite Putin's Easter truce » (20 avril 2025)",
    "url": "https://www.malaymail.com/news/world/2025/04/20/ceasefire-in-question-zelensky-says-russian-forces-continue-shelling-and-assaults-despite-putins-easter-truce/173835"
   }
  ]
 },
 {
  "id": "2026-12-24-france-intermarche-danone-magnum-kronenbourg",
  "date": "2026-12-24",
  "region": "Europe",
  "theme": "eco",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Bondoufle, France",
    "label": "France",
    "coords": [
     2.379,
     48.613
    ]
   }
  ],
  "title": "Danone, Magnum, Kronenbourg : Intermarché arrête de commander certains produits et relance la guerre des prix",
  "summary": "Des yaourts, des glaces, des bières et des biscuits de grandes marques vont manquer chez Intermarché et Netto. Leur centrale d'achats européenne, Everest, a cessé de commander certaines références de Danone, Magnum, Mondelez et Kronenbourg, faute d'accord sur les prix. Le distributeur l'a confirmé mercredi 23 décembre [1][2].",
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Intermarche%2C_Villefranche-sur-Mer_%2820260619-IMG_3729%29.jpg/1280px-Intermarche%2C_Villefranche-sur-Mer_%2820260619-IMG_3729%29.jpg",
   "alt": "Un magasin Intermarché à Villefranche-sur-Mer, dans les Alpes-Maritimes",
   "caption": "Un magasin Intermarché à Villefranche-sur-Mer (Alpes-Maritimes), le 19 juin 2026",
   "credit": "Photo : Matti Blume, CC BY-SA 4.0, via Wikimedia Commons"
  },
  "points": [
   "L'information a été révélée par La Lettre, puis confirmée à l'AFP par Intermarché, qui ne donne pas la liste des produits ni des marques [1][3].",
   "« La négociation n'a pas abouti entre Everest et certaines grandes multinationales à l'issue de multiples rendez-vous », explique l'enseigne [3].",
   "La consigne vient d'une note interne signée par Christophe Chineau, président de l'enseigne Intermarché. Elle parle de « plans d'affaires dégradés » : en clair, des commandes réduites [2].",
   "Everest négocie avec les 50 plus grands fournisseurs internationaux. Elle travaille aussi pour Auchan et Casino [1][4].",
   "Un fournisseur, cité par La Lettre, dénonce des retraits « brutaux » et des négociations « délocalisées » contraires au droit français [1][2].",
   "On ne sait pas quelle hausse les industriels demandaient, ni ce que le distributeur acceptait de payer [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : vider un rayon est une arme de négociation. Le magasin perd des ventes, la marque aussi, et chacun parie que l'autre craquera le premier.",
   "Le moment n'est pas un hasard. Les prix de l'année se discutent en général entre décembre et mars [4]. Un distributeur qui montre les dents dès Noël envoie un message à tous ses autres fournisseurs (lecture Geonomix).",
   "Pourquoi une centrale à l'étranger ? En achetant pour plusieurs pays et plusieurs enseignes, elle pèse plus lourd face à des géants mondiaux. Mais la loi française protège les fournisseurs, avec des règles que des centrales européennes sont accusées de contourner. Une commission d'enquête du Sénat l'a écrit dans son rapport du 19 mai 2026 [4].",
   "Qui gagne à la fin ? Le client, si la marque cède. Le producteur de lait ou de houblon, lui, risque de payer la note : quand l'industriel vend moins cher, il cherche à acheter moins cher (lecture Geonomix)."
  ],
  "forMe": "Si ton yaourt ou ta glace habituelle disparaît du rayon, ce n'est pas une pénurie, c'est une négociation. Compare avec la marque du distributeur ou un autre magasin. En général, ces produits reviennent quand un accord est signé, mais pas toujours au même prix.",
  "figures": [
   {
    "value": "4 groupes",
    "label": "visés : Danone, Magnum, Mondelez et Kronenbourg",
    "src": 1
   },
   {
    "value": "50",
    "label": "grands fournisseurs mondiaux négocient avec Everest",
    "src": 3
   },
   {
    "value": "4 enseignes",
    "label": "passent par la centrale : Intermarché, Netto, Auchan et Casino",
    "src": 1
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "markets": {
   "items": [
    {
     "name": "Danone",
     "ticker": "BN",
     "why": "Certaines de ses références ne sont plus commandées par la centrale d'Intermarché et Netto [1]."
    },
    {
     "name": "Mondelez",
     "ticker": "MDLZ",
     "why": "Le géant américain des biscuits et du chocolat est cité parmi les quatre groupes visés [1]."
    },
    {
     "name": "Magnum Ice Cream",
     "ticker": "MICC",
     "why": "Le fabricant de glaces fait aussi partie des marques touchées [1]."
    },
    {
     "name": "Carlsberg",
     "ticker": "CARL-B",
     "why": "Le brasseur danois est la maison mère de Kronenbourg, citée par La Lettre [1]."
    }
   ]
  },
  "sources": [
   {
    "short": "Boursorama (AFP)",
    "name": "Boursorama (AFP), « Des produits Danone, Magnum, Mondelez et Kronenbourg bientôt plus en rayons chez Intermarché » (23 décembre 2026)",
    "url": "https://www.boursorama.com/bourse/actualites/des-produits-danone-magnum-mondelez-et-kronenbourg-bientot-plus-en-rayons-chez-intermarche-7eb3ebe31fc079e7eb1922d3ff7be64f"
   },
   {
    "short": "Olivier Dauvers",
    "name": "Olivier Dauvers, « Via la centrale Everest, Intermarché sanctionne déjà ses fournisseurs ! » (23 décembre 2026)",
    "url": "https://www.olivierdauvers.fr/2026/12/23/via-la-centrale-everest-intermarche-sanctionne-deja-ses-fournisseurs-la-preuve-en-infographies/"
   },
   {
    "short": "Urban Hit",
    "name": "Urban Hit, « Intermarché arrête de commander Danone, Magnum et Mondelez » (décembre 2026)",
    "url": "https://www.urbanhit.fr/press/intermarche-arrete-de-commander-des-produits-danone-magnum-mondelez-et-kronenbourg"
   },
   {
    "short": "Économie Matin",
    "name": "Économie Matin, « Intermarché et Netto arrêtent certaines commandes : quels produits risquent de disparaître ? » (décembre 2026)",
    "url": "https://www.economiematin.fr/intermarche-netto-everest-arret-commandes-grandes-marques"
   },
   {
    "short": "Économie Matin",
    "name": "Économie Matin, « Intermarché se fâche à nouveau avec Danone sur les prix » (décembre 2026)",
    "url": "https://economiematin.fr/intermarche-danone-prix-negociations-commandes"
   }
  ]
 },
 {
  "id": "2026-12-24-espagne-congres-alvarez-de-toledo-186-voix",
  "date": "2026-12-24",
  "region": "Europe",
  "theme": "geo",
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
  "title": "Espagne : la droite et Vox prennent les commandes du Parlement, Feijóo attend l'appel du roi",
  "summary": "Le nouveau Congrès espagnol s'est réuni pour la première fois mercredi 23 décembre à Madrid. Il a élu présidente Cayetana Álvarez de Toledo, du Parti populaire (PP), avec 186 voix sur 350, grâce à l'accord entre le PP et l'extrême droite de Vox [1][2].",
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Congreso_Nacional_del_PP_2025_-_Cayetana_%C3%81lvarez_de_Toledo_y_Ester_Mu%C3%B1oz.jpg/1280px-Congreso_Nacional_del_PP_2025_-_Cayetana_%C3%81lvarez_de_Toledo_y_Ester_Mu%C3%B1oz.jpg",
   "alt": "Cayetana Álvarez de Toledo et Ester Muñoz lors du congrès du Parti populaire en 2025",
   "caption": "Cayetana Álvarez de Toledo avec Ester Muñoz, au congrès national du Parti populaire, en 2025",
   "credit": "Photo : PP Comunidad de Madrid, CC BY 4.0, via Wikimedia Commons"
  },
  "points": [
   "Les 186 voix sont celles du PP, de Vox et du petit parti navarrais UPN. La majorité absolue est à 176 [1][3].",
   "La socialiste Francina Armengol, présidente sortante, devient l'une des quatre vice-présidences, aux côtés de MM. Simancas et De Olano et d'un quatrième élu, Millán [1].",
   "Au Sénat, Pedro Rollán, du PP, garde la présidence [2].",
   "Alberto Núñez Feijóo, chef du PP, parle de « la première pierre du changement ». Il place son élection comme chef du gouvernement dans la semaine du 11 janvier [1].",
   "Il assure que les discussions avec Vox vont « bien » [1].",
   "Le roi Felipe VI ouvre lundi 28 décembre ses consultations avec les partis. Il devra ensuite désigner un candidat [1][2].",
   "Les législatives anticipées du 29 novembre ont donné plus de 130 sièges au PP et 52 à Vox, qui en gagne 19 [3][4]."
  ],
  "why": [
   "Ce qu'il faut retenir : ce vote était la répétition générale. En Espagne, celui qui fait élire le président du Congrès a en général les voix pour gouverner. Le compte y est, avec dix sièges d'avance.",
   "Le prix de ces voix n'est pas encore connu. Vox et le PP négocient toujours leur programme commun. Immigration, impôts, climat, langues régionales : ce sont ses 52 élus qui rendent la majorité possible (lecture Geonomix).",
   "La présidente du Congrès n'a pas qu'un rôle d'honneur. Elle fixe l'ordre du jour et la date du débat d'investiture [2]. Cayetana Álvarez de Toledo est connue pour son style offensif contre la gauche et les indépendantistes (lecture Geonomix).",
   "L'Union européenne regarde de près. L'Espagne est sa quatrième économie. Après l'Italie, un deuxième grand pays du sud pourrait être gouverné avec l'appui de l'extrême droite, ce qui pèsera sur les votes européens concernant le climat et les migrations (lecture Geonomix)."
  ],
  "forMe": "Si tu vis, étudies ou travailles en Espagne, rien ne change avant janvier : le gouvernement Sánchez gère les affaires courantes. Ensuite, surveille trois choses : les impôts, les aides au logement et au transport, et les règles de séjour.",
  "figures": [
   {
    "value": "186 voix sur 350",
    "label": "pour Cayetana Álvarez de Toledo",
    "src": 1
   },
   {
    "value": "176",
    "label": "la majorité absolue au Congrès",
    "src": 3
   },
   {
    "value": "52 sièges",
    "label": "pour Vox, soit 19 de plus qu'avant",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "28 et 29 décembre",
    "what": "Consultations du roi avec les partis [2]."
   },
   {
    "when": "Semaine du 11 janvier",
    "what": "Vote d'investiture espéré par Alberto Núñez Feijóo [1]."
   }
  ],
  "sources": [
   {
    "short": "The Objective",
    "name": "The Objective, direct « Así te hemos contado la constitución de las nuevas Cortes: PP y Vox consolidan su mayoría » (23 décembre 2026)",
    "url": "https://theobjective.com/espana/politica/2026-12-23/constitucion-nuevas-cortes-pp-vox/directo/"
   },
   {
    "short": "El Progreso",
    "name": "El Progreso, direct « Arranca la XVI legislatura con la constitución del Congreso y el Senado » (23 décembre 2026)",
    "url": "https://www.elprogreso.es/espana/directo-arranca-xvi-legislatura-constitucion-congreso-senado/202612230831162022775.html"
   },
   {
    "short": "Conflits",
    "name": "Revue Conflits, « Espagne : la droite remporte les élections » (novembre 2026)",
    "url": "https://www.revueconflits.com/espagne-la-droite-remporte-les-elections/"
   },
   {
    "short": "France 24",
    "name": "France 24, « Élections en Espagne : la droite obtient la majorité absolue avec l'extrême droite de Vox » (30 novembre 2026)",
    "url": "https://www.france24.com/fr/europe/20261130-elections-legislatives-espagne-pp-alberto-nunez-feijoo-obtient-majorite-absolue-vox-sanchez-pedro-psoe-abascal"
   }
  ]
 },
 {
  "id": "2026-12-24-france-edf-orano-10-milliards-uranium",
  "date": "2026-12-24",
  "region": "Europe",
  "theme": "eco",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "La Hague, Manche, France",
    "label": "France",
    "coords": [
     -1.881,
     49.679
    ]
   }
  ],
  "title": "Nucléaire : EDF signe plus de 10 milliards d'euros de contrats avec Orano pour garantir son combustible après 2040",
  "summary": "EDF et Orano ont annoncé mercredi 23 décembre plus de 10 milliards d'euros de contrats. Objectif : assurer le combustible des centrales françaises au-delà de 2040, de la préparation de l'uranium au recyclage. Les deux entreprises sont contrôlées par l'État [1][2].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Chinon_nuclear_power_plant.JPG/1280px-Chinon_nuclear_power_plant.JPG",
   "alt": "La centrale nucléaire de Chinon vue depuis l'autre rive de la Loire, en novembre 2008",
   "caption": "La centrale nucléaire de Chinon (Indre-et-Loire), exploitée par EDF, vue de la Loire en novembre 2008 (photo d'archives)",
   "credit": "Photo : Duch.gege, CC BY-SA 3.0, via Wikimedia Commons"
  },
  "points": [
   "Le premier bloc concerne la conversion et l'enrichissement de l'uranium. Il couvre « une part significative » des besoins d'EDF au-delà de 2040 [2][3].",
   "Le deuxième prolonge le recyclage de 2027 à 2031 : traitement des combustibles usés à La Hague, dans la Manche, et fabrication de MOX à Melox, dans le Gard [2].",
   "Le troisième prépare la suite, un projet appelé « Aval du futur » : une nouvelle piscine pour stocker les combustibles usés et une nouvelle usine de MOX, toutes deux à La Hague [2].",
   "Bernard Fontana, PDG d'EDF, estime que ces accords sécurisent l'approvisionnement du parc [2].",
   "Nicolas Maes, directeur général d'Orano, parle d'une énergie « compétitive, décarbonée et souveraine » [1].",
   "En 2024, Orano prévoyait l'ouverture de l'usine de MOX au début des années 2040, puis une nouvelle usine de traitement entre 2045 et 2050 [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : une centrale nucléaire ne brûle pas de l'uranium brut. Il faut le convertir en gaz, l'enrichir, puis en faire des pastilles. Celui qui contrôle ces étapes contrôle ton électricité.",
   "C'est la leçon de la guerre en Ukraine. Une note parlementaire de 2023 indiquait qu'EDF avait acheté 290 tonnes d'uranium enrichi à la Russie en un an, près d'un tiers de sa consommation, d'après des données douanières [5]. Le gouvernement répondait que la France n'en dépendait pas pour faire tourner ses centrales. Un contrat aussi long avec Orano réduit ce débat (lecture Geonomix).",
   "Le calendrier colle aussi avec les nouveaux réacteurs. Le 9 décembre, Emmanuel Macron a choisi les sites de huit EPR2 supplémentaires. Un réacteur prévu pour soixante ans ou plus n'a de sens que si son combustible est assuré (lecture Geonomix).",
   "Le recyclage, lui, reste discuté. Le MOX réutilise le plutonium des combustibles usés, ce qui économise de l'uranium. Mais il coûte cher en usines, et la saturation des piscines de La Hague est un souci depuis des années (lecture Geonomix)."
  ],
  "forMe": "Le combustible ne pèse qu'une petite partie du prix du courant nucléaire, contrairement au gaz. Un contrat long aide donc à garder des tarifs stables. Et côté emploi, la Manche et le Gard y gagnent de la visibilité jusqu'en 2031 au moins.",
  "figures": [
   {
    "value": "10 Md€",
    "label": "de contrats, et même un peu plus, entre EDF et Orano",
    "src": 1
   },
   {
    "value": "2040",
    "label": "l'horizon au-delà duquel le combustible est en partie garanti",
    "src": 2
   },
   {
    "value": "2027-2031",
    "label": "la période de recyclage prolongée à La Hague et Melox",
    "src": 2
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [
   {
    "when": "2027",
    "what": "Début du nouvel avenant sur le traitement et le recyclage, jusqu'en 2031 [2]."
   }
  ],
  "sources": [
   {
    "short": "AFP (Orange)",
    "name": "Orange Actu (AFP), « Nucléaire : EDF et Orano signent plus de 10 Mds EUR de contrats pour sécuriser le combustible au-delà de 2040 » (23 décembre 2026)",
    "url": "https://actu.orange.fr/economie/nucleaire-edf-et-orano-signent-plus-de-10-mds-eur-de-contrats-pour-securiser-le-combustible-au-dela-de-2040-CNT000002uiNuZ.html"
   },
   {
    "short": "EDF (GlobeNewswire)",
    "name": "EDF et Orano, communiqué « Orano et EDF sécurisent le cycle du combustible nucléaire au-delà de 2040 » (23 décembre 2026)",
    "url": "https://www.globenewswire.com/news-release/2026/12/23/3427072/0/fr/edf-orano-et-edf-s%C3%A9curisent-le-cycle-du-combustible-nucl%C3%A9aire-au-del%C3%A0-de-2040.html"
   },
   {
    "short": "ABC Bourse",
    "name": "ABC Bourse, « EDF et Orano signent des contrats de plus de 10 milliards d'euros dans le nucléaire » (décembre 2026)",
    "url": "https://www.abcbourse.com/marches/edf-et-orano-signent-des-contrats-de-plus-de-10-milliards-deuros-dans-le-nuclea_708099"
   },
   {
    "short": "Orano (Business Wire)",
    "name": "Orano, communiqué sur les nouvelles usines de La Hague (Business Wire, 7 mars 2024)",
    "url": "https://www.businesswire.com/news/home/20240307798663/fr"
   },
   {
    "short": "Assemblée nationale",
    "name": "Assemblée nationale, amendement n° 249, chiffres sur l'uranium enrichi acheté à la Russie (2023)",
    "url": "https://www.assemblee-nationale.fr/dyn/16/amendements/0917/AN/249.pdf"
   }
  ]
 },
 {
  "id": "2026-12-24-france-soldes-hiver-cinq-semaines",
  "date": "2026-12-24",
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
  "title": "Soldes d'hiver : l'État ajoute une semaine pour aider les commerçants touchés par les manifestations, qui demandaient autre chose",
  "summary": "Les soldes d'hiver dureront cinq semaines au lieu de quatre, du mercredi 6 janvier au mardi 9 février 2027. Un arrêté du 22 décembre l'a fixé, à titre exceptionnel. Le Premier ministre Sébastien Lecornu veut soulager les magasins de centre-ville après un automne de manifestations [1][2].",
  "image": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/4/45/S%C3%A9bastien_Lecornu%2C_April_2025.jpg",
   "alt": "Sébastien Lecornu, le 3 avril 2025",
   "caption": "Sébastien Lecornu, Premier ministre, qui a annoncé la semaine de soldes en plus, ici le 3 avril 2025",
   "credit": "Photo : Polish presidency of the Council of the EU 2025, domaine public, via Wikimedia Commons"
  },
  "points": [
   "Sébastien Lecornu l'a annoncé lundi 21 décembre sur X. L'arrêté devait être signé avant Noël par Serge Papin, le ministre du Commerce [2].",
   "En Meurthe-et-Moselle, dans la Meuse, en Moselle et dans les Vosges, les soldes commencent dès le samedi 2 janvier [1].",
   "Le samedi 19 décembre, jour du « Noël du peuple », l'activité a reculé d'environ 40 % par rapport au dernier samedi avant Noël 2025, selon CCI France [3].",
   "Le 17 octobre et le 19 décembre, les deux journées les plus coûteuses pour les magasins, sont tombés un samedi, le jour où l'on vend le plus [4].",
   "Les premiers retours évoquent des ventes de Noël en baisse d'environ 20 % sur un an, et jusqu'à 30 % pour certains commerces [5].",
   "Pierre Bosche, président de la Confédération des commerçants de France, demandait autre chose : décaler le début des soldes de trois semaines, pas les allonger [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : une semaine de soldes en plus aide à vider les stocks, pas à gagner de l'argent. Le magasin vend davantage, mais avec une marge plus faible sur chaque article.",
   "C'est tout le désaccord. En repoussant le début de trois semaines, les commerçants auraient eu le temps de vendre au prix normal ce que les clients n'ont pas acheté en décembre. Commencer le 6 janvier et finir plus tard les pousse au contraire à brader plus longtemps (lecture Geonomix).",
   "Le choix de l'État se comprend aussi : la mesure ne coûte rien au budget. Il vient d'être adopté au forceps par l'article 49.3, avec un déficit visé à 5 % du PIB. Il reste peu de place pour des aides directes (lecture Geonomix).",
   "Les petits commerces sont les plus fragiles. Une grande chaîne compense une mauvaise journée à Paris avec ses ventes en ligne. Une boutique indépendante fait souvent une grosse part de son année en décembre (lecture Geonomix)."
  ],
  "forMe": "Tu as jusqu'au 9 février pour profiter des soldes. Les meilleures tailles partent la première semaine, les plus grosses remises arrivent à la fin. Et si tu veux soutenir une boutique près de chez toi, un achat au prix normal d'ici le 6 janvier l'aide bien plus.",
  "figures": [
   {
    "value": "5 semaines",
    "label": "de soldes au lieu de 4, du 6 janvier au 9 février",
    "src": 1
   },
   {
    "value": "−40 %",
    "label": "d'activité le samedi 19 décembre, selon CCI France",
    "src": 3
   },
   {
    "value": "3 semaines",
    "label": "le décalage que demandaient les commerçants",
    "src": 6
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [
   {
    "when": "6 janvier 2027",
    "what": "Début des soldes d'hiver, à 8 heures, dans la plupart des départements [1]."
   }
  ],
  "sources": [
   {
    "short": "Service-public.gouv.fr",
    "name": "Service-public.gouv.fr, dates des soldes d'hiver 2027 et arrêté du 22 décembre 2026",
    "url": "https://www.service-public.gouv.fr/particuliers/actualites/A17952?lang=en"
   },
   {
    "short": "Économie Matin",
    "name": "Économie Matin, « Soldes d'hiver 2027 : les commerçants voulaient les retarder, le gouvernement les prolonge » (décembre 2026)",
    "url": "https://www.economiematin.fr/soldes-hiver-2027-prolongation-commercants"
   },
   {
    "short": "franceinfo",
    "name": "franceinfo, page « Manifestations en France » : bilan du 19 décembre 2026 et réactions des commerçants",
    "url": "https://www.franceinfo.fr/societe/manifestations/"
   },
   {
    "short": "L'Express Franchise",
    "name": "L'Express Franchise, « Soldes d'hiver 2027 : les dates par département, et pourquoi ils dureront cinq semaines cette année » (décembre 2026)",
    "url": "https://lexpress-franchise.com/actualites/soldes-hiver-2027-dates-departement"
   },
   {
    "short": "Échos Plus",
    "name": "Échos Plus, « Soldes d'hiver 2027 : une semaine de plus pour soutenir les commerçants » (22 décembre 2026)",
    "url": "https://echosplus.com/2026/12/22/soldes-dhiver-2027-une-semaine-de-plus-pour-soutenir-les-commercants/"
   },
   {
    "short": "24matins",
    "name": "24matins, « Soldes d'hiver prolongés, le pari du gouvernement pour les villes » (décembre 2026)",
    "url": "https://www.24matins.fr/soldes-dhiver-prolonges-le-pari-du-gouvernement-pour-les-villes-1426359"
   }
  ]
 },
 {
  "id": "2026-12-24-japon-budget-2027-record-151-700-milliards",
  "date": "2026-12-24",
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
  "title": "Japon : un budget record de 938 milliards de dollars, dont près d'un quart part dans la dette",
  "summary": "La Première ministre japonaise Sanae Takaichi a dévoilé mercredi 23 décembre un budget 2027 de 151 700 milliards de yens, environ 938 milliards de dollars. C'est un record, en hausse de près d'un quart sur un an. Le gouvernement doit l'approuver vendredi 25 décembre [1][2].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Sanae_Takaichi_2nd_cabinet_formation_07.jpg/1280px-Sanae_Takaichi_2nd_cabinet_formation_07.jpg",
   "alt": "Sanae Takaichi à un pupitre, devant le drapeau japonais",
   "caption": "La Première ministre japonaise Sanae Takaichi en conférence de presse à Tokyo, le 18 février 2026",
   "credit": "Photo : Cabinet Public Affairs Office (Japon), CC BY 4.0, via Wikimedia Commons"
  },
  "points": [
   "Le budget précédent, celui de 2026, s'élevait à 122 300 milliards de yens. La hausse approche donc 30 000 milliards [1].",
   "C'est la troisième année de suite que le Japon bat son record [1].",
   "Le service de la dette, c'est-à-dire les intérêts et les remboursements, atteint 34 700 milliards de yens, un record aussi [3].",
   "Les nouveaux emprunts restent limités à 39 500 milliards de yens, sous la barre des 40 000 milliards promise par la Première ministre [3].",
   "Les impôts rapporteraient près de 100 000 milliards de yens [1].",
   "La défense atteint un niveau jamais vu, et 4 600 milliards vont à un nouveau programme d'investissement du ministère de l'Économie [1].",
   "Saisuke Sakai, économiste chez Mizuho Research, pense que la limite sur les emprunts peut calmer à court terme les craintes sur les comptes publics [3]."
  ],
  "why": [
   "Ce qu'il faut retenir : sur 100 yens dépensés par l'État japonais, environ 23 servent à payer la dette passée (calcul Geonomix, à partir de [3]). C'est de l'argent qui ne va ni aux écoles, ni aux hôpitaux, ni à l'armée.",
   "Pendant trente ans, le Japon a pu s'endetter presque gratuitement : ses taux étaient à zéro. Cette époque est finie. La Banque du Japon a porté son taux à 1,5 % le 18 décembre, et l'État emprunte à dix ans autour de 2,7 %, contre moins de 2 % il y a un an [4][5].",
   "Comment dépenser autant sans emprunter plus ? Grâce à l'inflation. Quand les prix et les salaires montent, les impôts rapportent davantage sans que leur taux change. Mais cela marche dans les deux sens : l'inflation fait aussi grimper les taux, donc la facture de la dette (lecture Geonomix).",
   "L'enjeu dépasse Tokyo. Les épargnants et assureurs japonais détiennent beaucoup de dette américaine et européenne. Si leur propre pays leur offre 2,7 %, une partie de cet argent peut rentrer, et faire monter les taux ailleurs (lecture Geonomix)."
  ],
  "forMe": "Le lien avec toi passe par les taux. Si les Japonais achètent moins de dette française, la France doit payer plus cher pour emprunter, et les crédits immobiliers suivent souvent ce mouvement. Et si tu pars au Japon, un yen faible rend toujours le voyage moins cher.",
  "figures": [
   {
    "value": "151 700 Md¥",
    "label": "le budget 2027, contre 122 300 Md¥ pour 2026",
    "src": 1
   },
   {
    "value": "+24 %",
    "label": "la hausse en un an (calcul Geonomix)",
    "src": 1
   },
   {
    "value": "34 700 Md¥",
    "label": "pour payer la dette, un record",
    "src": 3
   }
  ],
  "dossiers": [
   "inflation-taux",
   "role-etat"
  ],
  "culture": [],
  "next": [
   {
    "when": "25 décembre",
    "what": "Le gouvernement japonais doit approuver le projet de budget [1]."
   },
   {
    "when": "22 janvier 2027",
    "what": "Première décision de taux de la Banque du Japon en 2027 [6]."
   }
  ],
  "sources": [
   {
    "short": "Investing.com",
    "name": "Investing.com, « Japan unveils record 151.7 trillion yen budget for fiscal 2027 » (23 décembre 2026)",
    "url": "https://www.investing.com/news/economy-news/japan-unveils-record-1517-trillion-yen-budget-for-fiscal-2027-5101951"
   },
   {
    "short": "Xinhua",
    "name": "Xinhua, « Japan's fiscal 2027 budget to hit record 938 bln USD » (23 décembre 2026)",
    "url": "https://english.news.cn/20261223/33a9f09ef26440ed848af29c517fd59a/c.html"
   },
   {
    "short": "Reuters (Yahoo Finance)",
    "name": "Yahoo Finance (Reuters), « Japan eyes record $938 billion budget, limits borrowing on strong tax revenue » (23 décembre 2026)",
    "url": "https://finance.yahoo.com/economy/policy/articles/japan-eyes-record-938-billion-095956786.html"
   },
   {
    "short": "MUFG Research",
    "name": "MUFG Research, « Japan Economic & Financial Weekly » (21 décembre 2026)",
    "url": "https://www.mufgresearch.com/rates/japan-economic-financial-weekly-21-december-2026"
   },
   {
    "short": "Trading Economics",
    "name": "Trading Economics, taux de l'État japonais à 10 ans (23 décembre 2026)",
    "url": "https://tradingeconomics.com/japan/government-bond-yield"
   },
   {
    "short": "Trade Sider",
    "name": "Trade Sider, « Central bank calendar 2027: Fed, ECB, BoE, BoJ meeting dates »",
    "url": "https://www.tradesiderterminal.com/en/central-banks/"
   }
  ]
 },
 {
  "id": "2026-12-24-etats-unis-inflation-pce-3-4-croissance-4-3",
  "date": "2026-12-24",
  "region": "Amériques",
  "theme": "eco",
  "zones": [
   "Amérique du Nord",
   "Europe"
  ],
  "geo": [
   {
    "name": "Washington, États-Unis",
    "label": "États-Unis",
    "coords": [
     -77.0469,
     38.9
    ]
   }
  ],
  "title": "États-Unis : l'économie tourne à plein régime, mais l'inflation de fond est au plus haut depuis trois ans",
  "summary": "L'inflation préférée de la banque centrale américaine, hors énergie et alimentation, a atteint 3,4 % en novembre, un plus haut depuis trois ans. Dans le même temps, la croissance de l'été est confirmée à 4,3 % en rythme annuel. Les deux chiffres sont sortis mercredi 23 décembre [1][2][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Marriner_S._Eccles_Federal_Reserve_Board_Building.jpg/1280px-Marriner_S._Eccles_Federal_Reserve_Board_Building.jpg",
   "alt": "Le bâtiment Marriner S. Eccles, siège de la Réserve fédérale à Washington, en août 2008",
   "caption": "Le siège de la Réserve fédérale (Eccles Building) à Washington, le 13 août 2008",
   "credit": "Photo : AgnosticPreachersKid, CC BY-SA 3.0, via Wikimedia Commons"
  },
  "points": [
   "Toutes dépenses comprises, les prix montent de 3,8 % sur un an. Les économistes attendaient 3,7 % [2].",
   "Sur un seul mois, la hausse n'est que de 0,1 % [4].",
   "L'objectif de la Réserve fédérale, la Fed, est de 2 %. On en est donc loin (lecture Geonomix).",
   "Les ménages ont dépensé 0,4 % de plus en novembre, alors que leur revenu disponible n'a pris que 0,3 % [4].",
   "Résultat : ils mettent moins de côté. Le taux d'épargne tombe à 4,2 % [1].",
   "Au printemps, la croissance n'était que de 2,2 %. Elle a presque doublé pendant l'été [3].",
   "Pour la chaîne CNBC, ces chiffres poussent la Fed à continuer d'augmenter ses taux au début de 2027 [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : les Américains continuent d'acheter, mais ils puisent dans leur épargne pour le faire. C'est une croissance qui impressionne, et qui a une date de péremption.",
   "Pourquoi regarder l'inflation « de fond » ? L'essence et la nourriture montent et descendent très vite, surtout avec la guerre autour d'Ormuz. En les retirant, on voit si la hausse s'est installée partout : loyers, services, assurances, vêtements. À 3,4 %, la réponse est oui (lecture Geonomix).",
   "La Fed de Kevin Warsh a déjà relevé ses taux le 9 décembre, entre 4 et 4,25 %, contre l'avis de Donald Trump, qui voulait une baisse. Avec ces chiffres, elle a un argument de plus pour recommencer fin janvier (lecture Geonomix).",
   "Les Bourses, elles, n'ont pas paniqué : Wall Street a fini en hausse le même jour. Les investisseurs s'attendaient à ce niveau, et ils préfèrent une économie qui chauffe à une économie qui cale (lecture Geonomix)."
  ],
  "forMe": "Des taux américains élevés soutiennent le dollar. Or ton essence et beaucoup de produits importés se paient en dollars. Un voyage à New York coûte aussi plus cher. Et si la Fed remonte encore ses taux, les banques européennes ont moins de raisons de baisser ceux des crédits.",
  "figures": [
   {
    "value": "3,4 %",
    "label": "l'inflation de fond en novembre, un plus haut depuis trois ans",
    "src": 1
   },
   {
    "value": "4,3 %",
    "label": "la croissance de l'été en rythme annuel, contre 2,2 % au printemps",
    "src": 3
   },
   {
    "value": "4,2 %",
    "label": "la part du revenu que les ménages épargnent encore",
    "src": 1
   }
  ],
  "dossiers": [
   "inflation-taux",
   "dollar"
  ],
  "culture": [],
  "next": [
   {
    "when": "27 janvier 2027",
    "what": "Première décision de taux de la Fed en 2027 [5]."
   },
   {
    "when": "28 janvier 2027",
    "what": "Prochain chiffre de cette inflation, celui de décembre [5]."
   }
  ],
  "sources": [
   {
    "short": "BEA",
    "name": "Bureau of Economic Analysis (États-Unis), « Personal Income and Outlays, November 2026 » (23 décembre 2026)",
    "url": "https://www.bea.gov/news/2026/personal-income-and-outlays-november-2026"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « PCE inflation November » (23 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/23/pce-inflation-november.html"
   },
   {
    "short": "Finwire",
    "name": "Finwire, « U.S. Core PCE Nov. 2026: Rose to 3.4% Y/Y; Q3 GDP Holds at 4.3% » (23 décembre 2026)",
    "url": "https://finwire.io/news/forex-news/us-core-pce-nov-2026-rose-to-34-yy-q3-gdp-holds-at-43"
   },
   {
    "short": "Economy.com.pk",
    "name": "Economy.com.pk, « US Spending Rose 0.4% in November as PCE Prices Increased 0.1% » (décembre 2026)",
    "url": "https://economy.com.pk/us-november-2026-pce-spending-income-savings-december-bea/"
   },
   {
    "short": "Smart Calendars",
    "name": "Smart Calendars, calendrier économique américain (réunion de la Fed et publications de janvier 2027)",
    "url": "https://www.smartcalendars.ai/en/feeds/us-economic-calendar"
   }
  ]
 },
 {
  "id": "2026-12-24-chili-los-bronces-anglo-american-mapocho",
  "date": "2026-12-24",
  "region": "Amériques",
  "theme": "mix",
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
   },
   {
    "name": "Mine Los Bronces, Chili",
    "label": "Los Bronces",
    "coords": [
     -70.28,
     -33.15
    ]
   }
  ],
  "title": "Chili : la mine de cuivre Los Bronces pollue la rivière de Santiago, l'État l'arrête et porte plainte contre Anglo American",
  "summary": "Une mine de cuivre géante déverse depuis un mois des eaux acides vers le Mapocho, la rivière qui traverse Santiago. Le Chili a suspendu Los Bronces pour dix jours, décrété une alerte sanitaire et saisi la justice. Le propriétaire, le britannique Anglo American, chute en Bourse [1][2][3].",
  "points": [
   "Tout commence le 25 novembre : une panne électrique arrête les pompes qui retenaient une solution acide [4].",
   "Le cuivre a atteint 55,5 milligrammes par litre dans l'eau, soit 277 fois le maximum autorisé pour cet usage. Le manganèse aussi dépasse largement ce que les usines savent traiter [4].",
   "Aguas Andinas, qui fournit l'eau de Santiago, a dû arrêter six usines. Elle puise dans la rivière Maipo et dans des puits [1].",
   "Un nouveau rejet a entraîné la suspension le 19 décembre, avec l'accord d'un tribunal de l'environnement [1].",
   "L'autorité de l'environnement accuse l'entreprise d'avoir donné de fausses informations sur la fin des rejets. Elle a transmis une troisième plainte au parquet [5].",
   "Le président José Antonio Kast réclame des « sanctions exemplaires » et veut que le patron du groupe, Duncan Wanblad, vienne s'expliquer au Chili [6].",
   "Anglo American parle d'une fonte des neiges jamais vue en 46 ans d'activité [4]. L'amende maximale est d'environ 13,8 millions de dollars, et le permis peut être retiré [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : le monde a besoin de cuivre pour les câbles, les voitures électriques et l'intelligence artificielle. Mais on le sort souvent de montagnes d'où vient aussi l'eau des grandes villes.",
   "Le gouvernement écarte un rationnement immédiat. Le patron d'Aguas Andinas, José Sáez, est moins affirmatif : il dit ne pas pouvoir l'exclure si la météo se dégrade dans les prochaines semaines [1].",
   "L'amende possible fait sourire, à côté de la taille du groupe. Une seule séance de Bourse a effacé 1,73 milliard de dollars de valeur [7]. Ce qui fait peur aux actionnaires, ce n'est pas l'amende, c'est la perte du permis (lecture Geonomix).",
   "Pour José Antonio Kast, élu à droite et favorable aux entreprises, c'est un test. Trop doux, il fâche une capitale inquiète pour son eau. Trop dur, il refroidit les groupes miniers dont le Chili, premier producteur mondial de cuivre, a besoin (lecture Geonomix)."
  ],
  "forMe": "Il y a du cuivre dans ton chargeur, ton frigo et les câbles qui alimentent ton train. Los Bronces en a produit 164 600 tonnes en 2025. Dix jours d'arrêt ne changent pas le prix mondial, mais une fermeture longue pousserait un métal déjà très demandé vers le haut.",
  "figures": [
   {
    "value": "277 fois",
    "label": "le maximum autorisé : le cuivre mesuré dans l'eau",
    "src": 4
   },
   {
    "value": "10 jours",
    "label": "d'arrêt forcé pour la mine, depuis le 19 décembre",
    "src": 1
   },
   {
    "value": "164 600 t",
    "label": "de cuivre produites par la mine en 2025",
    "src": 2
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "Vers le 29 décembre",
    "what": "Fin de la suspension de dix jours de la mine, sauf prolongation [1]."
   }
  ],
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Anglo American",
     "ticker": "AAL",
     "move": "−3,1 %",
     "why": "L'action a perdu 3,1 % à Londres lundi 21 décembre, à 3 284 pence, après la suspension de la mine [7][8]."
    }
   ]
  },
  "sources": [
   {
    "short": "The Clinic",
    "name": "The Clinic, « Gobierno decreta alerta sanitaria tras nuevo derrame de Anglo American y descarta riesgo inminente de racionamiento de agua » (19 décembre 2026)",
    "url": "https://www.theclinic.cl/2026/12/19/gobierno-decreta-alerta-sanitaria-tras-nuevo-derrame-de-anglo-american-y-descarta-riesgo-inminente-de-racionamiento-de-agua"
   },
   {
    "short": "MarketScreener",
    "name": "MarketScreener, « Anglo American Shares Fall After Chile Files Criminal Complaint Over Mine Spills » (décembre 2026)",
    "url": "https://www.marketscreener.com/news/anglo-american-shares-fall-after-chile-files-criminal-complaint-over-mine-spills-ce7959dad98eff2c"
   },
   {
    "short": "Emol",
    "name": "Emol, « 1943, 1987 y ahora 2026: los episodios de vertimientos de la actual mina Los Bronces » (23 décembre 2026)",
    "url": "https://www.emol.com/noticias/Nacional/2026/12/23/1220726/bronces-mapocho-mina-derrames-crisis.html"
   },
   {
    "short": "BioBioChile",
    "name": "BioBioChile, « Manganeso 12 veces sobre el límite y ácido al río: cómo Anglo American terminó contaminando el Mapocho » (8 décembre 2026)",
    "url": "https://www.biobiochile.cl/especial/bbcl-investiga/noticias/articulos/2026/12/08/manganeso-12-veces-sobre-lo-tratable-y-acido-al-rio-como-los-bronces-termino-contaminando-el-mapocho.shtml"
   },
   {
    "short": "El Mostrador",
    "name": "El Mostrador, « SMA desmiente a Anglo American por derrames en Los Bronces y presenta tercera denuncia a Fiscalía » (22 décembre 2026)",
    "url": "https://www.elmostrador.cl/noticias/pais/2026/12/22/sma-desmiente-a-anglo-american-por-derrames-en-los-bronces-y-presenta-tercera-denuncia-a-fiscalia/"
   },
   {
    "short": "Yahoo Noticias",
    "name": "Yahoo Noticias, « Kast endureció su postura frente a una minera multinacional por un derrame tóxico » (décembre 2026)",
    "url": "https://es-us.noticias.yahoo.com/kast-endureci%C3%B3-postura-frente-minera-145724218.html"
   },
   {
    "short": "El Fondo",
    "name": "El Fondo, « Anglo American loses $1.73B in value on Los Bronces halt » (décembre 2026)",
    "url": "https://www.el-fondo.com/en/news/anglo-american-loses-173b-in-value-on-los-bronces-halt"
   },
   {
    "short": "GazeWire",
    "name": "GazeWire, « Anglo American drops 3.1% on Los Bronces suspension » (21 décembre 2026)",
    "url": "https://gazewire.com/economy/capital-markets/anglo-american-falls-3-1-as-chile-orders-10-day-los-bronces-halt"
   }
  ]
 },
 {
  "id": "2026-12-24-argentine-aysa-privatisee-340-millions",
  "date": "2026-12-24",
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
  "title": "Argentine : Milei vend l'eau de Buenos Aires au privé pour 340 millions de dollars, vingt ans après l'échec de Suez",
  "summary": "L'Argentine a vendu mardi 22 décembre 90 % d'AySA, l'entreprise publique d'eau de Buenos Aires et de sa banlieue. Un consortium mené par les hommes d'affaires Walter Román et Mauricio Filiberti a payé 340,2 millions de dollars en liquide [1][2].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Javier_Milei_09_2025.jpg/1280px-Javier_Milei_09_2025.jpg",
   "alt": "Le président argentin Javier Milei au siège des Nations unies à New York, le 23 septembre 2025",
   "caption": "Javier Milei, président de l'Argentine, à l'ONU à New York, le 23 septembre 2025",
   "credit": "Photo : The White House (Daniel Torok), domaine public, via Wikimedia Commons"
  },
  "points": [
   "Le groupe réunit Rowing, Transclor, le brésilien Arcos Saneamento et la société PHX Aqua. Il l'a emporté devant Roggio, qui proposait 285 millions [3][4].",
   "La signature avait été repoussée deux fois. Un juge de la province de Buenos Aires réclamait une étude sur l'environnement [2][5].",
   "La concession dure 30 ans [6].",
   "Selon le ministre de l'Économie Luis Caputo, le contrat impose plus de 2 milliards de dollars de travaux entre 2027 et 2031 [7].",
   "Les factures suivront l'inflation chaque mois. À partir de février 2027 s'ajoute une hausse pouvant aller jusqu'à 1,5 % par mois, pour financer un tarif réduit pour les plus modestes [7].",
   "Mauricio Filiberti connaît la maison : Transclor lui vend déjà les produits qui rendent l'eau potable [4].",
   "Entre 2006 et 2023, l'État a versé 13,4 milliards de dollars à AySA, selon le gouvernement [8]."
  ],
  "why": [
   "Ce qu'il faut retenir : le prix de vente compte moins que les travaux promis. 340 millions, c'est environ quarante fois moins que ce que l'État a injecté en dix-sept ans. Le vrai gain pour lui, c'est de ne plus payer (lecture Geonomix).",
   "L'Argentine a déjà vécu cette histoire. En 1993, le président Carlos Menem confie l'eau de la capitale à un groupe mené par le français Suez, pour trente ans. En 2006, Néstor Kirchner casse le contrat et crée AySA. En 2015, un tribunal international condamne le pays à payer 405 millions de dollars à Suez et ses partenaires [9].",
   "Pourquoi ça avait mal tourné ? Les tarifs avaient été bloqués après la crise de 2001 et la fin du peso à un dollar. L'entreprise gagnait des pesos et devait des dollars. Cette fois, les factures suivent l'inflation, ce qui protège l'acheteur, mais pas le client (lecture Geonomix).",
   "L'argent tombe au bon moment. Le pays doit rembourser 4,4 milliards de dollars le 9 janvier. La vente en couvre moins d'un dixième, et ira au paiement de la dette [10]."
  ],
  "forMe": "En France aussi, l'eau peut être gérée par une ville ou par une entreprise comme Veolia ou Suez. Ta facture indique qui s'en occupe chez toi. La question est la même qu'à Buenos Aires : qui paie les tuyaux neufs, le client ou le contribuable ?",
  "figures": [
   {
    "value": "340,2 M$",
    "label": "payés pour 90 % d'AySA",
    "src": 1
   },
   {
    "value": "2 Md$",
    "label": "de travaux imposés d'ici 2031",
    "src": 7
   },
   {
    "value": "13,4 Md$",
    "label": "versés par l'État à AySA entre 2006 et 2023",
    "src": 8
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [
   {
    "when": "9 janvier 2027",
    "what": "Gros remboursement de dette, auquel l'argent d'AySA doit contribuer [10]."
   },
   {
    "when": "Février 2027",
    "what": "Début de la hausse supplémentaire des factures d'eau, jusqu'à 1,5 % par mois [7]."
   }
  ],
  "sources": [
   {
    "short": "Forbes Argentina",
    "name": "Forbes Argentina, « AySA vuelve a manos privadas: un consorcio de Filiberti y Román pagó US$ 340,2 millones por el 90% de la empresa » (décembre 2026)",
    "url": "https://www.forbesargentina.com/negocios/aysa-vuelve-manos-privadas-consorcio-filiberti-roman-pago-us-3402-millones-90-empresa-n105099"
   },
   {
    "short": "Perfil",
    "name": "Perfil, « Tras dos postergaciones, el Gobierno cerró la privatización de AySA por US$ 340 millones » (décembre 2026)",
    "url": "https://www.perfil.com/economia/tras-dos-postergaciones-el-gobierno-cerro-la-privatizacion-de-aysa-por-us-340-millones-aHFck8k50HUb"
   },
   {
    "short": "Letra P",
    "name": "Letra P, « Privatización de AySA: Román y Filiberti ofertaron 340 millones de dólares y le ganaron la pulseada a Roggio » (octobre 2026)",
    "url": "https://www.letrap.com.ar/letrae/economia-finanzas/privatizacion-aysa-roman-y-filiberti-ofertaron-340-millones-dolares-y-le-ganaron-la-pulseada-roggio-n5427224"
   },
   {
    "short": "El Once",
    "name": "El Once, « Privatización de AySA: adjudicaron el 90% de las acciones y fijaron la fecha de firma » (octobre 2026)",
    "url": "https://www.elonce.com/politica/privatizacion-de-aysa-adjudicaron-el-90-de-las-acciones-y-fijaron-la-fecha-de-firma.htm"
   },
   {
    "short": "Letra P",
    "name": "Letra P, « Privatización de AySA: un amparo de Axel Kicillof, detrás de la postergación » (décembre 2026)",
    "url": "https://www.letrap.com.ar/letrae/economia-finanzas/privatizacion-aysa-un-amparo-axel-kicillof-detras-la-postergacion-la-entrega-la-empresa-n5429105"
   },
   {
    "short": "Infobae",
    "name": "Infobae, « Un grupo empresario local ofreció USD 340 millones y se quedó con la concesión de Aysa por 30 años » (8 octobre 2026)",
    "url": "https://www.infobae.com/economia/2026/10/08/un-grupo-empresario-local-ofrecio-usd-340-millones-y-se-quedo-con-la-concesion-de-aysa-por-30-anos/"
   },
   {
    "short": "El Cronista",
    "name": "El Cronista, « Aysa volvió a manos privadas y Caputo sumó dólares: cómo es el plan de inversión de la empresa » (décembre 2026)",
    "url": "https://www.cronista.com/economia-politica/aysa-volvio-a-manos-privadas-y-caputo-sumo-dolares-como-es-el-plan-de-inversion-de-la-empresa/"
   },
   {
    "short": "La Nación",
    "name": "La Nación, « Después de 20 años y US$13.400 millones de subsidios, AySA vuelve a manos privadas » (22 décembre 2026)",
    "url": "https://www.lanacion.com.ar/economia/despues-de-20-anos-y-us13400-millones-de-subsidios-aysa-vuelve-a-manos-privadas-nid22122026/"
   },
   {
    "short": "Agendar Web",
    "name": "Agendar Web, « Una historia de la privatización de AySA » (9 octobre 2026)",
    "url": "https://agendarweb.com.ar/2026/10/09/una-historia-de-la-privatizacion-de-aysa/"
   },
   {
    "short": "El Cronista",
    "name": "El Cronista, « El Gobierno privatizó AySA y sumará US$340 millones para pagar deuda » (décembre 2026)",
    "url": "https://elcronista.ar/el-gobierno-privatizo-aysa-y-sumara-us340-millones-para-pagar-deuda"
   }
  ]
 },
 {
  "id": "2026-12-24-armenie-referendum-ue-ou-union-russe",
  "date": "2026-12-24",
  "region": "Europe",
  "theme": "geo",
  "zones": [
   "Europe",
   "Asie"
  ],
  "geo": [
   {
    "name": "Erevan, Arménie",
    "label": "Arménie",
    "coords": [
     44.5152,
     40.1872
    ]
   },
   {
    "name": "Saint-Pétersbourg, Russie",
    "label": "Russie",
    "coords": [
     30.3351,
     59.9343
    ]
   }
  ],
  "title": "L'Europe ou Moscou : quatre présidents donnent à l'Arménie jusqu'au 1er décembre 2027 pour choisir",
  "summary": "Réunis mardi 22 décembre à Saint-Pétersbourg, les présidents russe, biélorusse, kazakh et kirghiz attendent de l'Arménie un référendum avant le 1er décembre 2027. La question : rester dans leur union économique ou viser l'Union européenne. Le Premier ministre arménien, Nikol Pachinian, promet ce vote en 2027 [1][2][3].",
  "points": [
   "L'Union économique eurasiatique est un marché commun de cinq pays, dominé par la Russie. L'Arménie en fait partie [1].",
   "« Naturellement », l'Arménie ne peut pas être dans les deux unions à la fois, admet Nikol Pachinian. Il refuse de donner une date [2][4].",
   "Dmitri Peskov, porte-parole du Kremlin, parle du moment où il faudra « mettre fin aux relations » avec l'union si le pays choisit l'Europe [4].",
   "Moscou a déjà serré la vis. Entre mai et juillet, la Russie a bloqué des fleurs, des poissons, de l'eau minérale et des alcools arméniens, pour des raisons sanitaires [5].",
   "Sur dix mois, le commerce entre les deux pays a chuté de 19,4 %, à 4,02 milliards de dollars [6].",
   "La Russie reste le premier partenaire : 26,7 % des échanges, contre 17,7 % pour l'Union européenne [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : pour l'Arménie, changer de camp a un prix, et Moscou l'a déjà mis sur l'étiquette. C'est le gaz.",
   "Un rapport des quatre pays de l'union calcule la facture d'un départ. Le gaz russe passerait de 177,50 à 300 dollars les 1 000 mètres cubes, soit 69 % de plus. L'économie perdrait 15,6 % de sa richesse [7]. Ces chiffres viennent de la partie qui veut retenir l'Arménie : ils servent aussi à faire peur (lecture Geonomix).",
   "Erevan s'est éloigné de Moscou après 2023, quand l'Azerbaïdjan a repris le Haut-Karabakh sans que les soldats russes présents sur place l'empêchent. Beaucoup d'Arméniens y ont vu un abandon (lecture Geonomix).",
   "Pour l'Europe, l'enjeu est de savoir si elle peut offrir autant que ce que la Russie retire : du gaz ou de l'électricité, un débouché pour les fruits et les vins, une protection. Sans réponse, le référendum pourrait se jouer sur le prix du chauffage (lecture Geonomix)."
  ],
  "forMe": "La France compte l'une des plus grandes communautés arméniennes d'Europe. Au-delà, ce vote dira si un petit pays peut encore quitter l'orbite russe par les urnes. C'est une question qui se pose aussi en Moldavie et en Géorgie.",
  "figures": [
   {
    "value": "1er déc. 2027",
    "label": "la date limite fixée par les quatre présidents",
    "src": 1
   },
   {
    "value": "+69 %",
    "label": "la hausse du prix du gaz annoncée en cas de départ",
    "src": 7
   },
   {
    "value": "26,7 % contre 17,7 %",
    "label": "le poids de la Russie et de l'UE dans le commerce arménien",
    "src": 5
   }
  ],
  "dossiers": [
   "sanctions"
  ],
  "culture": [],
  "next": [
   {
    "when": "2027",
    "what": "Référendum promis par Nikol Pachinian sur l'entrée dans l'Union européenne [2]."
   }
  ],
  "sources": [
   {
    "short": "JAMnews",
    "name": "JAMnews, « News in Azerbaijan, Armenia, Georgia, 21-25 December 2026 »",
    "url": "https://jam-news.net/news-in-azerbaijan-armenia-georgia-21-25-december-2026/"
   },
   {
    "short": "Armenian Mirror-Spectator",
    "name": "The Armenian Mirror-Spectator, « Pashinyan Vows Referendum on Armenia's EU Entry » (22 décembre 2026)",
    "url": "https://mirrorspectator.com/2026/12/22/pashinyan-vows-referendum-on-armenias-eu-entry/"
   },
   {
    "short": "IntelliNews",
    "name": "bne IntelliNews, « Armenia's EAEU future on the table as Pashinyan meets Eurasian leaders in St Petersburg » (décembre 2026)",
    "url": "https://www.intellinews.com/armenias-eaeu-future-on-the-table-as-pashinyan-meets-eurasian-leaders-in-st-petersburg/"
   },
   {
    "short": "Newscord",
    "name": "Newscord, « Pashinyan Pledges 2027 Referendum on Armenia's EU Membership and New Constitution: 9 outlets compared » (22 décembre 2026)",
    "url": "https://newscord.org/article/kremlin-says-armenia-must-leave-eurasian-union-if-voters-choose-eu--Story_20261222_ArmeniaFacesPointofNd5042ab5"
   },
   {
    "short": "Armenian Mirror-Spectator",
    "name": "The Armenian Mirror-Spectator, « Armenian Agricultural Exports Tumble After Russian Sanctions » (22 décembre 2026)",
    "url": "https://mirrorspectator.com/2026/12/22/armenian-agricultural-exports-tumble-after-russian-sanctions/"
   },
   {
    "short": "Arka",
    "name": "Arka, « Armenia's Economy Minister stated that there are no \"sharp edges\" in economic relations with Russia », chiffres de l'institut statistique arménien (décembre 2026)",
    "url": "https://arka.am/en/news/economy/armenia-s-economy-minister-stated-that-there-are-no-sharp-edges-in-economic-relations-with-russia/"
   },
   {
    "short": "TASS",
    "name": "TASS, « Gas prices for Armenia may soar by 69% in case of EAEU membership suspension », rapport des quatre pays membres (2026)",
    "url": "https://tass.com/economy/2204721"
   }
  ]
 },
 {
  "id": "2026-12-24-liberia-bea-mountain-5-7-milliards-senat",
  "date": "2026-12-24",
  "region": "Afrique",
  "theme": "mix",
  "zones": [
   "Afrique",
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Monrovia, Liberia",
    "label": "Liberia",
    "coords": [
     -10.8047,
     6.3005
    ]
   }
  ],
  "title": "Liberia : un producteur d'or construira routes et barrages pour 5,7 milliards de dollars, et Washington menace de bloquer un programme d'aide",
  "summary": "Le Sénat du Liberia a approuvé par 28 voix contre 0 un accord de 5,7 milliards de dollars avec le producteur d'or Bea Mountain. L'entreprise construira routes et centrales, puis se remboursera sur ses impôts. Des manifestants et l'ambassade américaine demandent de revoir le texte [1][2][3].",
  "points": [
   "Le vote a eu lieu tard le jeudi 17 décembre. Le texte retourne maintenant chez le président Joseph Boakai, qui l'avait signé le 25 novembre [1][3].",
   "Le programme prévoit trois barrages et une centrale à biomasse, pour 270 mégawatts de plus sur le réseau [4].",
   "Bea Mountain avance l'argent, jusqu'à 500 millions de dollars à la fois. Elle le récupère en payant moins d'impôts et de redevances [4].",
   "Le 15 décembre, des centaines de personnes ont manifesté au Capitole de Monrovia pour demander une renégociation. Un autre groupe est venu défendre l'accord [5].",
   "Les opposants dénoncent une clause qui placerait l'accord au-dessus de plusieurs lois du pays [6].",
   "Les États-Unis préviennent : sans gros changements, leur nouveau programme d'aide au développement ne pourra pas avancer [4].",
   "Le mouvement STAND menace d'une manifestation nationale. Il accuse les élus d'avoir trahi l'intérêt du pays [7]."
  ],
  "why": [
   "Ce qu'il faut retenir : le Liberia échange des impôts futurs contre des routes et de l'électricité tout de suite. C'est tentant pour un pays pauvre. Le danger est de ne plus savoir, dans dix ans, qui doit combien à qui.",
   "Ce genre de troc porte un nom : « infrastructures contre ressources ». La Chine l'a beaucoup utilisé en Afrique, par exemple en RD Congo. L'avantage : les travaux avancent sans prêt classique. Le défaut : la même entreprise fixe le prix des travaux et déduit ce prix de ses impôts (lecture Geonomix).",
   "Qui se cache derrière ? Un rapport officiel sur la transparence citait le groupe Avesoro comme propriétaire de Bea Mountain. Un journal libérien le relie à des entreprises turques, MNG et MAPA [8].",
   "Washington a ses raisons. Les États-Unis financent des projets au Liberia par des dons soumis à des règles de bonne gestion. Un accord géant sans appel d'offres clair entre en conflit avec ces règles, et installe un concurrent (lecture Geonomix)."
  ],
  "forMe": "Quand l'or vaut cher, les pays producteurs veulent leur part. L'or de tes bijoux ou de ton téléphone vient en partie de ces mines. La vraie question à se poser : quelle part de sa valeur reste dans le pays d'où il sort ?",
  "figures": [
   {
    "value": "5,7 Md$",
    "label": "la valeur annoncée de l'accord",
    "src": 1
   },
   {
    "value": "28 contre 0",
    "label": "le vote du Sénat libérien",
    "src": 1
   },
   {
    "value": "270 MW",
    "label": "d'électricité promise au réseau",
    "src": 4
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [
   {
    "when": "Date non fixée",
    "what": "Décision finale du président Joseph Boakai sur l'accord [3]."
   }
  ],
  "sources": [
   {
    "short": "Rio Times",
    "name": "The Rio Times, « Liberia Senate Passes US$5.7B Mine Deal » (décembre 2026)",
    "url": "https://www.riotimesonline.com/liberia-senate-passes-bea-mountain-deal-stand-protest"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Liberia's lawmakers approve $5.7B deal with gold miner » (décembre 2026)",
    "url": "https://finance.yahoo.com/economy/policy/articles/liberias-lawmakers-approve-5-7b-141916362.html"
   },
   {
    "short": "IntelliNews",
    "name": "bne IntelliNews, « Liberia's Senate approves $5.7bn Bea Mountain infrastructure deal amid US concerns » (décembre 2026)",
    "url": "https://www.intellinews.com/liberias-senate-approves-5-7bn-bea-mountain-infrastructure-deal-amid-us-concerns/"
   },
   {
    "short": "IntelliNews",
    "name": "bne IntelliNews, « US warns Liberia $5.7bn deal with gold producer Bea Mountain threatens development compact » (décembre 2026)",
    "url": "https://www.intellinews.com/us-warns-liberia-5-7bn-deal-with-gold-producer-bea-mountain-threatens-development-compact/"
   },
   {
    "short": "FrontPageAfrica",
    "name": "FrontPageAfrica, « Hundreds Storm Capitol Building, Demand Renegotiation of US$5.7B Bea Mountain Deal » (décembre 2026)",
    "url": "https://frontpageafricaonline.com/liberia-hundreds-storm-capitol-building-demand-renegotiation-of-us5-7b-bea-mountain-deal/"
   },
   {
    "short": "allAfrica",
    "name": "allAfrica, « Liberia: Eight CSOs Urge Senate to Halt Ratification of Bea Mountain's U.S.$5.7 Billion Deal » (14 décembre 2026)",
    "url": "https://allafrica.com/stories/202612140187.html"
   },
   {
    "short": "FrontPageAfrica",
    "name": "FrontPageAfrica, « STAND Threatens Nationwide Protest Over Bea Mountain Deal » (décembre 2026)",
    "url": "https://frontpageafricaonline.com/stand-threatens-nationwide-protest-over-bea-mountain-deal-accuses-legislature-of-betraying-liberia/"
   },
   {
    "short": "Liberian Observer",
    "name": "Liberian Observer, « Who's Behind Liberia's US$5.7 Billion Deal? » (décembre 2026)",
    "url": "https://www.liberianobserver.com/news/who-s-behind-liberia-s-us-5-7-billion-deal/article_cedc9438-dbff-41bd-9677-fb8b29cbf5c9.html"
   }
  ]
 },
 {
  "id": "2026-12-24-libye-oleoduc-hamada-zaouia-rouvert",
  "date": "2026-12-24",
  "region": "Afrique",
  "theme": "mix",
  "zones": [
   "Afrique",
   "Europe"
  ],
  "geo": [
   {
    "name": "Zaouïa, Libye",
    "label": "Libye",
    "coords": [
     12.7278,
     32.7571
    ]
   },
   {
    "name": "Champ pétrolier d'Al-Hamada, Libye",
    "label": "Hamada",
    "coords": [
     12.3,
     29.6
    ]
   }
  ],
  "title": "Libye : l'oléoduc Hamada-Zaouïa rouvre après deux mois de blocage, 630 000 barils perdus à cause d'une vanne fermée",
  "summary": "La Libye a rouvert l'oléoduc qui relie le champ d'Al-Hamada à la raffinerie de Zaouïa, à 45 kilomètres à l'ouest de Tripoli. Un groupe armé avait fermé une vanne fin octobre. Massoud Suleman, patron de la compagnie nationale du pétrole, l'a annoncé mercredi 23 décembre [1][2].",
  "points": [
   "L'arrêt a fait perdre plus de 600 000 barils, soit environ 56,8 millions de dollars [2]. Un décompte arrêté au 14 décembre parle de 630 000 barils [3].",
   "Le tuyau alimente une raffinerie capable de traiter 120 000 barils par jour [1].",
   "À lui seul, le champ d'Al-Hamada produit peu : environ 15 000 barils par jour [4].",
   "Le vrai géant est plus au sud. En novembre, un autre groupe a fermé une vanne sur l'oléoduc de Sharara, le plus grand champ du pays. Il fournit jusqu'à 350 000 barils par jour, environ un tiers de la production [4].",
   "La compagnie nationale n'a pas dit si Sharara profite de cette réouverture [2].",
   "Mi-septembre déjà, des gardes des installations pétrolières avaient fermé une vanne sur la même ligne. La production était alors d'environ 1,4 million de barils par jour [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : en Libye, pas besoin d'une armée pour peser. Une vanne au milieu du désert suffit. Celui qui la tourne oblige la capitale à négocier.",
   "Qui ferme les vannes, et pourquoi ? La compagnie nationale parle de groupes « hors la loi » sans les nommer [4]. D'habitude, ces blocages servent à réclamer des salaires, des emplois ou des investissements dans une région qui se sent oubliée, ou à peser dans la lutte entre l'est et l'ouest (lecture Geonomix).",
   "Cela tombe mal pour un pays qui vit presque entièrement du pétrole. Il pourrait profiter à plein d'un baril à 90 dollars. Chaque jour de blocage de Sharara représente environ 32 millions de dollars non encaissés (calcul Geonomix : 350 000 barils à 90,65 dollars [4][6]).",
   "L'Europe est concernée. Le brut libyen traverse la Méditerranée en deux ou trois jours, sans passer par Ormuz ni par la mer Rouge. En ce moment, c'est un pétrole précieux (lecture Geonomix)."
  ],
  "forMe": "Quand le pétrole du Golfe circule mal, les raffineries italiennes, espagnoles et françaises comptent davantage sur la Libye et l'Algérie. Une vanne qui rouvre là-bas ne fait pas baisser l'essence demain matin, mais elle enlève une raison de hausse.",
  "figures": [
   {
    "value": "630 000 barils",
    "label": "perdus au 14 décembre",
    "src": 3
   },
   {
    "value": "120 000 barils/j",
    "label": "la capacité de la raffinerie de Zaouïa",
    "src": 1
   },
   {
    "value": "350 000 barils/j",
    "label": "ce que peut produire Sharara, le plus grand champ du pays",
    "src": 4
   }
  ],
  "dossiers": [
   "routes-maritimes"
  ],
  "culture": [],
  "sources": [
   {
    "short": "Arab News",
    "name": "Arab News, « Libya reopens Al-Hamada–AZ Zawiya oil pipeline, resumes operations » (décembre 2026)",
    "url": "https://www.arabnews.com/middle-east/libya-reopens-al-hamadaaz-zawiya-oil-pipeline-resumes-operations-3017594"
   },
   {
    "short": "IUX24",
    "name": "IUX24, « Libya Reopens Al-Hamada-Az Zawiya Oil Pipeline After October Closure » (23 décembre 2026)",
    "url": "https://www.iux24.com/news/libya-reopens-al-hamada-az-zawiya-oil-pipeline-after-october-closure-20261223/"
   },
   {
    "short": "JKN",
    "name": "JKN, « Libyan crude oil transport resumes after two-month halt… Hamada pipeline back in operation » (décembre 2026)",
    "url": "https://news.jkn.co.kr/editions/english/post/1191935"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Libya's Oil Output Plunges as Armed Groups Shut Key Pipelines » (novembre 2026)",
    "url": "https://finance.yahoo.com/energy/articles/libya-oil-output-plunges-armed-094500765.html"
   },
   {
    "short": "Maghreb Insider",
    "name": "Maghreb Insider, « Libyan oil production back online after pipeline briefly shut by security forces » (septembre 2026)",
    "url": "https://maghrebinsider.com/brief/libyan-oil-production-back-online-after-pipeline-briefly-shut-by-security-forces-96938/"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Oil prices settle 3% lower after Trump rules out immediate military action against Iran » (23 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/23/oil-price-today-wti-brent-hormuz.html"
   }
  ]
 },
 {
  "id": "2026-12-24-imperial-brands-40-livres-offre-finale",
  "date": "2026-12-24",
  "region": "Europe",
  "theme": "fin",
  "zones": [
   "Europe",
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
     139.7454,
     35.6654
    ]
   }
  ],
  "title": "40 livres, « dernier prix » : Altria et Japan Tobacco jouent leur va-tout pour Imperial Brands, réponse avant 18 heures",
  "summary": "Altria et Japan Tobacco ont relevé mercredi 23 décembre leur offre pour le cigarettier britannique Imperial Brands à 40 livres par action, soit environ 30 milliards de livres. C'est leur « meilleure et dernière » proposition. Ils ont jusqu'à ce jeudi, 17 heures à Londres, pour s'engager ou partir [1][2].",
  "points": [
   "C'est la cinquième offre en moins de deux semaines, après 36,40, 37,40, 38 et 38,50 livres. Les quatre premières ont été refusées [1].",
   "Les acheteurs s'interdisent de monter encore, sauf si un concurrent se présente [1].",
   "Avec les dividendes, un actionnaire pourrait toucher jusqu'à 41,70 livres, si l'opération se termine entre fin septembre et fin décembre 2027 [3].",
   "Les deux groupes demandent aux actionnaires de faire pression sur le conseil d'Imperial pour qu'il réclame un délai. Seul le Takeover Panel, l'arbitre britannique des rachats, peut l'accorder [2].",
   "Mercredi, le conseil d'Imperial n'avait pas encore répondu [1].",
   "L'action s'échangeait autour de 36,73 livres, nettement sous l'offre [4].",
   "Un analyste de Jefferies, cité par Reuters, jugeait qu'un prix de 40 à 41 livres serait « pris très au sérieux » [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'écart entre 36,73 et 40 livres, c'est le doute, mis en chiffres. Si tout le monde croyait à l'accord, l'action collerait à 40.",
   "Dire « dernier prix » n'est pas une figure de style au Royaume-Uni. Un acheteur qui l'écrit ne peut plus changer d'avis, sauf exceptions prévues à l'avance. Le bluff n'est donc pas permis. C'est maintenant au conseil d'Imperial de prendre le risque (lecture Geonomix).",
   "Son dilemme est clair. S'il refuse et que les acheteurs partent, l'action peut retomber vers son niveau d'avant, autour de 30 livres (calcul Geonomix à partir de la prime de 32 % annoncée [2]). S'il accepte, il vend pendant que le tabac rapporte encore beaucoup.",
   "Reste la concurrence. Les acheteurs se partageraient le groupe : Japan Tobacco prendrait les États-Unis, Altria tout le reste. Le but est d'éviter qu'Altria, qui vend Marlboro aux Américains, ne devienne trop gros chez lui [5]."
  ],
  "forMe": "Cet épisode t'apprend à lire une offre : regarde toujours le cours à côté du prix proposé. L'écart te dit si le marché y croit. Pour les fumeurs, rien ne change à court terme, le prix du paquet dépend surtout des taxes.",
  "figures": [
   {
    "value": "40 £",
    "label": "par action, l'offre présentée comme la dernière",
    "src": 1
   },
   {
    "value": "36,73 £",
    "label": "le cours de l'action mercredi : l'offre le dépasse de 8,9 %",
    "src": 4
   },
   {
    "value": "5 offres",
    "label": "en moins de deux semaines",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "24 décembre, 17 heures à Londres",
    "what": "Offre ferme, retrait ou délai accordé par le Takeover Panel [1][2]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : « put up or shut up »",
    "text": "Quand une rumeur de rachat sort, l'entreprise visée vit dans l'incertitude : clients, salariés et banques attendent. Le Royaume-Uni a donc une règle. L'acheteur a 28 jours pour faire une vraie offre, financée, ou se taire. S'il se tait, il n'a plus le droit de revenir pendant six mois [6]. L'horloge crée une pression sur tout le monde : l'acheteur doit montrer son meilleur prix, et le conseil de l'entreprise doit dire oui ou non sans pouvoir laisser traîner (lecture Geonomix)."
   }
  },
  "past": {
   "title": "Quand l'acheteur s'en va",
   "items": [
    {
     "when": "Septembre 2022",
     "what": "Le fonds Thoma Bravo renonce à racheter le britannique Darktrace : l'action perd 33 % en début de séance [7].",
     "lesson": "Le cours contenait surtout l'espoir du rachat. L'espoir parti, le prix est parti avec lui (lecture Geonomix)."
    },
    {
     "when": "2022",
     "what": "Ted Baker perd 18,7 % quand l'acheteur qu'il avait choisi se retire [8].",
     "lesson": "Même un acheteur préféré peut partir après avoir ouvert les comptes (lecture Geonomix)."
    },
    {
     "when": "Étude sur 19 offres ratées",
     "what": "Au Royaume-Uni, l'action gagne en général 18 % à l'annonce d'une offre. Six mois après un échec, elle vaut environ 10 % de moins que ce premier jour [6].",
     "lesson": "Presque une fois sur deux, l'actionnaire finit même sous son point de départ [6]."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Imperial Brands",
     "ticker": "IMB",
     "why": "L'action valait environ 36,73 livres mercredi ; l'offre dépasse ce cours de 8,9 % [4]."
    },
    {
     "name": "Altria",
     "ticker": "MO",
     "why": "Le fabricant de Marlboro reprendrait les activités d'Imperial hors des États-Unis [5]."
    },
    {
     "name": "Japan Tobacco",
     "ticker": "2914",
     "why": "Le japonais prendrait la partie américaine [5]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : le cours face à l'offre, et face au prix d'avant les rumeurs.",
   "cours": {
    "name": "Imperial Brands",
    "unit": "£",
    "points": [
     {
      "d": "25 nov.",
      "v": 30.3,
      "src": 2
     },
     {
      "d": "18 déc.",
      "v": 35.79,
      "src": 9
     },
     {
      "d": "23 déc.",
      "v": 36.73,
      "src": 4
     }
    ],
    "ref": {
     "label": "Offre finale",
     "v": 40,
     "src": 1
    },
    "note": "Le cours du 25 novembre est recalculé à partir de la prime de 32 % annoncée par les acheteurs (calcul Geonomix)."
   },
   "graph": [
    {
     "sym": "IMB.L",
     "name": "Imperial Brands",
     "bench": "^FTSE",
     "at": "2026-12-23"
    }
   ],
   "valo": [
    {
     "value": "≈ 30 Md£",
     "label": "la valeur d'Imperial à 40 livres par action [2]"
    },
    {
     "value": "+47,5 %",
     "label": "la prime sur le cours moyen des trois mois avant le 25 novembre, selon les acheteurs [2]"
    },
    {
     "value": "8,9 %",
     "label": "ce que gagnerait un acheteur d'aujourd'hui si l'offre aboutit, sans compter les dividendes [4]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Altria et Japan Tobacco",
      "stance": "achat",
      "rating": "40 £ par action",
      "what": "disent que ce prix ne bougera plus, sauf concurrent [1]."
     },
     {
      "who": "Un analyste de Jefferies",
      "stance": "achat",
      "what": "pensait qu'une offre entre 40 et 41 livres serait prise très au sérieux [4]."
     },
     {
      "who": "Le marché",
      "stance": "neutre",
      "what": "garde le cours sous l'offre : l'accord n'est pas acquis [4]."
     }
    ],
    "lecture": "Le cours est monté par rapport à vendredi, mais il reste loin de 40. Les investisseurs voient mieux l'accord, sans y croire tout à fait (lecture Geonomix) [4][9]."
   },
   "risques": [
    "Pas de réponse avant 17 heures à Londres : les acheteurs doivent partir, sauf délai [1].",
    "Les autorités de la concurrence peuvent demander des ventes (lecture Geonomix) [5].",
    "L'opération ne se terminerait qu'à l'automne 2027 ou plus tard [3]."
   ]
  },
  "sources": [
   {
    "short": "Quartz",
    "name": "Quartz, « Altria and Japan Tobacco raise Imperial Brands bid to £40 a share and call it final » (23 décembre 2026)",
    "url": "https://qz.com/altria-japan-tobacco-imperial-brands-final-bid-122326"
   },
   {
    "short": "Altria (Business Wire)",
    "name": "Altria, communiqué « Altria Announces Best and Final Offer for Imperial Brands plc » (23 décembre 2026)",
    "url": "https://www.businesswire.com/news/home/20261223382530/en/Altria-Announces-Best-and-Final-Offer-for-Imperial-Brands-plc"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « US tobacco giant makes last ditch £31bn bid for Imperial Brands » (23 décembre 2026)",
    "url": "https://sg.finance.yahoo.com/news/us-tobacco-giant-makes-last-140248445.html"
   },
   {
    "short": "The Company Chronicle",
    "name": "The Company Chronicle, « Altria and Japan Tobacco make final £40 bid for Imperial Brands, with a Thursday deadline » (23 décembre 2026)",
    "url": "https://thecompanychronicle.com/story/imperial-brands-best-final-40-pounds-december-23-2026"
   },
   {
    "short": "Tobacco Reporter",
    "name": "Tobacco Reporter, « Altria/JT Make 'Best and Final' Offer in Imperial Bid » (23 décembre 2026)",
    "url": "https://tobaccoreporter.com/2026/12/23/altria-jt-make-best-and-final-offer-in-imperial-bid/"
   },
   {
    "short": "Stockopedia",
    "name": "Stockopedia, « What to do on a takeover bid », étude sur les offres ratées au Royaume-Uni",
    "url": "https://www.stockopedia.com/academy/articles/what-to-do-on-a-takeover-bid/"
   },
   {
    "short": "Yahoo Finance UK",
    "name": "Yahoo Finance UK, « FTSE: Darktrace shares plummet after failed takeover bid » (2022)",
    "url": "https://uk.finance.yahoo.com/news/ftse-darktrace-shares-failed-takeover-bid-123759004.html"
   },
   {
    "short": "Hargreaves Lansdown",
    "name": "Hargreaves Lansdown, « Ted Baker - bidder walks away » (2022)",
    "url": "https://www.hl.co.uk/shares/share-research/Ted-Baker-bidder-walks-away"
   },
   {
    "short": "Morningstar",
    "name": "Morningstar, cours d'Imperial Brands à Londres (décembre 2026)",
    "url": "https://global.morningstar.com/en-eu/investments/stocks/0P00007OGF/quote"
   }
  ]
 },
 {
  "id": "2026-12-24-petrole-brent-90-65-wall-street-dow-50000",
  "date": "2026-12-24",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique du Nord",
   "Europe",
   "Moyen-Orient"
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
  "title": "« Aucun plan immédiat » : trois mots de Trump sur l'Iran, le pétrole perd 3,5 % et le Dow Jones repasse les 50 000 points",
  "summary": "Le baril de Brent a fini mercredi 23 décembre à 90,65 dollars, en baisse de 3,25 dollars. Donald Trump venait d'écarter de nouvelles frappes sur l'Iran dans l'immédiat. Wall Street en a profité : le Dow Jones clôture à 50 106 points, au-dessus de 50 000 pour la première fois depuis le 9 décembre [1][2].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/New_York_Stock_Exchange_June_2024_002.jpg/1280px-New_York_Stock_Exchange_June_2024_002.jpg",
   "alt": "La façade de la Bourse de New York, dans le quartier financier de Manhattan, en juin 2024",
   "caption": "La Bourse de New York, à Manhattan, en juin 2024",
   "credit": "Photo : Kidfly182, CC BY 4.0, via Wikimedia Commons"
  },
  "points": [
   "La veille, le Brent avait bondi à 93,90 dollars après des attaques contre des pétroliers. Il a rendu presque tout ce gain [1].",
   "Le pétrole américain, le WTI, finit à 81,29 dollars [1].",
   "Deux autres raisons ont joué : un dollar plus fort et une hausse surprise des stocks américains de brut [3].",
   "Nvidia regagne 4,4 %, à 140,81 dollars, après une chute de 4,6 % la veille [4].",
   "L'indice des fabricants de puces reprend 1,7 % [4]. Donald Trump hésite à signer la loi qui restreint les ventes à la Chine, et cela rassure le secteur [5].",
   "Moins de pétrole cher, c'est aussi moins de kérosène cher : Southwest prend 3,8 %, United 2,2 % et American 2,1 % [6].",
   "Le S&P 500 gagne 0,82 % et le Nasdaq 1,14 % [7]."
  ],
  "why": [
   "Ce qu'il faut retenir : dans un baril à 90 dollars, il y a du pétrole et de la peur. Une phrase peut faire baisser la peur en une heure. Le pétrole, lui, ne passe pas mieux par Ormuz qu'avant.",
   "La preuve : le jour même de cette baisse, l'Iran affirmait que quatre pétroliers brûlaient près du détroit [8]. Les marchés ont choisi d'écouter Washington. Si une attaque fait un mort de trop, le mouvement peut s'inverser aussi vite (lecture Geonomix).",
   "Pour les actions, un pétrole moins cher agit deux fois. Il baisse les coûts des entreprises, et il calme l'inflation, donc la pression sur les taux. Cela a suffi à faire oublier un mauvais chiffre d'inflation publié le même matin (lecture Geonomix).",
   "Attention au calendrier. Entre Noël et le Nouvel An, peu d'investisseurs travaillent. Avec moins d'échanges, chaque ordre pèse plus lourd, et les mouvements paraissent plus grands que ce qu'ils disent vraiment (lecture Geonomix)."
  ],
  "forMe": "L'essence suit le baril avec quelques jours de retard, et seulement en partie, à cause des taxes. Une baisse de 3 dollars, si elle dure, représente environ 2 centimes par litre (calcul Geonomix : un baril contient 159 litres). Rien à changer dans tes habitudes pour une seule séance.",
  "figures": [
   {
    "value": "−3,5 %",
    "label": "le Brent en une séance, à 90,65 dollars",
    "src": 1
   },
   {
    "value": "50 106",
    "label": "points pour le Dow Jones en clôture",
    "src": 2
   },
   {
    "value": "+4,4 %",
    "label": "pour Nvidia, qui efface presque sa chute de la veille",
    "src": 4
   }
  ],
  "dossiers": [
   "routes-maritimes",
   "morale-marches"
  ],
  "culture": [],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : la « prime de risque » du pétrole",
    "text": "Le prix d'un baril ne dépend pas seulement du pétrole disponible aujourd'hui. Il contient aussi une sorte d'assurance contre les mauvaises nouvelles de demain. C'est la prime de risque. Quand un détroit est menacé, des acheteurs paient un peu plus pour être servis quoi qu'il arrive. Quand la menace recule, cette prime fond, même si pas un bateau de plus n'est passé. C'est pour cela que le pétrole peut perdre 3 % sur une déclaration (lecture Geonomix)."
   }
  },
  "past": {
   "title": "Quand la peur quitte le baril",
   "items": [
    {
     "when": "8 avril 2026",
     "what": "Un cessez-le-feu de deux semaines avec l'Iran est annoncé : le Brent perd 13,29 % en un jour [9].",
     "lesson": "C'était la plus forte baisse en une journée depuis 2020 [9]. Le prix est pourtant remonté ensuite, car la guerre n'était pas finie (lecture Geonomix)."
    },
    {
     "when": "Juin 2025",
     "what": "L'annonce d'un cessez-le-feu entre Israël et l'Iran fait chuter le Brent de plus de 7 %. Il clôture à 67,14 dollars le lendemain, sous son prix d'avant le conflit [10].",
     "lesson": "Quand la crise s'arrête vraiment, toute la prime disparaît, et même un peu plus (lecture Geonomix)."
    },
    {
     "when": "Janvier 1991",
     "what": "Au début de l'opération militaire contre l'Irak, le Brent perd environ 30 % en une séance [11].",
     "lesson": "Les marchés avaient eu plus peur de l'attente que de la guerre elle-même (lecture Geonomix)."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Nvidia",
     "ticker": "NVDA",
     "move": "+4,4 %",
     "why": "Le titre finit à 140,81 dollars et récupère presque toute sa perte de mardi [4]."
    },
    {
     "name": "Southwest Airlines",
     "ticker": "LUV",
     "move": "+3,8 %",
     "why": "Le carburant est l'une des plus grosses dépenses d'une compagnie aérienne : un pétrole qui baisse l'aide tout de suite [6]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : le baril jour par jour. Il raconte la peur mieux que les discours.",
   "cours": {
    "name": "Brent",
    "unit": "$",
    "points": [
     {
      "d": "22 déc.",
      "v": 93.9,
      "src": 1
     },
     {
      "d": "23 déc.",
      "v": 90.65,
      "src": 1
     }
    ],
    "note": "Le cours du 22 décembre est recalculé : 90,65 dollars plus la baisse de 3,25 dollars."
   },
   "graph": [
    {
     "sym": "BZ=F",
     "name": "Pétrole Brent",
     "bench": "^GSPC",
     "at": "2026-12-23"
    },
    {
     "sym": "^DJI",
     "name": "Dow Jones",
     "bench": "^GSPC",
     "at": "2026-12-23"
    }
   ],
   "valo": [
    {
     "value": "−3,46 %",
     "label": "le Brent mercredi [1]"
    },
    {
     "value": "≈ 9 $",
     "label": "l'écart entre le Brent et le pétrole américain, signe que le risque pèse surtout sur les routes maritimes : calcul Geonomix [1]"
    },
    {
     "value": "+0,65 %",
     "label": "le Dow Jones, soit 325 points de plus [2]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Les opérateurs du pétrole",
      "stance": "vente",
      "what": "ont vendu après les mots de Donald Trump et la hausse des stocks américains [3]."
     },
     {
      "who": "Les acheteurs d'actions",
      "stance": "achat",
      "what": "sont revenus sur les puces et les compagnies aériennes [4][6]."
     }
    ],
    "lecture": "Une séance de veille de fête ne fait pas une tendance. Le prochain vrai test viendra avec le retour des échanges normaux en janvier (lecture Geonomix) [3]."
   },
   "risques": [
    "Une nouvelle attaque à Ormuz peut faire remonter le baril d'un coup (lecture Geonomix) [8].",
    "L'inflation américaine de fond, à 3,4 %, peut pousser la Fed à relever encore ses taux [12]."
   ]
  },
  "sources": [
   {
    "short": "CNBC",
    "name": "CNBC, « Oil prices settle 3% lower after Trump rules out immediate military action against Iran » (23 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/23/oil-price-today-wti-brent-hormuz.html"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Dow Closes Above 50,000 as Nvidia Rebounds and U.S.-China Truce Is Extended » (23 décembre 2026)",
    "url": "https://finance.yahoo.com/markets/stocks/articles/dow-closes-above-50-000-231032945.html"
   },
   {
    "short": "The Nation Thailand",
    "name": "The Nation Thailand, « Oil falls over 3% on Dec 23 as fears of strikes on Iran ease » (décembre 2026)",
    "url": "https://www.nationthailand.com/news/world/40075000"
   },
   {
    "short": "The Company Chronicle",
    "name": "The Company Chronicle, « Stocks close higher: Nvidia bounces 4.4% and the Dow is back above 50,000 » (23 décembre 2026)",
    "url": "https://thecompanychronicle.com/story/stocks-close-nvidia-rebound-dow-50000-december-23-2026"
   },
   {
    "short": "Washington Sun",
    "name": "The Washington Sun, « Trump Signals Hesitation About Signing Bill Restricting Chip Exports » (décembre 2026)",
    "url": "https://www.washingtonsun.com/whitehouse/trump-veto-chip-export-controls-modernization-act-china-nvidia-jensen-huang"
   },
   {
    "short": "The Boston Report",
    "name": "The Boston Report, « Stock Market Today: Dow Closes Back Above 50,000 » (23 décembre 2026)",
    "url": "https://thebostonreport.com/2026/12/23/stock-market-today-dow-50000-nvidia-december-23-2026/"
   },
   {
    "short": "TheStreet",
    "name": "TheStreet, « Stock Market Today: December 23, 2026 »",
    "url": "https://pro.thestreet.com/stock-market-today/2026-12-23"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, direct « Iran war live: Houthi drones target Riyadh; 4 tankers ablaze in Hormuz » (24 décembre 2026)",
    "url": "https://www.aljazeera.com/news/liveblog/2026/12/24/iran-war-live-houthi-drones-target-riyadh-four-tankers-ablaze-in-hormuz"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Oil's Wildest Trading Days of 2026 » (2026)",
    "url": "https://finance.yahoo.com/energy/articles/oils-wildest-trading-days-2026-010000879.html"
   },
   {
    "short": "Foreign Affairs Forum",
    "name": "Foreign Affairs Forum, « Oil on the Brink: Brent's Wild Ride Through Trump's Second Term » (8 novembre 2026)",
    "url": "https://www.faf.ae/home/2026/11/8/oil-on-the-brink-brents-wild-ride-through-trumps-second-term"
   },
   {
    "short": "Washington Examiner",
    "name": "Washington Examiner, « How this crude oil price plunge compares to the largest on record » (avril 2026)",
    "url": "https://www.washingtonexaminer.com/policy/energy-and-environment/4520812/crude-oil-price-plunge-compares-largest-record/"
   },
   {
    "short": "BEA",
    "name": "Bureau of Economic Analysis (États-Unis), « Personal Income and Outlays, November 2026 » (23 décembre 2026)",
    "url": "https://www.bea.gov/news/2026/personal-income-and-outlays-november-2026"
   }
  ]
 },
 {
  "id": "2026-12-24-commerzbank-orlopp-depart-unicredit",
  "date": "2026-12-24",
  "region": "Europe",
  "theme": "fin",
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Francfort, Allemagne",
    "label": "Allemagne",
    "coords": [
     8.6821,
     50.1109
    ]
   },
   {
    "name": "Milan, Italie",
    "label": "Italie",
    "coords": [
     9.19,
     45.4642
    ]
   }
  ],
  "title": "Commerzbank : la patronne et trois dirigeants acceptent de partir, l'italien UniCredit tient enfin sa banque allemande",
  "summary": "Bettina Orlopp, patronne de Commerzbank, et trois autres dirigeants ont accepté de quitter la deuxième banque privée d'Allemagne. L'italien UniCredit en contrôle désormais 50,05 % des droits de vote. L'action a pris 2 % mercredi 23 décembre, à 33,47 euros [1][2][3].",
  "points": [
   "Partent aussi Michael Kotzbauer, numéro deux, Carsten Schmitt, directeur financier, et Sabine Mlnarsky, directrice des ressources humaines. Ils restent en poste jusqu'à l'arrivée de leurs successeurs [1].",
   "En échange, UniCredit retire le vote de défiance qu'il voulait organiser contre toute la direction [1].",
   "Andrea Orcel, patron d'UniCredit, dit que ce départ va « accélérer » la transition [1]. Il veut présider lui-même le conseil de surveillance, à la place de Jens Weidmann [4].",
   "UniCredit veut remplacer neuf des dix représentants des actionnaires. Une assemblée doit voter le 4 février 2027 [5].",
   "Le plan prévoit environ 7 000 suppressions de postes et 1,4 milliard d'euros d'économies [6].",
   "L'État allemand garde un peu plus de 13 % du capital. Il s'était opposé au rachat [1][5].",
   "L'opération valorise Commerzbank à 35 milliards d'euros [7]."
  ],
  "why": [
   "Ce qu'il faut retenir : c'est l'un des plus gros rachats bancaires entre deux pays d'Europe depuis longtemps, et il s'est fait contre l'avis de Berlin. Cela montre qu'un gouvernement ne peut plus bloquer facilement une banque européenne qui veut en acheter une autre.",
   "UniCredit a avancé par petits pas : quelques pour cent, puis des produits financiers, puis une offre d'échange, 0,485 action UniCredit pour chaque action Commerzbank [8]. Quand la direction a voulu résister, le capital était déjà passé de l'autre côté (lecture Geonomix).",
   "Pourquoi l'Allemagne craint-elle cette vente ? Commerzbank est la banque des entreprises moyennes, le « Mittelstand ». Une direction installée à Milan pourrait prêter moins, ou autrement, le jour où l'économie va mal (lecture Geonomix).",
   "L'Europe des banques, elle, y voit un progrès. Les États-Unis ont des géants présents partout, l'Europe a surtout des champions nationaux. La suite prévue est une fusion avec HypoVereinsbank, la filiale allemande d'UniCredit, en 2028 [9]."
  ],
  "forMe": "Si tu as un compte en Allemagne ou en Pologne, où Commerzbank possède mBank, rien ne change tout de suite. Plus près de toi, l'affaire donne des idées : d'autres banques européennes peuvent devenir des cibles. Une fusion amène souvent moins d'agences et une nouvelle appli.",
  "figures": [
   {
    "value": "50,05 %",
    "label": "des droits de vote pour UniCredit",
    "src": 3
   },
   {
    "value": "7 000",
    "label": "postes à supprimer, selon le plan d'Andrea Orcel",
    "src": 6
   },
   {
    "value": "35 Md€",
    "label": "la valeur donnée à Commerzbank",
    "src": 7
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [
   {
    "when": "4 février 2027",
    "what": "Assemblée des actionnaires de Commerzbank, pour changer le conseil de surveillance [5]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : prendre le contrôle sans tout acheter",
    "text": "Pour diriger une entreprise cotée, il ne faut pas 100 % des actions. Il faut la majorité des votes le jour de l'assemblée. Or beaucoup de petits actionnaires ne votent jamais. Avec 30 ou 40 %, on gagne donc souvent. Une fois la moitié dépassée, on choisit le conseil de surveillance, et ce conseil choisit la direction. C'est la chaîne que remonte UniCredit : les actions, puis le conseil, puis les patrons (lecture Geonomix)."
   }
  },
  "past": {
   "title": "Racheter une grande banque : deux histoires",
   "items": [
    {
     "when": "2005, puis 2016",
     "what": "UniCredit achète la bavaroise HypoVereinsbank en 2005 [9]. En décembre 2016, celle-ci annonce encore jusqu'à 1 500 suppressions d'emplois en trois ans, après 1 200 en 2015 [10].",
     "lesson": "Les économies d'une fusion bancaire ne tombent pas en un an : elles s'étalent sur plus de dix ans (lecture Geonomix)."
    },
    {
     "when": "2007-2008",
     "what": "Un groupe mené par la Royal Bank of Scotland achète ABN Amro pour environ 71 milliards d'euros [11]. En octobre 2008, l'État britannique doit sauver la banque écossaise [12].",
     "lesson": "L'autorité britannique juge que ce rachat a « beaucoup aggravé » une situation déjà fragile [11]. Un achat trop cher, au mauvais moment, peut couler l'acheteur."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Commerzbank",
     "ticker": "CBK",
     "move": "+2 %",
     "why": "L'action finit à 33,47 euros mercredi, contre 32,81 euros mardi [2]."
    },
    {
     "name": "UniCredit",
     "ticker": "UCG",
     "why": "La banque milanaise contrôle un peu plus de la moitié des votes et va choisir la nouvelle direction [3]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : le cours face aux objectifs des banques. L'écart est grand, et tout le monde ne lit pas l'affaire de la même façon.",
   "cours": {
    "name": "Commerzbank",
    "unit": "€",
    "points": [
     {
      "d": "22 déc.",
      "v": 32.81,
      "src": 2
     },
     {
      "d": "23 déc.",
      "v": 33.47,
      "src": 2
     }
    ],
    "ref": {
     "label": "Objectif moyen",
     "v": 40.22,
     "src": 2
    }
   },
   "graph": [
    {
     "sym": "CBK.DE",
     "name": "Commerzbank",
     "bench": "^GDAXI",
     "at": "2026-12-21"
    },
    {
     "sym": "UCG.MI",
     "name": "UniCredit",
     "bench": "^STOXX",
     "at": "2026-12-21"
    }
   ],
   "valo": [
    {
     "value": "0,485",
     "label": "action UniCredit reçue pour chaque action Commerzbank dans l'offre [8]"
    },
    {
     "value": "32 à 45,60 €",
     "label": "la fourchette des objectifs de cours des banques [2]"
    },
    {
     "value": "35 Md€",
     "label": "la valeur donnée à toute la banque dans l'opération [7]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "KBW",
      "stance": "achat",
      "rating": "objectif 45,60 €",
      "what": "a l'objectif le plus élevé et conseille le titre [2]."
     },
     {
      "who": "Deutsche Bank",
      "stance": "neutre",
      "rating": "objectif 32 €",
      "what": "a l'objectif le plus bas, sous le cours actuel [2]."
     },
     {
      "who": "Deka",
      "role": "gérant de fonds",
      "stance": "neutre",
      "what": "estime que les petits actionnaires ne sont pas assez protégés [4]."
     }
    ],
    "lecture": "Quand un actionnaire contrôle plus de la moitié d'une entreprise, l'espoir d'une nouvelle offre plus chère diminue. C'est pourquoi le cours peut rester sous l'objectif moyen (lecture Geonomix) [2]."
   },
   "risques": [
    "Des clients et des salariés peuvent partir pendant la transition (lecture Geonomix) [6].",
    "Des investisseurs préparent des actions en justice pour obtenir plus, UniCredit les juge spéculatives [13].",
    "Les 7 000 suppressions de postes devront être négociées avec les syndicats (lecture Geonomix) [6]."
   ]
  },
  "sources": [
   {
    "short": "Reuters (MarketScreener)",
    "name": "MarketScreener (Reuters), « Commerzbank CEO and three board members agree to step down as UniCredit takes control » (21 décembre 2026)",
    "url": "https://www.marketscreener.com/news/commerzbank-ceo-and-three-board-members-agree-to-step-down-as-unicredit-takes-control-ce7850d3dd8aff27"
   },
   {
    "short": "Aktiencheck",
    "name": "Aktiencheck, « Commerzbank Aktie Prognose: Analysten sehen Kursziele von 32 bis 45,60 Euro » (23 décembre 2026)",
    "url": "https://aktiencheck.de/artikel/commerzbank-aktie-prognose-kursziele-32-bis-45-euro-23-12-2026"
   },
   {
    "short": "Aktiencheck",
    "name": "Aktiencheck, « Commerzbank Aktienanalyse: UniCredit bei 50,05 Prozent, Vorstand bietet den Abgang an » (décembre 2026)",
    "url": "https://aktiencheck.de/artikel/commerzbank-aktienanalyse-unicredit-bei-5005-prozent-vorstand-bietet-den-abgang"
   },
   {
    "short": "MarketScreener (dpa)",
    "name": "MarketScreener (dpa-AFX), « Unicredit-Chef soll Aufsichtsrat der Commerzbank führen » (décembre 2026)",
    "url": "https://de.marketscreener.com/boerse-nachrichten/roundup-5-unicredit-chef-soll-aufsichtsrat-der-commerzbank-fuehren-ce7851d9d988f125"
   },
   {
    "short": "Nau.ch",
    "name": "Nau.ch, « Commerzbank-Vorstände beugen sich dem Druck von Unicredit » (décembre 2026)",
    "url": "https://www.nau.ch/news/wirtschaft/commerzbank-vorstande-beugen-sich-dem-druck-von-unicredit-67218759"
   },
   {
    "short": "Börse Global",
    "name": "Börse Global, « Commerzbank Aktie: UniCredit will kräftig Stellen abbauen », d'après Bloomberg (décembre 2026)",
    "url": "https://www.boerse-global.de/commerzbank-aktie-unicredit-will-kraeftig-stellen-abbauen/846684"
   },
   {
    "short": "AFP (France 24)",
    "name": "France 24 (AFP), « Commerzbank CEO to step down amid takeover by UniCredit » (22 décembre 2026)",
    "url": "https://www.france24.com/en/live-news/20261222-commerzbank-ceo-to-step-down-amid-takeover-by-unicredit"
   },
   {
    "short": "UniCredit",
    "name": "UniCredit, communiqué sur la fin des conditions de l'offre et la convocation d'une assemblée (novembre 2026)",
    "url": "https://www.unicreditgroup.eu/en/press-media/press-releases-price-sensitive/2026/november/unicredit-receives-knf-approvals-regarding-the-offer-on-commerzb.html"
   },
   {
    "short": "Ad hoc news",
    "name": "Ad hoc news, « UniCredit Maps Out 7,000 Commerzbank Job Cuts as Boardroom Battle Takes Shape » (décembre 2026)",
    "url": "https://www.ad-hoc-news.de/boerse/news/unternehmensnachrichten/unicredit-maps-out-7-000-commerzbank-job-cuts-as-boardroom-battle-takes-shape/70658180"
   },
   {
    "short": "Eurofound",
    "name": "Eurofound (agence de l'Union européenne), fiche sur les suppressions d'emplois chez HypoVereinsbank (2016)",
    "url": "https://apps.eurofound.europa.eu/restructuring-events/detail/89435"
   },
   {
    "short": "FSA",
    "name": "Financial Services Authority (Royaume-Uni), « The failure of the Royal Bank of Scotland » (2011)",
    "url": "https://www.fca.org.uk/publication/corporate/fsa-rbs.pdf"
   },
   {
    "short": "Yahoo Finance UK",
    "name": "Yahoo Finance UK, « NatWest's 16-year journey from crisis bailout to reprivatisation »",
    "url": "https://uk.finance.yahoo.com/news/natwests-16-journey-crisis-bailout-173633329.html"
   },
   {
    "short": "Ad hoc news",
    "name": "Ad hoc news, « Commerzbank stock faces potential claims over UniCredit offer » (décembre 2026)",
    "url": "https://www.ad-hoc-news.de/boerse/news/corporate-news/commerzbank-stock-faces-potential-claims-over-unicredit-offer/70660620"
   }
  ]
 },
 {
  "id": "2026-12-24-emirates-nbd-dubai-islamic-bank-4-8-milliards",
  "date": "2026-12-24",
  "region": "Moyen-Orient",
  "theme": "fin",
  "zones": [
   "Moyen-Orient"
  ],
  "geo": [
   {
    "name": "Dubaï, Émirats arabes unis",
    "label": "Émirats arabes unis",
    "coords": [
     55.2708,
     25.2048
    ]
   }
  ],
  "title": "Dubaï réunit ses banques : Emirates NBD prend 51,4 % de Dubai Islamic Bank sans sortir un seul dirham",
  "summary": "Emirates NBD, première banque de Dubaï, va prendre le contrôle de Dubai Islamic Bank. L'opération annoncée mercredi 23 décembre vaut 4,8 milliards de dollars et se paie entièrement en actions. Le vendeur est le fonds public de l'émirat, qui reste le grand patron des deux banques [1][2].",
  "points": [
   "Le fonds public, Investment Corporation of Dubai, cède environ 2,03 milliards d'actions de Dubai Islamic Bank. Il reçoit 469 millions d'actions nouvelles d'Emirates NBD [1].",
   "Sa part dans Emirates NBD monte de 40,9 % à 45 % [1].",
   "C'est la deuxième étape d'un même plan. La veille, les actionnaires de Dubai Islamic Bank ont approuvé l'achat d'Emirates Islamic, une filiale d'Emirates NBD [3].",
   "Ce premier échange donne déjà 32,5 % de Dubai Islamic Bank à Emirates NBD. Avec la part du fonds public, elle arrive à environ 51,4 % [2][3].",
   "L'ensemble islamique pèserait environ 585 milliards de dirhams d'actifs, soit 159 milliards de dollars [4].",
   "Il manque les accords de la banque centrale, de l'autorité des marchés et des actionnaires d'Emirates NBD [1].",
   "Des analystes attendent d'autres mariages, surtout entre banques petites et moyennes [5]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'argent ne change pas vraiment de poche. L'émirat possède déjà les deux côtés. Il range ses participations dans une seule grande banque, comme on regroupe plusieurs comptes.",
   "Pourquoi maintenant ? Une grande banque peut prêter plus à un seul client : un port, une compagnie aérienne, une ville nouvelle. Et la rivale d'Abou Dhabi, First Abu Dhabi Bank, reste devant, avec 1 410 milliards de dirhams d'actifs en juin contre 1 322 milliards pour Emirates NBD [6].",
   "La guerre donne aussi une raison. Quand des missiles tombent dans le Golfe, les investisseurs préfèrent les banques solides, soutenues par un État. Grossir rassure (lecture Geonomix).",
   "La finance islamique est l'autre enjeu. Elle interdit l'intérêt : la banque achète un bien et le revend avec une marge, ou partage les bénéfices. Un géant du secteur à Dubaï peut attirer des clients d'Asie du Sud et d'Afrique (lecture Geonomix)."
  ],
  "forMe": "Cette opération montre qu'un gros chiffre ne veut pas dire que de l'argent circule. Quand tu lis « 4,8 milliards », cherche toujours comment c'est payé : en liquide, en dette ou en actions. Ici, aucun billet ne bouge.",
  "figures": [
   {
    "value": "51,4 %",
    "label": "de Dubai Islamic Bank pour Emirates NBD",
    "src": 2
   },
   {
    "value": "0 dirham",
    "label": "payé en liquide : tout se fait en actions",
    "src": 1
   },
   {
    "value": "159 Md$",
    "label": "d'actifs pour le futur ensemble islamique",
    "src": 4
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [
   {
    "when": "17 février 2027",
    "what": "Accord écrit attendu de la banque centrale sur la première étape, qui serait bouclée le 19 février [7]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : payer en actions",
    "text": "Une entreprise peut acheter avec de l'argent, ou avec des morceaux d'elle-même. Elle crée alors de nouvelles actions et les donne au vendeur. Avantage : pas de dette, pas de caisse vide. Inconvénient : les anciens actionnaires possèdent une part plus petite d'un ensemble plus gros. C'est la dilution. Pour savoir si l'échange est bon, on compare ce qu'on donne et ce qu'on reçoit, au cours de Bourse du jour (lecture Geonomix)."
   }
  },
  "past": {
   "title": "Le Golfe marie ses banques depuis vingt ans",
   "items": [
    {
     "when": "Mars 2007",
     "what": "Emirates NBD naît elle-même d'une fusion, entre National Bank of Dubai et Emirates Bank [8].",
     "lesson": "L'émirat avait déjà choisi d'avoir un champion plutôt que deux rivaux (lecture Geonomix)."
    },
    {
     "when": "1er avril 2017",
     "what": "National Bank of Abu Dhabi et First Gulf Bank fusionnent pour créer First Abu Dhabi Bank [9]. L'ensemble pèse 183 milliards de dollars d'actifs [10].",
     "lesson": "Elle pesait 1 410 milliards de dirhams d'actifs en juin 2026 : la taille a attiré la taille (lecture Geonomix) [6]."
    },
    {
     "when": "2019",
     "what": "À Abou Dhabi, ADCB absorbe Union National Bank et Al Hilal Bank, une banque islamique [11].",
     "lesson": "Même recette qu'à Dubaï aujourd'hui : une grande banque classique et une marque islamique séparée (lecture Geonomix)."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Emirates NBD",
     "ticker": "EMIRATESNBD",
     "why": "La banque crée 469 millions d'actions nouvelles, données au fonds public de Dubaï [1]."
    },
    {
     "name": "Dubai Islamic Bank",
     "ticker": "DIB",
     "why": "Elle change de patron, mais ses autres actionnaires gardent leurs actions en Bourse (lecture Geonomix) [1]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : la valeur des deux paquets d'actions échangés. Ils ne pèsent pas le même poids.",
   "cours": {
    "name": "Dubai Islamic Bank",
    "unit": "AED",
    "points": [
     {
      "d": "25 nov.",
      "v": 8.92,
      "src": 4
     },
     {
      "d": "23 déc.",
      "v": 10.06,
      "src": 12
     }
    ],
    "ref": {
     "label": "Objectif moyen des analystes",
     "v": 8.23,
     "src": 12
    }
   },
   "graph": [
    {
     "sym": "EMIRATESNBD.AE",
     "name": "Emirates NBD",
     "at": "2026-12-23"
    },
    {
     "sym": "DIB.AE",
     "name": "Dubai Islamic Bank",
     "at": "2026-12-23"
    }
   ],
   "valo": [
    {
     "value": "17,5 Md AED",
     "label": "la valeur des actions données par Emirates NBD, soit environ 4,8 milliards de dollars [2]"
    },
    {
     "value": "20,4 Md AED",
     "label": "la valeur en Bourse des actions reçues [2]"
    },
    {
     "value": "≈ 14 %",
     "label": "de rabais accordé par le fonds public par rapport au cours : calcul Geonomix [2]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Des analystes interrogés par Khaleej Times",
      "stance": "achat",
      "what": "voient d'autres fusions venir dans le secteur [5]."
     },
     {
      "who": "Le consensus MarketScreener",
      "stance": "neutre",
      "rating": "objectif 8,23 AED",
      "what": "donne une note moyenne « conserver » sur 13 analystes, avec un objectif inférieur au cours [12]."
     }
    ],
    "lecture": "L'action de Dubai Islamic Bank a monté d'environ 13 % en un mois (calcul Geonomix). Les objectifs des analystes datent sans doute d'avant l'annonce : lis-les avec prudence [4][12]."
   },
   "risques": [
    "Les autorités peuvent demander des changements (lecture Geonomix) [1].",
    "Les petits actionnaires de Dubai Islamic Bank n'ont pas reçu d'offre dans ce qui a été publié [1].",
    "Un choc sur l'immobilier ou une escalade dans le Golfe toucherait les deux banques en même temps (lecture Geonomix) [5]."
   ]
  },
  "sources": [
   {
    "short": "The National",
    "name": "The National, « Dubai consolidates banks as Emirates NBD moves to take majority stake in DIB » (23 décembre 2026)",
    "url": "https://www.thenationalnews.com/business/banking/2026/12/23/dubai-consolidates-banks-as-emirates-nbd-moves-to-take-majority-stake-in-dib/"
   },
   {
    "short": "Bloomberg",
    "name": "Bloomberg, « Emirates NBD to Take Majority Control of Dubai Islamic Bank in $4.8 Billion Deal » (23 décembre 2026)",
    "url": "https://www.bloomberg.com/news/articles/2026-12-23/dubai-consolidates-stake-in-top-lender-in-4-8-billion-deal"
   },
   {
    "short": "International Finance",
    "name": "International Finance, « Dubai Islamic Bank shareholders approve Emirates Islamic acquisition, Emirates NBD to take 32.5% stake » (décembre 2026)",
    "url": "https://internationalfinance.com/islamic-banking/dubai-islamic-bank-shareholders-approve-emirates-islamic-acquisition-emirates-nbd-to-take-32-5-stake/"
   },
   {
    "short": "The National",
    "name": "The National, « Dubai Islamic Bank to acquire Emirates Islamic to form Dh585bn company » (25 novembre 2026)",
    "url": "https://www.thenationalnews.com/business/banking/2026/11/25/dubai-islamic-bank-to-acquire-emirates-islamic-to-form-dh585bn-major/"
   },
   {
    "short": "Khaleej Times",
    "name": "Khaleej Times, « DIB-Emirates Islamic deal: More UAE bank mergers likely, say analysts » (2026)",
    "url": "https://www.khaleejtimes.com/business/dib-emirates-islamic-deal-more-uae-bank-mergers-likely-say-analysts"
   },
   {
    "short": "StashAway",
    "name": "StashAway, « Top 10 Banks in UAE (2026): Biggest by Assets »",
    "url": "https://www.stashaway.ae/r/top-10-banks-uae"
   },
   {
    "short": "GCC Business News",
    "name": "GCC Business News, « DIB shareholders approve acquisition of Emirates Islamic Bank » (décembre 2026)",
    "url": "https://www.gccbusinessnews.com/dib-acquisition-emirates-islamic-bank/"
   },
   {
    "short": "Wikipedia",
    "name": "Wikipedia, « Emirates NBD »",
    "url": "https://en.wikipedia.org/wiki/Emirates_NBD"
   },
   {
    "short": "Freshfields",
    "name": "Freshfields, « First Abu Dhabi Bank case study »",
    "url": "https://www.freshfields.com/en/our-thinking/case-studies/first-abu-dhabi-bank-case-study"
   },
   {
    "short": "Gulf News",
    "name": "Gulf News, « First Abu Dhabi Bank completes one year of operations » (2018)",
    "url": "https://gulfnews.com/amp/story/business%2Fbanking%2Ffirst-abu-dhabi-bank-completes-one-year-of-operations-1.2198609"
   },
   {
    "short": "The National",
    "name": "The National, « GCC bank consolidation wave to continue as lenders eye expansion and boost revenue » (12 mars 2023)",
    "url": "https://www.thenationalnews.com/business/banking/2023/03/12/gcc-bank-consolidation-wave-to-continue-as-lenders-eye-expansion-and-boost-revenue/"
   },
   {
    "short": "MarketScreener",
    "name": "MarketScreener, « Emirates NBD to Buy Investment Corp. of Dubai's Entire Stake in Dubai Islamic Bank » (23 décembre 2026)",
    "url": "https://www.marketscreener.com/news/emirates-nbd-to-buy-investment-corp-of-dubai-s-entire-stake-in-dubai-islamic-bank-ce7959dadf8ef426"
   }
  ]
 },
 {
  "id": "2026-12-24-volaris-viva-fusion-mexique-conditions",
  "date": "2026-12-24",
  "region": "Amériques",
  "theme": "fin",
  "zones": [
   "Amérique latine",
   "Amérique du Nord"
  ],
  "geo": [
   {
    "name": "Mexico, Mexique",
    "label": "Mexique",
    "coords": [
     -99.1332,
     19.4326
    ]
   }
  ],
  "title": "Mexique : Volaris et Viva peuvent se marier, à condition de vendre la moitié de leurs billets sans bénéfice",
  "summary": "Les deux compagnies à bas prix du Mexique ont le feu vert pour fusionner. À elles deux, elles transportent 74,5 % des passagers sur les vols intérieurs. L'autorité de la concurrence l'accepte, mais impose des prix, des lignes et des emplois à préserver. Volaris l'a annoncé les 21 et 22 décembre [1][2][3].",
  "points": [
   "De janvier à octobre 2026, Viva a transporté 20,28 millions de passagers dans le pays, soit 38,6 % du marché. Volaris en a transporté 18,86 millions, soit 35,9 % [3].",
   "Au moins la moitié des billets de chaque ligne intérieure devra être vendue à un prix de base qui ne dépasse pas le coût du siège [4].",
   "Le groupe doit garder toutes ses lignes, en ouvrir au moins 45 en cinq ans et ajouter 1,4 million de sièges par an [4].",
   "Pilotes et équipages gardent au moins leurs conditions actuelles pendant dix ans [5].",
   "Un auditeur indépendant surveillera tout. Les amendes peuvent atteindre 12 % du chiffre d'affaires, et l'autorité peut exiger des ventes [5].",
   "Les actionnaires de chaque compagnie auront 50 % du nouveau « Grupo Más Vuelos ». Les deux marques resteront [2].",
   "Les pilotes craignent quand même des pertes d'emplois [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : le Mexique accepte un quasi-monopole sur les vols pas chers, et essaie de le tenir en laisse par un contrat. C'est un pari : une règle écrite peut-elle remplacer un concurrent ?",
   "Les compagnies ont un argument sérieux. Elles louent les mêmes avions, volent vers les mêmes villes et se battent contre des groupes américains bien plus gros. Ensemble, elles louent et entretiennent moins cher (lecture Geonomix).",
   "Mais l'expérience invite à la méfiance. L'organisme de contrôle du Congrès américain constate que, juste après une fusion, la plupart des études voient les prix monter là où un concurrent disparaît [7].",
   "Le calendrier compte aussi. Les compagnies doivent accepter ces conditions par écrit, puis elles auront six mois pour conclure, avec six mois de plus si besoin [5]. L'autorité qui décide est jeune : elle a remplacé l'ancienne, la Cofece, en 2025 [8]."
  ],
  "forMe": "Si tu voyages au Mexique, tu as de fortes chances de prendre l'une des deux. Le billet de base devrait rester bas, mais regarde les suppléments. Le prix du bagage ne pourra monter qu'au rythme de l'inflation [8]. Le choix du siège ou le repas, eux, ne sont pas cités dans les conditions connues.",
  "figures": [
   {
    "value": "74,5 %",
    "label": "du marché intérieur mexicain à elles deux",
    "src": 3
   },
   {
    "value": "45 lignes",
    "label": "à ouvrir en cinq ans",
    "src": 4
   },
   {
    "value": "12 %",
    "label": "du chiffre d'affaires : l'amende maximale",
    "src": 5
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "Début 2027",
    "what": "Fin espérée de l'opération, si les compagnies acceptent les conditions [8]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : une fusion « sous conditions »",
    "text": "Quand deux entreprises veulent fusionner, une autorité de la concurrence regarde si les clients vont y perdre. Elle peut dire oui, non, ou « oui, si ». Les conditions sont de deux sortes. Les premières changent la structure : vendre des avions, céder des créneaux. Les secondes règlent le comportement : plafonner un prix, garder une ligne. Celles-ci sont plus faciles à accepter, mais plus dures à vérifier. Il faut un surveillant pendant des années (lecture Geonomix)."
   }
  },
  "past": {
   "title": "Fusions dans le ciel : rarement simples",
   "items": [
    {
     "when": "2013",
     "what": "American Airlines et US Airways fusionnent. Une étude trouve que les prix ont baissé sur les grands marchés et monté sur les petits [9].",
     "lesson": "Ce sont les villes moyennes, avec peu de concurrents, qui risquent le plus (lecture Geonomix)."
    },
    {
     "when": "2023",
     "what": "En Colombie, le régulateur autorise Avianca à reprendre Viva Air avec sept conditions [10]. Avianca les juge trop dures et abandonne en mai [11].",
     "lesson": "Viva Air avait déjà cessé de voler en février. Des conditions trop lourdes peuvent tuer un sauvetage (lecture Geonomix) [11]."
    },
    {
     "when": "Septembre 2025",
     "what": "Au Brésil, Gol et Azul arrêtent leurs discussions de fusion. L'action Azul gagne environ 14 % le lendemain et Gol environ 8 % [12].",
     "lesson": "Parfois, les actionnaires préfèrent pas de fusion à une fusion incertaine (lecture Geonomix)."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Volaris",
     "ticker": "VLRS",
     "move": "+2 % environ",
     "why": "Le titre a gagné environ 2 % après le feu vert : la bonne nouvelle était en partie attendue [13]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : la réaction de l'action, petite, pour une décision qui change tout un marché.",
   "cours": {
    "name": "Volaris (New York)",
    "unit": "$",
    "points": [
     {
      "d": "21 déc.",
      "v": 8.32,
      "src": 14
     },
     {
      "d": "22 déc., avant l'ouverture",
      "v": 8.47,
      "src": 14
     }
    ]
   },
   "graph": [
    {
     "sym": "VLRS",
     "name": "Volaris",
     "bench": "^GSPC",
     "at": "2026-12-22"
    }
   ],
   "valo": [
    {
     "value": "50 / 50",
     "label": "le partage du nouveau groupe entre les deux camps d'actionnaires [2]"
    },
    {
     "value": "39,1 millions",
     "label": "de passagers intérieurs à elles deux en dix mois : calcul Geonomix [3]"
    },
    {
     "value": "7 millions",
     "label": "de sièges annuels à ajouter au bout de cinq ans : calcul Geonomix [4]"
    }
   ],
   "pros": {
    "items": [
     {
      "who": "Volaris et Viva",
      "stance": "achat",
      "what": "disent pouvoir respecter les conditions et créer la valeur prévue [8]."
     },
     {
      "who": "GuruFocus",
      "stance": "neutre",
      "what": "pense que le titre peut mieux se valoriser si la fusion aboutit, et rester bradé si elle traîne [15]."
     },
     {
      "who": "Les pilotes",
      "stance": "vente",
      "what": "redoutent des pertes d'emplois malgré les garanties [6]."
     }
    ],
    "lecture": "Une fusion à parts égales ne coûte rien en liquide, mais son gain dépend de l'exécution. Et ici, l'État encadre une partie des prix (lecture Geonomix) [2][4]."
   },
   "risques": [
    "Un pétrole à 90 dollars pèse lourd pour des compagnies à bas prix (lecture Geonomix) [16].",
    "Vendre la moitié des billets sans marge limite les bénéfices (lecture Geonomix) [4].",
    "Le groupe risque une amende s'il ne tient pas ses promesses [5]."
   ]
  },
  "sources": [
   {
    "short": "SEC (Volaris)",
    "name": "Volaris (Controladora Vuela), document 6-K déposé à la SEC (21 décembre 2026)",
    "url": "https://www.sec.gov/Archives/edgar/data/0001520504/000129281426005596/ex99-1.htm"
   },
   {
    "short": "GlobeNewswire",
    "name": "Viva et Volaris, communiqué « Viva and Volaris Receive Approval from Mexico's National Antitrust Commission to Form New Airline Group » (22 décembre 2026)",
    "url": "https://www.globenewswire.com/news-release/2026/12/22/3426198/0/en/viva-and-volaris-receive-approval-from-mexico-s-national-antitrust-commission-to-form-new-airline-group.html"
   },
   {
    "short": "EnElAire",
    "name": "EnElAire, « Comisión Nacional Antimonopolio autoriza, con condiciones, la fusión entre Volaris y Viva Aerobus » (22 décembre 2026)",
    "url": "https://enelaire.mx/2026/12/22/comision-nacional-antimonopolio-autoriza-con-condiciones-la-fusion-entre-volaris-y-viva-aerobus/"
   },
   {
    "short": "Aviacionline",
    "name": "Aviacionline, « Volaris and Viva must open 45 routes in five years to complete their merger » (décembre 2026)",
    "url": "https://www.aviacionline.com/english/commercial-aviation/latin-america-and-caribbean/mexico/volaris-and-viva-must-open-45-routes-in-five-years-to-complete-their-merger_a6b2a8fbd1892a7a2e7b66d41"
   },
   {
    "short": "Rio Times",
    "name": "The Rio Times, « Mexico Sets Fare Rules for Volaris-Viva Deal » (décembre 2026)",
    "url": "https://www.riotimesonline.com/mexico-sets-fare-rules-volaris-viva-merger/"
   },
   {
    "short": "Grupo Animal",
    "name": "Grupo Animal, « Comisión Antimonopolio aprueba fusión entre Volaris y Viva Aerobus; pilotos temen pérdida de empleos » (décembre 2026)",
    "url": "https://grupoanimal.mx/economia/comision-nacional-antimonopolio-aprueba-fusion-volaris-viva-aerobus-condiciones"
   },
   {
    "short": "GAO",
    "name": "Government Accountability Office (Congrès américain), rapport GAO-26-107740 sur la concurrence aérienne",
    "url": "https://files.gao.gov/reports/GAO-26-107740/index.html"
   },
   {
    "short": "El Financiero",
    "name": "El Financiero, « México aprueba fusión de Viva Aerobus y Volaris » (22 décembre 2026)",
    "url": "https://www.elfinanciero.com.mx/empresas/2026/12/22/mexico-aprueba-fusion-de-viva-aerobus-y-volaris-con-condiciones/"
   },
   {
    "short": "ScienceDirect",
    "name": "ScienceDirect, « Are legacy airline mergers pro- or anti-competitive? Evidence from recent U.S. airline mergers »",
    "url": "https://www.sciencedirect.com/science/article/abs/pii/S0167718717303533"
   },
   {
    "short": "La República",
    "name": "La República (Colombie), « Aeronáutica aprueba integración entre Viva y Avianca con condiciones » (2023)",
    "url": "https://www.larepublica.co/empresas/aeronautica-civil-aprueba-la-integracion-entre-viva-y-avianca-con-siete-condiciones-3564326"
   },
   {
    "short": "Wikipedia",
    "name": "Wikipedia, « Viva Air Colombia »",
    "url": "https://en.wikipedia.org/wiki/Viva_Air_Colombia"
   },
   {
    "short": "CNN Brasil",
    "name": "CNN Brasil, « Ações da Azul e Gol disparam após anúncio de desistência de fusão » (septembre 2025)",
    "url": "https://www.cnnbrasil.com.br/economia/money/mercado/acao-da-azul-dispara-mais-de-20-apos-desistencia-de-fusao-com-a-gol/"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Luz verde a fusión con Viva impulsa 2% acción de Volaris » (décembre 2026)",
    "url": "https://mx.investing.com/news/stock-market-news/luz-verde-a-fusion-con-viva-impulsa-2-accion-de-volaris-como-pudiste-ganar-50-3891232"
   },
   {
    "short": "Grafa",
    "name": "Grafa, « Volaris (NYSE:VLRS) Gets Conditional Viva Merger Approval » (22 décembre 2026)",
    "url": "https://grafa.com/en/news/united-states/volaris-conditional-antitrust-approval-viva-aerobus-merger"
   },
   {
    "short": "GuruFocus",
    "name": "GuruFocus, « Volaris (VLRS) Wins Mexico Antitrust Nod for Viva Deal » (décembre 2026)",
    "url": "https://www.gurufocus.com/news/9267245/volaris-vlrs-wins-mexico-antitrust-nod-for-viva-deal"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Oil prices settle 3% lower after Trump rules out immediate military action against Iran » (23 décembre 2026)",
    "url": "https://www.cnbc.com/2026/12/23/oil-price-today-wti-brent-hormuz.html"
   }
  ]
 },
 {
  "id": "2026-12-24-alstom-bresil-salvador-action-rebond",
  "date": "2026-12-24",
  "region": "Europe",
  "theme": "fin",
  "zones": [
   "Europe",
   "Amérique latine"
  ],
  "geo": [
   {
    "name": "Saint-Ouen-sur-Seine, France",
    "label": "France",
    "coords": [
     2.3344,
     48.9119
    ]
   },
   {
    "name": "Salvador de Bahia, Brésil",
    "label": "Brésil",
    "coords": [
     -38.5014,
     -12.9777
    ]
   }
  ],
  "title": "Alstom bondit de 6 % pour dix métros au Brésil : pourquoi une si petite commande fait autant bouger une action si abîmée",
  "summary": "Alstom a signé un contrat de 107 millions d'euros pour dix rames de métro à Salvador, au Brésil. Mercredi 23 décembre, son action a gagné environ 6,3 % à Paris, à 9,17 euros. Mais le fabricant du TGV a perdu près des deux tiers de sa valeur en un an [1][2][3].",
  "points": [
   "Le contrat a été signé le 22 décembre avec la compagnie de transport de l'État de Bahia. C'est la première commande d'Alstom dans cette région [1].",
   "Les rames, de quatre voitures, rouleront sur les lignes 1 et 2. Elles seront fabriquées à Taubaté, près de São Paulo [1][4].",
   "Début novembre, le groupe avait prévenu : sa marge sur l'année 2026-2027 tomberait à environ 1 %, et 1,5 milliard d'euros de trésorerie partiraient en fumée [5].",
   "C'est le deuxième avertissement sous Martin Sion, patron depuis le 1er avril 2026 [6].",
   "Le 18 novembre, après une lourde perte semestrielle, Alstom a dit réfléchir à renforcer ses fonds propres [3].",
   "Début décembre, il a pourtant gagné un contrat de 1,7 milliard de livres pour 149 trains au Royaume-Uni [7]."
  ],
  "why": [
   "Ce qu'il faut retenir : les commandes ne manquent pas chez Alstom. C'est l'argent qui manque entre le jour où l'on signe un train et le jour où le client le paie.",
   "107 millions, c'est peu pour un groupe de cette taille. Alors pourquoi 6 % de hausse ? Quand une action a beaucoup chuté, une petite bonne nouvelle suffit à faire racheter ceux qui avaient parié sur la baisse, et à attirer quelques curieux. La séance était en plus très calme, juste avant Noël (lecture Geonomix).",
   "La vraie question arrive en 2027 : faut-il demander de l'argent aux actionnaires ? Si oui, il y aura plus d'actions, et chaque ancienne vaudra une part plus petite. C'est ce que les investisseurs redoutent (lecture Geonomix).",
   "L'enjeu dépasse la Bourse. Alstom fait rouler les TGV, les métros et des milliers d'emplois à Belfort, Reichshoffen ou La Rochelle. L'État suit donc le dossier de près (lecture Geonomix)."
  ],
  "forMe": "Tes trains et tes métros viennent souvent d'Alstom. S'il manque d'argent, les livraisons peuvent prendre du retard, et les vieilles rames durer plus longtemps. Si tu as des actions du groupe dans un plan d'épargne, sache qu'une hausse de 6 % après une chute de 65 % ne remet pas le compteur à zéro.",
  "figures": [
   {
    "value": "+6,3 %",
    "label": "pour l'action mercredi, à 9,17 euros",
    "src": 2
   },
   {
    "value": "107 M€",
    "label": "pour dix rames de métro à Salvador",
    "src": 1
   },
   {
    "value": "−65,7 %",
    "label": "pour l'action en un an",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "2027",
    "what": "Alstom doit dire s'il renforce ses fonds propres, une piste évoquée en novembre [3]."
   }
  ],
  "deep": {
   "explainer": {
    "title": "Comment ça marche : pleines commandes, caisse vide",
    "text": "Construire un train prend des années. Il faut payer l'acier, les moteurs et les salaires bien avant la livraison. Le client verse des acomptes, puis le solde à la fin. Si une série de trains prend du retard, l'argent sort mais ne rentre pas. On appelle « flux de trésorerie libre » ce qui reste en caisse une fois tout payé. Une entreprise peut afficher un carnet de commandes record et un flux négatif. C'est ce chiffre, plus que les commandes, que regardent les banques (lecture Geonomix)."
   }
  },
  "past": {
   "title": "Alstom et l'argent : déjà vu",
   "items": [
    {
     "when": "5 octobre 2023",
     "what": "Alstom annonce un trou de 1,15 milliard d'euros dans sa trésorerie sur six mois. L'action perd 37,58 % en une séance, à 13,39 euros [8][9].",
     "lesson": "Trois ans plus tard, l'action vaut encore moins qu'au soir de cette chute (lecture Geonomix) [2]."
    },
    {
     "when": "2024",
     "what": "Le groupe demande environ 1 milliard d'euros à ses actionnaires, dernière étape d'un plan de 2 milliards pour réduire sa dette [10].",
     "lesson": "La direction avait d'abord exclu cette solution [8]. Un « non » d'octobre peut devenir un « oui » quelques mois après."
    },
    {
     "when": "Novembre 2026",
     "what": "Après l'avertissement sur les résultats, Citi réduit de moitié son objectif de cours, de 28 à 14 euros [6].",
     "lesson": "Les analystes suivent souvent la chute au lieu de la prévoir (lecture Geonomix)."
    }
   ]
  },
  "markets": {
   "text": "Pour comprendre, pas un conseil pour acheter ou vendre.",
   "items": [
    {
     "name": "Alstom",
     "ticker": "ALO",
     "move": "+6,3 %",
     "why": "L'action finit à 9,168 euros, parmi les plus fortes hausses de Paris [2]."
    }
   ]
  },
  "analyse": {
   "intro": "Ce qu'il faut regarder : non pas la hausse du jour, mais le chemin depuis 2023.",
   "cours": {
    "name": "Alstom",
    "unit": "€",
    "points": [
     {
      "d": "5 oct. 2023",
      "v": 13.39,
      "src": 9
     },
     {
      "d": "22 déc. 2026",
      "v": 8.63,
      "src": 2
     },
     {
      "d": "23 déc. 2026",
      "v": 9.17,
      "src": 2
     }
    ],
    "ref": {
     "label": "Objectif moyen à 3 mois",
     "v": 12.98,
     "src": 2
    },
    "note": "Le cours du 22 décembre est recalculé à partir de la hausse de 6,28 % (calcul Geonomix). Les nouvelles actions créées en 2024 rendent la comparaison avec 2023 imparfaite."
   },
   "graph": [
    {
     "sym": "ALO.PA",
     "name": "Alstom",
     "bench": "^FCHI",
     "at": "2026-12-23"
    }
   ],
   "valo": [
    {
     "value": "≈ 1 %",
     "label": "la marge attendue sur l'année 2026-2027 [5]"
    },
    {
     "value": "1,5 Md€",
     "label": "de trésorerie que le groupe devrait brûler sur l'année [5]"
    },
    {
     "value": "7 %",
     "label": "ce que pèse ce contrat face à l'argent qui va sortir (107 millions pour 1,5 milliard) : calcul Geonomix [1][5]"
    }
   ],
   "pros": {
    "consensus": {
     "buy": 2,
     "hold": 12,
     "sell": 2,
     "text": "Sur 16 avis au 14 décembre, 2 conseillent d'acheter, 12 de conserver et 2 de vendre [2]."
    },
    "items": [
     {
      "who": "JPMorgan",
      "stance": "neutre",
      "rating": "objectif 15,60 €",
      "what": "ne conseille plus d'acheter, et visait 28 euros avant novembre [11]."
     },
     {
      "who": "Deutsche Bank",
      "stance": "neutre",
      "rating": "objectif 13 €",
      "what": "a baissé son objectif, qui était de 19 euros [12]."
     },
     {
      "who": "Goldman Sachs",
      "stance": "vente",
      "rating": "objectif 9 €",
      "what": "est à la vente, avec un objectif presque égal au cours de mercredi [13]."
     }
    ],
    "lecture": "L'objectif moyen dépasse le cours de plus de 40 %. Ce n'est pas une promesse : celui de Citi, par exemple, a été divisé par deux d'un coup en novembre [2][6]."
   },
   "risques": [
    "Une augmentation de capital réduirait la part de chaque actionnaire (lecture Geonomix) [3].",
    "De nouveaux retards videraient encore la caisse (lecture Geonomix) [5]."
   ]
  },
  "sources": [
   {
    "short": "Alstom",
    "name": "Alstom, communiqué « Alstom signs €107 million contract to supply ten new trains for Salvador Metro in Brazil » (décembre 2026)",
    "url": "https://www.alstom.com/press-releases-news/2026/12/alstom-signs-eur107-million-contract-supply-ten-new-trains-salvador-metro-brazil"
   },
   {
    "short": "Boursorama",
    "name": "Boursorama, cours et consensus Alstom (23 décembre 2026)",
    "url": "https://www.boursorama.com/cours/consensus/1rPALO/"
   },
   {
    "short": "ABC Bourse",
    "name": "ABC Bourse, cours et actualités de l'action Alstom (décembre 2026)",
    "url": "https://www.abcbourse.com/cotation/ALOp"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Les actions Alstom bondissent après un contrat métro de 107 millions € au Brésil » (23 décembre 2026)",
    "url": "https://fr.investing.com/news/stock-market-news/les-actions-alstom-bondissent-apres-un-contrat-metro-de-107-millions--au-bresil-3745025"
   },
   {
    "short": "Rankia",
    "name": "Rankia, « Action Alstom : faut-il acheter après le profit warning ? » (novembre 2026)",
    "url": "https://rankia.fr/action-alstom-analyse/"
   },
   {
    "short": "Option Finance",
    "name": "Option Finance, « Alstom toujours dans le rouge, les analystes à la manœuvre » (3 novembre 2026)",
    "url": "https://www.optionfinance.fr/info-financiere-en-continu/d/2026-11-03-alstom-toujours-dans-le-rouge-les-analystes-a-la-manoeuvre.html"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Pourquoi l'action Alstom est-elle en hausse aujourd'hui ? » (décembre 2026)",
    "url": "https://fr.investing.com/news/stock-market-news/pourquoi-laction-alstom-estelle-en-hausse-aujourdhui--93CH-3745043"
   },
   {
    "short": "L'Usine nouvelle",
    "name": "L'Usine nouvelle, « Trois questions sur la chute d'Alstom de 40% en Bourse à cause de sa trésorerie » (octobre 2023)",
    "url": "https://www.usinenouvelle.com/article/trois-questions-sur-la-chute-d-alstom-de-40-en-bourse-a-cause-de-sa-tresorerie.N2179347"
   },
   {
    "short": "Zonebourse",
    "name": "Zonebourse, « Alstom : plus forte baisse du CAC 40 à la clôture du jeudi 5 octobre 2023 »",
    "url": "https://www.zonebourse.com/cours/action/ALSTOM-4607/actualite/Alstom-plus-forte-baisse-du-CAC-40-a-la-cloture-du-jeudi-5-octobre-2023-44994272/"
   },
   {
    "short": "GlobeNewswire",
    "name": "GlobeNewswire, communiqués d'Alstom, dont l'augmentation de capital d'environ 1 milliard d'euros (2024)",
    "url": "https://www.globenewswire.com/en/search/organization/ALSTOM%2520SA/load/before"
   },
   {
    "short": "Option Finance",
    "name": "Option Finance, « Avis d'analystes France : Alstom n'échappe pas à la sanction » (3 novembre 2026)",
    "url": "https://www.optionfinance.fr/info-financiere-en-continu/d/2026-11-03-avis-danalystes-france-alstom-nechappe-pas-a-la-sanction.html"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Deutsche Bank abaisse son objectif de cours sur Alstom après un avertissement sur résultats » (novembre 2026)",
    "url": "https://fr.investing.com/news/analyst-ratings/deutsche-bank-abaisse-son-objectif-de-cours-sur-alstom-apres-un-avertissement-sur-resultats-93CH-3670512"
   },
   {
    "short": "Zonebourse",
    "name": "Zonebourse, « Alstom : Goldman Sachs est à vendre sur le dossier » (novembre 2026)",
    "url": "https://www.zonebourse.com/actualite-bourse/alstom-goldman-sachs-est-a-vendre-sur-le-dossier-ce785fdfda8ef122"
   }
  ]
 },
 {
  "id": "2026-12-24-irak-drone-kataeb-hezbollah-iran-vengeance",
  "date": "2026-12-24",
  "region": "Moyen-Orient",
  "theme": "geo",
  "level": 2,
  "zones": [
   "Moyen-Orient"
  ],
  "geo": [
   {
    "name": "Province de Dhi Qar, Irak",
    "label": "Irak",
    "coords": [
     46.26,
     31.05
    ]
   }
  ],
  "title": "Irak : un drone tue trois Iraniens et un chef de milice, Téhéran promet une « vengeance douloureuse »",
  "summary": "Un drone a frappé une voiture lundi 21 décembre sur la route entre Bagdad et Bassora, dans la province de Dhi Qar. Quatre hommes sont morts : trois Iraniens et un commandant de la milice Kataeb Hezbollah. L'Iran accuse les États-Unis, qui n'ont rien confirmé [1][2].",
  "points": [
   "Selon des sources irakiennes citées par l'AFP, les trois Iraniens étaient des Gardiens de la révolution, l'armée d'élite du régime [3].",
   "Mohsen Rezaï, responsable de la sécurité iranienne, promet une « vengeance douloureuse » [2].",
   "Le gouvernement irakien parle d'une violation de sa souveraineté et ordonne une enquête [4].",
   "Quelques jours plus tôt, Bagdad avait annoncé la reprise de Jurf al-Sakhar, l'un des grands bastions de la milice [5].",
   "Deux pétroliers ont aussi été touchés par des drones dans les eaux irakiennes, au sud du port de Bassora [6]."
  ],
  "why": [
   "Ce qu'il faut retenir : l'Irak est le terrain où l'Iran et les États-Unis se frappent sans se déclarer la guerre chez eux. Le pays paie pour un conflit qu'il ne contrôle pas.",
   "Le risque est aussi économique. Presque tout le pétrole irakien part par le sud, autour de Bassora. Si les attaques de drones s'installent là, les bateaux exigeront plus cher pour venir charger (lecture Geonomix)."
  ],
  "forMe": "L'Irak fait partie des plus gros vendeurs de pétrole au monde. Des attaques près de Bassora pèsent donc sur le prix de l'essence, même quand Ormuz fait moins parler de lui.",
  "figures": [
   {
    "value": "4 morts",
    "label": "dont trois Iraniens, sur la route de Bassora",
    "src": 1
   },
   {
    "value": "2 pétroliers",
    "label": "touchés dans les eaux irakiennes",
    "src": 6
   }
  ],
  "dossiers": [
   "routes-maritimes"
  ],
  "culture": [],
  "sources": [
   {
    "short": "AFP (France 24)",
    "name": "France 24 (AFP), « Kataeb Hezbollah commander, 3 Iranians killed in Iraq drone strike: sources » (21 décembre 2026)",
    "url": "https://www.france24.com/en/live-news/20261221-kataeb-hezbollah-commander-3-iranians-killed-in-iraq-drone-strike-sources"
   },
   {
    "short": "UPI",
    "name": "UPI, « Tehran threatens revenge for U.S. strike that killed 3 Iranians in Iraq » (22 décembre 2026)",
    "url": "https://www.upi.com/Top_News/World-News/2026/12/22/Iran-threaten-revenge-for-US-strikes/9691797945224"
   },
   {
    "short": "Kuwait Times (AFP)",
    "name": "Kuwait Times (AFP), « Drone strike in Iraq kills Kataeb Hezbollah commander and three Iranians » (décembre 2026)",
    "url": "https://kuwaittimes.com/article/55967/world/drone-strike-in-iraq-kills-kataeb-hezbollah-commander-and-three-iranians/"
   },
   {
    "short": "Al Jazeera",
    "name": "Al Jazeera, « Iraq orders probe after drone strike kills Iraqi fighter and 3 Iranians » (21 décembre 2026)",
    "url": "https://www.aljazeera.com/news/2026/12/21/iraq-orders-probe-after-flagrant-violation-drone-strike-kills-four"
   },
   {
    "short": "IranWire",
    "name": "IranWire, « Kataib Hezbollah Names Four Killed in Drone Strike in Dhi Qar » (décembre 2026)",
    "url": "https://iranwire.com/en/news/161933-kataib-hezbollah-names-four-killed-in-drone-strike-in-dhi-qar/"
   },
   {
    "short": "The New Arab",
    "name": "The New Arab, « Iran says four tankers hit mines in Hormuz, US drone downed » (décembre 2026)",
    "url": "https://www.newarab.com/news/iran-says-four-tankers-hit-mines-hormuz-us-drone-downed"
   }
  ]
 },
 {
  "id": "2026-12-24-roumanie-budget-2027-passe-sans-censure",
  "date": "2026-12-24",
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
  "title": "Roumanie : le budget 2027 passe en force, l'opposition n'a pas réuni assez de voix pour tenter de renverser le gouvernement",
  "summary": "Le Premier ministre roumain Luca Niculescu a engagé mercredi 23 décembre la responsabilité de son gouvernement sur le budget 2027. Il vise un déficit de 5,3 % du PIB. Le parti nationaliste AUR voulait le renverser, mais il lui manque des signatures [1][2].",
  "points": [
   "Il fallait 116 signatures de parlementaires pour déposer une motion de censure. AUR reconnaît ne pas les avoir et annonce un recours devant la Cour constitutionnelle [2][3].",
   "Les partis PNL et USR critiquent le budget, mais ils ont refusé de s'associer à AUR [3].",
   "Le déficit doit continuer à baisser, à 4,4 % du PIB en 2028 [2].",
   "L'État dépenserait 126 milliards de lei de plus que ce qu'il encaisse [4].",
   "Des modifications demandées par des élus, pour 639 millions de lei, ont été ajoutées sans changer le déficit [2]."
  ],
  "why": [
   "Ce qu'il faut retenir : la Roumanie a évité une crise politique à Noël. C'est important, car le pays a longtemps eu l'un des plus gros déficits de l'Union européenne, et les prêteurs le surveillent.",
   "La méthode ressemble au 49.3 français : le texte est adopté sans vote, sauf si une motion de censure réussit. Cela va vite, mais nourrit la colère de ceux qui n'ont pas pu débattre (lecture Geonomix)."
  ],
  "forMe": "Beaucoup d'entreprises françaises produisent en Roumanie, à commencer par Dacia. Un budget voté à temps évite une hausse brutale d'impôts ou de taux en début d'année.",
  "figures": [
   {
    "value": "5,3 %",
    "label": "du PIB : le déficit visé en 2027",
    "src": 2
   },
   {
    "value": "116",
    "label": "signatures nécessaires, qu'AUR n'a pas réunies",
    "src": 2
   }
  ],
  "dossiers": [
   "role-etat"
  ],
  "culture": [],
  "next": [
   {
    "when": "1er janvier 2027",
    "what": "Entrée en vigueur prévue du budget [2]."
   }
  ],
  "sources": [
   {
    "short": "BTA",
    "name": "BTA (agence bulgare), « Romanian Government Takes Responsibility for 2027 Budget Amid Opposition Criticism » (23 décembre 2026)",
    "url": "https://www.bta.bg/en/news/balkans/1272850-romanian-government-takes-responsibility-for-2027-budget-amid-opposition-critici"
   },
   {
    "short": "Radio Romania",
    "name": "Radio Romania International, « December 23, 2026 UPDATE »",
    "url": "https://www.rri.ro/en/news-and-current-affairs/newsflash/december-23-2026-update-id1097719.html"
   },
   {
    "short": "HotNews",
    "name": "HotNews, « Bugetul pentru 2027, în linie dreaptă spre adoptare » (décembre 2026)",
    "url": "https://hotnews.ro/bugetul-pentru-2027-in-linie-dreapta-spre-adoptare-cum-se-pozitioneaza-partidele-si-ce-sanse-sunt-sa-fie-depusa-o-motiune-de-cenzura-2439987"
   },
   {
    "short": "SpotMedia",
    "name": "SpotMedia, « Proiectul de buget pe 2027 a fost publicat. Statul va cheltui cu 126 de miliarde de lei mai mult decât încasează » (décembre 2026)",
    "url": "https://spotmedia.ro/stiri/economie/proiectul-de-buget-pe-2027-a-fost-publicat-statul-va-cheltui-cu-126-de-miliarde-de-lei-mai-mult-decat-incaseaza-aur-pregateste-o-motiune-de-cenzura"
   }
  ]
 },
 {
  "id": "2026-12-24-allemagne-reseau-electrique-panneaux-solaires-2029",
  "date": "2026-12-24",
  "region": "Europe",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Europe"
  ],
  "geo": [
   {
    "name": "Bonn, Allemagne",
    "label": "Allemagne",
    "coords": [
     7.0982,
     50.7374
    ]
   }
  ],
  "title": "Allemagne : dès 2029, avoir des panneaux solaires coûtera plus cher sur la facture de réseau",
  "summary": "Le régulateur allemand de l'énergie, la Bundesnetzagentur, change la façon de payer les lignes électriques. À partir du 1er janvier 2029, les producteurs de courant et les ménages équipés de panneaux solaires participeront davantage. La décision a été rendue publique mercredi 23 décembre [1][2].",
  "points": [
   "Pour une maison avec panneaux, la partie fixe de la facture de réseau augmenterait de 70 à 90 % [3].",
   "Le régulateur parle d'un surcoût qui dépend du lieu, sans doute inférieur à 100 euros par an [2][4].",
   "Les producteurs d'électricité paieront selon leur puissance : entre 4 et 7 euros par kilowatt et par an au début [1].",
   "Les petits panneaux de balcon échappent au nouveau tarif [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : une maison solaire achète moins de courant, donc paie moins pour les lignes. Mais elle compte sur ces mêmes lignes les soirs d'hiver. Le régulateur veut que chacun paie l'accès, pas seulement la quantité utilisée.",
   "Le débat est délicat. Les locataires, qui n'ont pas de toit, trouvent la mesure juste. Ceux qui ont investi dans des panneaux se sentent piégés par une règle changée en route (lecture Geonomix)."
  ],
  "forMe": "La France se posera la même question à mesure que les panneaux se multiplient. Avant d'équiper ton toit, ne calcule pas seulement avec les tarifs d'aujourd'hui : la part fixe de la facture peut monter.",
  "figures": [
   {
    "value": "+70 à 90 %",
    "label": "sur la part fixe du réseau pour une maison solaire",
    "src": 3
   },
   {
    "value": "< 100 €",
    "label": "par an, le surcoût attendu par le régulateur",
    "src": 4
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "1er janvier 2029",
    "what": "Entrée en vigueur des nouveaux tarifs de réseau [1]."
   }
  ],
  "sources": [
   {
    "short": "IWR",
    "name": "IWR, « Bundesnetzagentur verteilt Netzkosten in Milliardenhöhe neu: Einspeiser und Speicher zahlen ab 2029 mit » (décembre 2026)",
    "url": "https://www.iwr.de/news/bundesnetzagentur-verteilt-netzkosten-in-milliardenhoehe-neu-einspeiser-und-speicher-zahlen-ab-2029-mit-news40274"
   },
   {
    "short": "Deutsche Handwerks Zeitung",
    "name": "Deutsche Handwerks Zeitung, « PV-Besitzer sollen ab 2029 mehr fürs Stromnetz zahlen » (décembre 2026)",
    "url": "https://www.deutsche-handwerks-zeitung.de/pv-besitzer-sollen-ab-2029-mehr-fuers-stromnetz-zahlen-379292/"
   },
   {
    "short": "Aktiencheck",
    "name": "Aktiencheck, « Netzentgelte-Reform: Solarhaushalte zahlen ab 2029 bis zu 90 Prozent mehr Grundpreis » (décembre 2026)",
    "url": "https://aktiencheck.de/artikel/netzentgelte-reform-solarhaushalte-zahlen-ab-2029-bis-zu-90-prozent-mehr"
   },
   {
    "short": "Netz-Trends",
    "name": "Netz-Trends, « Netzentgelte ab 2029: Solaranlagen unter 100 € mehr » (décembre 2026)",
    "url": "https://www.netz-trends.de/netzentgelte-agnes-festlegung-dezember-2026/"
   }
  ]
 },
 {
  "id": "2026-12-24-bangladesh-hasina-retour-samedi-benapole",
  "date": "2026-12-24",
  "region": "Asie",
  "theme": "geo",
  "level": 2,
  "zones": [
   "Asie"
  ],
  "geo": [
   {
    "name": "Benapole, Bangladesh",
    "label": "Bangladesh",
    "coords": [
     88.8953,
     23.0419
    ]
   }
  ],
  "title": "Bangladesh : l'ex-Première ministre condamnée à mort veut rentrer samedi par la route, les gardes-frontières l'attendent",
  "summary": "Sheikh Hasina a l'intention de rentrer d'Inde samedi 26 décembre, par le poste-frontière de Benapole, a dit un de ses conseillers à l'AFP. L'ancienne Première ministre a été condamnée à mort au Bangladesh. Le gouvernement promet de l'arrêter [1][2].",
  "points": [
   "Elle avait fui en août 2024, chassée par une révolte menée par les étudiants après quinze ans au pouvoir [3].",
   "« Pas possible » sans papiers valables, répond Rashed Khan, assistant politique du Premier ministre Tarique Rahman [2].",
   "Des gardes-frontières ont été déployés dans 11 districts. Près de Benapole, ils ont planté des piquets de bambou dans les champs pour empêcher un hélicoptère de se poser [3].",
   "Au moins 26 personnes sont mortes depuis novembre dans des affrontements entre partis [1].",
   "La date et le trajet restent flous : d'autres médias parlent d'une arrivée entre le 25 et le 27 décembre [4]."
  ],
  "why": [
   "Ce qu'il faut retenir : ce retour est un piège pour les deux camps. L'arrêter peut enflammer ses partisans. La laisser entrer ferait passer la justice du pays pour faible.",
   "L'Inde est prise au milieu. Elle héberge Sheikh Hasina et refuse de la livrer, alors que le Bangladesh, son voisin, est aussi un partenaire commercial important (lecture Geonomix)."
  ],
  "forMe": "Regarde l'étiquette de tes t-shirts : le Bangladesh est l'un des plus gros fabricants de vêtements du monde. Des routes et des ports bloqués peuvent retarder les collections de printemps.",
  "figures": [
   {
    "value": "26 morts",
    "label": "au moins, dans des violences politiques depuis novembre",
    "src": 1
   },
   {
    "value": "11 districts",
    "label": "où des gardes-frontières ont été envoyés",
    "src": 3
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "26 décembre",
    "what": "Retour annoncé de Sheikh Hasina par Benapole [1]."
   }
  ],
  "sources": [
   {
    "short": "AFP (The Sun)",
    "name": "The Sun Malaysia (AFP), « Hasina to return to Bangladesh by land Saturday, says aide » (décembre 2026)",
    "url": "https://thesun.my/news/hasina-to-return-to-bangladesh-by-land-saturday-says-aide/"
   },
   {
    "short": "SCMP",
    "name": "South China Morning Post, « Ex-PM Hasina to return to Bangladesh on Saturday, aide says » (décembre 2026)",
    "url": "https://www.scmp.com/news/asia/south-asia/article/3379177/ex-pm-hasina-return-bangladesh-saturday-aide-says"
   },
   {
    "short": "Reuters (KFGO)",
    "name": "KFGO (Reuters), « Bangladesh tightens security ahead of Hasina's possible return » (20 décembre 2026)",
    "url": "https://kfgo.com/2026/12/20/bangladesh-tightens-security-ahead-of-hasinas-possible-return/"
   },
   {
    "short": "The Week",
    "name": "The Week (Inde), « Will Sheikh Hasina return to Bangladesh this weekend? » (24 décembre 2026)",
    "url": "https://www.theweek.in/news/world/2026/12/24/sheikh-hasina-return-to-bangladesh-weekend.html"
   }
  ]
 },
 {
  "id": "2026-12-24-bresil-inflation-ipca-15-5-08",
  "date": "2026-12-24",
  "region": "Amériques",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Amérique latine"
  ],
  "geo": [
   {
    "name": "Rio de Janeiro, Brésil",
    "label": "Brésil",
    "coords": [
     -43.1729,
     -22.9068
    ]
   }
  ],
  "title": "Brésil : l'inflation remonte à 5,08 %, au-dessus du plafond, et les billets d'avion s'envolent",
  "summary": "Les prix ont augmenté de 0,67 % au Brésil entre mi-novembre et mi-décembre, selon l'institut IBGE. Sur un an, la hausse atteint 5,08 %, contre 4,64 % un mois plus tôt. C'est au-dessus du plafond de 4,5 % que doit respecter la banque centrale [1][2].",
  "points": [
   "C'est le niveau le plus haut depuis septembre 2025, quand il était à 5,32 % [1].",
   "Les billets d'avion montent de 12,47 % en un mois. C'est la plus grosse contribution de l'indice [1].",
   "L'alimentation accélère aussi, et huit des neuf grands postes suivis augmentent [1][3].",
   "Le résultat colle aux prévisions : les économistes interrogés par Reuters attendaient 0,66 % [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : cet indice, l'IPCA-15, est l'avant-première de l'inflation officielle. Il dit à la banque centrale qu'elle ne peut pas encore se reposer.",
   "Le moment est sensible pour Lula, qui commence un quatrième mandat en janvier. Il veut freiner la dette sans casser la croissance. Une inflation tenace garde les taux élevés, donc rend la dette plus chère (lecture Geonomix)."
  ],
  "forMe": "Café, jus d'orange, soja pour les élevages : le Brésil nourrit une partie de l'Europe. Quand les prix montent là-bas, une partie de la hausse finit parfois dans nos rayons.",
  "figures": [
   {
    "value": "5,08 %",
    "label": "l'inflation sur un an, pour un plafond de 4,5 %",
    "src": 1
   },
   {
    "value": "+12,47 %",
    "label": "pour les billets d'avion en un mois",
    "src": 1
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "next": [
   {
    "when": "12 janvier 2027",
    "what": "Publication de l'inflation officielle de toute l'année 2026 [1]."
   }
  ],
  "sources": [
   {
    "short": "InfoMoney",
    "name": "InfoMoney, « IPCA-15: prévia da inflação sobe 0,67% em dezembro e avança 5,08% em 2026 » (23 décembre 2026)",
    "url": "https://www.infomoney.com.br/economia/ipca-15-previa-inflacao-ibge-dezembro-ano-2026/"
   },
   {
    "short": "IBGE",
    "name": "IBGE (institut brésilien de la statistique), indice IPCA-15",
    "url": "https://www.ibge.gov.br/estatisticas/economicas/precos-e-custos/9260-indice-nacional-de-precos-ao-consumidor-amplo-15.html"
   },
   {
    "short": "Seu Crédito Digital",
    "name": "Seu Crédito Digital, « Alimentos ficam mais caros e IPCA-15 fecha 2026 em 5,08% » (décembre 2026)",
    "url": "https://seucreditodigital.com.br/alimentos-mais-caros-ipca-15-2026-em-508/"
   }
  ]
 },
 {
  "id": "2026-12-24-afrique-du-sud-consulat-nigeria-coupure",
  "date": "2026-12-24",
  "region": "Afrique",
  "theme": "geo",
  "level": 2,
  "zones": [
   "Afrique"
  ],
  "geo": [
   {
    "name": "Johannesburg, Afrique du Sud",
    "label": "Afrique du Sud",
    "coords": [
     28.0473,
     -26.2041
    ]
   },
   {
    "name": "Abuja, Nigeria",
    "label": "Nigeria",
    "coords": [
     7.4951,
     9.0579
    ]
   }
  ],
  "title": "Afrique du Sud : le maire de Johannesburg coupe l'eau et le courant au consulat du Nigeria pour une facture impayée",
  "summary": "Herman Mashaba, maire de Johannesburg, a fait couper mardi 22 décembre l'eau et l'électricité du consulat du Nigeria. La ville réclame 8,1 millions de rands, environ 454 000 dollars. L'affaire tombe entre les deux plus grandes puissances d'Afrique subsaharienne, déjà fâchées [1][2][3].",
  "points": [
   "Selon le maire, l'essentiel de la dette s'est formé en trois mois. Il dit que « pas un centime n'a été payé » [1][4].",
   "Une discussion n'a rien donné, car le consul général était absent [1].",
   "L'ambassade du Nigeria répond que le consul rencontrera le maire pour « résoudre toutes les questions en suspens » [1].",
   "En février, la ville de Pretoria avait déjà coupé le courant à l'ambassade nigériane, qui avait ensuite payé [5].",
   "Johannesburg manque d'argent : elle doit 14 milliards de rands et on lui en doit 78 milliards [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : une facture d'électricité devient une affaire diplomatique, parce que la confiance est déjà cassée. Des attaques contre des Nigérians et d'autres migrants ont été signalées en Afrique du Sud ces derniers mois [3].",
   "Herman Mashaba s'est fait connaître par un discours dur sur l'immigration. Couper un consulat étranger lui rapporte de la popularité, mais peut coûter cher aux entreprises sud-africaines installées au Nigeria (lecture Geonomix)."
  ],
  "forMe": "Si tu voyages ou travailles entre ces deux pays, prévois du retard pour les visas et les papiers. Et retiens l'idée : quand une ville est à sec, elle s'attaque d'abord aux mauvais payeurs visibles.",
  "figures": [
   {
    "value": "8,1 M de rands",
    "label": "la facture réclamée au consulat",
    "src": 1
   },
   {
    "value": "78 Md de rands",
    "label": "que des clients doivent à la ville",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "sources": [
   {
    "short": "BBC (Yahoo)",
    "name": "Yahoo News (BBC), « Johannesburg mayor cuts services to Nigerian diplomatic mission over unpaid bill » (22 décembre 2026)",
    "url": "https://www.yahoo.com/news/world/articles/johannesburg-mayor-cuts-services-nigerian-172719433.html"
   },
   {
    "short": "Businessfront",
    "name": "Businessfront, « Johannesburg mayor disconnects electricity, water to Nigerian Consulate office over $454,000 debt » (décembre 2026)",
    "url": "https://businessfront.com/finance/news/johannesburg-mayor-disconnects-electricity-water-nigerian-consulate-office/"
   },
   {
    "short": "allAfrica",
    "name": "allAfrica, « Africa: All of Africa Today - December 23, 2026 »",
    "url": "https://allafrica.com/stories/202612230110.html"
   },
   {
    "short": "Zimbabwe Mail",
    "name": "The Zimbabwe Mail, « Johannesburg Mayor Cuts Power and Water to Nigerian Consulate Over US$450K Bill » (décembre 2026)",
    "url": "https://thezimbabwemail.com/news/world-world-3/johannesburg-mayor-herman-mashaba-cuts-power-water-nigerian-consulate-unpaid-bill/"
   },
   {
    "short": "allAfrica",
    "name": "allAfrica, « Nigerian High Commission Offsets Electricity Debt After Disconnection By South Africa » (3 février 2026)",
    "url": "https://allafrica.com/stories/202602030040.html"
   }
  ]
 },
 {
  "id": "2026-12-24-thailande-taux-1-pour-cent-croissance-relevee",
  "date": "2026-12-24",
  "region": "Asie",
  "theme": "eco",
  "level": 2,
  "zones": [
   "Asie"
  ],
  "geo": [
   {
    "name": "Bangkok, Thaïlande",
    "label": "Thaïlande",
    "coords": [
     100.5018,
     13.7563
    ]
   }
  ],
  "title": "Thaïlande : la banque centrale garde l'argent presque gratuit, à 1 %, et croit un peu plus à la reprise",
  "summary": "La Banque de Thaïlande a laissé son taux à 1 % mercredi 23 décembre, à l'unanimité, pour la cinquième réunion de suite. Elle relève sa prévision de croissance pour 2027, de 2,1 à 2,4 %. Pendant que l'Occident et le Japon augmentent leurs taux, Bangkok ne bouge pas [1][2].",
  "points": [
   "Le taux est au plus bas depuis septembre 2022 [2].",
   "Les 21 économistes interrogés par Bloomberg avaient prévu cette décision [2].",
   "La croissance de 2026 est vue à 2,5 %, contre 2,4 % auparavant [1].",
   "L'inflation resterait faible : 2 % en 2026, puis 1,3 % en 2027 et 0,9 % en 2028 [3].",
   "Points faibles cités : la dette des ménages et des exportations de produits électroniques qui ralentissent [1][3]."
  ],
  "why": [
   "Ce qu'il faut retenir : la Thaïlande n'a pas un problème de prix, mais un problème d'élan. Les ménages sont endettés, donc ils consomment peu, même quand le crédit est bon marché.",
   "Garder un taux à 1 % quand la Fed américaine est au-dessus de 4 % a un prix. L'argent part vers le dollar, et la monnaie locale, le baht, s'affaiblit. Cela aide les hôtels et les usines, mais renchérit le pétrole importé (lecture Geonomix)."
  ],
  "forMe": "Un baht faible rend les vacances en Thaïlande moins chères pour un Européen. C'est aussi pour cela que le pays mise autant sur le tourisme.",
  "figures": [
   {
    "value": "1 %",
    "label": "le taux directeur, au plus bas depuis 2022",
    "src": 2
   },
   {
    "value": "2,4 %",
    "label": "la croissance attendue en 2027, contre 2,1 % avant",
    "src": 1
   }
  ],
  "dossiers": [
   "inflation-taux"
  ],
  "culture": [],
  "sources": [
   {
    "short": "The Thaiger",
    "name": "The Thaiger, « Bank of Thailand holds rate at 1%, raises 2027 growth forecast to 2.4% » (23 décembre 2026)",
    "url": "https://thethaiger.com/hot-news/economy/bank-of-thailand-holds-rate-1-percent-raises-2027-growth-forecast"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Thailand's central bank holds rate at 1% amid uneven recovery » (23 décembre 2026)",
    "url": "https://www.investing.com/news/stock-market-news/thailands-central-bank-holds-rate-at-1-amid-uneven-recovery-93CH-5102017"
   },
   {
    "short": "Kaohoon International",
    "name": "Kaohoon International, « Bank of Thailand Holds Policy Rate at 1%, Raises 2026 and 2027 GDP Growth Forecasts » (23 décembre 2026)",
    "url": "https://www.kaohooninternational.com/economics/597033"
   }
  ]
 },
 {
  "id": "2026-12-24-fidji-elections-referendum-3-fevrier",
  "date": "2026-12-24",
  "region": "Asie",
  "theme": "geo",
  "level": 2,
  "zones": [
   "Océanie"
  ],
  "geo": [
   {
    "name": "Suva, Fidji",
    "label": "Fidji",
    "coords": [
     178.4419,
     -18.1416
    ]
   }
  ],
  "title": "Fidji : le Parlement est dissous, l'archipel votera deux fois le même jour, le 3 février",
  "summary": "Les Fidjiens éliront leur Parlement le 3 février 2027 et diront le même jour, par référendum, s'ils veulent remplacer la Constitution de 2013. Le président Naiqama Lalabalavu a signé les actes nécessaires, après la dissolution de l'Assemblée demandée par le Premier ministre Sitiveni Rabuka [1][2].",
  "points": [
   "La dissolution a pris effet dimanche 20 décembre, selon le Fiji Sun, quatre jours plus tôt que la date annoncée au départ [1][3].",
   "Le gouvernement de coalition reste en place jusqu'à la prise de fonctions du suivant [3].",
   "Le scrutin devait avoir lieu au plus tard début février : Sitiveni Rabuka a donc attendu presque la dernière limite [4].",
   "Le référendum porte sur une nouvelle Constitution, qui remplacerait celle de 2013 [1]."
  ],
  "why": [
   "Ce qu'il faut retenir : Fidji a connu plusieurs coups d'État, dont deux menés en 1987 par Sitiveni Rabuka lui-même, alors militaire. Voir cet homme organiser un référendum en dit long sur le chemin parcouru (lecture Geonomix).",
   "L'enjeu dépasse l'archipel. Fidji est l'un des pays les plus influents du Pacifique. L'Australie et la Chine s'y disputent les ports, la police et les grands travaux. Le prochain gouvernement choisira vers qui se tourner (lecture Geonomix)."
  ],
  "forMe": "La France est voisine, avec la Nouvelle-Calédonie et Wallis-et-Futuna. Un Pacifique plus proche de Pékin ou de Canberra change aussi la place de Paris dans la région.",
  "figures": [
   {
    "value": "3 février",
    "label": "le jour des élections et du référendum",
    "src": 1
   },
   {
    "value": "2013",
    "label": "l'année de la Constitution qui pourrait être remplacée",
    "src": 1
   }
  ],
  "dossiers": [],
  "culture": [],
  "next": [
   {
    "when": "3 février 2027",
    "what": "Élections législatives et référendum aux Fidji [1]."
   }
  ],
  "sources": [
   {
    "short": "Fiji Sun",
    "name": "Fiji Sun, « General Election and referendum set for February 3 » (décembre 2026)",
    "url": "https://fijisun.com.fj/news/nation/general-election-and-referendum-set-for-february-3"
   },
   {
    "short": "PINA",
    "name": "PINA, « Fiji election countdown begins as PM Rabuka advises President to dissolve Parliament » (21 décembre 2026)",
    "url": "https://pina.com.fj/2026/12/21/fiji-election-countdown-begins-as-pm-rabuka-advises-president-to-dissolve-parliament/"
   },
   {
    "short": "Fiji Sun",
    "name": "Fiji Sun, « PM confirms December 24 dissolution of Parliament » (décembre 2026)",
    "url": "https://fijisun.com.fj/news/nation/pm-confirms-december-24-dissolution-of-parliament"
   },
   {
    "short": "Fiji Sun",
    "name": "Fiji Sun, « No poll delay, PM assures » (2026)",
    "url": "https://fijisun.com.fj/news/politics/no-poll-delay-pm-assures"
   }
  ]
 },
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
  "title": "Pérou : la coulée de boue sur la route de l'Amazonie a fait au moins 61 morts, 60 personnes manquent encore",
  "summary": "Dans la nuit de lundi à mardi, une coulée de boue a balayé la route Interocéanique à San Gabán, dans le sud du Pérou. Le bilan est passé de 23 à au moins 61 morts, et 60 personnes sont portées disparues. C'est le deuxième drame du genre en deux semaines, en pleine année El Niño [8][9][3].",
  "image": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Puerto_Maldonado_New_Interoceanic_Highway_Bridge.jpg/1280px-Puerto_Maldonado_New_Interoceanic_Highway_Bridge.jpg",
   "alt": "Le pont de la route Interocéanique à Puerto Maldonado",
   "caption": "Le pont de la route Interocéanique à Puerto Maldonado, ville d'où venaient les autocars, en octobre 2012",
   "credit": "Photo : USDA Forest Service Alaska Region, CC BY 2.0, via Wikimedia Commons"
  },
  "points": [
   "Mise à jour, 5 h 30 : la défense civile compte désormais 61 morts et 60 disparus. Le district de San Gabán est placé en état d'urgence. Pompiers, policiers et militaires fouillent la boue avec les proches des victimes [8][9].",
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
    "value": "61 morts",
    "label": "au moins, et 60 personnes disparues",
    "src": 8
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
   },
   {
    "short": "RTS",
    "name": "RTS, « Coulée de boue au Pérou : au moins 61 morts et 60 disparus » (décembre 2026)",
    "url": "https://www.rts.ch/info/monde/2026/article/coulee-de-boue-au-perou-au-moins-61-morts-et-60-disparus-29458388.html"
   },
   {
    "short": "La Presse",
    "name": "La Presse, « Le bilan de la coulée de boue dans les Andes s'alourdit à 61 morts » (23 décembre 2026)",
    "url": "https://www.lapresse.ca/international/amerique-latine/2026-12-23/perou/le-bilan-de-la-coulee-de-boue-dans-les-andes-s-alourdit-a-61-morts.php"
   }
  ],
  "updated": "05:30"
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
