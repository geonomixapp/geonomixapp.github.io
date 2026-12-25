// Indicateurs économiques par pays, affichés sur le globe de l'onglet « Chiffres ».
// Clés des valeurs : codes ISO 3166 numériques (les mêmes que data/countries.js).
// `d` = période de la donnée. À mettre à jour quand de nouveaux chiffres sortent.
//
// Couleurs : une seule teinte par indicateur, du plus sombre (faible) au plus clair (élevé).
// `bins` = seuils entre les classes de couleur.

window.GEOCO = window.GEOCO || {};
window.GEOCO.indicators = {
  "updated": "2026-12-05",
  "latest": [
    {
      "group": "Économie",
      "value": "3,7 %",
      "label": "Inflation dans la zone euro",
      "date": "novembre 2026 (estimation rapide)",
      "link": "#/chiffres/inflation",
      "source": {
        "short": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-01122026-ap"
      }
    },
    {
      "group": "Économie",
      "value": "90,80 $",
      "label": "Le baril de pétrole Brent",
      "date": "clôture du 24 décembre 2026",
      "link": "#/actu/2026-12-25-oman-petrolier-frappe-marins-indiens-disparus-ormuz",
      "source": {
        "short": "Global Oil Shock",
        "url": "https://globaloilshock.com/en/news/brent-crude-price-tanker-hit-oman-kuwait-drones-24-december-2026/"
      }
    },
    {
      "group": "Économie",
      "value": "3,0 %",
      "label": "Croissance mondiale prévue en 2026",
      "date": "prévision de juillet 2026",
      "link": "#/chiffres/croissance",
      "source": {
        "short": "FMI",
        "url": "https://www.imf.org/en/news/articles/2026/07/08/tr070826-weo-press-briefing-transcript-july-8-2026"
      }
    },
    {
      "group": "Conflits",
      "value": "65",
      "label": "Conflits impliquant des États, un record depuis 1946",
      "date": "année 2025",
      "link": "#/conflits",
      "source": {
        "short": "UCDP",
        "url": "https://www.uu.se/en/press/press-releases/2026/2026-06-09-ucdp-record-number-of-conflicts-between-states"
      }
    },
    {
      "group": "Conflits",
      "value": "5",
      "label": "Situations qui s'aggravent, aucune qui s'améliore",
      "date": "septembre 2026",
      "link": "#/conflits",
      "source": {
        "short": "CrisisWatch",
        "url": "https://www.crisisgroup.org/crisiswatch/september-trends-and-october-alerts-2026"
      }
    },
    {
      "group": "Défense",
      "value": "2 887 Md$",
      "label": "Dépenses militaires mondiales, un record",
      "date": "année 2025",
      "link": "#/conflits",
      "source": {
        "short": "SIPRI",
        "url": "https://www.sipri.org/media/press-release/2026/global-military-spending-rise-continues-european-and-asian-expenditures-surge"
      }
    }
  ],
  "names": {
    "100": "Bulgarie",
    "104": "Birmanie",
    "108": "Burundi",
    "112": "Biélorussie",
    "116": "Cambodge",
    "120": "Cameroun",
    "124": "Canada",
    "132": "Cap-Vert",
    "136": "Îles Caïmans",
    "140": "République Centrafricaine",
    "144": "Sri Lanka",
    "148": "Tchad",
    "152": "Chili",
    "156": "Chine",
    "158": "Taïwan",
    "170": "Colombie",
    "174": "Comores",
    "178": "Congo",
    "180": "RD Congo",
    "188": "Costa Rica",
    "191": "Croatie",
    "192": "Cuba",
    "196": "Chypre",
    "203": "République Tchèque",
    "204": "Bénin",
    "208": "Danemark",
    "212": "Dominique",
    "214": "République Dominicaine",
    "218": "Équateur",
    "222": "El Salvador",
    "226": "Guinée équatoriale",
    "231": "Éthiopie",
    "232": "Érythrée",
    "233": "Estonie",
    "234": "Îles Féroé",
    "242": "Fidji",
    "246": "Finlande",
    "250": "France",
    "262": "Djibouti",
    "266": "Gabon",
    "268": "Géorgie",
    "270": "Gambie",
    "275": "Palestine",
    "276": "Allemagne",
    "288": "Ghana",
    "296": "Kiribati",
    "300": "Grèce",
    "308": "Grenade",
    "320": "Guatemala",
    "324": "Guinée",
    "328": "Guyana",
    "332": "Haïti",
    "340": "Honduras",
    "344": "Hong Kong",
    "348": "Hongrie",
    "352": "Islande",
    "356": "Inde",
    "360": "Indonésie",
    "364": "Iran",
    "368": "Irak",
    "372": "Irlande",
    "376": "Israël",
    "380": "Italie",
    "384": "Côte d'Ivoire",
    "388": "Jamaïque",
    "392": "Japon",
    "398": "Kazakhstan",
    "400": "Jordanie",
    "404": "Kenya",
    "410": "Corée du Sud",
    "414": "Koweït",
    "417": "Kirghizistan",
    "418": "Laos",
    "422": "Liban",
    "426": "Lesotho",
    "428": "Lettonie",
    "430": "Libéria",
    "434": "Libye",
    "438": "Liechtenstein",
    "440": "Lituanie",
    "442": "Luxembourg",
    "446": "Macao",
    "450": "Madagascar",
    "454": "Malawi",
    "458": "Malaisie",
    "462": "Maldives",
    "466": "Mali",
    "470": "Malte",
    "478": "Mauritanie",
    "480": "Maurice",
    "484": "Mexique",
    "496": "Mongolie",
    "498": "Moldavie",
    "499": "Monténégro",
    "504": "Maroc",
    "508": "Mozambique",
    "512": "Oman",
    "516": "Namibie",
    "520": "Nauru",
    "524": "Népal",
    "528": "Pays-Bas",
    "533": "Aruba",
    "540": "Nouvelle-Calédonie",
    "548": "Vanuatu",
    "554": "Nouvelle-Zélande",
    "558": "Nicaragua",
    "562": "Niger",
    "566": "Nigeria",
    "578": "Norvège",
    "583": "Micronésie",
    "584": "Îles Marshall",
    "585": "Palaos",
    "586": "Pakistan",
    "591": "Panama",
    "598": "Papouasie-Nouvelle-Guinée",
    "600": "Paraguay",
    "604": "Pérou",
    "608": "Philippines",
    "616": "Pologne",
    "620": "Portugal",
    "624": "Guinée-Bissau",
    "626": "Timor-Leste",
    "630": "Porto Rico",
    "634": "Qatar",
    "642": "Roumanie",
    "643": "Russie",
    "646": "Rwanda",
    "659": "Saint-Christophe-et-Niévès",
    "662": "Sainte-Lucie",
    "670": "Saint-Vincent-et-les-Grenadines",
    "674": "Saint-Marin",
    "678": "São Tomé-et-Principe",
    "682": "Arabie saoudite",
    "686": "Sénégal",
    "688": "Serbie",
    "690": "Seychelles",
    "694": "Sierra Leone",
    "702": "Singapour",
    "703": "Slovaquie",
    "704": "Vietnam",
    "705": "Slovénie",
    "706": "Somalie",
    "710": "Afrique du Sud",
    "716": "Zimbabwe",
    "724": "Espagne",
    "728": "Soudan du Sud",
    "729": "Soudan",
    "740": "Suriname",
    "748": "Eswatini",
    "752": "Suède",
    "756": "Suisse",
    "760": "Syrie",
    "762": "Tadjikistan",
    "764": "Thaïlande",
    "768": "Togo",
    "776": "Tonga",
    "780": "Trinité-et-Tobago",
    "784": "Émirats arabes unis",
    "788": "Tunisie",
    "792": "Turquie",
    "795": "Turkménistan",
    "798": "Tuvalu",
    "800": "Ouganda",
    "804": "Ukraine",
    "807": "Macédoine du Nord",
    "818": "Égypte",
    "826": "Royaume-Uni",
    "834": "République unie de Tanzanie",
    "840": "États-Unis",
    "854": "Burkina Faso",
    "858": "Uruguay",
    "860": "Ouzbékistan",
    "862": "Venezuela",
    "882": "Samoa",
    "887": "Yémen",
    "894": "Zambie",
    "036": "Australie",
    "076": "Brésil",
    "032": "Argentine",
    "004": "Afghanistan",
    "008": "Albanie",
    "012": "Algérie",
    "020": "Andorre",
    "024": "Angola",
    "028": "Antigua-et-Barbuda",
    "031": "Azerbaïdjan",
    "040": "Autriche",
    "044": "Bahamas",
    "048": "Bahreïn",
    "050": "Bangladesh",
    "051": "Arménie",
    "052": "Barbade",
    "056": "Belgique",
    "060": "Bermudes",
    "064": "Bhoutan",
    "068": "Bolivie",
    "070": "Bosnie-Herzégovine",
    "072": "Botswana",
    "084": "Belize",
    "090": "Îles Salomon",
    "096": "Brunei Darussalam"
  },
  "list": [
    {
      "id": "inflation",
      "label": "Inflation",
      "title": "L'inflation dans le monde",
      "explain": "Hausse des prix sur un an : combien un même panier de courses coûte de plus qu'il y a douze mois.",
      "unit": "%",
      "bins": [
        2,
        4,
        6,
        10
      ],
      "colors": [
        "#4a2c16",
        "#7d4419",
        "#b65d1f",
        "#ec8a3a",
        "#ffc47e"
      ],
      "note": "Dernier chiffre publié pour chaque pays (inflation sur un an), le plus souvent août ou septembre 2026, d'après les instituts nationaux compilés par Trading Economics et, quand elles sont plus récentes, les sources officielles. Les pays de la zone euro mêlent indice national et indice harmonisé d'Eurostat. Quelques chiffres extrêmes (Venezuela, Iran, Soudan, Palestine) sont à prendre avec prudence.",
      "sources": [
        {
          "short": "Trading Economics",
          "name": "Trading Economics, Inflation Rate – listes par continent (Afrique, Asie, Europe, Amérique, Océanie) (consulté le 8 oct. 2026)",
          "url": "https://tradingeconomics.com/country-list/inflation-rate"
        },
        {
          "short": "Eurostat",
          "name": "Eurostat, estimation rapide IPCH septembre 2026, communiqué du 2 oct. 2026 (consulté le 8 oct. 2026)",
          "url": "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-02102026-ap"
        },
        {
          "short": "BCC / ACP",
          "name": "Banque Centrale du Congo / Agence Congolaise de Presse, inflation en glissement annuel (consulté le 8 oct. 2026)",
          "url": "https://acp.cd/anglais/drc-the-national-inflation-stands-at-0-192-in-the-second-week-of-august-2026/"
        },
        {
          "short": "Sudan Tribune",
          "name": "Sudan Tribune, « Sudan annual inflation hits 26.14% in August » (CBS Soudan) (consulté le 8 oct. 2026)",
          "url": "https://sudantribune.com/article/319156"
        },
        {
          "short": "TheGlobalEconomy",
          "name": "TheGlobalEconomy.com, Samoa inflation annuelle (d'après la Banque centrale de Samoa) (consulté le 8 oct. 2026)",
          "url": "https://www.theglobaleconomy.com/Samoa/inflation_annual/"
        },
        {
          "short": "NRBT / Matangi Tonga",
          "name": "National Reserve Bank of Tonga, décision d'août 2026, via Matangi Tonga (consulté le 8 oct. 2026)",
          "url": "https://matangitonga.to/2026/08/29/nrbt-maintains-neutral-stance"
        },
        {
          "short": "Banque mondiale / Tridge",
          "name": "Banque mondiale (rapport Myanmar juin 2026), relayé par Tridge (consulté le 8 oct. 2026)",
          "url": "https://www.tridge.com/news/the-inflation-rate-in-myanmar-is-approaching-uxhbqkec"
        },
        {
          "short": "BPS Indonésie",
          "name": "BPS-Statistics Indonesia, communiqué du 1er oct. 2026 (consulté le 8 oct. 2026)",
          "url": "https://www.bps.go.id/en/pressrelease/2026/10/01/2623/the-year-on-year--y-on-y--headline-inflation-in-september-2026-was-recorded-at-3-28-percent-.html"
        },
        {
          "short": "PSA / Philstar",
          "name": "Philippine Statistics Authority, via Philstar, 6 oct. 2026 (consulté le 8 oct. 2026)",
          "url": "https://www.philstar.com/business/2026/10/06/2561305/philippine-inflation-jumps-72-september-2026"
        },
        {
          "short": "Reuters",
          "name": "Reuters via Investing.com, « Thai September headline CPI rises 2.82% » (consulté le 8 oct. 2026)",
          "url": "https://www.investing.com/news/economy-news/thai-september-headline-cpi-rises-282-on-year-belowforecast-4933363"
        },
        {
          "short": "INEI / Investing",
          "name": "INEI (Lima métropolitaine), via Investing.com (consulté le 8 oct. 2026)",
          "url": "https://www.investing.com/news/world-news/peru-inflation-accelerates-to-455-in-september-on-energy-costs-4927863"
        },
        {
          "short": "PBS / Business Recorder",
          "name": "Pakistan Bureau of Statistics, via Business Recorder (consulté le 8 oct. 2026)",
          "url": "https://www.brecorder.com/news/40442129/pakistan-inflation-clocks-in-at-103-in-september-2026"
        },
        {
          "short": "CBSL",
          "name": "Central Bank of Sri Lanka, inflation IPCC sept. 2026 (consulté le 8 oct. 2026)",
          "url": "https://www.cbsl.gov.lk/en/news/ccpi-inflation-september-2026"
        },
        {
          "short": "BBS / TBS News",
          "name": "Bangladesh Bureau of Statistics, via The Business Standard (consulté le 8 oct. 2026)",
          "url": "https://www.tbsnews.net/economy/september-inflation-rises-slightly-834-1565311"
        },
        {
          "short": "The Astana Times",
          "name": "The Astana Times, « Kazakhstan's Annual Inflation Slows to 9.2% in October » (nov. 2026, Bureau national des statistiques)",
          "url": "https://astanatimes.com/2026/11/kazakhstans-annual-inflation-slows-to-9-2-in-october/"
        },
        {
          "short": "KNBS",
          "name": "Kenya National Bureau of Statistics, CPI septembre 2026 (consulté le 8 oct. 2026)",
          "url": "https://www.knbs.or.ke/reports/consumer-price-indices-and-inflation-rates-september-2026/"
        },
        {
          "short": "UBOS / IndexBox",
          "name": "Uganda Bureau of Statistics, via IndexBox (consulté le 8 oct. 2026)",
          "url": "https://www.indexbox.io/blog/uganda-annual-inflation-rises-to-46-percent-in-september-2026/"
        },
        {
          "short": "INE Uruguay / Infobae",
          "name": "INE Uruguay, via Infobae (EFE), « La inflación interanual en Uruguay sube al 4,87 % en octubre » (6 nov. 2026)",
          "url": "https://www.infobae.com/america/agencias/2026/11/06/la-inflacion-interanual-en-uruguay-sube-al-487-en-octubre/"
        },
        {
          "short": "BCP",
          "name": "Banco Central del Paraguay, « Informe de Inflación - Octubre 2026 » (1,7 % sur un an)",
          "url": "https://www.bcp.gov.py/web/institucional/w/informe-de-inflaci%C3%B3n-octubre-2026"
        },
        {
          "short": "INE Bolivie / Éxito Noticias",
          "name": "INE Bolivie, via Éxito Noticias, « INE: inflación anual de Bolivia baja al 7,08%, pero los precios subieron 2,07% en octubre » (nov. 2026)",
          "url": "https://exitonoticias.com.bo/ine-inflacion-anual-de-bolivia-baja-al-708-pero-los-precios-subieron-207-en-octubre/409785/"
        },
        {
          "short": "KSH / BBJ",
          "name": "Office central de statistique hongrois, via Budapest Business Journal (consulté le 8 oct. 2026)",
          "url": "https://bbj.hu/economy/statistics/figures/hungarys-inflation-at-1-6-in-september-2026/"
        },
        {
          "short": "Estadística Andorra",
          "name": "Département de la statistique d'Andorre, indicateur avancé IPC août 2026 (consulté le 8 oct. 2026)",
          "url": "https://www.altaveu.com/uploads/s1/26/17/01/0/ipc-agost-2026.pdf"
        },
        {
          "short": "Stats SVG",
          "name": "Statistical Office of St Vincent and the Grenadines, CPI juin 2026 (consulté le 8 oct. 2026)",
          "url": "https://stats.gov.vc/wp-content/uploads/2026/07/Consumer-Price-Index-for-June-2026.pdf"
        },
        {
          "short": "Nairametrics",
          "name": "Nairametrics, « Ghana inflation rises for second month, hits 5.2% in September » (7 octobre 2026)",
          "url": "https://nairametrics.com/2026/10/07/ghana-inflation-rises-for-second-month-hits-5-2-in-september/"
        },
        {
          "short": "Daryo",
          "name": "Daryo, « Uzbekistan's annual inflation slows to 6.4% in September » (consulté le 12 oct. 2026)",
          "url": "https://daryo.uz/en/2026/10/06/uzbekistans-annual-inflation-slows-to-6-4-in-september-down-from-8-in-2025/"
        },
        {
          "short": "Euronews",
          "name": "Euronews, « Germany, France, Italy and Spain: where was inflation highest in October? » (30 oct. 2026)",
          "url": "https://www.euronews.com/2026/10/30/germany-france-italy-and-spain-where-was-inflation-highest-in-october"
        },
        {
          "short": "Insee",
          "name": "Insee, Informations rapides n° 295, « En novembre 2026, les prix à la consommation augmenteraient de 2,9 % sur un an », estimation provisoire (27 nov. 2026)",
          "url": "https://www.insee.fr/fr/statistiques/9161375"
        },
        {
          "short": "Istat",
          "name": "Istat, Prezzi al consumo, dati provvisori ottobre 2026 (30 oct. 2026)",
          "url": "https://www.istat.it/comunicato-stampa/prezzi-al-consumo-dati-provvisori-ottobre-2026/"
        },
        {
          "short": "ONS",
          "name": "ONS, Consumer price inflation, UK: September 2026 (21 oct. 2026)",
          "url": "https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/consumerpriceinflation/september2026"
        },
        {
          "short": "CNBC",
          "name": "CNBC, « CPI inflation report September 2026 » (14 oct. 2026, chiffres BLS)",
          "url": "https://www.cnbc.com/2026/10/14/cpi-inflation-report-september-2026.html"
        },
        {
          "short": "CNBC",
          "name": "CNBC, « Japan inflation September » (23 oct. 2026)",
          "url": "https://www.cnbc.com/2026/10/23/japan-inflation-september-highest-in-2026.html"
        },
        {
          "short": "Bureau national des statistiques (Xinhua)",
          "name": "Bureau national des statistiques de Chine, via Xinhua, prix à la consommation d'octobre 2026 : +0,7 % sur un an (9 nov. 2026)",
          "url": "https://english.news.cn/20261109/afda6ffee5f34853820eb2f9e4f8caaa/c.html"
        },
        {
          "short": "INEGI",
          "name": "INEGI (institut national de statistique du Mexique), INPC d'octobre 2026 : inflation annuelle de 3,75 % (9 nov. 2026)",
          "url": "https://x.com/INEGI_INFORMA/status/2119762375616180562"
        },
        {
          "short": "AFP (DH)",
          "name": "AFP via La DH, « Turquie : l'inflation quasi stable à 29,7 % sur un an en octobre » (3 nov. 2026, TurkStat : 29,77 %)",
          "url": "https://www.dhnet.be/dernieres-depeches/2026/11/03/turquie-linflation-quasi-stable-a-297-sur-un-an-en-octobre-6ZKKKFA2FVCWNLY5URE3CJAZXA/"
        },
        {
          "short": "TASS",
          "name": "TASS, « Annual inflation in Russia reached 6.87% in October — statistics » (Rosstat, nov. 2026)",
          "url": "https://tass.com/economy/2224837"
        },
        {
          "short": "Antara (BPS)",
          "name": "Antara, « BPS catat inflasi tahunan melandai jadi 3,01 persen pada November 2026 » (1er déc. 2026, chiffres BPS)",
          "url": "https://www.antaranews.com/berita/5890055/bps-catat-inflasi-tahunan-melandai-jadi-301-persen-pada-november-2026"
        },
        {
          "short": "Korea JoongAng Daily",
          "name": "Korea JoongAng Daily, « South Korea inflation eases to 2.7% in November as farm prices fall » (2 déc. 2026)",
          "url": "https://www.koreajoongangdaily.com/business/inflation-eases-to-27-in-november-as-agricultural-prices-fall/13001169"
        },
        {
          "short": "Trading Economics (PSA)",
          "name": "Trading Economics, « Philippines Inflation Rate Surges to 7.8% » (5 nov. 2026, chiffres de la Philippine Statistics Authority)",
          "url": "https://tradingeconomics.com/philippines/inflation-cpi/news/598358"
        },
        {
          "short": "Trading Economics (CAPMAS)",
          "name": "Trading Economics, « Egypt Inflation Rate at 9-Month Low of 12.7% » (inflation urbaine, chiffres CAPMAS, nov. 2026)",
          "url": "https://tradingeconomics.com/egypt/inflation-cpi/news/598833"
        },
        {
          "short": "BNN Bloomberg (Statistique Canada)",
          "name": "BNN Bloomberg, inflation de septembre 2026 par province : 3,1 % pour le Canada (Statistique Canada, 19 oct. 2026)",
          "url": "https://www.bnnbloomberg.ca/business/economics/2026/10/19/heres-a-list-of-september-inflation-rates-for-canadian-provinces/"
        },
        {
          "short": "Buenos Aires Herald (INDEC)",
          "name": "Buenos Aires Herald, « Inflation rises to 2.2% in October » (INDEC, 12 nov. 2026)",
          "url": "https://buenosairesherald.com/economics/inflation-rises-to-2-2-in-october"
        },
        {
          "short": "The Tribune (MoSPI)",
          "name": "The Tribune, « Retail inflation hits 24-month high of 6.09% in October » (MoSPI, 12 nov. 2026)",
          "url": "https://www.tribuneindia.com/news/6inflation/retail-inflation-hits-24-month-high-of-6-09-in-october-crosses-rbis-upper-tolerance-limit-ahead-of-december-mpc-meet"
        },
        {
          "short": "ABS",
          "name": "Australian Bureau of Statistics, « CPI rose 4.3% in the year to September 2026 » (28 oct. 2026)",
          "url": "https://www.abs.gov.au/media-centre/media-releases/cpi-rose-43-year-september-2026"
        },
        {
          "short": "CBS",
          "name": "Statistics Netherlands (CBS), « Inflation rises to 3.7 percent in October » (nov. 2026)",
          "url": "https://www.cbs.nl/en-gb/news/2026/46/inflation-rises-to-3-7-percent-in-october"
        },
        {
          "short": "SCB",
          "name": "Statistics Sweden (SCB), « Snabb-KPI oktober 2026 » (5 nov. 2026)",
          "url": "https://www.scb.se/hitta-statistik/statistik-efter-amne/priser-och-ekonomiska-tendenser/priser/konsumentprisindex-kpi/pong/statistiknyhet/snabb-kpi-oktober-2026/"
        },
        {
          "short": "GUS (Parkiet)",
          "name": "Parkiet, « Inflacja miała pójść w górę, a spadła. Niespodzianka od GUS » (estimation rapide du GUS pour octobre 2026)",
          "url": "https://www.parkiet.com/gospodarka-krajowa/art43268261-inflacja-miala-pojsc-w-gore-a-spadla-niespodzianka-od-gus"
        },
        {
          "short": "INE (simula.pt)",
          "name": "simula.pt, « Inflação outubro 2026 : estimativa rápida » (INE, 30 oct. 2026)",
          "url": "https://simula.pt/noticias/inflacao-outubro-2026-estimativa-rapida/"
        },
        {
          "short": "Vanguard / NBS",
          "name": "Vanguard, « Nigeria's inflation rate drops to 14.06% in October » (chiffres du Bureau national des statistiques, publiés le 16 nov. 2026)",
          "url": "https://www.vanguardngr.com/2026/11/nigerias-inflation-rate-drops-to-14-06-in-october/"
        },
        {
          "short": "Times of Israel / CBS",
          "name": "Times of Israel, « Consumer price index down 0.1 percent in October » (Bureau central des statistiques, nov. 2026)",
          "url": "https://www.timesofisrael.com/liveblog_entry/consumer-price-index-down-0-1-percent-in-october/"
        },
        {
          "short": "Trading Economics / GUS",
          "name": "Trading Economics, « Poland Inflation » : chiffre définitif d'octobre 2026 confirmé à 3,5 % (13 nov. 2026)",
          "url": "https://tradingeconomics.com/poland/inflation-cpi/news/601059"
        },
        {
          "short": "Trading Economics / SSB",
          "name": "Trading Economics, « Norway Inflation Rate Hits 7-Month High » (oct. 2026, publication de Statistics Norway du 10 nov. 2026)",
          "url": "https://tradingeconomics.com/norway/inflation-cpi/news/599879"
        },
        {
          "short": "ONS",
          "name": "ONS, Consumer price inflation, UK: October 2026 (18 nov. 2026 : 3,6 % sur un an)",
          "url": "https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/consumerpriceinflation/october2026"
        },
        {
          "short": "BNN Bloomberg (Statistique Canada)",
          "name": "BNN Bloomberg (La Presse canadienne), « Higher gas, grocery prices keep inflation elevated at 3.1% » (Statistique Canada, 16 nov. 2026)",
          "url": "https://bnnbloomberg.ca/business/economics/2026/11/16/higher-gas-grocery-prices-keep-inflation-elevated-at-31-despite-relief-elsewhere/"
        },
        {
          "short": "Stats SA",
          "name": "Statistics South Africa, « Consumer inflation rises to 5,2% in October 2026 » (18 nov. 2026)",
          "url": "https://www.statssa.gov.za/?p=20108"
        },
        {
          "short": "Reuters (Investing.com)",
          "name": "Reuters via Investing.com, « Japan Oct core CPI rises 2.2% yr/yr » (20 nov. 2026)",
          "url": "https://www.investing.com/news/economic-indicators/japan-oct-core-cpi-rises-22-yryr-5040343"
        },
        {
          "short": "INS (informat.ro)",
          "name": "informat.ro, « Inflation rose to 6.9% in October 2026, the second consecutive month » (INS, nov. 2026) ; voir aussi Revista Biz, « Rata anuală a inflației a crescut la 6,9% în octombrie »",
          "url": "https://informat.ro/en/economy/inflation-rose-to-69-in-october-2026-the-second-consecutive-month-148031"
        },
        {
          "short": "Eurostat",
          "name": "Eurostat, « Annual inflation up to 4.0% in the euro area », IPCH d'octobre 2026, chiffres définitifs (18 nov. 2026) ; taux par pays repris par IndexBox et ESM Magazine",
          "url": "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-18112026-ap"
        },
        {
          "short": "The Star (DOSM)",
          "name": "The Star, « Malaysia's inflation edges higher to 1.9% in Oct » (19 nov. 2026, chiffres du Département de la statistique, DOSM)",
          "url": "https://www.thestar.com.my/business/business-news/2026/11/19/malaysia039s-inflation-edges-higher-to-19-in-oct"
        },
        {
          "short": "Swissinfo (OFS)",
          "name": "Swissinfo, « Swiss inflation accelerates to highest in almost three years » (3 nov. 2026, chiffres de l'Office fédéral de la statistique)",
          "url": "https://www.swissinfo.ch/eng/swiss-inflation-accelerates-to-highest-in-almost-three-years/92318152"
        },
        {
          "short": "Citizen Digital (KNBS)",
          "name": "Citizen Digital, « Kenya's inflation rises to 7.3% in October as food and fuel prices surge » (30 oct. 2026, chiffres du KNBS) ; voir aussi Trading Economics",
          "url": "https://citizen.digital/article/kenyas-inflation-rises-to-73-in-october-as-food-and-fuel-prices-surge-n393084"
        },
        {
          "short": "The Nation (ministère du Commerce)",
          "name": "The Nation Thailand, « Thai inflation rises to 3.90% in October as fuel costs jump » (nov. 2026, ministère du Commerce) ; voir aussi The Star, 6 nov. 2026",
          "url": "https://www.nationthailand.com/business/economy/40073171"
        },
        {
          "short": "Trading Economics (PBS)",
          "name": "Trading Economics, « Pakistan Inflation Rate Eases for 3rd Month » (9,6 % en octobre 2026, Bureau des statistiques du Pakistan, 2 nov. 2026) ; voir aussi Minute Mirror",
          "url": "https://tradingeconomics.com/pakistan/inflation-cpi/news/597277"
        },
        {
          "short": "OTP Research (KSH)",
          "name": "OTP Bank Research, « Report on inflation » (11 nov. 2026 : 2,0 % en octobre, chiffres du KSH) ; voir aussi Trading Economics, « Hungary Inflation Rate Hits 6-Month High »",
          "url": "https://www.otpbank.hu/globalmarkets/en/news/research/report-on-inflation-20261111"
        },
        {
          "short": "Andina (INEI)",
          "name": "Andina (agence de presse publique), « INEI: inflación en Lima Metropolitana fue de 0.57% en octubre de 2026 » (5,25 % sur un an, nov. 2026)",
          "url": "https://andina.pe/agencia/noticia-inei-inflacion-lima-metropolitana-fue-057-octubre-2026-1098147.aspx"
        },
        {
          "short": "GNA (GSS)",
          "name": "Ghana News Agency, « Ghana's inflation edges up to 5.5 per cent in October » (4 nov. 2026, Ghana Statistical Service)",
          "url": "https://gna.org.gh/2026/11/ghanas-inflation-edges-up-to-5-5-per-cent-in-october/"
        },
        {
          "short": "CBSL",
          "name": "Central Bank of Sri Lanka, « CCPI-based headline inflation accelerated in October 2026 »",
          "url": "https://www.cbsl.gov.lk/en/node/21123"
        },
        {
          "short": "BSS (BBS)",
          "name": "BSS (agence de presse publique du Bangladesh), inflation de 8,27 % en octobre 2026 (Bangladesh Bureau of Statistics) ; voir aussi The Financial Express, « Inflation dips to 8.27pc in October »",
          "url": "https://www.bssnews.net/business/443836"
        },
        {
          "short": "Xinhua",
          "name": "Xinhua, « Hong Kong's CPI up in October » (20 nov. 2026, chiffres du Census and Statistics Department : +2,2 % sur un an)",
          "url": "https://english.news.cn/20261120/8a09b923542c43609a0e3b9d7353d610/c.html"
        },
        {
          "short": "Investing.com",
          "name": "Investing.com, « Singapore October inflation cools to 1.9% as core prices ease further » (nov. 2026, chiffres MAS/MTI)",
          "url": "https://uk.investing.com/news/economic-indicators/singapore-october-inflation-cools-to-19-as-core-prices-ease-further-4998256"
        },
        {
          "short": "Capital Brief",
          "name": "Capital Brief, « CPI rose by 4.9% in 12 months to October » (25 nov. 2026, chiffres de l'Australian Bureau of Statistics) ; aussi Yahoo Finance, « Australia's inflation rate … 4.9% in October »",
          "url": "https://www.capitalbrief.com/briefing/cpi-rose-by-49-in-12-months-to-october-4e5f0191-0a0e-4da5-9665-63055190ea45/"
        },
        {
          "short": "INE",
          "name": "INE (Espagne), « Indicador adelantado del IPC y del IPCA. Noviembre 2026 » (27 nov. 2026 : 4,1 % sur un an)",
          "url": "https://www.ine.es/dyngs/Prensa/adIPC1126.htm"
        },
        {
          "short": "Brussels Times",
          "name": "The Brussels Times, « Belgian inflation falls in November but remains above 5% » (27 nov. 2026, chiffres de Statbel : 5,09 %) ; voir aussi VRT NWS",
          "url": "https://www.brusselstimes.com/belgium/2426047/belgian-inflation-falls-in-november-but-remains-above-5"
        },
        {
          "short": "Destatis",
          "name": "Destatis, « Inflation rate of +2.6% expected in November 2026 » (estimation provisoire, 30 nov. 2026)",
          "url": "https://www.destatis.de/EN/Press/2026/11/PE26_417_611.html"
        },
        {
          "short": "LaPresse (Istat)",
          "name": "LaPresse, « Istat: Inflation stable at 5.5 per cent in November » (30 nov. 2026, estimation provisoire de l’Istat) ; voir aussi IndexBox, « Italy CPI November 2026: Annual Inflation Steady at 5.5% »",
          "url": "https://uk.lapresse.it/economy-en/2026/11/30/istat-inflation-stable-at-5-5-per-cent-in-november-the-so-called-shopping-basket-rises/"
        },
        {
          "short": "AA (TurkStat)",
          "name": "Anadolu Agency, « Türkiye's annual inflation ticks up to 30.08% in November » (3 déc. 2026, chiffres de TurkStat) ; voir aussi Turkish Minute",
          "url": "https://www.aa.com.tr/en/economy/turkiye-s-annual-inflation-ticks-up-to-3008-in-november/4146214"
        },
        {
          "short": "OFS",
          "name": "Office fédéral de la statistique, « Consumer prices fell by 0.3% in November » (2 déc. 2026 : +1,4 % sur un an)",
          "url": "https://www.bfs.admin.ch/en/newnsb/ahdpI2kd9Lw7"
        },
        {
          "short": "Diario Correo (INEI)",
          "name": "Diario Correo, « Inflación anual se disparó y alcanzó 6.27% en noviembre en Lima Metropolitana » (1er déc. 2026, chiffres de l'INEI) ; voir aussi Canal N, « La inflación anual en Lima supera el 6%, según informó el INEI »",
          "url": "https://diariocorreo.pe/economia/inflacion-anual-se-disparo-y-alcanzo-627-en-noviembre-en-lima-metropolitana-noticia/"
        },
        {
          "short": "Philstar (PSA)",
          "name": "The Philippine Star, « Inflation slows to 7.4 percent in November » (5 déc. 2026, chiffres de la Philippine Statistics Authority) ; voir aussi The Manila Times",
          "url": "https://www.philstar.com/headlines/2026/12/05/2574682/inflation-slows-74-percent-november"
        },
        {
          "short": "Bangkok Post",
          "name": "Bangkok Post, « Thailand's headline inflation up 3.13% in November, below forecast » (4 déc. 2026, ministère du Commerce) ; voir aussi Xinhua",
          "url": "https://www.bangkokpost.com/business/general/3366419/thailands-headline-inflation-up-313-in-november-below-forecast"
        }
      ],
      "values": {
        "100": {
          "v": 5.9,
          "d": "oct. 2026 (IPCH)",
          "s": 57
        },
        "104": {
          "v": 24.6,
          "d": "avr. 2026",
          "s": 7
        },
        "108": {
          "v": 8.4,
          "d": "août 2026",
          "s": 1
        },
        "112": {
          "v": 4.5,
          "d": "août 2026",
          "s": 1
        },
        "116": {
          "v": 4.8,
          "d": "août 2026",
          "s": 1
        },
        "120": {
          "v": 3.4,
          "d": "juil. 2026",
          "s": 1
        },
        "124": {
          "v": 3.1,
          "d": "oct. 2026",
          "s": 53
        },
        "132": {
          "v": 0.8,
          "d": "août 2026",
          "s": 1
        },
        "136": {
          "v": 2.8,
          "d": "mars 2026",
          "s": 1
        },
        "140": {
          "v": 5.1,
          "d": "avr. 2026",
          "s": 1
        },
        "144": {
          "v": 8.3,
          "d": "oct. 2026",
          "s": 66
        },
        "148": {
          "v": -2,
          "d": "juil. 2026",
          "s": 1
        },
        "152": {
          "v": 4.1,
          "d": "août 2026",
          "s": 1
        },
        "156": {
          "v": 0.7,
          "d": "octobre 2026",
          "s": 32
        },
        "158": {
          "v": 2,
          "d": "août 2026",
          "s": 1
        },
        "170": {
          "v": 6.2,
          "d": "août 2026",
          "s": 1
        },
        "174": {
          "v": 1.2,
          "d": "juil. 2026",
          "s": 1
        },
        "178": {
          "v": 4.4,
          "d": "août 2026",
          "s": 1
        },
        "180": {
          "v": 3.3,
          "d": "août 2026",
          "s": 3
        },
        "188": {
          "v": -0.2,
          "d": "août 2026",
          "s": 1
        },
        "191": {
          "v": 4.7,
          "d": "sept. 2026",
          "s": 1
        },
        "192": {
          "v": 20.7,
          "d": "juil. 2026",
          "s": 1
        },
        "196": {
          "v": 5.2,
          "d": "sept. 2026",
          "s": 2
        },
        "203": {
          "v": 1.9,
          "d": "août 2026",
          "s": 1
        },
        "204": {
          "v": 0.1,
          "d": "août 2026",
          "s": 1
        },
        "208": {
          "v": 2,
          "d": "août 2026",
          "s": 1
        },
        "212": {
          "v": 0.9,
          "d": "juin 2026",
          "s": 1
        },
        "214": {
          "v": 5.1,
          "d": "août 2026",
          "s": 1
        },
        "218": {
          "v": 1.1,
          "d": "août 2026",
          "s": 1
        },
        "222": {
          "v": 3.2,
          "d": "août 2026",
          "s": 1
        },
        "231": {
          "v": 15.1,
          "d": "août 2026",
          "s": 1
        },
        "233": {
          "v": 3,
          "d": "sept. 2026",
          "s": 2
        },
        "234": {
          "v": 2.5,
          "d": "sept. 2026",
          "s": 1
        },
        "242": {
          "v": 6.8,
          "d": "sept. 2026",
          "s": 1
        },
        "246": {
          "v": 2.6,
          "d": "sept. 2026",
          "s": 2
        },
        "250": {
          "v": 2.9,
          "d": "nov. 2026",
          "s": 27
        },
        "262": {
          "v": 1.9,
          "d": "août 2026",
          "s": 1
        },
        "266": {
          "v": 0.2,
          "d": "juil. 2026",
          "s": 1
        },
        "268": {
          "v": 5.6,
          "d": "sept. 2026",
          "s": 1
        },
        "270": {
          "v": 7.1,
          "d": "juil. 2026",
          "s": 1
        },
        "275": {
          "v": -34.2,
          "d": "août 2026",
          "s": 1
        },
        "276": {
          "v": 2.6,
          "d": "nov. 2026 (estimation provisoire)",
          "s": 73
        },
        "288": {
          "v": 5.5,
          "d": "oct. 2026",
          "s": 65
        },
        "300": {
          "v": 5.1,
          "d": "sept. 2026",
          "s": 2
        },
        "308": {
          "v": 2,
          "d": "juin 2026",
          "s": 1
        },
        "320": {
          "v": 3.4,
          "d": "août 2026",
          "s": 1
        },
        "324": {
          "v": 6.4,
          "d": "juil. 2026",
          "s": 1
        },
        "328": {
          "v": 3.6,
          "d": "août 2026",
          "s": 1
        },
        "332": {
          "v": 17,
          "d": "août 2026",
          "s": 1
        },
        "340": {
          "v": 6.2,
          "d": "août 2026",
          "s": 1
        },
        "344": {
          "v": 2.2,
          "d": "oct. 2026",
          "s": 68
        },
        "348": {
          "v": 2,
          "d": "oct. 2026",
          "s": 63
        },
        "352": {
          "v": 5.9,
          "d": "sept. 2026",
          "s": 1
        },
        "356": {
          "v": 6.09,
          "d": "oct. 2026",
          "s": 42
        },
        "360": {
          "v": 3.0,
          "d": "nov. 2026",
          "s": 36
        },
        "364": {
          "v": 87.9,
          "d": "juil. 2026",
          "s": 1
        },
        "368": {
          "v": 3.3,
          "d": "juil. 2026",
          "s": 1
        },
        "372": {
          "v": 3.8,
          "d": "sept. 2026",
          "s": 2
        },
        "376": {
          "v": 1.1,
          "d": "oct. 2026",
          "s": 49
        },
        "380": {
          "v": 5.5,
          "d": "nov. 2026 (estimation provisoire)",
          "s": 74
        },
        "384": {
          "v": 1.2,
          "d": "août 2026",
          "s": 1
        },
        "388": {
          "v": 7.9,
          "d": "août 2026",
          "s": 1
        },
        "392": {
          "v": 2.2,
          "d": "oct. 2026 (hors produits frais)",
          "s": 55
        },
        "398": {
          "v": 9.2,
          "d": "oct. 2026",
          "s": 15
        },
        "400": {
          "v": 2.7,
          "d": "août 2026",
          "s": 1
        },
        "404": {
          "v": 7.3,
          "d": "oct. 2026",
          "s": 60
        },
        "410": {
          "v": 2.7,
          "d": "nov. 2026",
          "s": 37
        },
        "414": {
          "v": 2.2,
          "d": "juin 2026",
          "s": 1
        },
        "417": {
          "v": 12,
          "d": "août 2026",
          "s": 1
        },
        "418": {
          "v": 7.7,
          "d": "août 2026",
          "s": 1
        },
        "422": {
          "v": 16.7,
          "d": "août 2026",
          "s": 1
        },
        "426": {
          "v": 2.9,
          "d": "juil. 2026",
          "s": 1
        },
        "428": {
          "v": 2.9,
          "d": "sept. 2026",
          "s": 2
        },
        "430": {
          "v": 5,
          "d": "juin 2026",
          "s": 1
        },
        "434": {
          "v": 14.3,
          "d": "août 2026",
          "s": 1
        },
        "438": {
          "v": 0.8,
          "d": "août 2026",
          "s": 1
        },
        "440": {
          "v": 6.1,
          "d": "oct. 2026 (IPCH)",
          "s": 57
        },
        "442": {
          "v": 5.2,
          "d": "sept. 2026",
          "s": 2
        },
        "446": {
          "v": 1.1,
          "d": "juil. 2026",
          "s": 1
        },
        "450": {
          "v": 8.6,
          "d": "mai 2026",
          "s": 1
        },
        "454": {
          "v": 20,
          "d": "août 2026",
          "s": 1
        },
        "458": {
          "v": 1.9,
          "d": "oct. 2026",
          "s": 58
        },
        "462": {
          "v": 2.3,
          "d": "juil. 2026",
          "s": 1
        },
        "466": {
          "v": 3.3,
          "d": "août 2026",
          "s": 1
        },
        "470": {
          "v": 2.4,
          "d": "sept. 2026",
          "s": 2
        },
        "478": {
          "v": 8.9,
          "d": "août 2026",
          "s": 1
        },
        "480": {
          "v": 4.9,
          "d": "août 2026",
          "s": 1
        },
        "484": {
          "v": 3.8,
          "d": "oct. 2026",
          "s": 33
        },
        "496": {
          "v": 12.5,
          "d": "août 2026",
          "s": 1
        },
        "498": {
          "v": 7,
          "d": "août 2026",
          "s": 1
        },
        "499": {
          "v": 4.5,
          "d": "août 2026",
          "s": 1
        },
        "504": {
          "v": -0.3,
          "d": "août 2026",
          "s": 1
        },
        "508": {
          "v": 6.5,
          "d": "août 2026",
          "s": 1
        },
        "512": {
          "v": 3.4,
          "d": "août 2026",
          "s": 1
        },
        "516": {
          "v": 5,
          "d": "août 2026",
          "s": 1
        },
        "524": {
          "v": 6,
          "d": "août 2026",
          "s": 1
        },
        "528": {
          "v": 3.7,
          "d": "oct. 2026",
          "s": 44
        },
        "533": {
          "v": 2.7,
          "d": "août 2026",
          "s": 1
        },
        "540": {
          "v": 0.5,
          "d": "août 2026",
          "s": 1
        },
        "548": {
          "v": 1.2,
          "d": "juin 2026",
          "s": 1
        },
        "554": {
          "v": 4.1,
          "d": "juin 2026",
          "s": 1
        },
        "558": {
          "v": 4,
          "d": "juil. 2026",
          "s": 1
        },
        "562": {
          "v": -0.9,
          "d": "août 2026",
          "s": 1
        },
        "566": {
          "v": 14.06,
          "d": "oct. 2026",
          "s": 48
        },
        "578": {
          "v": 3.6,
          "d": "oct. 2026",
          "s": 51
        },
        "586": {
          "v": 9.6,
          "d": "oct. 2026",
          "s": 62
        },
        "591": {
          "v": 2.2,
          "d": "août 2026",
          "s": 1
        },
        "598": {
          "v": 2.2,
          "d": "juin 2026",
          "s": 1
        },
        "600": {
          "v": 1.7,
          "d": "oct. 2026",
          "s": 19
        },
        "604": {
          "v": 6.27,
          "d": "nov. 2026",
          "s": 77
        },
        "608": {
          "v": 7.4,
          "d": "nov. 2026",
          "s": 78
        },
        "616": {
          "v": 3.5,
          "d": "oct. 2026",
          "s": 50
        },
        "620": {
          "v": 3.8,
          "d": "oct. 2026 (estimation rapide)",
          "s": 47
        },
        "624": {
          "v": -1,
          "d": "juin 2026",
          "s": 1
        },
        "626": {
          "v": 0.5,
          "d": "juil. 2026",
          "s": 1
        },
        "630": {
          "v": 3.8,
          "d": "août 2026",
          "s": 1
        },
        "634": {
          "v": 2.2,
          "d": "juin 2026",
          "s": 1
        },
        "642": {
          "v": 6.9,
          "d": "oct. 2026",
          "s": 56
        },
        "643": {
          "v": 6.9,
          "d": "oct. 2026",
          "s": 35
        },
        "646": {
          "v": 15.9,
          "d": "août 2026",
          "s": 1
        },
        "670": {
          "v": 2,
          "d": "juin 2026",
          "s": 23
        },
        "678": {
          "v": 9.5,
          "d": "juil. 2026",
          "s": 1
        },
        "682": {
          "v": 1.8,
          "d": "août 2026",
          "s": 1
        },
        "686": {
          "v": 1.2,
          "d": "août 2026",
          "s": 1
        },
        "688": {
          "v": 2.2,
          "d": "août 2026",
          "s": 1
        },
        "690": {
          "v": 0.9,
          "d": "août 2026",
          "s": 1
        },
        "694": {
          "v": 15.7,
          "d": "août 2026",
          "s": 1
        },
        "702": {
          "v": 1.9,
          "d": "oct. 2026",
          "s": 69
        },
        "703": {
          "v": 3.1,
          "d": "sept. 2026",
          "s": 2
        },
        "704": {
          "v": 4.9,
          "d": "août 2026",
          "s": 1
        },
        "705": {
          "v": 3.3,
          "d": "sept. 2026",
          "s": 1
        },
        "706": {
          "v": 6.7,
          "d": "juil. 2026",
          "s": 1
        },
        "710": {
          "v": 5.2,
          "d": "oct. 2026",
          "s": 54
        },
        "716": {
          "v": 3.7,
          "d": "sept. 2026",
          "s": 1
        },
        "724": {
          "v": 4.1,
          "d": "nov. 2026 (estimation rapide)",
          "s": 71
        },
        "728": {
          "v": 41.6,
          "d": "juil. 2026",
          "s": 1
        },
        "729": {
          "v": 26.1,
          "d": "août 2026",
          "s": 4
        },
        "740": {
          "v": 8,
          "d": "août 2026",
          "s": 1
        },
        "748": {
          "v": 2.5,
          "d": "juil. 2026",
          "s": 1
        },
        "752": {
          "v": 0.9,
          "d": "oct. 2026 (estimation rapide)",
          "s": 45
        },
        "756": {
          "v": 1.4,
          "d": "nov. 2026",
          "s": 76
        },
        "760": {
          "v": 24.8,
          "d": "juil. 2026",
          "s": 1
        },
        "762": {
          "v": 4.1,
          "d": "août 2026",
          "s": 1
        },
        "764": {
          "v": 3.13,
          "d": "nov. 2026",
          "s": 79
        },
        "768": {
          "v": 0.7,
          "d": "août 2026",
          "s": 1
        },
        "776": {
          "v": 9.3,
          "d": "juil. 2026",
          "s": 6
        },
        "780": {
          "v": 0.3,
          "d": "juin 2026",
          "s": 1
        },
        "788": {
          "v": 5.4,
          "d": "août 2026",
          "s": 1
        },
        "792": {
          "v": 30.1,
          "d": "nov. 2026",
          "s": 75
        },
        "800": {
          "v": 4.6,
          "d": "sept. 2026",
          "s": 17
        },
        "804": {
          "v": 8.1,
          "d": "août 2026",
          "s": 1
        },
        "807": {
          "v": 2.6,
          "d": "août 2026",
          "s": 1
        },
        "818": {
          "v": 12.7,
          "d": "oct. 2026",
          "s": 39
        },
        "826": {
          "v": 3.6,
          "d": "oct. 2026",
          "s": 52
        },
        "834": {
          "v": 4.3,
          "d": "août 2026",
          "s": 1
        },
        "840": {
          "v": 3.7,
          "d": "sept. 2026",
          "s": 30
        },
        "854": {
          "v": 0.1,
          "d": "mai 2026",
          "s": 1
        },
        "858": {
          "v": 4.9,
          "d": "oct. 2026",
          "s": 18
        },
        "860": {
          "v": 6.4,
          "d": "sept. 2026",
          "s": 25
        },
        "862": {
          "v": 534,
          "d": "août 2026",
          "s": 1
        },
        "882": {
          "v": 5.7,
          "d": "juin 2026",
          "s": 5
        },
        "894": {
          "v": 6.1,
          "d": "sept. 2026",
          "s": 1
        },
        "004": {
          "v": 7.5,
          "d": "juil. 2026",
          "s": 1
        },
        "008": {
          "v": 3.2,
          "d": "août 2026",
          "s": 1
        },
        "012": {
          "v": 6.7,
          "d": "juil. 2026",
          "s": 1
        },
        "020": {
          "v": 4.8,
          "d": "août 2026",
          "s": 22
        },
        "024": {
          "v": 8.8,
          "d": "août 2026",
          "s": 1
        },
        "028": {
          "v": 5.5,
          "d": "août 2026",
          "s": 1
        },
        "031": {
          "v": 5.7,
          "d": "août 2026",
          "s": 1
        },
        "032": {
          "v": 33.1,
          "d": "oct. 2026",
          "s": 41
        },
        "036": {
          "v": 4.9,
          "d": "oct. 2026",
          "s": 70
        },
        "040": {
          "v": 3.6,
          "d": "sept. 2026",
          "s": 1
        },
        "044": {
          "v": 4.3,
          "d": "juin 2026",
          "s": 1
        },
        "048": {
          "v": 3,
          "d": "juil. 2026",
          "s": 1
        },
        "050": {
          "v": 8.27,
          "d": "oct. 2026",
          "s": 67
        },
        "051": {
          "v": 4.4,
          "d": "août 2026",
          "s": 1
        },
        "052": {
          "v": 2,
          "d": "mai 2026",
          "s": 1
        },
        "056": {
          "v": 5.1,
          "d": "nov. 2026",
          "s": 72
        },
        "060": {
          "v": 2.4,
          "d": "mars 2026",
          "s": 1
        },
        "064": {
          "v": 6.8,
          "d": "juil. 2026",
          "s": 1
        },
        "068": {
          "v": 7.1,
          "d": "oct. 2026",
          "s": 20
        },
        "070": {
          "v": 4.9,
          "d": "août 2026",
          "s": 1
        },
        "072": {
          "v": 9.3,
          "d": "août 2026",
          "s": 1
        },
        "076": {
          "v": 4.2,
          "d": "août 2026",
          "s": 1
        },
        "084": {
          "v": 4.1,
          "d": "juil. 2026",
          "s": 1
        },
        "090": {
          "v": 4.3,
          "d": "juil. 2026",
          "s": 1
        },
        "096": {
          "v": 0,
          "d": "juil. 2026",
          "s": 1
        }
      }
    },
    {
      "id": "chomage",
      "label": "Chômage",
      "title": "Le chômage dans le monde",
      "explain": "Part des personnes qui cherchent un emploi sans en trouver, parmi celles qui travaillent ou veulent travailler.",
      "unit": "%",
      "bins": [
        3,
        5,
        8,
        12
      ],
      "colors": [
        "#2e2352",
        "#47367f",
        "#644dad",
        "#8f74dc",
        "#c3aeff"
      ],
      "note": "Dernier chiffre publié pour chaque pays (2026, ou 2025 à défaut). Attention : les méthodes diffèrent. Pour une partie de l'Afrique et de l'Asie, ce sont des estimations modélisées de l'Organisation internationale du travail (OIT), souvent très basses car le travail informel n'est pas compté comme du chômage ; certains pays publient le chômage « inscrit » (Autriche, Suisse, Danemark). Les comparaisons sont donc approximatives.",
      "sources": [
        {
          "short": "Trading Economics",
          "name": "Unemployment Rate – listes par pays (Europe, Asie, Afrique, Amérique, monde) et pages pays (consultées le 8 oct. 2026)",
          "url": "https://tradingeconomics.com/country-list/unemployment-rate"
        },
        {
          "short": "Eurostat",
          "name": "Euro area unemployment at 6.4% – Euro indicators, août 2026 (via Destatis « Europe August 2026 ») (consulté le 8 oct. 2026)",
          "url": "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/3-01102026-ap"
        },
        {
          "short": "Insee",
          "name": "Informations Rapides n°192 – Chômage au sens du BIT, T2 2026 (consulté le 8 oct. 2026)",
          "url": "https://www.insee.fr/fr/statistiques/9032359"
        },
        {
          "short": "ONS",
          "name": "UK labour market, mai-juil. 2026 (via House of Commons Library / FXStreet) (consulté le 8 oct. 2026)",
          "url": "https://commonslibrary.parliament.uk/research-briefings/cbp-9366/"
        },
        {
          "short": "ABS",
          "name": "Labour Force, Australia, August 2026 (consulté le 8 oct. 2026)",
          "url": "https://www.abs.gov.au/statistics/labour/employment-and-unemployment/labour-force-australia/latest-release"
        },
        {
          "short": "Stats NZ",
          "name": "Unemployment rate at 5.6 percent in the June 2026 quarter (consulté le 8 oct. 2026)",
          "url": "https://www.stats.govt.nz/news/unemployment-rate-at-5-6-percent-in-the-june-2026-quarter/"
        },
        {
          "short": "IBGE",
          "name": "PNAD Contínua – trimestre juin-août 2026 (via presse) (consulté le 8 oct. 2026)",
          "url": "https://agenciadenoticias.ibge.gov.br/"
        },
        {
          "short": "DANE",
          "name": "Desempleo en Colombia agosto 2026 (via El Universal) (consulté le 8 oct. 2026)",
          "url": "https://www.eluniversal.com.co/colombia/2026/09/30/desempleo-en-colombia-subio-al-94-en-agosto-de-2026-segun-el-dane/"
        },
        {
          "short": "INE Chile",
          "name": "La tasa de desocupación nacional fue 9,6% en el trimestre junio-agosto de 2026 (consulté le 8 oct. 2026)",
          "url": "https://www.ine.gob.cl/sala-de-prensa/prensa/general/noticia/2026/09/30/la-tasa-de-desocupaci%C3%B3n-nacional-fue-9-6-en-el-trimestre-junio---agosto-de-2026"
        },
        {
          "short": "INEI",
          "name": "Desempleo en Lima Metropolitana, juin-août 2026 (via Infobae/EFE) (consulté le 8 oct. 2026)",
          "url": "https://www.infobae.com/america/agencias/2026/09/15/el-desempleo-en-lima-fue-del-48-en-agosto-una-decima-mas-que-en-julio/"
        },
        {
          "short": "INEGI",
          "name": "Unemployment in Mexico Edges Up to 3% in August 2026 (Rio Times) (consulté le 8 oct. 2026)",
          "url": "https://www.riotimesonline.com/mexico-unemployment-rate-august-2026/"
        },
        {
          "short": "Istat",
          "name": "Taux de chômage italien août 2026 (via Eunews) (consulté le 8 oct. 2026)",
          "url": "https://www.eunews.it/en/2026/10/01/almost-350000-more-unemployed-people-in-the-eu-year-on-year/"
        },
        {
          "short": "Statistics Bureau of Japan",
          "name": "Japan's jobless rate ticks up to 2.5 pct in August (Xinhua) (consulté le 8 oct. 2026)",
          "url": "https://english.news.cn/asiapacific/20261002/dd66b1f28afb494995b6efcb416e422e/c.html"
        },
        {
          "short": "MoSPI (PLFS)",
          "name": "Monthly Bulletin of Periodic Labour Force Survey, août 2026 (consulté le 8 oct. 2026)",
          "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2240676"
        },
        {
          "short": "NESDC",
          "name": "Thailand unemployment Q2 2026 (via The Thaiger) (consulté le 8 oct. 2026)",
          "url": "https://thethaiger.com/hot-news/economy/thailand-unemployment-rises-to-400000-as-real-wages-fall"
        },
        {
          "short": "DoS Jordanie",
          "name": "Statistics: unemployment rate falls to 16.1% in Q2 2026 (Petra) (consulté le 8 oct. 2026)",
          "url": "https://petra.gov.jo/index.php/en/news/statistics-unemployment-rate-falls-to-161-in-q2-2026"
        },
        {
          "short": "Centre statistique d'Iran",
          "name": "Taux de chômage printemps 1405 (2026) (via presse secondaire) (consulté le 8 oct. 2026)",
          "url": "https://www.iranintl.com/en/202607145906"
        },
        {
          "short": "INE Paraguay",
          "name": "EPHC T2 2026 (via Agencia IP / ABC Color) (consulté le 8 oct. 2026)",
          "url": "https://www.ip.gov.py/ip/2026/07/31/mas-de-114-000-personas-se-incorporaron-al-mercado-laboral-en-el-segundo-trimestre-de-2026/"
        },
        {
          "short": "BNS Moldavie",
          "name": "Labour force: Employment and unemployment in the II quarter of 2026 (consulté le 8 oct. 2026)",
          "url": "https://statistica.gov.md/en/labour-force-employment-and-unemployment-in-the-ii-quarter-of-9430_62612.html"
        },
        {
          "short": "TheGlobalEconomy",
          "name": "Unemployment rate in Africa / by country, 2025 (Banque mondiale, estimations modélisées OIT) (consulté le 8 oct. 2026)",
          "url": "https://www.theglobaleconomy.com/rankings/unemployment_rate/Africa/"
        },
        {
          "short": "Statista",
          "name": "Unemployment rate by country 2025/2026 (Fiji, EU août 2026) (consulté le 8 oct. 2026)",
          "url": "https://www.statista.com/statistics/1115276/unemployment-in-europe-by-country/"
        },
        {
          "short": "Macrotrends",
          "name": "Tonga Unemployment Rate 1991-2025 (Banque mondiale/OIT) (consulté le 8 oct. 2026)",
          "url": "https://www.macrotrends.net/global-metrics/countries/ton/tonga/unemployment-rate"
        },
        {
          "short": "Kun.uz",
          "name": "Uzbekistan labour market review (Banque centrale d'Ouzbékistan) (consulté le 8 oct. 2026)",
          "url": "https://kun.uz/en/news/2026/07/09/uzbekistan-sees-strong-labor-market-recovery-but-productivity-lags-behind-wages-central-bank-6e034c"
        },
        {
          "short": "Destatis",
          "name": "Europe August 2026: EU unemployment rate at 6.1% (données Eurostat) (consulté le 8 oct. 2026)",
          "url": "https://www.destatis.de/Europa/EN/Topic/Population-Labour-Social-Issues/Labour-market/EULabourMarketCrisis.html"
        },
        {
          "short": "CNBC",
          "name": "CNBC, « U.S. economy added 165,000 jobs in October… unemployment rate slips to 4.1% » (6 nov. 2026)",
          "url": "https://www.cnbc.com/2026/11/06/jobs-report-october-2026.html"
        },
        {
          "short": "AFP (Boursorama)",
          "name": "AFP via Boursorama, « Canada : le taux de chômage augmente à 6,7 % en octobre » (6 nov. 2026)",
          "url": "https://www.boursorama.com/bourse/actualites/canada-le-taux-de-chomage-augmente-a-6-7-en-octobre-95f70af0d8b93fe77873768e03746ead"
        },
        {
          "short": "ITV (ONS)",
          "name": "ITV News, « UK unemployment falls to lowest in a year but vacancies slide further » (20 oct. 2026, chiffres de l'ONS)",
          "url": "https://www.itv.com/news/2026-10-20/uk-unemployment-falls-to-lowest-in-a-year-but-vacancies-slide-further"
        },
        {
          "short": "InfoMoney (IBGE)",
          "name": "InfoMoney, « Com desemprego em 5,1%, renda em alta segura juros enquanto contratação esfria » (27 nov. 2026, PNAD Contínua de l'IBGE, trimestre août-octobre)",
          "url": "https://www.infomoney.com.br/economia/taxa-de-desemprego-outubro-2026-ibge/"
        },
        {
          "short": "Forbes India (MoSPI)",
          "name": "Forbes India, « Unemployment rate falls to 4.9 percent in October as women see sharpest drop » (nov. 2026, PLFS mensuelle du MoSPI publiée le 16 nov. 2026)",
          "url": "https://www.forbesindia.com/business/economy/unemployment-rate-falls-to-4-9-percent-in-october-as-women-see-sharpest-drop-article/3000584"
        },
        {
          "short": "FXStreet",
          "name": "FXStreet, « Japan Unemployment Rate below forecasts (2.5%) in September: Actual (2.4%) » (29 oct. 2026)",
          "url": "https://www.fxstreet.com/news/japan-unemployment-rate-below-forecasts-25-in-september-actual-24-202610292330"
        },
        {
          "short": "Xinhua / BNS",
          "name": "Xinhua, « China's surveyed urban unemployment rate falls to 5.1 pct in October » (16 nov. 2026)",
          "url": "https://english.news.cn/20261116/92d5aecfe5f9488eb6d25917860f592e/c.html"
        },
        {
          "short": "Sharecast (ONS)",
          "name": "Sharecast, « UK unemployment rate unexpectedly dips to 4.6% » (17 nov. 2026, chiffres de l'ONS)",
          "url": "https://www.sharecast.com/news/news-and-announcements--/unemployment-labour-ons-vacancies-uk-wage-growth-inflation--24199298.html"
        },
        {
          "short": "ABS",
          "name": "Australian Bureau of Statistics, « Unemployment rate at 4.7% in September » (15 oct. 2026)",
          "url": "https://www.abs.gov.au/media-centre/media-releases/unemployment-rate-47-september"
        },
        {
          "short": "SAnews (Stats SA)",
          "name": "SAnews (agence gouvernementale sud-africaine), « Unemployment marginally increases in third quarter » (enquête QLFS de Stats SA, 10 nov. 2026 : 33,7 %)",
          "url": "https://www.sanews.gov.za/node/85558"
        },
        {
          "short": "ABC News (ABS)",
          "name": "ABC News, « Unemployment rate surges to 4.9pc in October, taking analysts by surprise » (19 novembre 2026), d’après l’ABS",
          "url": "https://www.abc.net.au/news/2026-11-19/unemployment-rate-jumps-in-october-in-australia/107399076"
        },
        {
          "short": "Istat",
          "name": "Istat, « Occupati e disoccupati, dati provvisori, settembre 2026 » (29 oct. 2026)",
          "url": "https://www.istat.it/comunicato-stampa/occupati-e-disoccupati-dati-provvisori-settembre-2026/"
        },
        {
          "short": "DANE",
          "name": "DANE, Gran encuesta integrada de hogares (GEIH), présentation de septembre 2026 (taux national : 8,0 %)",
          "url": "https://www.dane.gov.co/files/operaciones/GEIH/pres-GEIH-sep2026.pdf"
        },
        {
          "short": "Diario de Yucatán (INEGI)",
          "name": "Diario de Yucatán, « Inegi: en octubre se crearon 738,285 empleos en México y el desempleo aumenta a 3% » (26 nov. 2026, chiffres de l'ENOE de l'INEGI)",
          "url": "https://www.yucatan.com.mx/economia-2/2026/11/26/inegi-en-octubre-se-crearon-738285-empleos-en-mexico-y-el-desempleo-aumenta-a-3.html"
        },
        {
          "short": "INE Chile",
          "name": "INE Chile, « La tasa de desocupación nacional fue 10,0% en el trimestre agosto-octubre de 2026 » (27 nov. 2026)",
          "url": "https://www.ine.gob.cl/sala-de-prensa/prensa/general/noticia/2026/11/27/la-tasa-de-desocupaci%C3%B3n-nacional-fue-10-0-en-el-trimestre-agosto-octubre-de-2026"
        },
        {
          "short": "Fox Business (BLS)",
          "name": "Fox Business, « November jobs report: US economy shed 6,000 jobs last month » (4 déc. 2026, chiffres du BLS : chômage à 4,0 %) ; voir aussi le communiqué du BLS « Employment Situation – November 2026 »",
          "url": "https://www.foxbusiness.com/economy/us-jobs-report-november-2026"
        },
        {
          "short": "The Hub (Statistique Canada)",
          "name": "The Hub, « Jobless rate falls to 6.4% in November as fewer Canadians look for work » (4 déc. 2026, Enquête sur la population active de Statistique Canada)",
          "url": "https://thehub.ca/2026/12/04/jobless-rate-falls-to-6-4-in-november-as-fewer-canadians-look-for-work/"
        },
        {
          "short": "Milano Finanza (Istat)",
          "name": "Milano Finanza, « Istat: il tasso di disoccupazione sale a ottobre al 6,5% » (2 déc. 2026, données provisoires de l'Istat) ; voir aussi ANSA",
          "url": "https://www.milanofinanza.it/news/lavoro-istat-occupazione-in-crescita-a-ottobre-ma-sale-il-tasso-di-disoccupazione-202612021612116028"
        }
      ],
      "values": {
        "100": {
          "v": 5.4,
          "d": "juil. 2026",
          "s": 1
        },
        "104": {
          "v": 3,
          "d": "2025",
          "s": 1
        },
        "108": {
          "v": 0.9,
          "d": "2025",
          "s": 1
        },
        "112": {
          "v": 3.4,
          "d": "2025",
          "s": 1
        },
        "116": {
          "v": 0.3,
          "d": "2025",
          "s": 1
        },
        "120": {
          "v": 3.6,
          "d": "2025",
          "s": 1
        },
        "124": {
          "v": 6.4,
          "d": "nov. 2026",
          "s": 41
        },
        "132": {
          "v": 11.9,
          "d": "2025",
          "s": 1
        },
        "140": {
          "v": 6.3,
          "d": "2025",
          "s": 1
        },
        "144": {
          "v": 3.7,
          "d": "T1 2026",
          "s": 1
        },
        "148": {
          "v": 1.1,
          "d": "2025",
          "s": 1
        },
        "152": {
          "v": 10,
          "d": "août-oct. 2026",
          "s": 39
        },
        "156": {
          "v": 5.1,
          "d": "oct. 2026",
          "s": 31
        },
        "158": {
          "v": 3.3,
          "d": "août 2026",
          "s": 1
        },
        "170": {
          "v": 8,
          "d": "sept. 2026",
          "s": 37
        },
        "174": {
          "v": 3.8,
          "d": "2025",
          "s": 20
        },
        "178": {
          "v": 19.8,
          "d": "2024",
          "s": 1
        },
        "180": {
          "v": 4.4,
          "d": "2025",
          "s": 20
        },
        "188": {
          "v": 7.1,
          "d": "T1 2026",
          "s": 1
        },
        "191": {
          "v": 3.4,
          "d": "août 2026",
          "s": 1
        },
        "192": {
          "v": 1.7,
          "d": "2025",
          "s": 1
        },
        "196": {
          "v": 4.1,
          "d": "août 2026",
          "s": 1
        },
        "203": {
          "v": 3.2,
          "d": "août 2026",
          "s": 21
        },
        "204": {
          "v": 1.6,
          "d": "2025",
          "s": 1
        },
        "208": {
          "v": 2.7,
          "d": "août 2026",
          "s": 1
        },
        "214": {
          "v": 5,
          "d": "T1 2026",
          "s": 1
        },
        "218": {
          "v": 3.1,
          "d": "mai 2026",
          "s": 1
        },
        "222": {
          "v": 4.7,
          "d": "2025",
          "s": 1
        },
        "226": {
          "v": 8.3,
          "d": "2025",
          "s": 1
        },
        "231": {
          "v": 3.3,
          "d": "2025",
          "s": 1
        },
        "232": {
          "v": 6,
          "d": "2025",
          "s": 20
        },
        "233": {
          "v": 6.6,
          "d": "T2 2026",
          "s": 1
        },
        "242": {
          "v": 5.4,
          "d": "2025",
          "s": 21
        },
        "246": {
          "v": 9.9,
          "d": "août 2026",
          "s": 24
        },
        "250": {
          "v": 8.3,
          "d": "T2 2026",
          "s": 3
        },
        "262": {
          "v": 26,
          "d": "2025",
          "s": 1
        },
        "266": {
          "v": 20.2,
          "d": "2025",
          "s": 1
        },
        "268": {
          "v": 13.8,
          "d": "T2 2026",
          "s": 1
        },
        "270": {
          "v": 6.5,
          "d": "2025",
          "s": 20
        },
        "276": {
          "v": 4,
          "d": "août 2026",
          "s": 24
        },
        "288": {
          "v": 3,
          "d": "2025",
          "s": 1
        },
        "300": {
          "v": 7.4,
          "d": "août 2026",
          "s": 1
        },
        "320": {
          "v": 2.2,
          "d": "T1 2026",
          "s": 1
        },
        "324": {
          "v": 5.2,
          "d": "2025",
          "s": 1
        },
        "328": {
          "v": 11.9,
          "d": "2025",
          "s": 1
        },
        "332": {
          "v": 14.9,
          "d": "2025",
          "s": 1
        },
        "340": {
          "v": 4.9,
          "d": "2025",
          "s": 1
        },
        "344": {
          "v": 3.7,
          "d": "T2 2026",
          "s": 1
        },
        "348": {
          "v": 4.8,
          "d": "août 2026",
          "s": 1
        },
        "352": {
          "v": 5.8,
          "d": "août 2026",
          "s": 2
        },
        "356": {
          "v": 4.9,
          "d": "oct. 2026",
          "s": 29
        },
        "360": {
          "v": 4.7,
          "d": "T1 2026",
          "s": 1
        },
        "364": {
          "v": 9.1,
          "d": "T2 2026",
          "s": 17
        },
        "368": {
          "v": 15.5,
          "d": "2025",
          "s": 1
        },
        "372": {
          "v": 5,
          "d": "sept. 2026",
          "s": 1
        },
        "376": {
          "v": 2.9,
          "d": "T2 2026",
          "s": 1
        },
        "380": {
          "v": 6.5,
          "d": "oct. 2026",
          "s": 42
        },
        "384": {
          "v": 2.3,
          "d": "2025",
          "s": 1
        },
        "388": {
          "v": 3.7,
          "d": "T2 2026",
          "s": 1
        },
        "392": {
          "v": 2.4,
          "d": "sept. 2026",
          "s": 30
        },
        "398": {
          "v": 4.5,
          "d": "T2 2026",
          "s": 1
        },
        "400": {
          "v": 16.1,
          "d": "T2 2026",
          "s": 16
        },
        "404": {
          "v": 5.4,
          "d": "2025",
          "s": 1
        },
        "410": {
          "v": 2.7,
          "d": "août 2026",
          "s": 1
        },
        "414": {
          "v": 2.2,
          "d": "2025",
          "s": 1
        },
        "417": {
          "v": 1.3,
          "d": "juil. 2026",
          "s": 1
        },
        "418": {
          "v": 1.2,
          "d": "2025",
          "s": 1
        },
        "426": {
          "v": 16.3,
          "d": "2025",
          "s": 1
        },
        "428": {
          "v": 7,
          "d": "T2 2026",
          "s": 1
        },
        "430": {
          "v": 2.9,
          "d": "2025",
          "s": 1
        },
        "434": {
          "v": 18.8,
          "d": "2025",
          "s": 1
        },
        "440": {
          "v": 8,
          "d": "août 2026",
          "s": 1
        },
        "442": {
          "v": 6.5,
          "d": "août 2026",
          "s": 1
        },
        "446": {
          "v": 1.9,
          "d": "T2 2026",
          "s": 1
        },
        "450": {
          "v": 3,
          "d": "2025",
          "s": 1
        },
        "454": {
          "v": 5.1,
          "d": "2025",
          "s": 1
        },
        "458": {
          "v": 3,
          "d": "juil. 2026",
          "s": 1
        },
        "462": {
          "v": 4.5,
          "d": "2025",
          "s": 1
        },
        "466": {
          "v": 2.8,
          "d": "2025",
          "s": 1
        },
        "470": {
          "v": 3.4,
          "d": "août 2026",
          "s": 24
        },
        "478": {
          "v": 10.3,
          "d": "2025",
          "s": 20
        },
        "480": {
          "v": 5.7,
          "d": "T1 2026",
          "s": 1
        },
        "484": {
          "v": 3,
          "d": "oct. 2026",
          "s": 38
        },
        "496": {
          "v": 5.5,
          "d": "T2 2026",
          "s": 1
        },
        "498": {
          "v": 7.3,
          "d": "T2 2026",
          "s": 19
        },
        "499": {
          "v": 7.6,
          "d": "T2 2026",
          "s": 1
        },
        "504": {
          "v": 9.5,
          "d": "T2 2026",
          "s": 1
        },
        "508": {
          "v": 6.6,
          "d": "2025",
          "s": 20
        },
        "512": {
          "v": 3.3,
          "d": "2025",
          "s": 1
        },
        "516": {
          "v": 19.3,
          "d": "2025",
          "s": 1
        },
        "528": {
          "v": 4,
          "d": "août 2026",
          "s": 1
        },
        "548": {
          "v": 5.1,
          "d": "2025",
          "s": 20
        },
        "554": {
          "v": 5.6,
          "d": "T2 2026",
          "s": 6
        },
        "558": {
          "v": 3.1,
          "d": "juil. 2026",
          "s": 1
        },
        "562": {
          "v": 0.4,
          "d": "2025",
          "s": 1
        },
        "566": {
          "v": 3.1,
          "d": "2025",
          "s": 20
        },
        "578": {
          "v": 4.5,
          "d": "août 2026",
          "s": 1
        },
        "586": {
          "v": 5.4,
          "d": "2025",
          "s": 1
        },
        "591": {
          "v": 10.4,
          "d": "2025",
          "s": 1
        },
        "598": {
          "v": 2.6,
          "d": "2025",
          "s": 1
        },
        "600": {
          "v": 4.1,
          "d": "T2 2026",
          "s": 18
        },
        "604": {
          "v": 4.8,
          "d": "juin-août 2026",
          "s": 10
        },
        "608": {
          "v": 4.9,
          "d": "T2 2026",
          "s": 1
        },
        "616": {
          "v": 3.4,
          "d": "août 2026",
          "s": 24
        },
        "620": {
          "v": 5.7,
          "d": "août 2026",
          "s": 1
        },
        "624": {
          "v": 2.7,
          "d": "2025",
          "s": 1
        },
        "630": {
          "v": 6.8,
          "d": "juil. 2026",
          "s": 1
        },
        "634": {
          "v": 0.1,
          "d": "2025",
          "s": 1
        },
        "642": {
          "v": 6.4,
          "d": "août 2026",
          "s": 1
        },
        "643": {
          "v": 2.2,
          "d": "août 2026",
          "s": 1
        },
        "646": {
          "v": 13.4,
          "d": "mai 2026",
          "s": 1
        },
        "678": {
          "v": 9.1,
          "d": "2025",
          "s": 20
        },
        "682": {
          "v": 3,
          "d": "T2 2026",
          "s": 1
        },
        "686": {
          "v": 19.1,
          "d": "T2 2026",
          "s": 1
        },
        "688": {
          "v": 7.2,
          "d": "T2 2026",
          "s": 1
        },
        "690": {
          "v": 3.3,
          "d": "T1 2026",
          "s": 1
        },
        "694": {
          "v": 3.2,
          "d": "2025",
          "s": 1
        },
        "702": {
          "v": 1.9,
          "d": "T2 2026",
          "s": 1
        },
        "703": {
          "v": 5.2,
          "d": "août 2026",
          "s": 1
        },
        "704": {
          "v": 2.2,
          "d": "T2 2026",
          "s": 1
        },
        "705": {
          "v": 3.4,
          "d": "août 2026",
          "s": 24
        },
        "706": {
          "v": 19,
          "d": "2025",
          "s": 20
        },
        "710": {
          "v": 33.7,
          "d": "T3 2026",
          "s": 34
        },
        "716": {
          "v": 9.3,
          "d": "2025",
          "s": 1
        },
        "724": {
          "v": 10,
          "d": "août 2026",
          "s": 24
        },
        "740": {
          "v": 7.8,
          "d": "2025",
          "s": 1
        },
        "748": {
          "v": 34.2,
          "d": "2025",
          "s": 20
        },
        "752": {
          "v": 8.5,
          "d": "août 2026",
          "s": 1
        },
        "756": {
          "v": 3,
          "d": "sept. 2026",
          "s": 1
        },
        "760": {
          "v": 13.6,
          "d": "2025",
          "s": 1
        },
        "764": {
          "v": 1,
          "d": "T2 2026",
          "s": 15
        },
        "768": {
          "v": 2,
          "d": "2025",
          "s": 1
        },
        "776": {
          "v": 2,
          "d": "2025",
          "s": 22
        },
        "780": {
          "v": 5.4,
          "d": "T1 2026",
          "s": 1
        },
        "784": {
          "v": 2.2,
          "d": "2025",
          "s": 1
        },
        "788": {
          "v": 14.9,
          "d": "T2 2026",
          "s": 1
        },
        "792": {
          "v": 7.8,
          "d": "août 2026",
          "s": 1
        },
        "795": {
          "v": 4.3,
          "d": "2025",
          "s": 1
        },
        "800": {
          "v": 2.7,
          "d": "2025",
          "s": 1
        },
        "807": {
          "v": 11.3,
          "d": "T2 2026",
          "s": 1
        },
        "818": {
          "v": 5.8,
          "d": "T2 2026",
          "s": 1
        },
        "826": {
          "v": 4.6,
          "d": "juil.-sept. 2026",
          "s": 32
        },
        "840": {
          "v": 4,
          "d": "nov. 2026",
          "s": 40
        },
        "854": {
          "v": 3.5,
          "d": "2025",
          "s": 1
        },
        "858": {
          "v": 7,
          "d": "juil. 2026",
          "s": 1
        },
        "860": {
          "v": 4.8,
          "d": "T4 2025",
          "s": 23
        },
        "862": {
          "v": 5.3,
          "d": "2025",
          "s": 1
        },
        "887": {
          "v": 17.3,
          "d": "2025",
          "s": 1
        },
        "894": {
          "v": 12.9,
          "d": "2024",
          "s": 1
        },
        "056": {
          "v": 6,
          "d": "juil. 2026",
          "s": 1
        },
        "040": {
          "v": 7.1,
          "d": "sept. 2026",
          "s": 1
        },
        "070": {
          "v": 12.2,
          "d": "T2 2026",
          "s": 1
        },
        "008": {
          "v": 8.3,
          "d": "T2 2026",
          "s": 1
        },
        "051": {
          "v": 13.7,
          "d": "T1 2026",
          "s": 1
        },
        "031": {
          "v": 5.5,
          "d": "2025",
          "s": 1
        },
        "076": {
          "v": 5.1,
          "d": "août-oct. 2026",
          "s": 28
        },
        "032": {
          "v": 7.9,
          "d": "T2 2026",
          "s": 1
        },
        "068": {
          "v": 2.4,
          "d": "juin 2026",
          "s": 1
        },
        "052": {
          "v": 7.2,
          "d": "T4 2025",
          "s": 1
        },
        "044": {
          "v": 9.2,
          "d": "2025",
          "s": 1
        },
        "084": {
          "v": 2,
          "d": "2025",
          "s": 1
        },
        "064": {
          "v": 3.4,
          "d": "T1 2026",
          "s": 1
        },
        "096": {
          "v": 5.3,
          "d": "2025",
          "s": 1
        },
        "050": {
          "v": 3.8,
          "d": "2025",
          "s": 1
        },
        "004": {
          "v": 13.4,
          "d": "2025",
          "s": 1
        },
        "012": {
          "v": 11.6,
          "d": "2025",
          "s": 1
        },
        "072": {
          "v": 24.5,
          "d": "2025",
          "s": 1
        },
        "024": {
          "v": 21.5,
          "d": "T2 2026",
          "s": 1
        },
        "036": {
          "v": 4.9,
          "d": "oct. 2026",
          "s": 35
        }
      }
    },
    {
      "id": "croissance",
      "label": "Croissance",
      "title": "La croissance dans le monde",
      "explain": "Hausse prévue du PIB en 2026 : de combien la production de richesses du pays devrait augmenter sur l'année.",
      "unit": "%",
      "bins": [
        1,
        2,
        3,
        5
      ],
      "colors": [
        "#123b37",
        "#1a5c54",
        "#22857a",
        "#3db7a1",
        "#8de6ce"
      ],
      "note": "Prévisions de croissance du PIB pour 2026 du Fonds monétaire international (FMI), édition d'avril 2026, et mise à jour de juillet 2026 pour 16 grands pays. Les chiffres par pays viennent de sites qui reprennent les tableaux du FMI ; le FMI publie une nouvelle édition mi-octobre.",
      "sources": [
        {
          "short": "FMI",
          "name": "FMI, Perspectives de l'économie mondiale (WEO), avril 2026 – tableaux statistiques",
          "url": "https://www.imf.org/en/publications/weo/issues/2026/04/14/world-economic-outlook-april-2026"
        },
        {
          "short": "FMI (juil.)",
          "name": "FMI, Mise à jour des Perspectives de l'économie mondiale, juillet 2026 (8 juillet 2026)",
          "url": "https://www.imf.org/-/media/files/publications/weo/2026/update/july/english/text.pdf"
        },
        {
          "short": "FMI via Wikipédia",
          "name": "Wikipedia, List of African countries by GDP growth (données FMI WEO avril 2026, consulté oct. 2026)",
          "url": "https://en.wikipedia.org/wiki/List_of_African_countries_by_GDP_growth"
        },
        {
          "short": "FMI via Wikipédia",
          "name": "Wikipedia, List of European countries by GDP growth (données FMI WEO avril 2026, consulté oct. 2026)",
          "url": "https://en.wikipedia.org/wiki/List_of_European_countries_by_GDP_growth"
        },
        {
          "short": "FMI via Wikipédia",
          "name": "Wikipedia, List of countries by real GDP growth rate (données FMI WEO avril 2026, consulté oct. 2026)",
          "url": "https://en.wikipedia.org/wiki/List_of_countries_by_real_GDP_growth_rate"
        },
        {
          "short": "FMI via StatisticsTimes",
          "name": "StatisticsTimes, Countries by projected GDP growth 2026 (données FMI WEO avril 2026)",
          "url": "https://statisticstimes.com/economy/countries-by-projected-gdp-growth.php"
        },
        {
          "short": "FMI via Worldometer",
          "name": "Worldometer, GDP by country in Asia 2026 (données FMI WEO avril 2026)",
          "url": "https://www.worldometers.info/gdp/gdp-by-country/?region=asia&year=2026&metric=nominal"
        }
      ],
      "values": {
        "100": {
          "v": 2.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "104": {
          "v": 3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "108": {
          "v": 3.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "112": {
          "v": 1.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "116": {
          "v": 4,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 1
        },
        "120": {
          "v": 3.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "124": {
          "v": 1.1,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "132": {
          "v": 4.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "140": {
          "v": 2.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "144": {
          "v": 5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 7
        },
        "148": {
          "v": 5.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "152": {
          "v": 2.4,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "156": {
          "v": 4.6,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "158": {
          "v": 5.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "170": {
          "v": 2.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "174": {
          "v": 4.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "178": {
          "v": 2.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "180": {
          "v": 5.9,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "188": {
          "v": 3.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "191": {
          "v": 2.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "196": {
          "v": 3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "203": {
          "v": 2.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "204": {
          "v": 7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "208": {
          "v": 2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "212": {
          "v": 3.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "214": {
          "v": 3.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "218": {
          "v": 2.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "222": {
          "v": 3.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "226": {
          "v": -2.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "231": {
          "v": 9.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "233": {
          "v": 1.4,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "242": {
          "v": 2.4,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "246": {
          "v": 1.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "250": {
          "v": 0.6,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "262": {
          "v": 6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "266": {
          "v": 2.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "268": {
          "v": 5.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "270": {
          "v": 5.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "276": {
          "v": 0.7,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "288": {
          "v": 4.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "296": {
          "v": 4.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "300": {
          "v": 1.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "308": {
          "v": 3.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "320": {
          "v": 3.9,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "324": {
          "v": 8.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "328": {
          "v": 16.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "332": {
          "v": -1.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "340": {
          "v": 3.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "344": {
          "v": 2.4,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "348": {
          "v": 1.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "352": {
          "v": 1.9,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "356": {
          "v": 6.4,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "360": {
          "v": 5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "364": {
          "v": -6.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "368": {
          "v": -6.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "372": {
          "v": 2.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "376": {
          "v": 3.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "380": {
          "v": 0.5,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "384": {
          "v": 6.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "388": {
          "v": -1.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "392": {
          "v": 0.6,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "398": {
          "v": 4.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "400": {
          "v": 2.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "404": {
          "v": 4.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "410": {
          "v": 1.9,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "414": {
          "v": -0.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "417": {
          "v": 6.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "418": {
          "v": 4,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "426": {
          "v": 1.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "428": {
          "v": 2.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "430": {
          "v": 5.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "434": {
          "v": 6.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "440": {
          "v": 2.9,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "442": {
          "v": 1.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "450": {
          "v": 3.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "454": {
          "v": 2.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "458": {
          "v": 4.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "462": {
          "v": 3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "466": {
          "v": 5.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "470": {
          "v": 3.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "478": {
          "v": 4.4,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "480": {
          "v": 3.4,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "484": {
          "v": 1.2,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "496": {
          "v": 5.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "498": {
          "v": 1.9,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "499": {
          "v": 2.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "504": {
          "v": 4.9,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "508": {
          "v": 0.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "512": {
          "v": 3.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "516": {
          "v": 2.4,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "520": {
          "v": 2.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "524": {
          "v": 3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "528": {
          "v": 1.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "533": {
          "v": 2.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "548": {
          "v": 3.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "554": {
          "v": 2.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "558": {
          "v": 3.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "562": {
          "v": 6.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "566": {
          "v": 4.1,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "578": {
          "v": 1.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "583": {
          "v": 0.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "584": {
          "v": 3.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "585": {
          "v": 3.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "586": {
          "v": 3.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "591": {
          "v": 3.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "598": {
          "v": 3.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "600": {
          "v": 4.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "604": {
          "v": 2.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "608": {
          "v": 4.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "616": {
          "v": 3.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "620": {
          "v": 1.9,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "624": {
          "v": 4.9,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "626": {
          "v": 4.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "630": {
          "v": -0.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "634": {
          "v": -8.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "642": {
          "v": 0.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "643": {
          "v": 1.1,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "646": {
          "v": 7.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "659": {
          "v": 2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "662": {
          "v": 2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "670": {
          "v": 3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "674": {
          "v": 1.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "678": {
          "v": 3.4,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "682": {
          "v": 1.7,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "686": {
          "v": 2.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "688": {
          "v": 2.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "690": {
          "v": 1.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "694": {
          "v": 4.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "702": {
          "v": 3.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "703": {
          "v": 0.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "704": {
          "v": 7.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "705": {
          "v": 2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "706": {
          "v": 2.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "710": {
          "v": 1.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "716": {
          "v": 5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "724": {
          "v": 2.1,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "728": {
          "v": 4.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "729": {
          "v": 0.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "740": {
          "v": 3.9,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "748": {
          "v": 4,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "752": {
          "v": 2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "756": {
          "v": 1.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "762": {
          "v": 6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "764": {
          "v": 1.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "768": {
          "v": 5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "776": {
          "v": 2.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "780": {
          "v": 0.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "784": {
          "v": 3.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "788": {
          "v": 2.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "792": {
          "v": 2.9,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "795": {
          "v": 2.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "798": {
          "v": 2.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "800": {
          "v": 7.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "804": {
          "v": 2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "807": {
          "v": 3.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "818": {
          "v": 4.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "826": {
          "v": 1,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "834": {
          "v": 5.9,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "840": {
          "v": 2.3,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "854": {
          "v": 4.9,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "858": {
          "v": 1.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "860": {
          "v": 6.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "862": {
          "v": 4,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "882": {
          "v": 3.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "887": {
          "v": 0.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "894": {
          "v": 4.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "008": {
          "v": 3.4,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "012": {
          "v": 3.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "020": {
          "v": 2.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "024": {
          "v": 2.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "028": {
          "v": 2.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "031": {
          "v": 2.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "032": {
          "v": 3.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 1
        },
        "036": {
          "v": 2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "040": {
          "v": 0.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "044": {
          "v": 2.1,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "048": {
          "v": -0.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 6
        },
        "050": {
          "v": 4.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "051": {
          "v": 5.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "052": {
          "v": 2.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "056": {
          "v": 0.7,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "064": {
          "v": 7.5,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "068": {
          "v": -3.3,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "070": {
          "v": 2.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 4
        },
        "072": {
          "v": 4.8,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 3
        },
        "076": {
          "v": 2.4,
          "d": "prévision 2026 (FMI, mise à jour de juillet 2026)",
          "s": 2
        },
        "084": {
          "v": 2.2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "090": {
          "v": 2,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        },
        "096": {
          "v": 2.6,
          "d": "prévision 2026 (FMI, avril 2026)",
          "s": 5
        }
      }
    }
  ],
  "focus": [
    {
      "id": "france-emploi",
      "country": "250",
      "eyebrow": "Zoom France · Emploi",
      "title": "La France détruit plus d'emplois qu'elle n'en crée.",
      "statement": "Au premier trimestre 2025, le secteur privé a perdu 27 600 emplois salariés : il y a eu plus de suppressions de postes que de créations [1].",
      "text": [
        "Ce n'est pas un accident isolé. Depuis début 2024, le solde de l'emploi privé a été négatif lors de 7 trimestres sur 10, selon les chiffres de l'Insee [1][2].",
        "Les pertes se concentrent dans l'intérim et la construction, deux secteurs qui réagissent en premier quand l'activité ralentit : les entreprises arrêtent d'abord de prendre des intérimaires avant de toucher à leurs CDI [1].",
        "Le recul reste modeste, autour de 0,1 % par trimestre, mais il dure : c'est le signe d'un marché du travail qui s'essouffle, alors que la croissance française est l'une des plus faibles d'Europe [3]."
      ],
      "chart": {
        "kind": "chart",
        "type": "bar",
        "title": "Le solde de l'emploi privé, trimestre par trimestre",
        "subtitle": "Emplois salariés créés moins emplois détruits dans le privé, en France",
        "xLabel": "Trimestre",
        "unit": "Solde d'emplois",
        "decimals": 0,
        "signed": true,
        "highlight": [
          4
        ],
        "data": [
          [
            "T1 24",
            57500
          ],
          [
            "T2 24",
            -28500
          ],
          [
            "T3 24",
            16800
          ],
          [
            "T4 24",
            -68000
          ],
          [
            "T1 25",
            -27600
          ],
          [
            "T2 25",
            40600
          ],
          [
            "T3 25",
            -24200
          ],
          [
            "T4 25",
            -19500
          ],
          [
            "T1 26",
            -13900
          ],
          [
            "T2 26",
            -19300
          ]
        ],
        "source": "Insee, estimations trimestrielles d'emploi salarié (dernière version publiée de chaque trimestre ; T2 2026 = estimation flash, susceptible d'être révisée)"
      },
      "compare": {
        "title": "À ne pas confondre : les entreprises.",
        "text": "Côté entreprises, c'est l'inverse. Au premier semestre 2025, 322 544 entreprises ont été créées en France [4], contre 34 431 défaillances (17 845 au premier trimestre et 16 586 au deuxième) [5]. Mais une grande partie des créations sont des micro-entreprises, souvent sans salarié, alors que les défaillances touchent de plus en plus de grandes entreprises (+28 % pour celles de plus de 100 salariés début 2025) [5]. On peut donc créer beaucoup d'entreprises et perdre quand même des emplois.",
        "figures": [
          {
            "value": "322 544",
            "label": "créations d'entreprises au 1er semestre 2025",
            "src": 4
          },
          {
            "value": "34 431",
            "label": "défaillances d'entreprises au 1er semestre 2025",
            "src": 5
          }
        ]
      },
      "sources": [
        {
          "short": "Insee",
          "name": "Insee, « Au premier trimestre 2025, l'emploi salarié est quasi stable (-0,1 %) », Informations rapides n° 135",
          "url": "https://www.insee.fr/fr/statistiques/8576114"
        },
        {
          "short": "Journal du Net",
          "name": "Journal du Net, « L'emploi salarié du secteur privé recule de 0,1 % au deuxième trimestre 2026, soit 19 300 emplois perdus selon l'Insee »",
          "url": "https://www.journaldunet.com/business/1553253-l-emploi-salarie-du-secteur-prive-en-france-recule-de-0-1-au-deuxieme-trimestre-2026-soit-19-300-emplois-perdus-selon-l-insee/"
        },
        {
          "short": "Euronews",
          "name": "Euronews, prévisions du FMI pour l'Europe (8 juil. 2026)",
          "url": "https://www.euronews.com/business/2026/07/08/economy-imf-forecasts-modest-growth-for-italy-cuts-estimates-for-france-and-germany"
        },
        {
          "short": "Infogreffe",
          "name": "Infogreffe, « Le coût invisible des faillites : plus de 32 000 entreprises en difficulté au premier semestre 2025 »",
          "url": "https://www.infogreffe.fr/actualites/le-cout-invisible-des-faillites---plus-de-32-000-entreprises-en-difficulte-au-premier-semestre-2025"
        },
        {
          "short": "Altares",
          "name": "Altares, défaillances d'entreprises en France, bilan 2025",
          "url": "https://www.altares.com/fr/statistiques-defaillance-entreprises-france/bilan-2025/"
        }
      ]
    }
  ]
};
