// « À venir » (demande de l'auteur, 31 oct. 2026 : les dates qui comptent demain, dans la semaine, dans le mois,
// pour avoir une vision à plus long terme). Une entrée = un rendez-vous daté qui aura un effet sur l'économie,
// la géopolitique ou les marchés. Tenu à jour chaque matin par la routine (contenu/ROUTINE_ACTU.md, « À venir ») :
// on ajoute les nouvelles dates sourcées, on retire celles qui sont passées.
//   date / end (facultatif) : AAAA-MM-JJ ; theme : eco | geo | fin | mix ; region ; place : lieu affiché ;
//   title : le rendez-vous ; why : pourquoi ça compte, avec [n] ; news (facultatif) : id d'une actu liée ;
//   sources : { short, name, url } (au moins 2, sinon verify : la raison).
window.GEOCO = window.GEOCO || {};
window.GEOCO.agenda = [
  {
    "id": "2026-11-30-chine-credit-marge-80",
    "date": "2026-11-30",
    "theme": "fin",
    "region": "Asie",
    "place": "Chine",
    "title": "Chine : l'apport minimum pour acheter des actions à crédit passe de 100 % à 80 %",
    "why": "Les Bourses de Shanghai, Shenzhen et Pékin assouplissent le crédit pour acheter des actions à partir du 30 novembre, ce qui annule un durcissement décidé en janvier [1][2]. Pékin espère ainsi soutenir des marchés secoués par le krach des valeurs de l'IA ; reste à voir si les particuliers reprendront le risque d'emprunter pour investir.",
    "news": "2026-11-23-chine-bourse-credit-marge-krach-ia",
    "sources": [
      {
        "short": "Reuters / MarketScreener",
        "name": "Reuters via MarketScreener, « Chinese exchanges ease margin trading requirements to aid stock markets » (nov. 2026)",
        "url": "https://www.marketscreener.com/news/chinese-exchanges-ease-margin-trading-requirements-to-aid-stock-markets-ce785ed3d18df725"
      },
      {
        "short": "investingLive",
        "name": "investingLive, « China cuts margin requirement to 80% in fresh market support push » (nov. 2026)",
        "url": "https://investinglive.com/stock-market-update/china-cuts-margin-requirement-to-80-in-fresh-market-support-push-but-will-it-work/"
      }
    ]
  },
  {
    "id": "2026-11-30-inde-pib-t2",
    "date": "2026-11-30",
    "theme": "eco",
    "region": "Asie",
    "place": "New Delhi",
    "title": "Inde : croissance du trimestre juillet-septembre",
    "why": "Le ministère indien des Statistiques (MoSPI) publie le 30 novembre l'estimation du PIB du deuxième trimestre (juillet-septembre) de l'exercice 2026-2027 [1]. Le chiffre dira si la croissance indienne résiste au pétrole cher, quatre jours avant la décision de taux de la Banque de réserve d'Inde.",
    "sources": [
      {
        "short": "PIB / MoSPI",
        "name": "Press Information Bureau (gouvernement indien), communiqué du MoSPI annonçant la prochaine estimation trimestrielle du PIB le 30 novembre 2026",
        "url": "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2304949"
      }
    ]
  },
  {
    "id": "2026-11-30-chine-pmi-novembre",
    "date": "2026-11-30",
    "theme": "eco",
    "region": "Asie",
    "place": "Pékin",
    "title": "Chine : les indices officiels d'activité de novembre (PMI)",
    "why": "Le Bureau national des statistiques publie le 30 novembre ses indices PMI de novembre [1][2]. En octobre, l'indice manufacturier était tombé à 49,3, sous la barre des 50 qui sépare croissance et contraction [3][4] : un nouveau recul alimenterait les appels à une relance et pèserait sur les métaux et les monnaies asiatiques.",
    "verify": "Date du 30 novembre donnée par Trading Economics ; la ligne PMI du calendrier officiel du NBS n'a pas pu être lue (dates « préliminaires » selon le NBS).",
    "sources": [
      {
        "short": "NBS",
        "name": "Bureau national des statistiques de Chine, « Regular Press Release Calendar of NBS in 2026 »",
        "url": "https://www.stats.gov.cn/english/PressRelease/ReleaseCalendar/202512/t20251226_1962154.html"
      },
      {
        "short": "Trading Economics",
        "name": "Trading Economics, calendrier économique de la Chine (PMI NBS de novembre le 30 nov. 2026)",
        "url": "https://tradingeconomics.com/china/calendar"
      },
      {
        "short": "NBS",
        "name": "Bureau national des statistiques de Chine, « Purchasing Managers' Index for October 2026 » (nov. 2026)",
        "url": "https://www.stats.gov.cn/english/PressRelease/202611/t20261103_1965735.html"
      },
      {
        "short": "Mysteel",
        "name": "Mysteel, « NBS: China's Oct manufacturing PMI contracts to 49.3 » (2 nov. 2026)",
        "url": "https://www.mysteel.net/news/5147011-nbs-chinas-oct-manufacturing-pmi-contracts-to-493"
      }
    ]
  },
  {
    "id": "2026-11-30-allemagne-inflation-novembre",
    "date": "2026-11-30",
    "theme": "eco",
    "region": "Europe",
    "place": "Wiesbaden, Allemagne (Destatis)",
    "title": "Allemagne : premier chiffre de l'inflation de novembre",
    "why": "L'office allemand de la statistique Destatis publie le lundi 30 novembre à 14 h son estimation provisoire des prix de novembre [1]. En octobre, la hausse des prix était retombée à 2,8 % sur un an, après 3,3 % en septembre [2] : avec la France et l'Espagne, ce chiffre donne la tendance de la zone euro avant la réunion de la BCE du 17 décembre.",
    "sources": [
      {
        "short": "Aktiencheck",
        "name": "Aktiencheck, « Inflation in Deutschland (vorläufig) : Termine und Werte » (prochaine publication le 30 nov. 2026 à 14 h)",
        "url": "https://aktiencheck.de/boersentermine/deutschland-inflation"
      },
      {
        "short": "Destatis",
        "name": "Destatis, « Inflation rate of +2.8% expected in October 2026 » (communiqué n° 382)",
        "url": "https://www.destatis.de/EN/Press/2026/10/PE26_382_611.html"
      }
    ]
  },
  {
    "id": "2026-12-01-zone-euro-inflation-novembre",
    "date": "2026-12-01",
    "theme": "eco",
    "region": "Europe",
    "place": "Luxembourg",
    "title": "Zone euro : première estimation de l'inflation de novembre",
    "why": "Eurostat publie le 1er décembre son estimation rapide de la hausse des prix en novembre [1][2]. En octobre, l'inflation avait atteint 4,0 %, son plus haut niveau depuis trois ans [3] ; les premiers chiffres nationaux annoncent un ralentissement, à 2,9 % en France [4] et 4,1 % en Espagne [5], grâce aux carburants. C'est le dernier grand chiffre avant la réunion de la BCE du 17 décembre.",
    "sources": [
      {
        "short": "Finance Calendar",
        "name": "Finance Calendar, « Eurozone Flash CPI November 2026 » (1er déc. 2026, 11 h)",
        "url": "https://www.financecalendar.com/?p=2213"
      },
      {
        "short": "Forex Fundamentals",
        "name": "Forex Fundamentals, calendrier : inflation de la zone euro (IPCH), 1er déc. 2026",
        "url": "https://forexfundamentals.com/economic-calendar/eur-cpi/2026-12-01"
      },
      {
        "short": "StockAnalysis",
        "name": "StockAnalysis, « Eurozone inflation rises to 4.0% in October, hitting highest level in 3 years » (nov. 2026)",
        "url": "https://stockanalysis.com/news/eurozone-inflation-rises-october-2026/"
      },
      {
        "short": "Insee",
        "name": "Insee, Informations rapides n° 295, « En novembre 2026, les prix à la consommation augmenteraient de 2,9 % sur un an » (27 nov. 2026)",
        "url": "https://www.insee.fr/fr/statistiques/9161375"
      },
      {
        "short": "INE",
        "name": "INE (Espagne), « Indicador adelantado del IPC. Noviembre 2026 » (27 nov. 2026)",
        "url": "https://www.ine.es/dyngs/Prensa/adIPC1126.htm"
      }
    ]
  },
  {
    "id": "2026-12-01-ue-quotas-hybrides-importees",
    "date": "2026-12-01",
    "theme": "mix",
    "region": "Europe",
    "place": "Bruxelles, Belgique",
    "title": "UE : entrée en vigueur des quotas sur les voitures hybrides importées",
    "why": "Du 1er décembre 2026 au 18 juin 2027, les hybrides importées sont limitées par pays d'origine : 191 780 véhicules pour la Chine, 170 889 pour le Japon ; au-delà, elles sont bloquées [1]. Les constructeurs qui produisent hors de l'UE, y compris au Maroc, devront rester sous leur quota, et les prix des hybrides pourraient moins baisser [2].",
    "news": "2026-11-27-stellantis-automobile-quotas-hybrides",
    "sources": [
      {
        "short": "Eurometal",
        "name": "Eurometal, « EU to impose quotas on hybrid car imports from 1 December » (novembre 2026)",
        "url": "https://eurometal.net/eu-to-impose-quotas-on-hybrid-car-imports-from-1-december/"
      },
      {
        "short": "Médias24",
        "name": "Médias24, « En voulant freiner la Chine, Bruxelles pénalise l'automobile marocaine » (24 novembre 2026)",
        "url": "https://medias24.com/2026/11/24/en-voulant-freiner-la-chine-bruxelles-penalise-lautomobile-marocaine-1794461"
      }
    ]
  },
  {
    "id": "2026-12-01-afrique-du-sud-pib-t3",
    "date": "2026-12-01",
    "theme": "eco",
    "region": "Afrique",
    "place": "Pretoria, Afrique du Sud",
    "title": "Afrique du Sud : croissance du trimestre juillet-septembre",
    "why": "L'institut Stats SA publie le mardi 1er décembre le PIB du troisième trimestre [1]. Au deuxième trimestre, l'économie avait reculé de 0,2 %, mettant fin à six trimestres de croissance, plombée par les mines, le commerce et l'industrie [2][3] : un second trimestre de recul ferait entrer le pays en récession technique.",
    "sources": [
      {
        "short": "Stats SA",
        "name": "Statistics South Africa, « Media advisory » : publication du PIB du troisième trimestre 2026 le 1er décembre 2026",
        "url": "https://www.statssa.gov.za/?p=20157"
      },
      {
        "short": "Stats SA",
        "name": "Statistics South Africa, communiqué du 8 septembre 2026 : « GDP decreased by 0,2% in the second quarter of 2026 »",
        "url": "https://www.statssa.gov.za/publications/P0441/Press%20release%20-%20Q2%202026.pdf"
      },
      {
        "short": "SAnews",
        "name": "SAnews (agence gouvernementale), « GDP records 0.2% contraction in second quarter »",
        "url": "https://www.sanews.gov.za/south-africa/gdp-records-02-contraction-second-quarter"
      }
    ]
  },
  {
    "id": "2026-12-01-etats-unis-ism-manufacturier",
    "date": "2026-12-01",
    "theme": "eco",
    "region": "Amériques",
    "place": "Washington, États-Unis",
    "title": "États-Unis : l'indice ISM de l'industrie pour novembre",
    "why": "L'Institute for Supply Management publie le mardi 1er décembre à 10 h (heure de Washington) son indice de l'activité industrielle de novembre [1]. En octobre, il était monté à 55,5, nettement au-dessus de la barre des 50 qui sépare expansion et contraction [2] : un chiffre encore solide renforcerait le camp d'une hausse de taux à la Fed les 8 et 9 décembre.",
    "sources": [
      {
        "short": "ISM",
        "name": "Institute for Supply Management, « Release Dates for the ISM Manufacturing and Non-Manufacturing Report On Business »",
        "url": "https://www.ismworld.org/supply-management-news-and-reports/reports/rob-report-calendar/"
      },
      {
        "short": "ISM",
        "name": "Institute for Supply Management, « Manufacturing PMI Report », octobre 2026",
        "url": "https://www.ismworld.org/supply-management-news-and-reports/reports/ism-pmi-reports/pmi/october/"
      }
    ]
  },
  {
    "id": "2026-12-01-france-greve-fonction-publique",
    "date": "2026-12-01",
    "theme": "eco",
    "region": "Europe",
    "place": "France",
    "title": "France : grève des fonctionnaires pour le dégel du point d'indice",
    "why": "Huit syndicats de la fonction publique appellent à la grève dans l'État, les collectivités et les hôpitaux [1][2]. Ils réclament le dégel du point d'indice, qui sert de base aux salaires de 5,8 millions d'agents [2] ; l'ampleur du mouvement pèsera sur le rendez-vous prévu avec le Premier ministre à la mi-décembre.",
    "news": "2026-11-30-france-greve-fonction-publique-point-indice",
    "sources": [
      {
        "short": "Sud Radio",
        "name": "Sud Radio, « Grève du 1er décembre : le dégel du point d'indice au cœur des revendications des fonctionnaires » (novembre 2026)",
        "url": "https://www.sudradio.fr/sud-radio/greve-du-1er-decembre-le-degel-du-point-dindice-au-coeur-des-revendications-des-fonctionnaires"
      },
      {
        "short": "Intersyndicale FP",
        "name": "CGT INRAE, « Intersyndicale FP : Grève le mardi 1er décembre 2026 » (novembre 2026)",
        "url": "https://inrae.ferc-cgt.org/intersyndicale-fp-greve-le-mardi-1er-decembre-2026"
      }
    ]
  },
  {
    "id": "2026-12-01-senat-democrates-chef-schumer-van-hollen",
    "date": "2026-12-01",
    "theme": "geo",
    "region": "Amériques",
    "place": "Washington",
    "title": "États-Unis : les sénateurs démocrates choisissent leur chef, Schumer ou Van Hollen",
    "why": "Les sénateurs démocrates votent à bulletin secret entre Chuck Schumer et son challenger Chris Van Hollen [1]. Le gagnant deviendra chef de la majorité au Sénat en janvier, quand les démocrates prendront le contrôle du Congrès, et pèsera sur les négociations budgétaires et sur la guerre contre l'Iran [1][2].",
    "news": "2026-11-30-congres-retour-shutdown-schumer-huang",
    "sources": [
      {
        "short": "KALW",
        "name": "KALW, « Senate Democrats to pick Schumer or Van Hollen as leader on Dec 1 » (25 novembre 2026)",
        "url": "https://www.kalw.org/show/your-call/2026-11-25/senate-democrats-to-pick-schumer-or-van-hollen-as-leader-on-dec-1"
      },
      {
        "short": "WTOP",
        "name": "WTOP, « Shutdown fight, Democratic leadership race and Nvidia hearings await Congress » (29 novembre 2026)",
        "url": "https://wtop.com/us-politics/2026/11/fw-post-holiday-push-for-congress-to-wrap-up-lame-duck-session/"
      }
    ]
  },
  {
    "id": "2026-12-02-banques-canadiennes-resultats",
    "date": "2026-12-02",
    "end": "2026-12-03",
    "theme": "fin",
    "region": "Amériques",
    "place": "Toronto, Canada",
    "title": "Les grandes banques canadiennes publient leurs résultats annuels",
    "why": "La Banque Scotia ouvre le bal le 2 décembre, puis RBC, TD et CIBC publient le 3 décembre leurs comptes du quatrième trimestre, clos fin octobre [1][2][3][4]. Leurs provisions pour prêts douteux diront si les ménages et les entreprises canadiennes peinent à rembourser leurs crédits, et leurs profits pèsent lourd à la Bourse de Toronto.",
    "sources": [
      {
        "short": "Banque Scotia",
        "name": "Banque Scotia, « Scotiabank to Announce Fourth Quarter 2026 Results » (4 nov. 2026)",
        "url": "https://scotiabank.investorroom.com/2026-11-04-Scotiabank-to-Announce-Fourth-Quarter-2026-Results"
      },
      {
        "short": "RBC",
        "name": "RBC, « RBC to announce fourth quarter and fiscal 2026 results », via Investing News",
        "url": "https://investingnews.com/rbc-to-announce-fourth-quarter-and-fiscal-2026-results/"
      },
      {
        "short": "CIBC",
        "name": "CIBC, « Media Advisory - CIBC to Announce Fourth Quarter 2026 Results on December 3, 2026 » (5 nov. 2026)",
        "url": "https://cibc.mediaroom.com/2026-11-05-Media-Advisory-CIBC-to-Announce-Fourth-Quarter-2026-Results-on-December-3,-2026"
      },
      {
        "short": "TD",
        "name": "Groupe Banque TD, « Media Advisory - TD Bank Group to Release Fourth Quarter 2026 Results », via Quantisnow",
        "url": "https://www.quantisnow.com/insight/media-advisory---td-bank-group-to-release-fourth-quarter-6787134"
      }
    ]
  },
  {
    "id": "2026-12-02-salesforce-resultats",
    "date": "2026-12-02",
    "theme": "fin",
    "region": "Amériques",
    "place": "San Francisco, États-Unis",
    "title": "Salesforce publie ses résultats du troisième trimestre",
    "why": "Salesforce, numéro un mondial des logiciels de gestion de la relation client, publie le 2 décembre après la clôture de Wall Street les comptes de son troisième trimestre de l'exercice 2027 [1][2]. Ses chiffres et ses objectifs diront si les entreprises paient vraiment pour ses agents d'intelligence artificielle (Agentforce) : un test pour toutes les valeurs du logiciel en Bourse.",
    "sources": [
      {
        "short": "Salesforce",
        "name": "Salesforce, « Salesforce Announces Date of Third Quarter Fiscal 2027 Earnings Release and Webcast » (10 nov. 2026)",
        "url": "https://investor.salesforce.com/news/news-details/2026/Salesforce-Announces-Date-of-Third-Quarter-Fiscal-2027-Earnings-Release-and-Webcast/default.aspx"
      },
      {
        "short": "Finviz (Business Wire)",
        "name": "Finviz, reprise du communiqué Business Wire « Salesforce Announces Date of Third Quarter Fiscal 2027 Earnings Release and Webcast » (nov. 2026)",
        "url": "https://finviz.com/news/420648/salesforce-announces-date-of-third-quarter-fiscal-2027-earnings-release-and-webcast"
      }
    ]
  },
  {
    "id": "2026-12-02-bresil-pib-t3",
    "date": "2026-12-02",
    "theme": "eco",
    "region": "Amériques",
    "place": "Rio de Janeiro, Brésil",
    "title": "Brésil : le PIB du troisième trimestre, une récession en vue ?",
    "why": "L'institut IBGE publie le mercredi 2 décembre la croissance de juillet-septembre [1][2]. L'indicateur avancé de la banque centrale (IBC-Br) a reculé d'environ 0,9 % sur le trimestre [1] et des analystes attendent une baisse du PIB de 0,1 % à 0,3 % [2] : un mauvais chiffre accentuerait la pression pour une baisse du taux Selic, une semaine avant la réunion de la banque centrale.",
    "sources": [
      {
        "short": "ISTOÉ",
        "name": "ISTOÉ, « Prévia do PIB cai 0,86% no terceiro trimestre e acende alerta na economia »",
        "url": "https://istoe.com.br/previa-pib-cai-terceiro-trimestre-2026-banco-central"
      },
      {
        "short": "NeoFeed",
        "name": "NeoFeed, « Euforia com Trabuco ameniza efeito de “PIB negativo” (mas abre brecha para mais pressão sobre o BC) »",
        "url": "https://neofeed.com.br/experts/euforia-com-trabuco-ameniza-efeito-de-pib-negativo-mas-abre-brecha-para-mais-pressao-sobre-o-bc/"
      }
    ]
  },
  {
    "id": "2026-12-02-australie-pib-t3",
    "date": "2026-12-02",
    "theme": "eco",
    "region": "Asie",
    "place": "Canberra, Australie",
    "title": "Australie : croissance du trimestre juillet-septembre",
    "why": "Le Bureau australien des statistiques (ABS) publie le mercredi 2 décembre les comptes nationaux du troisième trimestre [1]. Au deuxième trimestre, le PIB avait progressé de 0,4 % (2,1 % sur un an), un peu mieux que prévu, ce qui avait relancé l'hypothèse d'une hausse de taux [2][3] : ce chiffre pèsera sur la décision de la banque centrale du 8 décembre.",
    "sources": [
      {
        "short": "ABS",
        "name": "Australian Bureau of Statistics, calendrier des publications de décembre 2026",
        "url": "https://www.abs.gov.au/release-calendar/future-releases/202612/all"
      },
      {
        "short": "ABS",
        "name": "Australian Bureau of Statistics, « Australian economy grew 0.4% in the June quarter »",
        "url": "https://www.abs.gov.au/media-centre/media-releases/australian-economy-grew-04-june-quarter"
      },
      {
        "short": "ABC News",
        "name": "ABC News (Australie), « Australia's economy grows faster than expected, raising RBA interest rate rise risk » (2 sept. 2026)",
        "url": "https://www.abc.net.au/news/2026-09-02/gdp-june-quarter-2026/107106354"
      }
    ]
  },
  {
    "id": "2026-12-02-inditex-resultats-9-mois",
    "date": "2026-12-02",
    "theme": "fin",
    "region": "Europe",
    "place": "Arteixo, Espagne",
    "title": "Inditex (Zara) publie ses résultats sur neuf mois",
    "why": "Le numéro un mondial de la mode publie le 2 décembre ses comptes de février à octobre, selon son calendrier officiel [1]. Au premier semestre, ses ventes avaient progressé de 7,6 % à 19,8 milliards d'euros, et de 9 % à taux de change constants au début de l'automne [2][3] : le chiffre sur novembre dira si les ménages européens continuent de dépenser avant Noël.",
    "sources": [
      {
        "short": "Inditex",
        "name": "Inditex, « FY2025 Results » (calendrier : résultats sur neuf mois le 2 décembre 2026)",
        "url": "https://www.inditex.com/itxcomweb/api/media/1da2c9d1-dbca-49fb-9563-982a8a27fae6/INDITEXFullYear2025.pdf?t=1773216267196"
      },
      {
        "short": "Inditex",
        "name": "Inditex, « Interim Half Year 2026 Results »",
        "url": "https://www.inditex.com/itxcomweb/es/en/press/news-detail/a2c9b82b-1e27-4582-a7c9-746bc88b744e/interim-half-year-2026-results"
      },
      {
        "short": "FashionUnited",
        "name": "FashionUnited, « Inditex hits new high: reports profit of 2.98 billion euros with 7.6 percent growth through July »",
        "url": "https://fashionunited.com/news/business/inditex-hits-new-high-reports-profit-of-2-98-billion-euros-with-7-6-percent-growth-through-july/2026090974511"
      }
    ]
  },
  {
    "id": "2026-12-02-papouasie-vote-bougainville",
    "date": "2026-12-02",
    "theme": "geo",
    "region": "Asie",
    "place": "Port Moresby",
    "title": "Papouasie-Nouvelle-Guinée : le Parlement vote sur l'indépendance de Bougainville",
    "why": "Le Parlement papou doit se prononcer sur le référendum de 2019, où Bougainville a voté à 97,7 % pour l'indépendance [2] ; il faut 89 voix, soit les trois quarts des députés, pour valider le résultat [3]. Un oui ouvrirait la voie à un nouvel État dans le Pacifique, alors que le Premier ministre Marape dit avoir fermé le bureau de Taïwan pour obtenir l'appui de Pékin [1].",
    "news": "2026-11-30-papouasie-taiwan-chine-bougainville",
    "sources": [
      {
        "short": "Headtopics (Straits Times)",
        "name": "Headtopics, reprise du Straits Times, « Papua New Guinea leader says closed Taiwan office to secure China backing » (30 nov. 2026)",
        "url": "https://sg.headtopics.com/news/papua-new-guinea-leader-says-closed-taiwan-office-to-secure-90299618"
      },
      {
        "short": "Gouvernement de PNG",
        "name": "Bureau du Premier ministre de PNG, « Prime Minister Marape: Parliament Must Now Deal With Bougainville Referendum Result With Respect, Responsibility And Unity » (2026)",
        "url": "https://www.pmnec.gov.pg/prime-minister-marape-parliament-must-now-deal-with-bougainville-referendum-result-with-respect-responsibility-and-unity/"
      },
      {
        "short": "The National",
        "name": "The National, « Parliament to follow due process on Bougainville referendum vote: PM » (nov. 2026)",
        "url": "https://www.thenational.com.pg/parliament-to-follow-due-process-on-bougainville-referendum-vote-pm/"
      }
    ]
  },
  {
    "id": "2026-12-03-gambie-fin-campagne",
    "date": "2026-12-03",
    "theme": "geo",
    "region": "Afrique",
    "place": "Gambie",
    "title": "Gambie : fin de la campagne présidentielle",
    "why": "La campagne officielle s'achève deux jours avant le vote du 5 décembre [1]. Adama Barrow y brigue un troisième mandat malgré sa promesse de 2021, face à Ousainou Darboe et Talib Ahmed Bensouda [2].",
    "news": "2026-11-30-gambie-presidentielle-barrow-troisieme-mandat",
    "sources": [
      {
        "short": "Reuters",
        "name": "Reuters via US News, « Gambia Clears Barrow to Run for Third Presidential Term, Approves Eight Other Candidates » (16 novembre 2026)",
        "url": "https://www.usnews.com/news/world/articles/2026-11-16/gambia-clears-barrow-to-run-for-third-presidential-term-approves-eight-other-candidates"
      },
      {
        "short": "Al Jazeera",
        "name": "Al Jazeera, « The Gambia election: Can the next president deliver on a decade of promise? » (25 novembre 2026)",
        "url": "https://www.aljazeera.com/news/2026/11/25/the-gambia-election-can-the-next-president-deliver-on-a-decade-of-promise"
      }
    ]
  },
  {
    "id": "2026-12-03-huang-nvidia-audition-senat",
    "date": "2026-12-03",
    "theme": "fin",
    "region": "Amériques",
    "place": "Washington",
    "title": "Nvidia : Jensen Huang auditionné en public par la commission des banques du Sénat",
    "why": "Après des entretiens à huis clos avec trois commissions de la Chambre le 1er décembre, le patron de Nvidia répond en public au Sénat [1]. Les élus cherchent à savoir si des puces avancées ont été envoyées en Chine malgré les interdictions [1] ; de nouvelles révélations pourraient peser sur l'action et sur les règles d'exportation des puces.",
    "news": "2026-11-30-congres-retour-shutdown-schumer-huang",
    "sources": [
      {
        "short": "Washington Post",
        "name": "The Washington Post, « Jensen Huang goes before Congress this week. Here's what lawmakers want to know » (29 novembre 2026)",
        "url": "https://www.washingtonpost.com/politics/2026/11/29/jensen-juang-goes-before-congress-this-week-heres-what-lawmakers-want-know/"
      }
    ]
  },
  {
    "id": "2026-12-04-etats-unis-emploi-novembre",
    "date": "2026-12-04",
    "theme": "eco",
    "region": "Amériques",
    "place": "Washington",
    "title": "États-Unis : les chiffres de l'emploi de novembre",
    "why": "Le Bureau des statistiques du travail publie le vendredi 4 décembre à 8 h 30 (heure de Washington) les créations d'emplois et le taux de chômage de novembre [1]. En octobre, l'économie avait créé 165 000 emplois et le chômage était descendu à 4,1 % [2] ; c'est le dernier rapport avant la réunion de la Fed des 8 et 9 décembre.",
    "sources": [
      {
        "short": "BLS",
        "name": "Bureau of Labor Statistics, calendrier des publications de décembre 2026",
        "url": "https://www.bls.gov/schedule/2026/12_sched_list.htm"
      },
      {
        "short": "CNBC",
        "name": "CNBC, « U.S. economy added 165,000 jobs in October… unemployment rate slips to 4.1% » (6 nov. 2026)",
        "url": "https://www.cnbc.com/2026/11/06/jobs-report-october-2026.html"
      }
    ]
  },
  {
    "id": "2026-12-04-inde-rbi-taux",
    "date": "2026-12-04",
    "theme": "eco",
    "region": "Asie",
    "place": "Bombay, Inde",
    "title": "Inde : la banque centrale décide de son taux",
    "why": "Le comité de politique monétaire de la Banque centrale indienne (RBI) se réunit du 2 au 4 décembre, selon son calendrier officiel [1]. Avec une inflation remontée à 6,09 % en octobre, au-dessus du plafond de 6 % que vise la RBI, une nouvelle hausse du taux renchérirait le crédit pour 1,4 milliard d’habitants et pourrait soutenir la roupie.",
    "sources": [
      {
        "short": "RBI",
        "name": "Reserve Bank of India, « Meeting Schedule of the Monetary Policy Committee for 2026-2027 » (23 mars 2026)",
        "url": "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=62422"
      },
      {
        "short": "Hello Banker",
        "name": "Hello Banker, « RBI releases schedule of meeting of Monetary Policy Committee 2026-27 »",
        "url": "https://hellobanker.in/rbi-releases-schedule-of-meeting-of-monetary-policy-committee-2026-27"
      }
    ]
  },
  {
    "id": "2026-12-04-canada-emploi-novembre",
    "date": "2026-12-04",
    "theme": "eco",
    "region": "Amériques",
    "place": "Ottawa, Canada",
    "title": "Canada : les chiffres de l'emploi de novembre",
    "why": "Statistique Canada publie le vendredi 4 décembre à 8 h 30 (heure d'Ottawa) son enquête sur la population active de novembre [1][2]. En octobre, le pays avait perdu 4 700 emplois et le chômage était monté à 6,7 % [2] : c'est le dernier grand chiffre avant la décision de la Banque du Canada le 9 décembre.",
    "sources": [
      {
        "short": "Statistique Canada",
        "name": "Statistique Canada, calendrier des diffusions",
        "url": "https://www150.statcan.gc.ca/n1/dai-quo/cal2-eng.htm"
      },
      {
        "short": "Statistique Canada",
        "name": "Statistique Canada, Le Quotidien, « Labour Force Survey, October 2026 » (6 nov. 2026)",
        "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261106/dq261106a-eng.htm"
      }
    ]
  },
  {
    "id": "2026-12-04-espagne-decompte-officiel-legislatives",
    "date": "2026-12-04",
    "theme": "geo",
    "region": "Europe",
    "place": "Espagne",
    "title": "Espagne : décompte officiel des voix des législatives",
    "why": "Les commissions électorales provinciales procèdent au décompte officiel du scrutin du 29 novembre [1]. Il doit confirmer les 132 sièges du PP et les 52 de Vox, soit 184 sièges sur 350 [1], une majorité qui ouvre la voie à l'investiture d'Alberto Núñez Feijóo.",
    "news": "2026-11-30-espagne-feijoo-gagne-legislatives",
    "sources": [
      {
        "short": "CNBC",
        "name": "CNBC, « Trump, Meloni hail Sánchez defeat as Spain's conservative party wins election » (30 novembre 2026)",
        "url": "https://cnbc.com/2026/11/30/spain-election-feijoo-sanchez.html"
      }
    ]
  },
  {
    "id": "2026-12-04-italie-greve-generale",
    "date": "2026-12-04",
    "theme": "eco",
    "region": "Europe",
    "place": "Italie",
    "title": "Italie : grève générale de 24 heures",
    "why": "Plusieurs syndicats de base appellent à une grève générale dans tous les secteurs, sans la CGIL [2]. Les trains seront perturbés de 21 heures jeudi à 21 heures vendredi [1] : un test de la colère sociale en Italie avant la trêve de Noël du 18 décembre [2].",
    "news": "2026-11-30-italie-greve-generale-4-decembre",
    "sources": [
      {
        "short": "NonRev Travel News",
        "name": "NonRev Travel News, « Italy: Nationwide General Strike on Dec. 4 to Hit Trains From Evening of Dec. 3 » (26 novembre 2026)",
        "url": "https://nonrevtravelnews.com/2026/11/26/italy-nationwide-general-strike-on-dec-4-to-hit-trains-from-evening-of-dec-3/"
      },
      {
        "short": "Vivere in Italien",
        "name": "Vivere in Italien, « Italy: a strike-filled December kicks off with a general strike on 4 December » (novembre 2026)",
        "url": "https://vivereinitalien.de/en/italy-a-strike-filled-december-kicks-off-with-a-general-strike-on-4-december"
      }
    ]
  },
  {
    "id": "2026-12-05-gambie-presidentielle",
    "date": "2026-12-05",
    "theme": "geo",
    "region": "Afrique",
    "place": "Banjul",
    "title": "Présidentielle en Gambie",
    "why": "Les Gambiens élisent leur président le samedi 5 décembre, date fixée par la commission électorale indépendante [1][2]. Le président sortant Adama Barrow brigue un troisième mandat, alors qu'il s'était d'abord engagé à n'en faire qu'un [3].",
    "sources": [
      {
        "short": "Africa Center",
        "name": "Africa Center for Strategic Studies, « Gambia – Presidential Elections: December 5 »",
        "url": "https://africacenter.org/spotlight/en-elections-2026/gambia/"
      },
      {
        "short": "Trust Radio",
        "name": "Trust Radio, « Gambia sets December 2026 presidential election date »",
        "url": "https://trustradio.com.ng/en/gambia-sets-december-2026-presidential-election-date"
      },
      {
        "short": "The Frontier",
        "name": "The Frontier, « Gambia sets date for presidential election, incumbent seeks third term despite criticism »",
        "url": "https://thefrontierng.com/gambia-sets-date-for-presidential-election-incumbent-seeks-third-term-despite-criticism/"
      }
    ]
  },
  {
    "id": "2026-12-06-israel-delai-eisenkot-coalition",
    "date": "2026-12-06",
    "theme": "geo",
    "region": "Moyen-Orient",
    "place": "Jérusalem, Israël",
    "title": "Israël : fin du délai initial de 28 jours donné à Gadi Eisenkot pour former un gouvernement",
    "why": "Chargé le 8 novembre de former une coalition, Eisenkot dispose de 28 jours, prolongeables de 14 [1]. Il a signé un accord avec les Démocrates de Yair Golan [2][3] mais accuse le Likoud de Netanyahou de faire traîner les discussions [4] : sans majorité, Israël resterait sans nouveau gouvernement en pleine guerre avec l'Iran.",
    "sources": [
      {
        "short": "Al Jazeera",
        "name": "Al Jazeera, « Eisenkot open to Netanyahu joining Israel's next government » (8 novembre 2026)",
        "url": "https://www.aljazeera.com/news/2026/11/8/israels-president-tasks-eisenkot-to-form-new-coalition-government"
      },
      {
        "short": "Arab News",
        "name": "Arab News, « Israel's Eisenkot and left-wing party agree coalition deal » (nov. 2026)",
        "url": "https://www.arabnews.com/middle-east/israels-eisenkot-and-left-wing-party-agree-coalition-deal-3014123"
      },
      {
        "short": "The Jewish Chronicle",
        "name": "The Jewish Chronicle, « Israel elections: Eisenkot secures coalition deal with Yair Golan's Democrats » (nov. 2026)",
        "url": "https://www.thejc.com/news/israel/elections-2026/israel-elections-eisenkot-secures-coalition-deal-with-yair-golans-democrats-affbm77h"
      },
      {
        "short": "NST (Reuters)",
        "name": "New Straits Times, « Eisenkot accuses Netanyahu's Likud of stalling Israeli coalition talks » (nov. 2026)",
        "url": "https://www.nst.com.my/world/world/2026/11/1587482/eisenkot-accuses-netanyahus-likud-stalling-israeli-coalition-talks"
      }
    ]
  },
  {
    "id": "2026-12-06-burundi-liste-candidats",
    "date": "2026-12-06",
    "theme": "geo",
    "region": "Afrique",
    "place": "Burundi",
    "title": "Burundi : liste définitive des candidats à la présidentielle de 2027",
    "why": "La commission électorale doit publier la liste définitive des candidats à la présidentielle du 3 mai 2027 [1]. Elle dira si l'opposant Agathon Rwasa, écarté le 27 novembre, a obtenu gain de cause devant la Cour constitutionnelle [1][2].",
    "news": "2026-11-30-burundi-rwasa-ecarte-presidentielle",
    "sources": [
      {
        "short": "SOS Médias Burundi",
        "name": "SOS Médias Burundi, « Burundi : la CENI barre la route de la présidentielle à Agathon Rwasa » (27 novembre 2026)",
        "url": "https://www.sosmediasburundi.org/2026/11/27/burundi-la-ceni-barre-la-route-de-la-presidentielle-a-agathon-rwasa/"
      },
      {
        "short": "Iwacu",
        "name": "Iwacu, « Agathon Rwasa hors course : la CENI explique son rejet » (novembre 2026)",
        "url": "https://www.iwacu-burundi.org/agathon-rwasa-hors-course-la-ceni-explique-son-rejet/"
      }
    ]
  },
  {
    "id": "2026-12-07-france-secu-nouvelle-lecture",
    "date": "2026-12-07",
    "theme": "eco",
    "region": "Europe",
    "place": "Paris, France",
    "title": "France : le budget de la Sécurité sociale revient à l'Assemblée",
    "why": "Après l'échec de la commission mixte paritaire du 26 novembre, le texte repart en nouvelle lecture à l'Assemblée nationale le 7 décembre [1]. Le gouvernement peut désormais aussi l'appliquer par ordonnances, ce qui éviterait qu'une motion de censure fasse tomber le budget [1].",
    "news": "2026-11-27-budget-secu-echec-cmp-ordonnances",
    "sources": [
      {
        "short": "Public Sénat",
        "name": "Public Sénat, « Budget 2027 de la Sécurité sociale : députés et sénateurs échouent à trouver un compromis » (26 novembre 2026)",
        "url": "https://www.publicsenat.fr/actualites/politique/budget-2027-de-la-securite-sociale-echec-de-la-tentative-de-compromis-entre-deputes-et-senateurs"
      }
    ]
  },
  {
    "id": "2026-12-07-unicredit-commerzbank-reglement",
    "date": "2026-12-07",
    "theme": "fin",
    "region": "Europe",
    "place": "Francfort, Allemagne",
    "title": "UniCredit livre ses actions aux actionnaires de Commerzbank",
    "why": "Toutes les conditions de l'offre étant remplies depuis le 26 novembre, les nouvelles actions UniCredit doivent être créditées au plus tard le 7 décembre [1] : l'italien devient alors formellement le premier actionnaire de la deuxième banque privée allemande, avant la bataille pour son conseil de surveillance.",
    "news": "2026-11-27-unicredit-commerzbank-feu-vert-final",
    "sources": [
      {
        "short": "Euronews",
        "name": "Euronews, « UniCredit secures final Polish approval for Commerzbank takeover bid » (26 novembre 2026)",
        "url": "https://www.euronews.com/2026/11/26/unicredit-secures-final-polish-approval-for-commerzbank-takeover-bid"
      }
    ]
  },
  {
    "id": "2026-12-08-fed-reunion-decembre",
    "date": "2026-12-08",
    "end": "2026-12-09",
    "theme": "fin",
    "region": "Amériques",
    "place": "Washington, États-Unis",
    "title": "Réunion de la Fed : hausse de taux envisagée",
    "why": "Les marchés donnent plus de 80 % de chances à une hausse de 0,25 point [1][2]. Cela renchérirait le dollar et le crédit dans le monde.",
    "news": "2026-11-19-fed-compte-rendu-waller-unitedhealth",
    "sources": [
      {
        "short": "CNBC",
        "name": "CNBC, « Fed interest rate decision October 2026 »",
        "url": "https://www.cnbc.com/2026/10/28/fed-interest-rate-decision-october-2026.html"
      },
      {
        "short": "QUE.com",
        "name": "QUE.com, « Job Openings Jump to 7.5 Million… »",
        "url": "https://que.com/job-openings-jump-to-7-5-million-and-quits-hit-an-18-month-high-raising-the-odds-of-a-december-fed-rate-hike/"
      }
    ]
  },
  {
    "id": "2026-12-08-bresil-copom-decembre",
    "date": "2026-12-08",
    "end": "2026-12-09",
    "theme": "eco",
    "region": "Amériques",
    "place": "Brasília",
    "title": "Brésil : réunion de la banque centrale sur la Selic",
    "why": "Après avoir arrêté ses baisses à 13,75 % le 5 novembre, le Copom se réunit les 8 et 9 décembre, en même temps que la Fed : sa décision dira si le Brésil reste prudent face à un dollar à son plus haut de l'année [1].",
    "sources": [
      {
        "short": "Bloomberg Línea",
        "name": "Bloomberg Línea Brasil, « Banco Central interrompe cortes e mantém Selic em 13,75% após reeleição de Lula »",
        "url": "https://www.bloomberglinea.com.br/brasil/banco-central-interrompe-cortes-e-mantem-selic-em-1375-apos-reeleicao-de-lula/"
      }
    ]
  },
  {
    "id": "2026-11-14-australie-rba-decembre",
    "date": "2026-12-08",
    "theme": "eco",
    "region": "Asie",
    "place": "Sydney, Australie",
    "title": "Australie : dernière décision de taux de l'année",
    "why": "La banque centrale australienne a relevé son taux à 4,85 % le 3 novembre, son plus haut depuis 2008, par six voix contre trois, en citant la guerre au Moyen-Orient et le pétrole cher [1]. Sa réunion des 7 et 8 décembre dira si elle s'arrête là ou continue de serrer le crédit des ménages [1][2].",
    "sources": [
      {
        "short": "SBS News",
        "name": "SBS News, « RBA November 2026 interest rates decision live »",
        "url": "https://www.sbs.com.au/news/live-blog/rba-november-2026-interest-rates-decision-live/f6csn2n1w"
      },
      {
        "short": "RBA",
        "name": "Reserve Bank of Australia, « 2026 Monetary Policy Board Meeting Dates »",
        "url": "https://www.rba.gov.au/media-releases/2025/mr-25-02.html"
      }
    ]
  },
  {
    "id": "2026-12-08-chine-vanke-vote-creanciers",
    "date": "2026-12-08",
    "theme": "fin",
    "region": "Asie",
    "place": "Shenzhen, Chine",
    "title": "Chine : les créanciers de Vanke votent sur un nouveau report de dette",
    "why": "Les détenteurs d'une obligation de 1,2 milliard de yuans du promoteur Vanke, due le 15 décembre, votent sur le report de trois ans qu'il demande [1][2]. Un refus rapprocherait l'un des plus grands promoteurs chinois du défaut de paiement, un test pour toute la crise immobilière du pays [1].",
    "news": "2026-11-29-chine-vanke-nouveau-report-dette",
    "sources": [
      {
        "short": "Bloomberg",
        "name": "Bloomberg, « Vanke Seeks Bond Delay Again as Chinese Builder Distress Deepens » (26 novembre 2026)",
        "url": "https://www.bloomberg.com/news/articles/2026-11-26/vanke-seeks-bond-delay-again-as-chinese-builder-distress-deepens"
      },
      {
        "short": "Caixin",
        "name": "Caixin Global, « Vanke Seeks Second Extension on 1.2 Billion Yuan Bond » (27 novembre 2026)",
        "url": "https://www.caixinglobal.com/2026-11-27/vanke-seeks-second-extension-on-12-billion-yuan-bond-102509069.html"
      }
    ]
  },
  {
    "id": "2026-11-14-banque-du-canada-decembre",
    "date": "2026-12-09",
    "theme": "eco",
    "region": "Amériques",
    "place": "Ottawa, Canada",
    "title": "Canada : la banque centrale décide de son taux",
    "why": "La Banque du Canada a relevé son taux de 2,25 % à 2,5 % le 28 octobre, sa première hausse depuis juillet 2023 ; elle annonce sa dernière décision de l'année le 9 décembre [1][2]. Une deuxième hausse renchérirait les prêts immobiliers et soutiendrait le dollar canadien.",
    "sources": [
      {
        "short": "Banque du Canada",
        "name": "Banque du Canada, « Bank of Canada raises the policy rate by 25 basis points to 2½% » (28 octobre 2026)",
        "url": "https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28"
      },
      {
        "short": "Advisor.ca",
        "name": "Advisor.ca, « Bank of Canada delivers 1st hike in three years »",
        "url": "https://www.advisor.ca/economy/policy/bank-of-canada-delivers-1st-hike-in-three-years/"
      }
    ]
  },
  {
    "id": "2026-12-09-france-senat-vote-budget-2027",
    "date": "2026-12-09",
    "theme": "eco",
    "region": "Europe",
    "place": "Paris, France",
    "title": "France : le Sénat vote le budget de l'État pour 2027",
    "why": "Rejeté à l'unanimité par les députés le 4 novembre (458 voix contre), le projet de loi de finances arrive au Sénat dans sa version initiale : l'examen en séance commence le 20 novembre et le vote sur l'ensemble est fixé au mercredi 9 décembre [1][2]. Suivra une commission mixte paritaire mi-décembre, avant la date limite constitutionnelle du 17 décembre, au-delà de laquelle le gouvernement pourrait procéder par ordonnances [1] : un enjeu pour le déficit et la note de la dette française.",
    "sources": [
      {
        "short": "NosParlementaires",
        "name": "NosParlementaires, « Vote du budget 2027 : dates, rejet 458-0, le Sénat le 9 décembre » (nov. 2026)",
        "url": "https://nosparlementaires.fr/actualites/budget-2027-calendrier-assemblee-cinq-semaines"
      },
      {
        "short": "LCP",
        "name": "LCP Assemblée nationale, « Budget 2027 rejeté : quelles sont les prochaines étapes au Parlement ? » (nov. 2026)",
        "url": "https://lcp.fr/actualites/budget-2027-rejete-quelles-sont-les-prochaines-etapes-au-parlement-444753"
      }
    ]
  },
  {
    "id": "2026-12-09-broadcom-resultats",
    "date": "2026-12-09",
    "theme": "fin",
    "region": "Amériques",
    "place": "Palo Alto, États-Unis",
    "title": "Broadcom publie ses résultats annuels",
    "why": "Broadcom, deuxième fabricant de puces pour l’intelligence artificielle derrière Nvidia, publie ses résultats du quatrième trimestre et de l’exercice 2026 après la clôture de Wall Street, a annoncé le groupe [1]. Après le départ de Jensen Huang de Nvidia, ses commandes de puces sur mesure pour Google ou Meta diront si la demande liée à l’IA tient.",
    "sources": [
      {
        "short": "Broadcom",
        "name": "Broadcom, « Broadcom Inc. to Announce Fourth Quarter and Fiscal Year 2026 Financial Results on Wednesday, December 9, 2026 » (9 novembre 2026)",
        "url": "https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announce-fourth-quarter-and-fiscal-year-2026"
      },
      {
        "short": "Finviz",
        "name": "Finviz, « Broadcom Inc. to Announce Fourth Quarter and Fiscal Year 2026 Financial Results on Wednesday, December 9, 2026 »",
        "url": "https://finviz.com/news/418980/broadcom-inc-to-announce-fourth-quarter-and-fiscal-year-2026-financial-results-on-wednesday-december-9-2026"
      }
    ]
  },
  {
    "id": "2026-12-09-kenya-banque-centrale-taux",
    "date": "2026-12-09",
    "theme": "eco",
    "region": "Afrique",
    "place": "Nairobi, Kenya",
    "title": "Kenya : la banque centrale décide de son taux",
    "why": "La Banque centrale du Kenya réunit son comité de politique monétaire le 9 décembre [1], après avoir laissé son taux à 8,75 % le 7 octobre [2]. Sa décision pèse sur le coût du crédit pour les ménages et les entreprises kényans.",
    "sources": [
      {
        "short": "Banque centrale du Kenya",
        "name": "Banque centrale du Kenya (Central Bank of Kenya), « Next MPC Meeting » (9 nov. 2026)",
        "url": "https://www.centralbank.go.ke/2026/11/09/next-mpc-meeting-6/"
      },
      {
        "short": "Banque centrale du Kenya",
        "name": "Banque centrale du Kenya, communiqué du comité de politique monétaire du 7 octobre 2026",
        "url": "https://www.centralbank.go.ke/uploads/mpc_press_release/224745454_MPC%20Press%20Release%20-%20Meeting%20of%20October%207%202026.pdf"
      }
    ]
  },
  {
    "id": "2026-12-09-adobe-resultats",
    "date": "2026-12-09",
    "theme": "fin",
    "region": "Amériques",
    "place": "San José, États-Unis",
    "title": "Adobe publie ses résultats annuels",
    "why": "Adobe présente le 9 décembre après la clôture de Wall Street ses comptes du quatrième trimestre et de l'exercice 2026 [1]. Le groupe vise 6,80 à 6,85 milliards de dollars de chiffre d'affaires sur le trimestre [2] ; ses objectifs 2027 diront si l'intelligence artificielle générative menace ou dope ses logiciels (Photoshop, Acrobat).",
    "sources": [
      {
        "short": "Adobe",
        "name": "Adobe, Investor Relations, calendrier des événements (conférence sur les résultats du T4 2026, 9 déc. 2026, 14 h heure du Pacifique)",
        "url": "https://www.adobe.com/uk/investor-relations.html"
      },
      {
        "short": "Morningstar (Business Wire)",
        "name": "Morningstar, reprise du communiqué Business Wire « Adobe Reports Record Q3 Results » (10 sept. 2026)",
        "url": "https://www.morningstar.com/news/business-wire/20260910832552/adobe-reports-record-q3-results"
      }
    ]
  },
  {
    "id": "2026-12-10-turquie-banque-centrale-taux",
    "date": "2026-12-10",
    "theme": "eco",
    "region": "Europe",
    "place": "Ankara, Turquie",
    "title": "Turquie : dernière réunion de l'année de la banque centrale",
    "why": "La banque centrale turque a baissé son taux directeur d'un point, de 37 % à 36 %, le 22 octobre ; le 10 décembre est sa dernière réunion de 2026 [1][2]. Une nouvelle baisse dirait si la lutte contre l'inflation est jugée assez avancée, avec un effet direct sur la livre turque.",
    "sources": [
      {
        "short": "Hürriyet Daily News",
        "name": "Hürriyet Daily News, « Central Bank to release final Inflation report on Nov 12 »",
        "url": "https://www.hurriyetdailynews.com/amp/central-bank-to-release-final-inflation-report-on-nov-12-229093"
      },
      {
        "short": "Banque centrale de Turquie",
        "name": "Banque centrale de la République de Turquie, communiqués de presse 2026",
        "url": "https://www.tcmb.gov.tr/wps/wcm/connect/en/tcmb+en/main+menu/announcements/press+releases/2026"
      }
    ]
  },
  {
    "id": "2026-12-10-etats-unis-inflation-novembre",
    "date": "2026-12-10",
    "theme": "eco",
    "region": "Amériques",
    "place": "Washington, États-Unis",
    "title": "États-Unis : l'inflation de novembre, juste après la réunion de la Fed",
    "why": "Le Bureau des statistiques du travail publie l'indice des prix de novembre le jeudi 10 décembre à 8 h 30, heure de New York, au lendemain de la réunion de la Fed [1][2]. Un chiffre élevé renforcerait l'idée de nouvelles hausses de taux, avec des effets sur le dollar, les taux d'emprunt et la Bourse.",
    "sources": [
      {
        "short": "BLS",
        "name": "Bureau of Labor Statistics (bls.gov), « Schedule of Releases for the Consumer Price Index »",
        "url": "https://www.bls.gov/schedule/news_release/cpi.htm"
      },
      {
        "short": "BLS",
        "name": "Bureau of Labor Statistics (bls.gov), « Release calendar, December 2026 »",
        "url": "https://www.bls.gov/schedule/2026/12_sched_list.htm"
      }
    ]
  },
  {
    "id": "2026-12-10-suisse-bns-taux",
    "date": "2026-12-10",
    "theme": "eco",
    "region": "Europe",
    "place": "Zurich, Suisse",
    "title": "Suisse : dernière décision de taux de l’année de la BNS",
    "why": "La Banque nationale suisse rend son évaluation de politique monétaire le 10 décembre, selon son calendrier [1]. Son taux est à zéro et le franc suisse, valeur refuge, attire les capitaux quand le monde s’inquiète : un franc trop fort pénalise les exportateurs suisses (montres, machines, médicaments).",
    "sources": [
      {
        "short": "BNS",
        "name": "Banque nationale suisse, « Time schedule and past appearances by Governing Board members »",
        "url": "https://www.snb.ch/en/ifor/media/id/media_events"
      },
      {
        "short": "FinanceCalendar",
        "name": "FinanceCalendar, « SNB Rate Decision December 2026 »",
        "url": "https://www.financecalendar.com/event/snb-rate-decision-december-2026/"
      }
    ]
  },
  {
    "id": "2026-12-10-costco-resultats-t1",
    "date": "2026-12-10",
    "theme": "fin",
    "region": "Amériques",
    "place": "Issaquah, États-Unis",
    "title": "Costco publie ses résultats du premier trimestre",
    "why": "Le géant américain des entrepôts-clubs présente le 10 décembre après la clôture de Wall Street ses comptes du premier trimestre de son exercice 2027 [1]. Les analystes attendent environ 74,4 milliards de dollars de chiffre d'affaires et 4,92 dollars de bénéfice par action [2] : un baromètre de la consommation américaine en pleine saison des fêtes.",
    "sources": [
      {
        "short": "Costco",
        "name": "Costco Wholesale, relations investisseurs, « Q1 2027 Earnings Call » (10 décembre 2026, 14 h heure du Pacifique)",
        "url": "https://investor.costco.com/events-and-presentations/events/event-details/2026/Q1-2027-Earnings-Call/default.aspx"
      },
      {
        "short": "MarketBeat",
        "name": "MarketBeat, « Costco Wholesale (COST) Q1 2027 Earnings Date, Time & Estimates »",
        "url": "https://www.marketbeat.com/earnings/reports/2026-12-10-costco-wholesale-co-stock/"
      }
    ]
  },
  {
    "id": "2026-12-10-perou-banque-centrale",
    "date": "2026-12-10",
    "theme": "fin",
    "region": "Amériques",
    "place": "Lima, Pérou",
    "title": "Pérou : dernière décision de taux de l'année de la banque centrale",
    "why": "La Banque centrale de réserve du Pérou (BCRP) réunit son directoire le 10 décembre [1][2]. Le 12 novembre, elle a relevé son taux de 4,25 % à 4,50 %, sa première hausse depuis janvier 2023, face à une inflation au plus haut depuis trois ans et au risque d'El Niño [1][2] : une deuxième hausse renchérirait encore le crédit pour les ménages et les entreprises péruviens.",
    "sources": [
      {
        "short": "Infobae (EFE)",
        "name": "Infobae, « Banco Central de Perú eleva tasa de referencia a 4,50 % por mayor inflación y El Niño » (13 nov. 2026)",
        "url": "https://www.infobae.com/america/agencias/2026/11/13/banco-central-de-peru-eleva-tasa-de-referencia-a-450-por-mayor-inflacion-y-el-nino/"
      },
      {
        "short": "La República",
        "name": "La República, « BCRP sube a 4,50% su tasa de referencia ante inflación en máximos de tres años »",
        "url": "https://larepublica.pe/economia/2026/11/12/bcrp-eleva-su-tasa-de-interes-a-450-y-rompe-14-meses-de-pausa-ante-inflacion-record-en-tres-anos-hnews-271524"
      }
    ]
  },
  {
    "id": "2026-12-11-etats-unis-financement-federal",
    "date": "2026-12-11",
    "theme": "eco",
    "region": "Amériques",
    "place": "Washington",
    "title": "États-Unis : fin du financement provisoire de l'État fédéral",
    "why": "La loi de financement provisoire signée le 2 septembre garde les administrations ouvertes jusqu'au 11 décembre [1][2]. Sans nouveau vote du Congrès, l'État fédéral retombe en paralysie (« shutdown »), comme lors du blocage de 43 jours de l'an dernier ; la bataille est repoussée après les élections de mi-mandat.",
    "sources": [
      {
        "short": "NASFAA",
        "name": "NASFAA, « Trump Signs Short-Term Spending Bill for FY 2027 »",
        "url": "https://www.nasfaa.org/news-item/39750/Trump_Signs_Short-Term_Spending_Bill_for_FY_2027"
      },
      {
        "short": "Political.org",
        "name": "Political.org, « Trump signs Continuing Appropriations and Extensions Act 2027, averting shutdown through December 11 »",
        "url": "https://political.org/2026/09/02/trump-signs-continuing-appropriations-and-extensions-act-2027-averting-shutdown-through-december-11/"
      }
    ]
  },
  {
    "id": "2026-12-14-g20-miami",
    "date": "2026-12-14",
    "end": "2026-12-15",
    "theme": "geo",
    "region": "Amériques",
    "place": "Miami, États-Unis",
    "title": "Sommet du G20 à Miami",
    "why": "Les vingt plus grandes économies se retrouvent au golf de Doral, propriété du président américain [1][2]. Commerce, dettes des pays pauvres et guerre en Ukraine devraient dominer.",
    "sources": [
      {
        "short": "Wikipédia",
        "name": "Wikipédia (anglais), « 2026 G20 Miami summit »",
        "url": "https://en.wikipedia.org/wiki/2026_G20_Miami_summit"
      },
      {
        "short": "G20 Research Group",
        "name": "G20 Research Group, université de Toronto",
        "url": "https://g20.utoronto.ca/summits/2026miami.html"
      }
    ]
  },
  {
    "id": "2026-12-15-chili-banque-centrale-taux",
    "date": "2026-12-15",
    "theme": "eco",
    "region": "Amériques",
    "place": "Santiago, Chili",
    "title": "Chili : dernière réunion de l’année de la banque centrale",
    "why": "La Banque centrale du Chili a fixé au mardi 15 décembre sa prochaine réunion de politique monétaire, avec un communiqué à partir de 18 heures [1]. Le premier producteur mondial de cuivre voit le prix du métal reculer depuis cinq semaines : une décision qui pèse sur le peso chilien et le crédit.",
    "sources": [
      {
        "short": "Banque centrale du Chili",
        "name": "Banco Central de Chile, « Comunicado RPM octubre 2026 »",
        "url": "https://www.bcentral.cl/documents/33528/8728153/Comunicado+RPM+octubre+2026.pdf/c04e2f7b-1a4e-4dc5-881c-84c8e4610d17?t=1793133291280"
      }
    ]
  },
  {
    "id": "2026-12-15-hongrie-banque-centrale-taux",
    "date": "2026-12-15",
    "theme": "eco",
    "region": "Europe",
    "place": "Budapest, Hongrie",
    "title": "Hongrie : dernière décision de taux de l'année de la banque centrale",
    "why": "Le conseil monétaire de la Banque nationale de Hongrie tient sa dernière réunion de taux de l'année le 15 décembre [1]. Il avait baissé son taux de 0,25 point à 5,50 % en août [2] : une nouvelle baisse rendrait le crédit moins cher mais pourrait affaiblir le forint.",
    "sources": [
      {
        "short": "MNB",
        "name": "Banque nationale de Hongrie (MNB), calendrier des réunions du conseil monétaire",
        "url": "https://mnb.hu/en/monetary-policy/the-monetary-council"
      },
      {
        "short": "MNB",
        "name": "Banque nationale de Hongrie, communiqué sur la réunion du conseil monétaire du 25 août 2026",
        "url": "https://mnb.hu/en/monetary-policy/the-monetary-council/press-releases/2026/press-release-on-the-monetary-council-meeting-of-25-august-2026"
      }
    ]
  },
  {
    "id": "2026-12-15-indonesie-banque-centrale-taux",
    "date": "2026-12-15",
    "end": "2026-12-16",
    "theme": "eco",
    "region": "Asie",
    "place": "Jakarta",
    "title": "Indonésie : dernière décision de taux de l'année",
    "why": "Le conseil des gouverneurs de Bank Indonesia tient sa réunion mensuelle les 15 et 16 décembre [1]. Sa décision compte pour la roupie, sous pression avec le dollar fort et le pétrole cher, et pour le coût du crédit dans la première économie d'Asie du Sud-Est.",
    "sources": [
      {
        "short": "Bank Indonesia (banque centrale)",
        "name": "Bank Indonesia, « Board of Governors Meeting Schedule » (calendrier 2026)",
        "url": "https://www.bi.go.id/en/publikasi/kalender/"
      }
    ]
  },
  {
    "id": "2026-12-15-haiti-liste-provisoire-candidats",
    "date": "2026-12-15",
    "theme": "geo",
    "region": "Amériques",
    "place": "Port-au-Prince",
    "title": "Haïti : publication de la liste provisoire des candidats à la présidentielle",
    "why": "Le Conseil électoral provisoire doit afficher la liste provisoire des candidats, suivie de 48 heures de contestations [1]. On saura notamment si des candidats sanctionnés à l'étranger, comme l'ex-président Michel Martelly, sont admis à concourir [2].",
    "news": "2026-11-30-haiti-candidatures-presidentielle-bukele",
    "sources": [
      {
        "short": "CEP Haïti",
        "name": "Conseil électoral provisoire, communiqué du 26 novembre 2026 sur la clôture du dépôt des pièces",
        "url": "https://cephaiti.ht/cloture-de-la-periode-dinscription-en-ligne-des-candidats-le-15-novembre-et-de-celle-consacree-au-depot-des-pieces-le-30-novembre-2026"
      },
      {
        "short": "Latin Post",
        "name": "Latin Post, « Haiti's Historic Presidential Race Opens With a Widow, a Sanctioned Ex-President and a UN-Accused Prosecutor » (17 novembre 2026)",
        "url": "https://www.latinpost.com/articles/167748/20261117/haitis-historic-presidential-race-opens-widow-sanctioned-ex-president-un-accused-prosecutor.htm"
      }
    ]
  },
  {
    "id": "2026-12-16-colombie-fin-session-loi-sauvetage",
    "date": "2026-12-16",
    "theme": "eco",
    "region": "Amériques",
    "place": "Bogotá",
    "title": "Colombie : fin de la session du Congrès, date limite pour la loi de sauvetage budgétaire",
    "why": "Les sessions ordinaires du Congrès colombien s'achèvent le 16 décembre, et le gouvernement veut que la loi de sauvetage économique soit votée avant la fin de l'année [1][2]. Sans vote, le vice-président Restrepo avertit que le pays pourrait entrer en défaut en 2027.",
    "news": "2026-11-19-colombie-greve-nationale",
    "sources": [
      {
        "short": "Rio Times",
        "name": "The Rio Times, « Colombia rescue law faces Congress »",
        "url": "https://www.riotimesonline.com/colombia-rescue-law-faces-congress-2026/"
      },
      {
        "short": "Semana",
        "name": "Semana, « Sin reforma, Colombia entrará en default en 2027 »",
        "url": "https://www.semana.com/economia/macroeconomia/articulo/sin-reforma-colombia-entrara-en-default-en-2027-la-advertencia-del-vicepresidente-y-del-ministro-de-hacienda/202641/"
      }
    ]
  },
  {
    "id": "2026-12-16-suede-riksbank-taux",
    "date": "2026-12-16",
    "theme": "eco",
    "region": "Europe",
    "place": "Stockholm",
    "title": "Suède : la Riksbank décide de son taux",
    "why": "La banque centrale suédoise publie sa décision le 16 décembre à 9 h 30, avec son rapport de politique monétaire [1]. Le 4 novembre, elle a relevé son taux à 2 % en citant les coûts de la guerre au Moyen-Orient, et jugé « probable » une nouvelle hausse dans l'année qui vient [2].",
    "sources": [
      {
        "short": "Riksbank",
        "name": "Sveriges Riksbank, calendrier 2026, 16 décembre : publication de la décision de politique monétaire",
        "url": "https://www.riksbank.se/sv/press-och-publicerat/kalender/kalender-2026/2026-12-16/"
      },
      {
        "short": "Riksbank",
        "name": "Sveriges Riksbank, communiqué « Styrräntan höjs till 2 procent » (4 nov. 2026)",
        "url": "https://www.riksbank.se/sv/press-och-publicerat/nyheter-och-pressmeddelanden/pressmeddelanden/2026/styrrantan-hojs-till-2-procent/"
      }
    ]
  },
  {
    "id": "2026-12-17-bce-taux",
    "date": "2026-12-17",
    "theme": "fin",
    "region": "Europe",
    "place": "Francfort",
    "title": "La BCE fixe son taux pour la zone euro",
    "why": "Dernière décision de l'année de la Banque centrale européenne, avec ses nouvelles prévisions de croissance et d'inflation [1][2]. Elle fixe le coût des crédits immobiliers et la rémunération de l'épargne dans les pays de l'euro.",
    "sources": [
      {
        "short": "Finance Calendar",
        "name": "Finance Calendar, « ECB Rate Decision December 2026 »",
        "url": "https://www.financecalendar.com/event/ecb-rate-decision-december-2026/"
      },
      {
        "short": "Eco3min",
        "name": "Eco3min, « ECB Meeting Calendar »",
        "url": "https://eco3min.fr/en/ecb-meeting-calendar/"
      }
    ]
  },
  {
    "id": "2026-12-17-banque-angleterre-taux",
    "date": "2026-12-17",
    "theme": "eco",
    "region": "Europe",
    "place": "Londres, Royaume-Uni",
    "title": "Royaume-Uni : dernière décision de taux de l'année de la Banque d'Angleterre",
    "why": "La Banque d'Angleterre annonce sa décision le jeudi 17 décembre à midi, heure de Londres, le même jour que la BCE [1][2]. Avec l'énergie chère depuis la guerre du Golfe, elle doit choisir entre freiner l'inflation et soutenir une économie fragile : sa décision fait bouger la livre et le coût des crédits immobiliers britanniques.",
    "sources": [
      {
        "short": "Banque d'Angleterre",
        "name": "Bank of England (banque centrale), « Monetary Policy Committee dates for 2026 »",
        "url": "https://www.bankofengland.co.uk/news/2025/september/monetary-policy-committee-dates-for-2026"
      },
      {
        "short": "MoneyWeek",
        "name": "MoneyWeek, « When is the next Bank of England base rate meeting? »",
        "url": "https://moneyweek.com/economy/when-is-the-next-bank-of-england-interest-rate-mpc-meeting"
      }
    ]
  },
  {
    "id": "2026-12-17-philippines-banque-centrale-taux",
    "date": "2026-12-17",
    "theme": "eco",
    "region": "Asie",
    "place": "Manille, Philippines",
    "title": "Philippines : dernière décision de taux de l'année de la banque centrale",
    "why": "Le conseil monétaire de la Bangko Sentral ng Pilipinas tient sa dernière réunion régulière de l'année le 17 décembre [1][2]. Elle avait relevé ses taux en juin [3] : sa décision compte pour le peso et le coût du crédit aux Philippines.",
    "sources": [
      {
        "short": "BusinessWorld",
        "name": "BusinessWorld, calendrier des réunions de la BSP en 2026 (23 avril, 18 juin, 27 août, 22 oct., 17 déc.)",
        "url": "https://www.bworldonline.com/?p=739010"
      },
      {
        "short": "UOB",
        "name": "UOB, note de recherche sur la BSP (23 oct. 2026), prochaine réunion le 17 décembre 2026",
        "url": "https://uob.com.sg/assets/web-resources/research/pdf/MN_261023.pdf"
      },
      {
        "short": "FocusEconomics",
        "name": "FocusEconomics, « Philippines central bank meeting 18-06-2026: BSP raises rates in June »",
        "url": "https://www.focus-economics.com/countries/philippines/news/monetary-policy/philippines-central-bank-meeting-18-06-2026-bsp-raises-rates-in-june/"
      }
    ]
  },
  {
    "id": "2026-12-17-mexique-banxico-taux",
    "date": "2026-12-17",
    "theme": "eco",
    "region": "Amériques",
    "place": "Mexico, Mexique",
    "title": "Mexique : dernière décision de taux de l'année de la banque centrale",
    "why": "La Banque du Mexique (Banxico) annonce le 17 décembre sa dernière décision de l'année [1][2]. Le 5 novembre, elle a surpris les marchés en baissant son taux d'un quart de point, à 6,25 % [3] : une nouvelle baisse rendrait le crédit moins cher mais pourrait affaiblir le peso, une pause signalerait que la baisse des taux est finie pour un moment.",
    "sources": [
      {
        "short": "México, ¿cómo vamos?",
        "name": "México, ¿cómo vamos?, « Tasa de interés de referencia » (prochaine annonce de Banxico le 17 décembre 2026)",
        "url": "https://mexicocomovamos.mx/infobites/tasa-de-interes-de-referencia/"
      },
      {
        "short": "Investing.com",
        "name": "Investing.com México, « Minutas Banxico dividen a los analistas: ¿recorte de tasas o alza de 50pb en 2027? » (nov. 2026, réunion du 17 décembre)",
        "url": "https://mx.investing.com/news/economy-news/minutas-banxico-dividen-a-los-analistas-recorte-de-tasas-o-alza-de-50pb-en-2027-3856923"
      },
      {
        "short": "El Financiero",
        "name": "El Financiero, « Contra todo pronóstico: Banxico recorta tasa de interés a 6.25 y adelanta larga permanencia » (6 nov. 2026)",
        "url": "https://www.elfinanciero.com.mx/economia/2026/11/06/contra-todo-pronostico-banxico-recorta-tasa-de-interes-a-625-y-adelanta-larga-permanencia/"
      }
    ]
  },
  {
    "id": "2026-12-17-conseil-europeen-decembre",
    "date": "2026-12-17",
    "end": "2026-12-18",
    "theme": "geo",
    "region": "Europe",
    "place": "Bruxelles",
    "title": "Conseil européen de décembre : dernier sommet de l'année des Vingt-Sept",
    "why": "Les chefs d'État et de gouvernement de l'UE se retrouvent à Bruxelles les 17 et 18 décembre, selon le calendrier officiel du Conseil [1] ; le Conseil des affaires générales le prépare le 15 décembre [2]. Après le sommet extraordinaire de fin novembre sur le budget 2028-2034, c'est la dernière occasion de l'année de trancher sur l'argent de l'Union, l'Ukraine et la défense.",
    "sources": [
      {
        "short": "Conseil de l'UE",
        "name": "Conseil de l'Union européenne, « Meeting calendar » (réunions du Conseil européen)",
        "url": "https://www.consilium.europa.eu/en/meetings/future-euco-meetings/"
      },
      {
        "short": "Présidence irlandaise",
        "name": "Présidence irlandaise du Conseil de l'UE, « General Affairs Council », 15 déc. 2026",
        "url": "https://irish-presidency.consilium.europa.eu/en/events/general-affairs-council-1512/"
      }
    ]
  },
  {
    "id": "2026-12-17-norvege-norges-bank-taux",
    "date": "2026-12-17",
    "theme": "eco",
    "region": "Europe",
    "place": "Oslo",
    "title": "Norvège : la Norges Bank décide de son taux",
    "why": "La banque centrale norvégienne annonce sa décision le 17 décembre à 10 h, avec son rapport de politique monétaire [1]. Le 5 novembre, elle a laissé son taux à 4,5 % après une hausse en septembre, en se disant prête à le relever encore [2][3] : une hausse renchérirait les crédits immobiliers et soutiendrait la couronne.",
    "sources": [
      {
        "short": "Norges Bank",
        "name": "Norges Bank, calendrier des décisions de taux : 17 décembre 2026",
        "url": "https://www.norges-bank.no/en/news-events/calendar/policy-rate-decisions/26-12-17/"
      },
      {
        "short": "Norges Bank",
        "name": "Norges Bank, communiqué sur la décision de taux du 5 novembre 2026",
        "url": "https://www.norges-bank.no/en/news-events/news/Press-releases/2026/2026-11-05-rate/"
      },
      {
        "short": "Morningstar (Dow Jones)",
        "name": "Morningstar (Dow Jones), « Norges Bank Holds Key Interest Rate, Signals Readiness to Tighten » (5 nov. 2026)",
        "url": "https://www.morningstar.com/news/dow-jones/202611054081/norges-bank-holds-key-interest-rate-signals-readiness-to-tighten-update"
      }
    ]
  },
  {
    "id": "2026-12-17-micron-resultats-t1",
    "date": "2026-12-17",
    "theme": "fin",
    "region": "Amériques",
    "place": "Boise, États-Unis",
    "title": "Micron publie ses résultats du premier trimestre",
    "why": "Le fabricant américain de mémoires présente le jeudi 17 décembre après la clôture ses comptes de septembre-novembre [1]. Il vise 61,5 milliards de dollars de chiffre d'affaires (à 1,5 milliard près), après un record de 54,2 milliards au trimestre précédent [2] : ses prévisions diront si la ruée sur les puces pour l'intelligence artificielle tient toujours.",
    "sources": [
      {
        "short": "GlobeNewswire",
        "name": "Micron Technology (GlobeNewswire), « Micron Technology to Report Fiscal First Quarter Results on December 17, 2026 »",
        "url": "https://www.globenewswire.com/news-release/2026/11/19/3407102/14450/en/micron-technology-to-report-fiscal-first-quarter-results-on-december-17-2026.html"
      },
      {
        "short": "SEC",
        "name": "Micron Technology, formulaire 8-K, communiqué des résultats du quatrième trimestre de l'exercice 2026",
        "url": "https://www.sec.gov/Archives/edgar/data/0000723125/000072312526000018/a2026q4ex991-pressrelease.htm"
      }
    ]
  },
  {
    "id": "2026-12-18-banque-du-japon-taux",
    "date": "2026-12-18",
    "theme": "eco",
    "region": "Asie",
    "place": "Tokyo, Japon",
    "title": "Japon : dernière décision de taux de l'année de la Banque du Japon",
    "why": "La dernière réunion de l'année se tient les 17 et 18 décembre, avec la décision le vendredi 18 [1][2]. Le taux directeur est à 1,25 % [3] : une hausse soutiendrait le yen, très faible face au dollar, et ferait monter les taux d'emprunt au Japon, dont les investisseurs placent beaucoup d'argent à l'étranger.",
    "sources": [
      {
        "short": "Banque du Japon",
        "name": "Bank of Japan (banque centrale), « Monetary Policy Meetings »",
        "url": "https://www.boj.or.jp/en/mopo/mpmsche_minu/"
      },
      {
        "short": "Finance Calendar",
        "name": "Finance Calendar, « Bank of Japan Rate Decision December 2026 »",
        "url": "https://www.financecalendar.com/?p=1260"
      },
      {
        "short": "Universal Asset Owners",
        "name": "Universal Asset Owners, « Bank of Japan holds 1.25%: GPIF, insurers, yen carry »",
        "url": "https://www.universalassetowners.com/newsroom/bank-of-japan-holds-1-25-gpif-insurers-yen-carry/"
      }
    ]
  },
  {
    "id": "2026-12-18-russie-banque-centrale",
    "date": "2026-12-18",
    "theme": "fin",
    "region": "Europe",
    "place": "Moscou, Russie",
    "title": "Russie : dernière décision de taux de l'année de la banque centrale",
    "why": "La Banque de Russie annonce le 18 décembre à 13 h 30 (heure de Moscou) sa dernière décision de l'année [1][2]. Elle avait laissé son taux directeur à 14 % le 23 octobre et relevé sa prévision d'inflation pour 2026 [2] : son choix fixe le coût du crédit pour les entreprises et les ménages russes, et pèse sur le rouble.",
    "sources": [
      {
        "short": "Banque de Russie",
        "name": "Banque de Russie, « Calendar of key rate decisions »",
        "url": "https://www.cbr.ru/eng/dkp/cal_mp/"
      },
      {
        "short": "Yahoo Finance (Reuters)",
        "name": "Yahoo Finance (Reuters), « Russian central bank keeps key rate on hold at 14%, raises 2026 inflation forecast »",
        "url": "https://finance.yahoo.com/news/russian-central-bank-keeps-key-155153111.html"
      }
    ]
  },
  {
    "id": "2026-12-23-belgique-inflation-decembre",
    "date": "2026-12-23",
    "theme": "eco",
    "region": "Europe",
    "place": "Bruxelles, Belgique (Statbel)",
    "title": "Belgique : l'inflation de décembre et l'indexation des salaires",
    "why": "Statbel publie le 23 décembre l'indice des prix de décembre ; une nouvelle indexation des salaires et allocations est attendue ce mois-ci [1]. En novembre, l'inflation belge est restée au-dessus de 5 % (5,09 %), tirée par l'énergie (+33,7 % sur un an) [2] : elle pèse sur le coût du travail des entreprises.",
    "verify": "Date du 23 décembre et indexation attendue données par loonindex.be ; le calendrier officiel de Statbel n'a pas pu être consulté.",
    "sources": [
      {
        "short": "Loonindex",
        "name": "Loonindex.be, « Loonindex : volgende indexering verwacht in december 2026 » (prochain indice Statbel le 23 déc. 2026)",
        "url": "https://www.loonindex.be/"
      },
      {
        "short": "Brussels Times",
        "name": "The Brussels Times, « Belgian inflation falls in November but remains above 5% » (27 nov. 2026)",
        "url": "https://www.brusselstimes.com/belgium/2426047/belgian-inflation-falls-in-november-but-remains-above-5"
      }
    ]
  },
  {
    "id": "2026-12-23-thailande-banque-centrale",
    "date": "2026-12-23",
    "theme": "fin",
    "region": "Asie",
    "place": "Bangkok, Thaïlande",
    "title": "Thaïlande : dernière décision de taux de l'année",
    "why": "Le comité de politique monétaire de la Banque de Thaïlande se réunit le 23 décembre, sa sixième et dernière réunion de 2026 [1]. Il a maintenu son taux à 1 % le 28 octobre pour la quatrième fois de suite [2], et ses membres jugent la croissance inférieure à son potentiel en 2026-2027 [3] : une baisse soutiendrait l'économie mais affaiblirait le baht.",
    "sources": [
      {
        "short": "Banque de Thaïlande",
        "name": "Bank of Thailand, « MPC Meeting » (calendrier des réunions)",
        "url": "https://www.bot.or.th/en/our-roles/monetary-policy/mpc-meeting.html"
      },
      {
        "short": "Trading Economics",
        "name": "Trading Economics, « Bank of Thailand Holds Rates Steady »",
        "url": "https://tradingeconomics.com/thailand/interest-rate/news/465453"
      },
      {
        "short": "The Nation",
        "name": "The Nation Thailand, « Thailand faces below-potential growth in 2026–2027, MPC minutes show »",
        "url": "https://www.nationthailand.com/business/economy/40060796"
      }
    ]
  },
  {
    "id": "2026-12-23-espagne-constitution-cortes",
    "date": "2026-12-23",
    "theme": "geo",
    "region": "Europe",
    "place": "Madrid",
    "title": "Espagne : date limite pour l'installation du nouveau Parlement",
    "why": "La Constitution impose de convoquer le nouveau Congrès des députés dans les 25 jours qui suivent les élections [2] : selon l’agence EFE, le Congrès et le Sénat issus du scrutin du 29 novembre doivent donc être constitués au plus tard ce jour-là [1]. C’est le point de départ de l’investiture : le débat pour élire Feijóo pourrait se tenir les 4 et 5 janvier, ou les 7 et 8 janvier [1].",
    "news": "2026-11-30-espagne-feijoo-gagne-legislatives",
    "sources": [
      {
        "short": "Infobae / EFE",
        "name": "Infobae (EFE), « El 29N abre la puerta a una posible investidura de Feijóo como presidente en torno a Reyes » (29 novembre 2026)",
        "url": "https://www.infobae.com/espana/agencias/2026/11/29/el-29n-abre-la-puerta-a-una-posible-investidura-de-feijoo-como-presidente-en-torno-a-reyes/"
      },
      {
        "short": "BOE",
        "name": "Bulletin officiel de l’État (BOE), Constitution espagnole, article 68",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229"
      }
    ]
  },
  {
    "id": "2026-12-24-altria-imperial-date-limite",
    "date": "2026-12-24",
    "theme": "fin",
    "region": "Europe",
    "place": "Londres, Royaume-Uni",
    "title": "Tabac : date limite pour une offre d'Altria sur Imperial Brands",
    "why": "Selon les règles boursières britanniques, Altria a jusqu'au 24 décembre à 17 heures (Londres) pour déposer une offre ferme sur Imperial Brands ou y renoncer [1]. Une offre créerait un nouveau géant mondial du tabac ; un renoncement pourrait effacer le bond de 13,3 % de l'action Imperial du 26 novembre [1].",
    "news": "2026-11-27-altria-imperial-brands-tabac",
    "sources": [
      {
        "short": "Reuters (US News)",
        "name": "Reuters (US News), « US Marlboro Maker Altria Explores Imperial Cash Bid, Possible Carve-Up » (26 novembre 2026)",
        "url": "https://www.usnews.com/news/top-news/articles/2026-11-26/marlboro-maker-altria-explores-takeover-of-uks-imperial-brands"
      }
    ]
  },
  {
    "id": "2026-12-27-serbie-presidentielle",
    "date": "2026-12-27",
    "theme": "geo",
    "region": "Europe",
    "place": "Belgrade, Serbie",
    "title": "Serbie : présidentielle anticipée après la démission de Vučić",
    "why": "Le président par intérim Aleksandar Čupić a fixé le scrutin au 27 décembre, après la démission d'Aleksandar Vučić en septembre et la victoire du mouvement étudiant aux législatives du 25 octobre [1][2]. Le Parti progressiste de Vučić dit ne pas présenter de candidat [1] : une victoire du camp étudiant achèverait le basculement du pays candidat à l'UE, partagé entre Bruxelles et Moscou.",
    "sources": [
      {
        "short": "AP (Washington Post)",
        "name": "The Washington Post (AP), « Serbia sets presidential election for Dec. 27 after students won parliamentary vote » (26 nov. 2026)",
        "url": "https://www.washingtonpost.com/world/2026/11/26/serbia-presidential-election-students-vucic/8ef5a16c-e990-11f1-8db0-6f1e3c389e7c_story.html"
      },
      {
        "short": "Anadolu",
        "name": "Anadolu Agency, « Serbia to hold early presidential election on Dec. 27 »",
        "url": "https://www.aa.com.tr/en/politics/serbia-to-hold-early-presidential-election-on-dec-27/4138670"
      }
    ]
  },
  {
    "id": "2026-12-31-mongolie-ganqimaodu-travaux",
    "date": "2026-12-31",
    "theme": "eco",
    "region": "Asie",
    "place": "Ganqimaodu, frontière Chine-Mongolie",
    "title": "Fin possible des travaux au poste frontière de Ganqimaodu",
    "why": "Selon l'ambassade de Chine citée par l'AP, les travaux de modernisation qui ralentissent les camions pourraient durer jusqu'à fin décembre. Tant qu'ils durent, les exportations de cuivre d'Oyu Tolgoi vers la Chine restent freinées, avec des pertes pouvant atteindre 1,2 milliard de dollars d'ici la fin de l'année [1][2].",
    "sources": [
      {
        "short": "AP (ABC News)",
        "name": "AP via ABC News, « Mongolian mining company says copper exports have dropped due to China border restrictions »",
        "url": "https://abcnews.com/Technology/wireStory/mongolian-mining-company-copper-exports-dropped-due-china-137666814"
      },
      {
        "short": "Fortune",
        "name": "Fortune, 29 octobre 2026",
        "url": "https://fortune.com/2026/10/29/mongolia-300-million-copper-exports-china-border-1-2-billion/"
      }
    ]
  },
  {
    "id": "2026-12-31-onu-fin-mandat-guterres",
    "date": "2026-12-31",
    "theme": "geo",
    "region": "Amériques",
    "place": "New York, États-Unis",
    "title": "ONU : fin du mandat d'António Guterres, sans successeur désigné",
    "why": "Le mandat du secrétaire général de l'ONU s'achève le 31 décembre ; après un nouveau vote indicatif sans vainqueur au Conseil de sécurité, des diplomates cités par Reuters n'excluent pas que l'organisation se retrouve sans chef, ce qui imposerait une solution provisoire [1]. Un vide affaiblirait l'ONU au moment des négociations sur l'Ukraine, Gaza et l'Iran.",
    "news": "2026-11-22-onu-secretaire-general-impasse",
    "sources": [
      {
        "short": "Reuters",
        "name": "Reuters (via The Korea Herald), course au secrétariat général de l'ONU (21 novembre 2026)",
        "url": "https://www.koreaherald.com/article/10943238"
      }
    ]
  },
  {
    "id": "2027-02-28-vietnam-enquete-301",
    "date": "2027-02-28",
    "theme": "geo",
    "region": "Asie",
    "place": "Washington",
    "title": "Washington doit trancher sur l'enquête commerciale visant le Vietnam (propriété intellectuelle)",
    "why": "Les États-Unis ont repoussé de trois mois, au 28 février 2027, leur décision dans l'enquête « section 301 » sur la propriété intellectuelle au Vietnam [1][2]. Le Vietnam est déjà visé par une autre procédure, annoncée le 25 novembre, qui propose jusqu'à 35 % de droits de douane supplémentaires [3] : la menace sur ses exportations vers les États-Unis grandit.",
    "sources": [
      {
        "short": "Federal Register",
        "name": "Federal Register, « Notice of Determination To Extend Section 301 Investigation of Vietnam's Acts, Policies, and Practices Related to Intellectual Property Protection and Enforcement » (10 nov. 2026)",
        "url": "https://www.federalregister.gov/documents/2026/11/10/2026-22868/notice-of-determination-to-extend-section-301-investigation-of-vietnams-acts-policies-and-practices"
      },
      {
        "short": "EY",
        "name": "EY Tax News, « USTR extends Section 301 investigation into Vietnam's intellectual property practices; determinations now due by 28 February 2027 »",
        "url": "https://taxnews.ey.com/news/2026-2406-ustr-extends-section-301-investigation-into-vietnams-intellectual-property-practices-determinations-now-due-by-28-february-2027"
      },
      {
        "short": "USTR",
        "name": "USTR, « USTR Makes Determinations and Proposes Actions in 14 Section 301 Investigations Relating to Structural Excess Capacity and Production in Manufacturing Sectors » (25 nov. 2026)",
        "url": "https://ustr.gov/about/policy-offices/press-office/press-releases/2026/november/ustr-makes-determinations-and-proposes-actions-14-section-301-investigations-relating-structural"
      }
    ]
  }
];
