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
    ],
    "news": "2026-12-26-serbie-presidentielle-parti-vucic-boycott"
  },
  {
    "id": "2026-12-27-bhv-fermeture",
    "date": "2026-12-27",
    "theme": "eco",
    "region": "Europe",
    "place": "Paris, France",
    "title": "Paris : dernier jour du BHV Marais",
    "why": "Le grand magasin ferme pour toujours à 19 heures, et environ 650 emplois disparaissent [1][2]. La décision du tribunal sur la liquidation suivra le 11 janvier.",
    "news": "2026-12-25-bhv-marais-fermeture-definitive-27-decembre",
    "sources": [
      {
        "short": "Sud Radio (AFP)",
        "name": "Sud Radio (avec AFP), « BHV Marais ferme définitivement dimanche à 19 heures » (24 décembre 2026)",
        "url": "https://www.sudradio.fr/societe/le-bhv-fermera-definitivement-ses-portes-le-27-decembre-au-soir-annonce-la-direction-2"
      },
      {
        "short": "Franceinfo (Shango Media)",
        "name": "Shango Media (Franceinfo), « Le BHV […] fermera définitivement ses portes le 27 décembre au soir » (24 décembre 2026)",
        "url": "https://www.shango.media/france-info-le-bhv-emblematique-grand-magasin-de-paris-fermera-definitivement-ses-portes-le-27-decembre-au-soir-12178994"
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
    "news": "2026-12-26-espagne-roi-felipe-vi-feijoo-investiture-janvier",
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
    "id": "2026-12-28-bangladesh-hasina-benapole",
    "date": "2026-12-28",
    "theme": "geo",
    "region": "Asie",
    "place": "Benapole, Bangladesh",
    "title": "Bangladesh : Sheikh Hasina dit rentrer par la frontière indienne",
    "why": "Condamnée à mort par contumace, l'ex-Première ministre annonce son retour lundi par le poste de Benapole, après plusieurs reports [1]. Des renforts l'attendent [2]. Une arrestation ou des violences pourraient bloquer un pays qui habille une partie de l'Europe.",
    "news": "2026-12-26-bangladesh-hasina-lundi-benapole-48-heures-blocage",
    "sources": [
      {
        "short": "Dawn (Reuters)",
        "name": "Dawn, « Ex-B'desh PM Sheikh Hasina plans to return on Monday » (26 décembre 2026)",
        "url": "https://dawn.com/news/2053849"
      },
      {
        "short": "Yahoo News",
        "name": "Yahoo News, « Bangladesh fortifies Benapole land port as Awami League names Hasina return date » (décembre 2026)",
        "url": "https://www.yahoo.com/news/politics/articles/bangladesh-fortifies-benapole-land-port-002124911.html"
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
    "id": "2026-12-30-hong-kong-quatre-introductions",
    "date": "2026-12-30",
    "theme": "fin",
    "region": "Asie",
    "place": "Hong Kong",
    "title": "Hong Kong : quatre entreprises de puces et de robots entrent en Bourse",
    "why": "PRM, Youibot, XTX et CVA veulent lever jusqu'à 275 millions de dollars [1]. Leur premier jour dira si les investisseurs croient encore à la technologie chinoise, après un trimestre très faible [2].",
    "news": "2026-12-26-hong-kong-introductions-bourse-2026-robots",
    "sources": [
      {
        "short": "Reuters (NewsBreak)",
        "name": "NewsBreak (Reuters), « Four Chinese tech firms seek up to $275 million in Hong Kong IPOs » (21 décembre 2026)",
        "url": "https://www.newsbreak.com/reuters-555486/5082197469698-four-chinese-tech-firms-seek-up-to-275-million-in-hong-kong-ipos"
      },
      {
        "short": "Asia Daily (Bloomberg)",
        "name": "Asia Daily, « Hong Kong IPOs Raise $52.8 Billion as Quarterly Fundraising Slows Sharply » (décembre 2026)",
        "url": "https://asiadaily.org/news/23482/"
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
    "id": "2026-12-31-ukraine-treve-nouvel-an",
    "date": "2026-12-31",
    "end": "2027-01-02",
    "theme": "geo",
    "region": "Europe",
    "place": "Ukraine et Russie",
    "title": "Ukraine : deuxième trêve, jusqu'au 2 janvier",
    "why": "Un nouvel arrêt des combats de deux jours est prévu sur tout le front, avant un troisième du 6 au 8 janvier [1]. S'il tient, il donne du poids à ceux qui veulent une trêve continue.",
    "news": "2026-12-26-ukraine-treve-finie-missiles-kiev",
    "sources": [
      {
        "short": "Yahoo Actualités",
        "name": "Yahoo Actualités, « En Ukraine, Moscou prêt à deux courtes trêves et un échange important de prisonniers » (décembre 2026)",
        "url": "https://fr.news.yahoo.com/sport/ukraine-moscou-pr%C3%AAt-%C3%A0-deux-204207780.html"
      },
      {
        "short": "Noovo",
        "name": "Noovo Info, « Guerre en Ukraine: Poutine a accepté deux courtes trêves pour les fêtes, selon Trump » (décembre 2026)",
        "url": "https://www.noovo.info/nouvelles/international/article/guerre-en-ukraine-trump-dit-que-poutine-a-accepte-deux-courtes-treves-pour-les-fetes/"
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
    "title": "Puces d'IA : Trump doit signer la loi contre la Chine",
    "why": "Donald Trump a promis le 24 décembre de signer [3]. Le délai s'arrête le 1er ou le 2 janvier selon les sources [1][2]. Pékin promet des contre-mesures, peut-être sur les terres rares.",
    "news": "2026-12-25-trump-signera-loi-puces-chine-terres-rares",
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
      },
      {
        "short": "UPI",
        "name": "UPI, « Trump says he will sign AI chip export control bill into law » (24 décembre 2026)",
        "url": "https://www.upi.com/Top_News/US/2026/12/24/trump-will-sign-export-control-bill/7491798143013"
      }
    ]
  },
  {
    "id": "2027-01-01-onu-pollard-interim",
    "date": "2027-01-01",
    "theme": "geo",
    "region": "Amériques",
    "place": "New York, siège de l'ONU",
    "title": "ONU : Catherine Pollard prend la tête de l'organisation pour deux mois",
    "why": "Faute d'accord sur un successeur d'António Guterres, la Guyanienne assure l'intérim jusqu'au 28 février [1]. Le Conseil de sécurité garde deux mois pour s'entendre, au moment où l'ONU doit gérer Gaza, l'Ukraine et l'Iran.",
    "news": "2026-12-26-onu-pollard-interim-guyana-blocage",
    "sources": [
      {
        "short": "France 24",
        "name": "France 24, « Guyana's Catherine Pollard sworn in as caretaker UN secretary-general » (23 décembre 2026)",
        "url": "https://www.france24.com/en/americas/20261223-un-gives-final-approval-to-catherine-pollard-as-caretaker-secretary-general"
      },
      {
        "short": "AP (Local 10)",
        "name": "Local 10 (AP), « UN approves caretaker secretary-general after failing to pick a leader for the first time since 1961 » (24 décembre 2026)",
        "url": "https://www.local10.com/news/politics/2026/12/24/un-approves-caretaker-secretary-general-after-failing-to-pick-a-leader-for-the-first-time-since-1961/"
      }
    ]
  },
  {
    "id": "2027-01-01-france-tarifs-timbre-gaz",
    "date": "2027-01-01",
    "theme": "eco",
    "region": "Europe",
    "place": "France",
    "title": "France : le timbre vert à 1,67 euro et le gaz en hausse de 3,9 %",
    "why": "La Poste relève ses tarifs de 6,73 % en moyenne [1]. Le prix repère du gaz monte pour la cinquième fois de suite, soit environ 12 euros de plus sur la facture de janvier pour les contrats indexés [2].",
    "news": "2026-12-26-france-1er-janvier-timbre-gaz-smic",
    "sources": [
      {
        "short": "ICI (Radio France)",
        "name": "ICI, Radio France, « La Poste va augmenter le prix des timbres et des colis de 6,73 % en 2027 » (juillet 2026)",
        "url": "https://www.ici.fr/infos/economie-social/la-poste-va-augmenter-le-prix-des-timbres-et-des-colis-de-6-73-en-2027-2670231?at_locale=29"
      },
      {
        "short": "Europe Business News",
        "name": "Europe Business News, « Hausse prix du gaz : +3,9 % au 1er janvier 2027 » (11 décembre 2026)",
        "url": "https://europe-business-news.com/11/12/2026/hausse-prix-gaz-janvier-2027-prix-repere-cre/"
      }
    ]
  },
  {
    "id": "2027-01-01-belgique-douziemes-provisoires",
    "date": "2027-01-01",
    "theme": "mix",
    "region": "Europe",
    "place": "Bruxelles, Belgique",
    "title": "Belgique : l'année commence sans budget ni vrai gouvernement",
    "why": "Le gouvernement est tombé le 12 décembre sur 10 milliards d'euros d'économies [1]. Sans budget, l'État dépense chaque mois un douzième de l'année d'avant [2]. Plus cela dure, plus les prêteurs peuvent demander cher à un pays déjà très endetté.",
    "news": "2026-12-26-belgique-roi-echec-collectif-sans-budget",
    "sources": [
      {
        "short": "Al Jazeera",
        "name": "Al Jazeera, « Belgian government collapses as king accepts prime minister's resignation » (12 décembre 2026)",
        "url": "https://www.aljazeera.com/news/2026/12/12/belgian-prime-minister-to-resubmit-resignation-to-king"
      },
      {
        "short": "Belgium Times",
        "name": "Belgium Times, « Budget 2027 : la coalition belge au bord de la rupture » (décembre 2026)",
        "url": "https://belgium-times.be/2026/12/crise-politique-en-belgique-bart-de-wever-joue-lavenir-du-gouvernement-arizona-sur-le-budget-2027/"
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
    "id": "2027-01-06-allemagne-prix-plafond-carburant",
    "date": "2027-01-06",
    "theme": "eco",
    "region": "Europe",
    "place": "Berlin, Allemagne",
    "title": "Allemagne : premiers prix maximums à la pompe",
    "why": "L'État fixera un plafond pour l'essence et le diesel, à la place de la baisse de taxe qui s'arrête fin décembre [1][2]. Si le prix permis est trop bas, des stations pourraient manquer de carburant.",
    "news": "2026-12-25-allemagne-plafond-prix-carburant-6-janvier",
    "sources": [
      {
        "short": "Rhein-Ruhr aktuell",
        "name": "Rhein-Ruhr aktuell, « Spritpreisbremse beschlossen » (décembre 2026)",
        "url": "https://rheinruhraktuell.de/spritpreisbremse-beschlossen-bundesrat-gibt-gruenes-licht-fuer-hoechstpreise-an-tankstellen-bonpflicht-faellt-ab-2028/"
      },
      {
        "short": "Bundestag",
        "name": "Bundestag, « Spritpreisdeckel ersetzt Tankrabatt » (décembre 2026)",
        "url": "https://www.bundestag.de/presse/hib/kurzmeldungen-1246444"
      }
    ]
  },
  {
    "id": "2027-01-07-cuba-decision-trump",
    "date": "2027-01-07",
    "theme": "geo",
    "region": "Amériques",
    "place": "Washington, États-Unis",
    "title": "Cuba : fin du délai de deux semaines donné par Trump",
    "why": "Le président américain dit qu'il tranchera d'ici là sur une action militaire contre l'île [1][2]. Une attaque provoquerait une crise avec la Chine et sans doute des départs par la mer.",
    "news": "2026-12-25-cuba-trump-decision-deux-semaines-frappes",
    "sources": [
      {
        "short": "Voz",
        "name": "Voz, « 'We don't know': Trump will evaluate a possible military intervention in Cuba » (25 décembre 2026)",
        "url": "https://voz.us/en/politics/261225/1001590/we-don-t-know-trump-will-assess-the-possibility-of-military-intervention-in-cuba-in-the-co.html"
      },
      {
        "short": "Nacionale",
        "name": "Nacionale, « What did Trump say about Cuba on Christmas Eve? » (24 décembre 2026)",
        "url": "https://www.nacionale.com/en/articles/what-did-trump-say-about-cuba-christmas-eve-military-action-decision-couple-of-weeks"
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
    "id": "2027-01-14-nouvelle-zelande-parlement",
    "date": "2027-01-14",
    "theme": "geo",
    "region": "Asie",
    "place": "Wellington, Nouvelle-Zélande",
    "title": "Nouvelle-Zélande : date limite pour ouvrir le nouveau Parlement",
    "why": "Sept semaines après les élections, il manque un siège à Christopher Luxon pour gouverner [1]. Sans accord d'ici là, l'équipe sortante continuerait sans pouvoir lancer de grandes dépenses [2].",
    "news": "2026-12-25-nouvelle-zelande-sans-gouvernement-a-noel",
    "sources": [
      {
        "short": "ABC (Australie)",
        "name": "ABC News (Australie), « New Zealand's incumbent government fails to secure majority from election result » (27 novembre 2026)",
        "url": "https://www.abc.net.au/news/2026-11-27/official-results-of-new-zealand-s-national-election-announced/107434326"
      },
      {
        "short": "News Wire",
        "name": "News Wire, « No coalition deal before Christmas, Luxon says » (décembre 2026)",
        "url": "https://newswire.co.nz/2026/12/no-coalition-deal-before-christmas-luxon-new-zealand-government-talks-resume/"
      }
    ]
  },
  {
    "id": "2027-01-15-imperial-altria-offre-ferme",
    "date": "2027-01-15",
    "theme": "fin",
    "region": "Europe",
    "place": "Londres, Royaume-Uni",
    "title": "Tabac : nouvelle date limite pour racheter Imperial Brands",
    "why": "Altria et Japan Tobacco doivent déposer une offre ferme à 40 livres par action, ou renoncer [1]. Le conseil est prêt à dire oui. Un retrait ferait retomber l'action.",
    "news": "2026-12-25-imperial-brands-conseil-pret-a-dire-oui",
    "sources": [
      {
        "short": "Imperial Brands",
        "name": "Imperial Brands, communiqué sur la prolongation du délai (24 décembre 2026)",
        "url": "https://www.imperialbrandsplc.com/news/key-announcements/2026/imperial-brands-response-to-statement-from-altria--acting-togeth1"
      },
      {
        "short": "Reuters (MarketScreener)",
        "name": "MarketScreener (Reuters), « Imperial provisionally backs 'final' $38.5 billion Altria, Japan Tobacco offer » (24 décembre 2026)",
        "url": "https://www.marketscreener.com/news/imperial-brands-supports-38-bln-takeover-bid-by-altria-japan-tobacco-ce7959dbd98af720"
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
    ],
    "news": "2026-12-25-nigeria-atiku-candidature-cour-appel"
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
    "id": "2027-01-25-ustr-auditions-surcapacites",
    "date": "2027-01-25",
    "theme": "eco",
    "region": "Amériques",
    "place": "Washington, États-Unis",
    "title": "Droits de douane : Washington ouvre ses auditions sur 14 économies",
    "why": "Les entreprises viendront défendre ou attaquer de nouvelles taxes visant notamment l'Union européenne, la Chine et l'Inde [1][2]. Si elles sont adoptées, les exportateurs européens paieront plus cher l'accès au marché américain.",
    "sources": [
      {
        "short": "Federal Register (.gov)",
        "name": "Federal Register, avis sur l'enquête « Section 301 » visant l'Union européenne (3 décembre 2026)",
        "url": "https://www.federalregister.gov/documents/2026/12/03/2026-24543/notice-of-determination-and-request-for-comments-concerning-proposed-action-in-the-section-301"
      },
      {
        "short": "BakerHostetler",
        "name": "BakerHostetler, « USTR Proposes New Section 301 Tariffs on Imports from 14 Economies; Comments Due Jan. 5 » (décembre 2026)",
        "url": "https://www.bakerlaw.com/insights/ustr-proposes-new-section-301-tariffs-on-imports-from-14-economies-comments-due-jan-5/"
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
    "id": "2027-01-27-banque-du-canada-taux",
    "date": "2027-01-27",
    "theme": "eco",
    "region": "Amériques",
    "place": "Ottawa, Canada",
    "title": "Canada : première décision de taux de l'année",
    "why": "La Banque du Canada se prononce le même jour que la Fed [1]. Si les droits de douane de 50 % sur les voitures s'appliquent au 1er janvier, elle devra choisir entre aider l'emploi et freiner les prix.",
    "sources": [
      {
        "short": "Interest Rate Decision",
        "name": "InterestRateDecision.com, « Central Bank Calendar 2027 Printable: Every Rate Decision Date » (décembre 2026)",
        "url": "https://interestratedecision.com/central-bank-calendar-2027/"
      },
      {
        "short": "Tradesider Terminal",
        "name": "Tradesider Terminal, « Central bank calendar 2027: Fed, ECB, BoE, BoJ meeting dates » (décembre 2026)",
        "url": "https://www.tradesiderterminal.com/en/central-banks/"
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
    "id": "2027-01-30-allemagne-election-president",
    "date": "2027-01-30",
    "theme": "geo",
    "region": "Europe",
    "place": "Berlin, Allemagne",
    "title": "Allemagne : élection du nouveau président fédéral",
    "why": "L'Assemblée fédérale choisit le successeur de Frank-Walter Steinmeier, dont le mandat s'achève en mars [1]. Le poste est surtout symbolique, mais le vote montrera la solidité de la coalition de Friedrich Merz.",
    "sources": [
      {
        "short": "Dukagjini",
        "name": "Dukagjini, « Steinmeier urges gratitude and community action in final Christmas address » (décembre 2026)",
        "url": "https://www.dukagjini.com/en/2026/12/steinmeier-urges-gratitude-community-action-final-christmas-address/"
      },
      {
        "short": "Periskopi",
        "name": "Periskopi, « Steinmeier's final Christmas address casts gratitude as an answer to hatred » (décembre 2026)",
        "url": "https://periskopi.com/en/2026/12/steinmeiers-final-christmas-address-casts-gratitude-answer-hatred"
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
    "id": "2027-02-04-bce-taux",
    "date": "2027-02-04",
    "theme": "eco",
    "region": "Europe",
    "place": "Francfort, Allemagne",
    "title": "Zone euro : première décision de taux de la BCE en 2027",
    "why": "Le taux de dépôt de la Banque centrale européenne est à 2,75 % [1]. Une hausse rendrait les crédits plus chers en France, alors que le pays sort à peine d'une année de croissance très faible.",
    "sources": [
      {
        "short": "Tradesider Terminal",
        "name": "Tradesider Terminal, « Central bank calendar 2027: Fed, ECB, BoE, BoJ meeting dates » (décembre 2026)",
        "url": "https://www.tradesiderterminal.com/en/central-banks/"
      },
      {
        "short": "Interest Rate Decision",
        "name": "InterestRateDecision.com, « Central Bank Calendar 2027 Printable: Every Rate Decision Date » (décembre 2026)",
        "url": "https://interestratedecision.com/central-bank-calendar-2027/"
      }
    ]
  }
];
