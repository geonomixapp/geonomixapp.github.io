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
    "id": "2026-12-24-imperial-altria-offre-ferme",
    "date": "2026-12-24",
    "theme": "fin",
    "region": "Europe",
    "place": "Londres, Royaume-Uni",
    "title": "Tabac : dernier jour pour racheter Imperial Brands",
    "why": "Altria et Japan Tobacco ont jusqu'à 17 heures, heure de Londres, pour déposer une offre ferme ou renoncer [1]. Leur prix « final » est de 40 livres par action, environ 30 milliards de livres au total [2]. Sans accord ni délai, l'action pourrait perdre une bonne part de sa hausse.",
    "news": "2026-12-24-imperial-brands-40-livres-offre-finale",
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
      }
    ]
  },
  {
    "id": "2026-12-24-ukraine-treve-de-noel",
    "date": "2026-12-24",
    "end": "2026-12-25",
    "theme": "geo",
    "region": "Europe",
    "place": "Ukraine et Russie",
    "title": "Ukraine : première des trois trêves de fin d'année",
    "why": "Le cessez-le-feu de 48 heures court jusqu'au vendredi 25 décembre au soir [1]. S'il tient, deux autres pauses doivent suivre, au Nouvel An puis du 6 au 8 janvier [2]. S'il casse, les discussions pour un arrêt plus long perdent leur crédit.",
    "news": "2026-12-24-ukraine-frappes-treve-de-noel-commence",
    "sources": [
      {
        "short": "Gulf News",
        "name": "Gulf News, « Ukraine and Russia Begin Fragile Christmas Truce Amid Escalating Tensions » (24 décembre 2026)",
        "url": "https://gulfnews.com/world/europe/ukraine-truce-starts-after-day-of-massive-russian-attacks-1.500794507"
      },
      {
        "short": "AOL",
        "name": "AOL, « Russian attacks on Ukraine kill at least 10 ahead of Christmas truce, officials say » (23 décembre 2026)",
        "url": "https://www.aol.co.uk/articles/russian-attacks-ukraine-kill-least-063842000.html"
      }
    ]
  },
  {
    "id": "2026-12-25-japon-budget-2027",
    "date": "2026-12-25",
    "theme": "eco",
    "region": "Asie",
    "place": "Tokyo, Japon",
    "title": "Japon : le gouvernement approuve son budget record",
    "why": "Le budget 2027 doit atteindre 151 700 milliards de yens [1], dont 34 700 milliards pour payer la dette [2]. Une mauvaise surprise sur les emprunts ferait monter les taux japonais, et les taux du monde entier avec eux.",
    "news": "2026-12-24-japon-budget-2027-record-151-700-milliards",
    "sources": [
      {
        "short": "Investing.com",
        "name": "Investing.com, « Japan unveils record 151.7 trillion yen budget for fiscal 2027 » (23 décembre 2026)",
        "url": "https://www.investing.com/news/economy-news/japan-unveils-record-1517-trillion-yen-budget-for-fiscal-2027-5101951"
      },
      {
        "short": "Reuters (Yahoo Finance)",
        "name": "Yahoo Finance (Reuters), « Japan eyes record $938 billion budget, limits borrowing on strong tax revenue » (23 décembre 2026)",
        "url": "https://finance.yahoo.com/economy/policy/articles/japan-eyes-record-938-billion-095956786.html"
      }
    ]
  },
  {
    "id": "2026-12-26-bangladesh-retour-hasina",
    "date": "2026-12-26",
    "theme": "geo",
    "region": "Asie",
    "place": "Benapole, Bangladesh",
    "title": "Bangladesh : Sheikh Hasina annonce son retour d'Inde par la route",
    "why": "Condamnée à mort, l'ex-Première ministre veut passer la frontière à Benapole [1]. Le gouvernement promet de l'arrêter et a renforcé la frontière [2]. Des violences pourraient bloquer un pays qui habille une partie de l'Europe.",
    "news": "2026-12-24-bangladesh-hasina-retour-samedi-benapole",
    "sources": [
      {
        "short": "AFP (The Sun)",
        "name": "The Sun Malaysia (AFP), « Hasina to return to Bangladesh by land Saturday, says aide » (décembre 2026)",
        "url": "https://thesun.my/news/hasina-to-return-to-bangladesh-by-land-saturday-says-aide/"
      },
      {
        "short": "Reuters (KFGO)",
        "name": "KFGO (Reuters), « Bangladesh tightens security ahead of Hasina's possible return » (20 décembre 2026)",
        "url": "https://kfgo.com/2026/12/20/bangladesh-tightens-security-ahead-of-hasinas-possible-return/"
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
    "id": "2026-12-28-italie-senat-budget",
    "date": "2026-12-28",
    "end": "2026-12-30",
    "theme": "eco",
    "region": "Europe",
    "place": "Rome, Italie",
    "title": "Italie : vote définitif du budget 2027 au Sénat",
    "why": "Le Sénat doit adopter sans changement le texte voté par les députés le 22 décembre [1][2]. Sans vote avant le 31 décembre, l'Italie commencerait l'année avec un budget provisoire, ce que les prêteurs n'aiment pas.",
    "news": "2026-12-23-italie-budget-2027-chambre-210-voix",
    "sources": [
      {
        "short": "QuiFinanza",
        "name": "QuiFinanza, « La Manovra 2027 è stata approvata alla Camera » (22 décembre 2026)",
        "url": "https://quifinanza.it/politica/manovra-2027-voto-finale-camera/1029061/"
      },
      {
        "short": "Il Politico Web",
        "name": "Il Politico Web, « Manovra 2027, fiducia il 21 e voto finale il 22 dicembre » (décembre 2026)",
        "url": "https://www.ilpoliticoweb.it/manovra-2027-camera-fiducia-voto-finale-22-dicembre/"
      }
    ]
  },
  {
    "id": "2026-12-28-espagne-consultations-roi",
    "date": "2026-12-28",
    "end": "2026-12-29",
    "theme": "geo",
    "region": "Europe",
    "place": "Madrid, Espagne",
    "title": "Espagne : le roi reçoit les partis pour choisir un candidat au gouvernement",
    "why": "Felipe VI consulte les partis les 28 et 29 décembre [1]. Il devrait désigner Alberto Núñez Feijóo, qui espère être élu la semaine du 11 janvier avec les voix de Vox [2]. L'Espagne changerait alors de cap sur les impôts, le climat et l'immigration.",
    "news": "2026-12-24-espagne-congres-alvarez-de-toledo-186-voix",
    "sources": [
      {
        "short": "El Progreso",
        "name": "El Progreso, direct sur la constitution du Congrès et du Sénat (23 décembre 2026)",
        "url": "https://www.elprogreso.es/espana/directo-arranca-xvi-legislatura-constitucion-congreso-senado/202612230831162022775.html"
      },
      {
        "short": "The Objective",
        "name": "The Objective, direct sur la constitution des nouvelles Cortes (23 décembre 2026)",
        "url": "https://theobjective.com/espana/politica/2026-12-23/constitucion-nuevas-cortes-pp-vox/directo/"
      }
    ]
  },
  {
    "id": "2026-12-29-chili-los-bronces-fin-suspension",
    "date": "2026-12-29",
    "theme": "eco",
    "region": "Amériques",
    "place": "Santiago, Chili",
    "title": "Chili : fin de l'arrêt forcé de la mine Los Bronces",
    "why": "La mine de cuivre d'Anglo American est arrêtée pour dix jours depuis le 19 décembre, après avoir pollué la rivière de Santiago [1]. Une prolongation, ou la perte du permis, réduirait l'offre d'un métal très demandé [2].",
    "news": "2026-12-24-chili-los-bronces-anglo-american-mapocho",
    "sources": [
      {
        "short": "The Clinic",
        "name": "The Clinic, « Gobierno decreta alerta sanitaria tras nuevo derrame de Anglo American » (19 décembre 2026)",
        "url": "https://www.theclinic.cl/2026/12/19/gobierno-decreta-alerta-sanitaria-tras-nuevo-derrame-de-anglo-american-y-descarta-riesgo-inminente-de-racionamiento-de-agua"
      },
      {
        "short": "MarketScreener",
        "name": "MarketScreener, « Anglo American Shares Fall After Chile Files Criminal Complaint Over Mine Spills » (décembre 2026)",
        "url": "https://www.marketscreener.com/news/anglo-american-shares-fall-after-chile-files-criminal-complaint-over-mine-spills-ce7959dad98eff2c"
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
    "sources": [
      {
        "short": "Reuters",
        "name": "Reuters (via The Korea Herald), course au secrétariat général de l'ONU (21 novembre 2026)",
        "url": "https://www.koreaherald.com/article/10943238"
      }
    ]
  },
  {
    "id": "2026-12-31-liban-retrait-finul",
    "date": "2026-12-31",
    "theme": "geo",
    "region": "Moyen-Orient",
    "place": "Naqoura, Liban",
    "title": "Liban : les Casques bleus commencent à partir",
    "why": "La Finul, où servent environ 700 Français, entame son retrait [1][2]. Sans force pour la remplacer, le sud du Liban se retrouverait sans témoin entre Israël et le Hezbollah.",
    "news": "2026-12-22-macron-liban-casques-bleus-apres-finul",
    "sources": [
      {
        "short": "Franceinfo",
        "name": "Franceinfo, « Pourquoi Emmanuel Macron se rend-il au Liban […] ? » (21 décembre 2026)",
        "url": "https://www.franceinfo.fr/monde/proche-orient/liban/pourquoi-emmanuel-macron-se-rend-il-au-liban-a-la-rencontre-des-soldats-francais-de-la-finul_8338254.html"
      },
      {
        "short": "CNews",
        "name": "CNews, « Emmanuel Macron est arrivé au Liban » (21 décembre 2026)",
        "url": "https://www.cnews.fr/monde/2026-12-21/pourquoi-emmanuel-macron-se-rend-il-aupres-des-troupes-francaises-ce-lundi-au"
      }
    ]
  },
  {
    "id": "2026-12-31-niger-expulsion-mahamid",
    "date": "2026-12-31",
    "theme": "geo",
    "region": "Afrique",
    "place": "Diffa, Niger",
    "title": "Niger : date limite donnée aux Arabes Mahamid pour quitter le pays",
    "why": "Au moins 14 759 personnes ont déjà fui, surtout vers le Nigeria, qui a fermé des postes-frontières [1][2]. Un départ forcé massif déstabiliserait encore la région du lac Tchad, où sévissent des groupes djihadistes.",
    "news": "2026-12-23-niger-expulse-arabes-mahamid-nigeria-ferme-frontiere",
    "sources": [
      {
        "short": "Human Rights Watch",
        "name": "Human Rights Watch, « Niger : Une communauté arabe fait l'objet d'une expulsion massive » (22 décembre 2026)",
        "url": "https://hrw.org/fr/news/2026/12/22/niger-une-communaute-arabe-fait-lobjet-dune-expulsion-massive"
      },
      {
        "short": "Reuters (US News)",
        "name": "US News (Reuters), « Nigeria Shuts Some Niger Border Crossings Over Refugee Influx » (22 décembre 2026)",
        "url": "https://www.usnews.com/news/world/articles/2026-12-22/nigeria-shuts-some-niger-border-crossings-over-refugee-influx"
      }
    ]
  },
  {
    "id": "2027-01-01-canada-droits-auto-50",
    "date": "2027-01-01",
    "theme": "eco",
    "region": "Amériques",
    "place": "Ottawa, Canada",
    "title": "Droits de douane américains de 50 % sur les voitures et l’acier canadiens",
    "why": "Sauf accord ou report, les droits sur l’automobile canadienne passent de 25 % à 50 % [1][2] : un choc pour les usines de l’Ontario et les prix des voitures en Amérique du Nord.",
    "news": "2026-12-21-canada-droits-de-douane-auto-50-carney",
    "sources": [
      {
        "short": "CNBC",
        "name": "CNBC, article sur la hausse des droits de douane visant l'automobile canadienne (24 août 2026)",
        "url": "https://www.cnbc.com/2026/08/24/trump-canada-auto-tariffs-trade-war.html"
      },
      {
        "short": "WCAX (AP)",
        "name": "WCAX (AP), « Trump could delay 50% tariffs on Canadian vehicles, US ambassador says » (18 décembre 2026)",
        "url": "https://wcax.com/2026/12/18/trump-could-delay-50-tariffs-canadian-vehicles-us-ambassador-says"
      }
    ]
  },
  {
    "id": "2027-01-01-iran-ormuz-interdiction-israel",
    "date": "2027-01-01",
    "theme": "geo",
    "region": "Moyen-Orient",
    "place": "Détroit d’Ormuz",
    "title": "L’Iran interdit Ormuz aux navires passés par Israël",
    "why": "Pendant 24 mois, Téhéran veut fermer le détroit aux navires qui font escale dans des ports israéliens [1] : un risque de plus pour le fret et l’assurance maritime dans le Golfe.",
    "news": "2026-12-21-iran-penurie-gaz-administrations-fermees-ormuz",
    "sources": [
      {
        "short": "Al Jazeera",
        "name": "Al Jazeera, « Iran's 24-month Hormuz ban on ships visiting Israeli ports: What we know » (11 décembre 2026)",
        "url": "https://www.aljazeera.com/news/2026/12/11/irans-24-month-hormuz-ban-on-ships-visiting-israeli-ports-what-we-know"
      }
    ]
  },
  {
    "id": "2027-01-01-etats-unis-loi-puces-delai-trump",
    "date": "2027-01-01",
    "theme": "mix",
    "region": "Amériques",
    "place": "Washington, États-Unis",
    "title": "Puces d'IA : vers la fin du délai pour signer ou bloquer la loi contre la Chine",
    "why": "Donald Trump a dix jours, dimanches exclus, pour décider : selon les sources, le délai s'arrête le 1er ou le 2 janvier [1][2]. S'il signe, Pékin promet des contre-mesures ; s'il refuse, Nvidia garde une partie de son marché chinois.",
    "news": "2026-12-24-etats-unis-chine-treve-prolongee-10-juillet",
    "sources": [
      {
        "short": "Radar Digital",
        "name": "Radar Digital, « S.6088: Trump has until January 1 to sign or veto » (décembre 2026)",
        "url": "https://www.radardigital.ai/en/articles/s6088-trump-deadline-january-1-pocket-veto/"
      },
      {
        "short": "NBC News",
        "name": "NBC News, « New export controls put global AI chip industry on edge, rattling markets » (décembre 2026)",
        "url": "https://www.nbcnews.com/business/markets/export-controls-nvidia-asml-trump-stocks-rcna615947"
      }
    ]
  },
  {
    "id": "2027-01-03-etats-unis-chambre-president",
    "date": "2027-01-03",
    "theme": "geo",
    "region": "Amériques",
    "place": "Washington, États-Unis",
    "title": "La nouvelle Chambre démocrate élit son président",
    "why": "Après les élections de mi-mandat, Hakeem Jeffries doit succéder à Mike Johnson [1][2] : Donald Trump perd le contrôle du Congrès, qui vote le budget et les droits de douane.",
    "news": "2026-12-21-etats-unis-trump-rapport-fraude-electorale",
    "sources": [
      {
        "short": "OPB/NPR",
        "name": "OPB/NPR, « Democrats win full control of Congress » (4 novembre 2026)",
        "url": "https://www.opb.org/article/2026/11/04/2026-midterms-democrats-win-the-senate/"
      },
      {
        "short": "OPB (NPR)",
        "name": "OPB, « Democrat Hakeem Jeffries is nominated to become House speaker, a historic first » (18 novembre 2026)",
        "url": "https://www.opb.org/article/2026/11/18/democrat-hakeem-jeffries-is-nominated-to-become-house-speaker-a-historic-first/"
      }
    ]
  },
  {
    "id": "2027-01-06-zone-euro-inflation-decembre",
    "date": "2027-01-06",
    "theme": "eco",
    "region": "Europe",
    "place": "Luxembourg (Eurostat)",
    "title": "Zone euro : première estimation de l'inflation de décembre",
    "why": "Eurostat publie le chiffre le 6 janvier ; en novembre, l'inflation était à 3,7 % [1]. Un nouveau recul donnerait un peu d'air à la BCE, qui se réunit les 3 et 4 février [2].",
    "sources": [
      {
        "short": "Eurostat",
        "name": "Eurostat, « Euro area annual inflation down to 3.7% » (1er décembre 2026)",
        "url": "https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/2-01122026-ap"
      },
      {
        "short": "BCE",
        "name": "Banque centrale européenne, calendrier des réunions",
        "url": "https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html"
      }
    ]
  },
  {
    "id": "2027-01-06-france-soldes-hiver",
    "date": "2027-01-06",
    "end": "2027-02-09",
    "theme": "eco",
    "region": "Europe",
    "place": "France",
    "title": "France : début des soldes d'hiver, allongés à cinq semaines",
    "why": "Les soldes vont du 6 janvier au 9 février, une semaine de plus que d'habitude [1]. Pour les boutiques privées de clients par les manifestations d'automne, c'est la dernière chance d'écouler les stocks.",
    "news": "2026-12-24-france-soldes-hiver-cinq-semaines",
    "sources": [
      {
        "short": "Service-public.gouv.fr",
        "name": "Service-public.gouv.fr, dates des soldes d'hiver 2027",
        "url": "https://www.service-public.gouv.fr/particuliers/actualites/A17952?lang=en"
      }
    ]
  },
  {
    "id": "2027-01-08-etats-unis-emploi-decembre",
    "date": "2027-01-08",
    "theme": "fin",
    "region": "Amériques",
    "place": "Washington, États-Unis",
    "title": "États-Unis : l'emploi de décembre",
    "why": "Le rapport tombe à 8 h 30, heure de Washington [1][2]. Après 6 000 emplois perdus en novembre, un nouveau recul compliquerait la hausse de taux que les marchés attendent de la Fed fin janvier.",
    "sources": [
      {
        "short": "Chartwatch",
        "name": "Chartwatch, « CPI Release Dates: Next CPI Dec 10, Jobs Report Jan 8 »",
        "url": "https://chartwatch.tv/cpi-nfp-release-dates"
      },
      {
        "short": "Fresh Calendars",
        "name": "Fresh Calendars, « BLS Jobs Report Schedule 2027: First Release Jan. 8 »",
        "url": "https://freshcalendars.com/news/jobs-report-november-6-2026-time-bls-release-schedule-2027/"
      }
    ]
  },
  {
    "id": "2027-01-09-argentine-remboursement-dette",
    "date": "2027-01-09",
    "theme": "fin",
    "region": "Amériques",
    "place": "Buenos Aires, Argentine",
    "title": "Argentine : 4,4 milliards de dollars à rembourser",
    "why": "Buenos Aires compte sur le FMI et sur un accord avec la Chine pour payer ses créanciers [1][2]. Un accroc relancerait la peur d'un défaut et ferait chuter le peso.",
    "news": "2026-12-22-argentine-9-janvier-4-4-milliards-swap-chinois",
    "sources": [
      {
        "short": "Río Negro",
        "name": "Diario Río Negro, « Swap chino, FMI y reservas » (décembre 2026)",
        "url": "https://www.rionegro.com.ar/economia/swap-chino-fmi-y-reservas-como-se-arma-el-pago-de-deuda-del-9-de-enero-de-2027-4843555/"
      },
      {
        "short": "iProfesional",
        "name": "iProfesional, « Caputo reveló cómo pagará el vencimiento de deuda de enero » (2026)",
        "url": "https://www.iprofesional.com/finanzas/470053-deuda-us4400-millones-como-hara-gobierno-pagar-sin-usar-reservas-central-noviembre-2026"
      }
    ]
  },
  {
    "id": "2027-01-13-etats-unis-inflation-decembre",
    "date": "2027-01-13",
    "theme": "fin",
    "region": "Amériques",
    "place": "Washington, États-Unis",
    "title": "États-Unis : l'inflation de décembre",
    "why": "C'est le dernier grand chiffre avant la réunion de la Fed des 26 et 27 janvier [1][2]. Des prix encore trop rapides renforceraient l'idée d'une nouvelle hausse des taux, donc de crédits plus chers dans le monde entier.",
    "sources": [
      {
        "short": "Tradoshi",
        "name": "Tradoshi, « Fed meeting dates 2026-2027 and the trader's economic calendar »",
        "url": "https://tradoshi.com/en/blog/fed-meeting-dates-economic-calendar"
      },
      {
        "short": "Kagels Trading",
        "name": "Kagels Trading, « US Economic Calendar: Key Dates This Week and Into 2027 »",
        "url": "https://kagels-trading.com/blog/economic-calendar/"
      }
    ]
  },
  {
    "id": "2027-01-14-jpmorgan-resultats",
    "date": "2027-01-14",
    "theme": "fin",
    "region": "Amériques",
    "place": "New York, États-Unis",
    "title": "JPMorgan ouvre la saison des résultats",
    "why": "La première banque américaine publie ses comptes avant l'ouverture [1]. Elle dira si ménages et entreprises remboursent encore bien leurs crédits, avec un taux américain à 10 ans autour de 5 %.",
    "sources": [
      {
        "short": "Wall Street Horizon",
        "name": "Wall Street Horizon, « JPMorgan Chase & Co Earnings Date »",
        "url": "https://www.wallstreethorizon.com/jpmorgan-earnings-calendar"
      },
      {
        "short": "Yahoo Finance",
        "name": "Yahoo Finance, calendrier des résultats du 14 janvier 2027",
        "url": "https://finance.yahoo.com/calendar/earnings?from=2026-12-22&to=2027-01-20&day=2027-01-14"
      }
    ]
  },
  {
    "id": "2027-01-16-nigeria-presidentielle",
    "date": "2027-01-16",
    "theme": "geo",
    "region": "Afrique",
    "place": "Abuja, Nigeria",
    "title": "Nigeria : élection présidentielle et législatives",
    "why": "Le pays le plus peuplé d'Afrique, grand producteur de pétrole, choisit son président et ses députés [1]. Le sortant Bola Tinubu est donné en tête, mais la vie chère est le premier souci des électeurs [2].",
    "sources": [
      {
        "short": "AFP (EWN)",
        "name": "EWN (AFP), « Nigeria sets new date for presidential elections » (27 février 2026)",
        "url": "https://ewn.co.za/2026/02/27/nigeria-sets-new-date-for-presidential-elections"
      },
      {
        "short": "allAfrica",
        "name": "allAfrica, « Africa: All of Africa Today » (22 décembre 2026)",
        "url": "https://allafrica.com/stories/202612220127.html"
      }
    ]
  },
  {
    "id": "2027-01-18-forum-davos",
    "date": "2027-01-18",
    "end": "2027-01-22",
    "theme": "mix",
    "region": "Europe",
    "place": "Davos, Suisse",
    "title": "Forum économique mondial de Davos",
    "why": "Chefs d'État et grands patrons se retrouvent du 18 au 22 janvier [1][2]. C'est souvent là que se dessinent les accords sur les droits de douane, l'énergie et l'IA.",
    "sources": [
      {
        "short": "The Davos Cabinet",
        "name": "The Davos Cabinet, « Davos 2027 Dates: 18 to 22 January 2027 »",
        "url": "https://thedavoscabinet.com/editorial/davos-2027-dates-and-how-the-week-works/"
      },
      {
        "short": "Davos Access",
        "name": "Davos Access, « Davos 2027 Dates: 18 to 22 January »",
        "url": "https://davosaccess.com/davos-2027"
      }
    ]
  },
  {
    "id": "2027-01-22-banque-du-japon",
    "date": "2027-01-22",
    "theme": "fin",
    "region": "Asie",
    "place": "Tokyo, Japon",
    "title": "Japon : première décision de taux de l'année",
    "why": "La Banque du Japon ouvre l'année des grandes banques centrales [1][2]. Après la hausse à 1,5 % de décembre, un nouveau signal ferait bouger le yen, et avec lui les Bourses où des investisseurs placent l'argent emprunté au Japon.",
    "news": "2026-12-21-japon-banque-du-japon-taux-1-5",
    "sources": [
      {
        "short": "Trade Sider",
        "name": "Trade Sider, « Central bank calendar 2027: Fed, ECB, BoE, BoJ meeting dates »",
        "url": "https://www.tradesiderterminal.com/en/central-banks/"
      },
      {
        "short": "Macrosetup",
        "name": "Macrosetup, « Central bank meeting dates 2027: FOMC, ECB, BoE MPC, RBA »",
        "url": "https://www.macrosetup.com/central-bank-meeting-dates-2027"
      }
    ]
  },
  {
    "id": "2027-01-27-fed-decision-taux",
    "date": "2027-01-27",
    "theme": "fin",
    "region": "Amériques",
    "place": "Washington, États-Unis",
    "title": "États-Unis : première décision de la Fed en 2027",
    "why": "Les marchés voient 83 % de chances d'une nouvelle hausse [2], à l'issue de la réunion des 26 et 27 janvier [1]. Le dollar et les crédits du monde entier suivraient.",
    "news": "2026-12-22-wall-street-quatrieme-hausse-taux-5-pour-cent",
    "sources": [
      {
        "short": "YX Insights",
        "name": "YX Insights, « FOMC January 2027 »",
        "url": "https://www.yxinsights.com/p/fomc-january-2027"
      },
      {
        "short": "Daily Letter",
        "name": "The Daily Letter, « 10 Year Treasury Yield Closes at 5.02 Percent » (21 décembre 2026)",
        "url": "https://dailyletter.us/story/10-year-treasury-yield-closes-5-02-percent-chicago-fed-index-falls-minus-0"
      }
    ]
  },
  {
    "id": "2027-01-28-nexans-assemblee-xignux",
    "date": "2027-01-28",
    "theme": "fin",
    "region": "Europe",
    "place": "Paris, France",
    "title": "Nexans : les actionnaires votent l’entrée du mexicain Xignux",
    "why": "L’assemblée générale doit approuver, aux deux tiers des voix, l’augmentation de capital réservée à Xignux, qui finance une partie du rachat de Viakable [1][2].",
    "news": "2026-12-21-nexans-xignux-entre-au-capital",
    "sources": [
      {
        "short": "GlobeNewswire (Nexans)",
        "name": "GlobeNewswire (communiqué Nexans), « Nexans annonce une structure de financement révisée pour l'acquisition de Viakable, Xignux deviendra actionnaire de Nexans » (18 décembre 2026)",
        "url": "https://www.globenewswire.com/news-release/2026/12/18/3424178/0/fr/nexans-annonce-une-structure-de-financement-r%C3%A9vis%C3%A9e-pour-l-acquisition-de-viakable-xignux-deviendra-actionnaire-de-nexans.html"
      },
      {
        "short": "Upside24",
        "name": "Upside24, « Nexans ne demande plus que 1,5Md€ à ses actionnaires pour racheter Viakable » (décembre 2026)",
        "url": "https://www.upside24.com/articles/nexans-reduit-augmentation-capital-xignux-actionnaire"
      }
    ]
  },
  {
    "id": "2027-02-03-fidji-elections-referendum",
    "date": "2027-02-03",
    "theme": "geo",
    "region": "Asie",
    "place": "Suva, Fidji",
    "title": "Fidji : élections et référendum sur la Constitution le même jour",
    "why": "Les électeurs choisissent leur Parlement et disent s'ils remplacent la Constitution de 2013 [1]. Le résultat comptera dans la rivalité entre l'Australie et la Chine dans le Pacifique.",
    "news": "2026-12-24-fidji-elections-referendum-3-fevrier",
    "sources": [
      {
        "short": "Fiji Sun",
        "name": "Fiji Sun, « General Election and referendum set for February 3 » (décembre 2026)",
        "url": "https://fijisun.com.fj/news/nation/general-election-and-referendum-set-for-february-3"
      },
      {
        "short": "RNZ",
        "name": "RNZ, « Fiji finally sets a date for general election, referendum »",
        "url": "https://www.rnz.co.nz/news/pacific/3294952/fiji-finally-sets-a-date-for-general-election-referendum"
      }
    ]
  },
  {
    "id": "2027-02-04-commerzbank-assemblee-unicredit",
    "date": "2027-02-04",
    "theme": "fin",
    "region": "Europe",
    "place": "Francfort, Allemagne",
    "title": "Commerzbank : les actionnaires votent la prise de contrôle par UniCredit",
    "why": "UniCredit veut remplacer neuf des dix représentants des actionnaires au conseil de surveillance [1]. Avec environ la moitié des voix, il a de grandes chances de gagner. Suivrait un plan de 7 000 suppressions de postes [2].",
    "news": "2026-12-24-commerzbank-orlopp-depart-unicredit",
    "sources": [
      {
        "short": "Nau.ch",
        "name": "Nau.ch, « Commerzbank-Vorstände beugen sich dem Druck von Unicredit » (décembre 2026)",
        "url": "https://www.nau.ch/news/wirtschaft/commerzbank-vorstande-beugen-sich-dem-druck-von-unicredit-67218759"
      },
      {
        "short": "Börse Global",
        "name": "Börse Global, « Commerzbank Aktie: UniCredit will kräftig Stellen abbauen » (décembre 2026)",
        "url": "https://www.boerse-global.de/commerzbank-aktie-unicredit-will-kraeftig-stellen-abbauen/846684"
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
