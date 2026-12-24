// Résultats d'entreprises (Geonomix+, demande de l'auteur du 15 nov. 2026 : « les dates à venir, les bilans,
// les objectifs des entreprises, si c'est mieux que les objectifs prévus ou moins bien »).
// Un élément = une publication de résultats, à venir (pas de `act` dans `lines`) ou publiée.
//   id, company, ticker, country (code ISO à 2 lettres), sector, date (AAAA-MM-JJ), time ("open" avant l'ouverture,
//   "close" après la clôture), period (« T3 2026 »…),
//   lines : [{ label, unit, exp (attendu par les analystes), act (publié, absent si à venir), src (n° de source) }],
//   verdict : "mieux" | "conforme" | "moins" | "mitige" (seulement une fois publié),
//   guidance : { dir: "releve" | "maintenu" | "abaisse" | "attendu", text } : les objectifs de l'entreprise,
//   move : { value, text } : la réaction de l'action (toujours sourcée),
//   summary (une phrase), points (ce qu'il faut retenir, ou ce qu'on va regarder si à venir), sources.
// Pour comprendre, pas un conseil pour acheter ou vendre.
window.GEOCO = window.GEOCO || {};
window.GEOCO.resultats = [
 {
  "id": "medtronic-t2-2027",
  "company": "Medtronic",
  "ticker": "MDT",
  "country": "US",
  "sector": "Santé (dispositifs médicaux)",
  "date": "2026-11-24",
  "time": "open",
  "period": "T2 de l'exercice 2027 (août-octobre 2026)",
  "lines": [
   {
    "label": "Chiffre d'affaires",
    "unit": "Md$",
    "exp": 9.576,
    "src": 2,
    "act": 9.364
   },
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$",
    "exp": 1.34,
    "src": 2,
    "act": 1.34
   }
  ],
  "guidance": {
   "dir": "maintenu",
   "text": "Medtronic maintient ses objectifs pour l'exercice 2027 : une croissance organique du chiffre d'affaires de 7,25 à 7,75 % et un bénéfice par action ajusté de 5,94 à 6,00 dollars [7][10]."
  },
  "summary": "Medtronic publie un bénéfice conforme au haut de sa fourchette mais rate, pour la première fois depuis près de deux ans, les attentes de chiffre d'affaires, à cause de la sortie de son activité diabète en cours de trimestre ; l'action recule [7][9][10].",
  "points": [
   "Chiffre d'affaires de 9,364 milliards de dollars, en hausse de 4,5 % en données publiées et de 6,5 % en organique [7][8], contre 9,48 milliards attendus selon Reuters et MarketBeat [10][11] et 9,58 milliards selon Chartmill [2].",
   "Le bénéfice par action ajusté ressort à 1,34 dollar, un cent au-dessus des 1,33 dollar attendus en moyenne par les analystes [10][13] et au haut de la fourchette visée par le groupe (1,32 à 1,34 dollar) [4].",
   "Le trimestre ne compte l'activité diabète que jusqu'au 15 octobre, date de la séparation de MiniMed : selon Robbie Marcus, analyste chez JPMorgan, ce calendrier explique à lui seul le chiffre d'affaires manqué [10]. Les comptes selon les normes américaines incluent un gain de 2 milliards de dollars lié à cette séparation [8].",
   "Le pôle cardiovasculaire, environ 40 % des ventes, progresse à 3,785 milliards de dollars (+10,4 % en organique), au-dessus des 3,76 milliards attendus [8][10] ; l'ablation cardiaque bondit de 58 %, dont 80 % aux États-Unis [8].",
   "Les neurosciences ne progressent que de 3,2 % en organique, à 2,705 milliards de dollars, freinées par la neuromodulation [8]."
  ],
  "sources": [
   {
    "short": "Medtronic",
    "name": "Medtronic, « Medtronic to announce financial results for its second quarter of fiscal year 2027 » (communiqué), 4 nov. 2026",
    "url": "https://news.medtronic.com/2026-11-04-Medtronic-to-announce-financial-results-for-its-second-quarter-of-fiscal-year-2027"
   },
   {
    "short": "Chartmill",
    "name": "Chartmill, « Medtronic (MDT) Earnings & Revenue Estimates »",
    "url": "https://www.chartmill.com/stock/quote/MDT/estimates"
   },
   {
    "short": "Benzinga",
    "name": "Benzinga, « Medtronic (MDT) Earnings »",
    "url": "https://www.benzinga.com/quote/mdt/earnings"
   },
   {
    "short": "Ticker Report",
    "name": "Ticker Report, « Medtronic (NYSE:MDT) Issues Q2 2027 Earnings Guidance », 2026",
    "url": "https://www.tickerreport.com/?p=13571913"
   },
   {
    "short": "The Cerbat Gem",
    "name": "The Cerbat Gem, « Medtronic (NYSE:MDT) Releases FY 2027 Earnings Guidance », 2026",
    "url": "https://www.thecerbatgem.com/?p=10377957"
   },
   {
    "short": "MarketBeat",
    "name": "MarketBeat, « Transcript: Medtronic Q1 Earnings Call Highlights », 1er sept. 2026",
    "url": "https://www.marketbeat.com/instant-alerts/transcript-medtronic-q1-earnings-call-highlights-2026-09-01/"
   },
   {
    "short": "Medtronic",
    "name": "Medtronic, « Medtronic reports second quarter fiscal 2027 results; performance reflects consistent execution across the portfolio » (communiqué), 24 nov. 2026",
    "url": "https://news.medtronic.com/2026-11-24-Medtronic-reports-second-quarter-fiscal-2027-results-performance-reflects-consistent-execution-across-the-portfolio"
   },
   {
    "short": "SEC (Medtronic)",
    "name": "Medtronic, communiqué des résultats du T2 de l'exercice 2027, annexe 99.1 du formulaire 8-K déposé à la SEC, 24 nov. 2026",
    "url": "https://www.sec.gov/Archives/edgar/data/0001613103/000162828026075604/exhibit991-fy27q2earningsr.htm"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Medtronic Q2 FY27 slides: 6.5% organic growth, stock falls 4% », 24 nov. 2026",
    "url": "https://www.investing.com/news/company-news/medtronic-q2-fy27-slides-65-organic-growth-stock-falls-4-93CH-5048369"
   },
   {
    "short": "Reuters (WBOW)",
    "name": "Reuters via WBOW, « Medtronic posts mixed quarterly results, maintains annual forecast », 24 nov. 2026",
    "url": "https://1027wbow.com/2026/11/24/medtronic-posts-mixed-quarterly-results-maintains-annual-forecast/"
   },
   {
    "short": "MarketBeat",
    "name": "MarketBeat, « Medtronic (NYSE:MDT) Releases Quarterly Earnings Results, Beats Estimates By $0.01 EPS », 24 nov. 2026",
    "url": "https://www.marketbeat.com/instant-alerts/earnings-medtronic-nyse-mdt-releases-quarterly-earnings-results-beats-estimates-by-001-eps-2026-11-24/"
   },
   {
    "short": "Global Banking & Finance (Reuters)",
    "name": "Global Banking & Finance Review (Reuters), « Medtronic Posts Mixed Q2 Results, Maintains Annual Forecast », 24 nov. 2026",
    "url": "https://www.globalbankingandfinance.com/medtronic-posts-mixed-quarterly-results-maintains-annual/"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Medtronic earnings beat by $0.01, revenue fell short of estimates », 24 nov. 2026",
    "url": "https://www.investing.com/news/earnings/medtronic-earnings-beat-by-001-revenue-fell-short-of-estimates-5047786"
   }
  ],
  "verdict": "mitige",
  "move": {
   "value": "−4 à −5 %",
   "text": "en séance mardi : plus de 5 % de baisse dans la matinée selon Reuters [10], environ 4 % selon Investing.com [9]"
  }
 },
 {
  "id": "analog-devices-t4-2026",
  "company": "Analog Devices",
  "ticker": "ADI",
  "country": "US",
  "sector": "Puces (semi-conducteurs analogiques)",
  "date": "2026-11-24",
  "time": "open",
  "period": "T4 de l'exercice 2026 (août-octobre 2026)",
  "lines": [
   {
    "label": "Chiffre d'affaires",
    "unit": "Md$",
    "exp": 4.32,
    "act": 4.37,
    "src": 9
   },
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$",
    "exp": 3.89,
    "act": 4.06,
    "src": 6
   }
  ],
  "guidance": {
   "dir": "abaisse",
   "text": "Pour le premier trimestre de l'exercice 2027, Analog Devices vise 4,4 milliards de dollars de chiffre d'affaires, à 150 millions près, et un bénéfice par action ajusté de 3,82 dollars, à 20 cents près, avec une marge opérationnelle ajustée d'environ 50,5 % [7]. Ce bénéfice visé est inférieur à celui du trimestre écoulé (environ −6 %, selon GuruFocus) [8] et aux attentes : sous le consensus de Bloomberg [9], qui était d'environ 3,86 à 3,89 dollars selon les médias [10]."
  },
  "summary": "Analog Devices signe un trimestre record, au-dessus des attentes, mais une prévision de bénéfice décevante pour le trimestre suivant fait plonger l'action [6][8][9].",
  "points": [
   "Chiffre d'affaires record de 4,37 milliards de dollars, en hausse de 42 % sur un an [7], au-dessus des 4,32 milliards attendus [9] et de l'objectif du groupe (4,3 milliards, à 100 millions près) [2][4].",
   "Le bénéfice par action ajusté ressort à 4,06 dollars, contre 3,89 dollars attendus selon Investing.com [6], et 3,86 dollars visés par le groupe [2].",
   "Sur l'exercice 2026, le chiffre d'affaires atteint 15,2 milliards de dollars (+38 %), le flux de trésorerie disponible 5,5 milliards, et 5,4 milliards ont été rendus aux actionnaires en dividendes et rachats d'actions [4] ; le bénéfice par action ajusté annuel est de 13,05 dollars [7].",
   "Selon le patron Vincent Roche, « plus des deux tiers » de la croissance de 2026 viennent de marchés sans lien direct avec l'IA, même si les infrastructures d'IA ont dopé les centres de données et le test [4].",
   "La prévision de 3,82 dollars par action pour le trimestre suivant, inférieure au consensus de Bloomberg [9] et aux quelque 3,86 à 3,89 dollars attendus selon d'autres sources [10], éclipse le record et fait chuter le titre avant l'ouverture [6][8]."
  ],
  "sources": [
   {
    "short": "Analog Devices",
    "name": "Analog Devices, « Analog Devices to Report Fourth Quarter Fiscal Year 2026 Financial Results on Tuesday, November 24, 2026 », 22 oct. 2026",
    "url": "https://www.analog.com/en/newsroom/press-releases/2026/10-22-2026-adi-report-4q-fy2026-financial-results.html"
   },
   {
    "short": "SEC (Analog Devices)",
    "name": "Analog Devices, communiqué du T3 2026, formulaire 8-K (pièce 99.1), SEC",
    "url": "https://www.sec.gov/Archives/edgar/data/0000006281/000000628126000072/adi3q26exhibit991earnings.htm"
   },
   {
    "short": "RTTNews",
    "name": "RTTNews, « Analog Devices Expects Q4 Net Profit To Surge On Robust Demand »",
    "url": "https://www.rttnews.com/3682057/analog-devices-expects-q4-net-profit-to-surge-on-robust-demand.aspx"
   },
   {
    "short": "SEC (Analog Devices)",
    "name": "Analog Devices, communiqué des résultats du T4 et de l'exercice 2026, annexe 99.1 du formulaire 8-K déposé à la SEC, 24 nov. 2026",
    "url": "https://www.sec.gov/Archives/edgar/data/0000006281/000000628126000087/adiq426exhibit991.htm"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Analog Devices Reports Record Fourth Quarter and Fiscal 2026 Financial Results » (communiqué), 24 nov. 2026",
    "url": "https://finance.yahoo.com/markets/stocks/articles/analog-devices-reports-record-fourth-120100362.html"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Earnings call transcript: Analog Devices beats Q4 2026 estimates, shares slide », 24 nov. 2026",
    "url": "https://ca.investing.com/news/stock-market-news/earnings-call-transcript-analog-devices-beats-q4-2026-estimates-shares-slide-93CH-4978795"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « What Analog Devices (ADI) Said on Its Q4 Earnings Call », nov. 2026",
    "url": "https://finance.yahoo.com/markets/stocks/articles/analog-devices-adi-said-q4-171603665.html"
   },
   {
    "short": "GuruFocus",
    "name": "GuruFocus, « Analog Devices Stocks Fall 10.49% as Flat First-Quarter Guide Follows Record 42% Growth », 24 nov. 2026",
    "url": "https://www.gurufocus.com/news/9217261/analog-devices-stocks-fall-1049-as-flat-firstquarter-guide-follows-record-42-growth"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Analog Devices Shares Fall as First-Quarter Earnings Guidance Misses Expectations », 24 nov. 2026",
    "url": "https://finance.yahoo.com/markets/stocks/articles/analog-devices-shares-fall-first-141723564.html"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Analog Devices unveils lower-than-expected first-quarter earnings forecast », 24 nov. 2026",
    "url": "https://www.investing.com/news/stock-market-news/analog-devices-unveils-lowerthanexpected-firstquarter-earnings-forecast-5047864"
   }
  ],
  "verdict": "mieux",
  "move": {
   "value": "−10,5 % avant Bourse",
   "text": "avant l'ouverture mardi : −10,5 %, à 339,01 dollars, à 8 h 45 (heure de New York) selon GuruFocus [8], −17,75 %, à 311,51 dollars, selon Investing.com [6], les replis rapportés allant de plus de 7 % à plus de 12 % selon les dépêches [9][10]"
  }
 },
 {
  "id": "dell-t3-2027",
  "company": "Dell Technologies",
  "ticker": "DELL",
  "country": "US",
  "sector": "Serveurs et ordinateurs",
  "date": "2026-11-24",
  "time": "close",
  "period": "T3 de l'exercice 2027 (août-octobre 2026)",
  "lines": [
   {
    "label": "Chiffre d'affaires",
    "unit": "Md$",
    "exp": 49.22,
    "src": 2,
    "act": 54.9
   },
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$",
    "exp": 6.59,
    "src": 2,
    "act": 9.45
   }
  ],
  "guidance": {
   "dir": "releve",
   "text": "Dell relève nettement ses objectifs pour l'exercice 2027 : environ 202 milliards de dollars de chiffre d'affaires, contre 192 milliards visés jusqu'ici [1][7] et 194,45 milliards attendus par les analystes, et 29,68 dollars de bénéfice par action ajusté, contre 25,50 dollars auparavant [1] et 26,02 dollars attendus [7]. Pour le quatrième trimestre, il vise 8,40 dollars par action ajusté, contre 7,49 dollars attendus [7]."
  },
  "summary": "Dell pulvérise les attentes grâce aux serveurs pour l'intelligence artificielle, avec un chiffre d'affaires doublé sur un an, relève fortement ses objectifs annuels et annonce 25 milliards de dollars de rachats d'actions [6][7][8].",
  "points": [
   "Chiffre d'affaires de 54,9 milliards de dollars, en hausse de 103 % sur un an [7][8], contre 49,22 milliards attendus selon MarketBeat [2] et environ 49,3 milliards selon Benzinga [7].",
   "Le bénéfice par action ajusté ressort à 9,45 dollars, contre environ 6,60 dollars attendus [6][10] ; selon les normes comptables américaines (GAAP), il atteint 8,82 dollars, en hausse de 287 % sur un an [7].",
   "Les commandes de serveurs pour l'IA atteignent 60,2 milliards de dollars sur le trimestre et le carnet de commandes IA un record de 132,3 milliards [8].",
   "Dell autorise 25 milliards de dollars de rachats d'actions [7] ; « nous sommes désormais une entreprise différente », résume la direction, citée par Benzinga [7].",
   "Le titre avait perdu 13,3 % mardi pendant la séance, avant la publication, ce qui explique en partie le rebond après la clôture [9][10]."
  ],
  "sources": [
   {
    "short": "SEC (Dell)",
    "name": "Dell Technologies, communiqué du T2 de l'exercice 2027, formulaire 8-K (pièce 99.1), SEC",
    "url": "https://www.sec.gov/Archives/edgar/data/0001571996/000157199626000039/exhibit991earnings8kq2fy27.htm"
   },
   {
    "short": "MarketBeat",
    "name": "MarketBeat, « Dell Technologies (DELL) Q3 2027 Earnings Date, Time & Estimates »",
    "url": "https://www.marketbeat.com/earnings/reports/2026-11-24-dell-technologies-inc-stock/"
   },
   {
    "short": "Yahoo Finance (Zacks)",
    "name": "Yahoo Finance (Zacks), « DELL Jumps 32% in 3 Months: Can Strong AI Demand Fuel More Gains? », nov. 2026",
    "url": "https://finance.yahoo.com/technology/ai/articles/dell-jumps-32-3-months-134000463.html"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Dell surges 9% after lifting fiscal 2027 forecast on AI server strength », 1er sept. 2026",
    "url": "https://www.cnbc.com/2026/09/01/dell-q2-earnings-report-2027.html"
   },
   {
    "short": "TipRanks",
    "name": "TipRanks, « Dell Technologies (DELL) Earnings Dates »",
    "url": "https://www.tipranks.com/stocks/dell/earnings"
   },
   {
    "short": "CNBC",
    "name": "CNBC, résultats de Dell du T3 de l'exercice 2027, 24 nov. 2026",
    "url": "https://www.cnbc.com/2026/11/24/dell-earnings-report-q3-2027.html"
   },
   {
    "short": "Benzinga",
    "name": "Benzinga, « Dell Delivers Q3 Double Beat, Raises FY27 Outlook: 'We Are Now a Different Company' », 24 nov. 2026",
    "url": "https://www.benzinga.com/markets/earnings/26/11/63609544/dell-delivers-q3-double-beat-raises-fy27-outlook-we-are-now-a-different-company"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Dell Q3 FY27 slides: revenue doubles, AI backlog hits $132B », 24 nov. 2026",
    "url": "https://uk.investing.com/news/stock-market-news/dell-q3-fy27-slides-revenue-doubles-ai-backlog-hits-132b-93CH-5002787"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Why is Dell Technologies stock surging today? », 24 nov. 2026",
    "url": "https://www.investing.com/news/stock-market-news/why-is-dell-technologies-stock-surging-today-93CH-5049300"
   },
   {
    "short": "TipRanks",
    "name": "TipRanks, « Dell Stock Rises After Q3 EPS Blows Past Estimates », 24 nov. 2026",
    "url": "https://www.tipranks.com/news/dell-stock-rises-after-q3-eps-blows-past-estimates"
   },
   {
    "short": "TheStreet",
    "name": "TheStreet, « Dell Technologies Q3 2027 Earnings: Recap of $DELL Earnings Call, Stock Forecast », 24 nov. 2026",
    "url": "https://www.thestreet.com/latest-news/dell-technologies-q3-2027-earnings-call-stock-updates"
   }
  ],
  "verdict": "mieux",
  "move": {
   "value": "+1,5 à +4 %",
   "text": "dans les échanges après la clôture mardi, de +1,5 % (299,71 dollars) à +4,2 % (307,81 dollars) selon les sources [9][10][11], après une chute de 13,3 %, à 290,50 dollars, pendant la séance précédant la publication [9][10][11]"
  }
 },
 {
  "id": "workday-t3-2027",
  "company": "Workday",
  "ticker": "WDAY",
  "country": "US",
  "sector": "Logiciels (ressources humaines)",
  "date": "2026-11-24",
  "time": "close",
  "period": "T3 de l'exercice 2027 (août-octobre 2026)",
  "lines": [
   {
    "label": "Chiffre d'affaires",
    "unit": "Md$",
    "exp": 2.69,
    "act": 2.705,
    "src": 5
   },
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$",
    "exp": 2.74,
    "act": 2.82,
    "src": 5
   }
  ],
  "summary": "Workday bat les attentes et relève son objectif annuel, mais l'action chute d'environ 9 % parce qu'il prévoit un ralentissement de la croissance de ses abonnements à 10 % au trimestre suivant [4][8][10].",
  "points": [
   "Chiffre d'affaires de 2,705 milliards de dollars, en hausse de 11,2 % sur un an, dont 2,532 milliards de revenus d'abonnement (+12,8 %) [4], contre 2,69 milliards attendus selon LSEG [5] ; Chartmill, qui attendait 2,745 milliards, parle de résultats simplement conformes [6].",
   "Bénéfice par action ajusté de 2,82 dollars, contre 2,74 dollars attendus selon LSEG [5] ; selon les normes comptables américaines (GAAP), il est de 0,96 dollar, amputé de 0,21 dollar par des frais de restructuration [4]. La marge opérationnelle ajustée monte à 31,4 %, contre 28,5 % un an plus tôt [4].",
   "L'intelligence artificielle décolle : les revenus récurrents annuels des produits d'IA dépassent 750 millions de dollars, en hausse de plus de 130 % sur un an [7], et l'IA a apporté près de 150 millions de dollars de nouveaux contrats annuels, plus du triple d'il y a un an, selon le patron [8].",
   "Ce qui inquiète : la croissance des abonnements visée au quatrième trimestre, 10 %, est inférieure aux 10,6 % attendus selon une note d'analyste [8], et Morgan Stanley abaisse son objectif de cours à 175 dollars [9]. Le carnet de commandes à 12 mois atteint 9,216 milliards de dollars, en hausse de 12,3 % [4].",
   "Le consensus de départ variait : 2,74 dollars par action et environ 2,69 milliards selon Earnings Whispers [3], 2,80 dollars et 2,745 milliards selon Chartmill [2]."
  ],
  "sources": [
   {
    "short": "Workday",
    "name": "Workday, « Workday to Announce Fiscal 2027 Third Quarter Financial Results on November 24, 2026 », 2 nov. 2026",
    "url": "https://newsroom.workday.com/2026-11-02-Workday-to-Announce-Fiscal-2027-Third-Quarter-Financial-Results-on-November-24,-2026"
   },
   {
    "short": "Chartmill",
    "name": "Chartmill, « Workday (WDAY) Earnings & Revenue Estimates »",
    "url": "https://www.chartmill.com/stock/quote/WDAY/estimates"
   },
   {
    "short": "Finviz (Earnings Whispers)",
    "name": "Finviz (Earnings Whispers), « Workday's promised second-half AI bookings surge faces its first real test », 16 nov. 2026",
    "url": "https://finviz.com/news/423401/workdays-promised-second-half-ai-bookings-surge-faces-its-first-real-test"
   },
   {
    "short": "Workday",
    "name": "Workday, « Workday Announces Fiscal 2027 Third Quarter Financial Results » (communiqué), 24 nov. 2026",
    "url": "https://investor.workday.com/news-and-events/press-releases/news-details/2026/Workday-Announces-Fiscal-2027-Third-Quarter-Financial-Results/default.aspx"
   },
   {
    "short": "ScanX (LSEG)",
    "name": "ScanX, « Workday Q3 Results: EPS est $2.74, revenue $2.69B; analysts cut targets », nov. 2026",
    "url": "https://scanx.trade/stock-market-news/companies/workday-q3-results-eps-est-2-74-revenue-2-69b-analysts-cut-targets/57070029"
   },
   {
    "short": "Chartmill",
    "name": "Chartmill, « Workday (NASDAQ:WDAY) Posts In-Line Results but Shares Slide 7.1% After Hours », 24 nov. 2026",
    "url": "https://www.chartmill.com/news/WDAY/Chartmill-59147-Workday-NASDAQWDAY-Posts-In-Line-Results-but-Shares-Slide-71-After-Hours"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Workday Q3 FY27 slides: AI ARR surges 130% but stock falls on outlook », 24 nov. 2026",
    "url": "https://www.investing.com/news/company-news/workday-q3-fy27-slides-ai-arr-surges-130-but-stock-falls-on-outlook-93CH-5049301"
   },
   {
    "short": "The Company Chronicle",
    "name": "The Company Chronicle, « Workday raises its year, but guides next quarter's subscription growth down to 10% », 24 nov. 2026",
    "url": "https://thecompanychronicle.com/story/workday-q3-fy27-guide-10-percent-ai-acv-150-million-shares-fall-november-24-2026"
   },
   {
    "short": "Longbridge (Morgan Stanley)",
    "name": "Longbridge, « Morgan Stanley: Workday's Q3 Results Shine, but AI Struggles to Drive Overall Growth; Price Target Lowered to $175 », nov. 2026",
    "url": "https://longbridge.com/en/news/306855527"
   },
   {
    "short": "Wisevoter",
    "name": "Wisevoter, « Workday Shares Fall 9% After Earnings Guidance », 25 nov. 2026",
    "url": "https://wisevoter.com/world/us/2026/11/25/workday-shares-fall-after-subscription-guidance"
   },
   {
    "short": "TradingView (Seeking Alpha)",
    "name": "TradingView (Seeking Alpha), « Workday increases full-year subscription revenue well above estimates », 24 nov. 2026",
    "url": "https://www.tradingview.com/news/seekingalpha:f56cc6898094b:0-workday-increases-full-year-subscription-revenue-well-above-estimates/"
   }
  ],
  "verdict": "mieux",
  "guidance": {
   "dir": "releve",
   "text": "Workday relève son objectif de revenus d'abonnement pour l'exercice 2027 à 9,958 milliards de dollars, soit 13 % de croissance, et sa marge opérationnelle ajustée visée à 31,5 % [4], contre 9,94 à 9,95 milliards auparavant [8][11]. Mais pour le quatrième trimestre (novembre-janvier), il ne vise qu'environ 2,6 milliards de dollars de revenus d'abonnement, en hausse de 10 %, contre 12,8 % ce trimestre [8]."
  },
  "move": {
   "value": "≈ −9 %",
   "text": "−7,1 % dans les échanges après la clôture mardi selon Chartmill [6], puis une baisse d'environ 9 % mercredi selon Wisevoter [10]"
  }
 },
 {
  "id": "deere-t4-2026",
  "company": "Deere (John Deere)",
  "ticker": "DE",
  "country": "US",
  "sector": "Machines agricoles",
  "date": "2026-11-25",
  "period": "T4 de l'exercice 2026 (août-octobre 2026)",
  "lines": [
   {
    "label": "Ventes d'équipements",
    "unit": "Md$",
    "exp": 10.34,
    "act": 10.51,
    "src": 6
   },
   {
    "label": "Bénéfice par action",
    "unit": "$",
    "exp": 4.03,
    "act": 3.89,
    "src": 6
   },
   {
    "label": "Objectif de bénéfice net 2027 (milieu de fourchette)",
    "unit": "Md$",
    "exp": 5.91,
    "act": 4.875,
    "src": 7
   }
  ],
  "summary": "Deere rate les attentes de bénéfice et vise pour 2027 un profit bien inférieur au consensus, mais l'action, en baisse avant l'ouverture, finit la séance en hausse de 4,4 % [5][7][8][9].",
  "points": [
   "Bénéfice net de 1,051 milliard de dollars au quatrième trimestre, soit 3,89 dollars par action, en baisse d'environ 1 % sur un an ; chiffre d'affaires total de 12,115 milliards, en recul de 2 % [5].",
   "Le bénéfice par action rate de 14 cents les 4,03 dollars attendus [6] ; Chartmill attendait 4,17 dollars et Hudson Labs 4,06 dollars [2][3]. Les ventes d'équipements, 10,51 milliards de dollars, dépassent les 10,34 milliards attendus [6].",
   "Sur l'ensemble de l'exercice 2026, Deere gagne 4,860 milliards de dollars, soit 17,95 dollars par action, contre 5,027 milliards en 2025 [5].",
   "L'objectif 2027 (4,50 à 5,25 milliards de dollars de bénéfice net) déçoit face aux 5,91 milliards attendus selon LSEG [7] ; les gros tracteurs restent à la peine tandis que les petits repartent [11].",
   "L'action, qui avait perdu 3 % la veille, à 613,76 dollars [9], a reculé de plus de 4 % avant l'ouverture [8] avant de se retourner en séance [10][9]."
  ],
  "sources": [
   {
    "short": "Deere",
    "name": "Deere & Company, « Deere to Announce Fourth Quarter 2026 Financial Results » (communiqué via Placera), 11 nov. 2026",
    "url": "https://www.placera.se/pressmeddelanden/deere-to-announce-fourth-quarter-2026-financial-results-20261111"
   },
   {
    "short": "Chartmill",
    "name": "Chartmill, « Deere & Co (DE) Earnings & Revenue Estimates »",
    "url": "https://www.chartmill.com/stock/quote/DE/estimates"
   },
   {
    "short": "Hudson Labs",
    "name": "Hudson Labs, « Deere & Company (DE) — Q4 2026 Earnings Preview », nov. 2026",
    "url": "https://www.hudson-labs.com/research/deere-q4-2026-earnings-preview-de-revenue-guidance-key-risks"
   },
   {
    "short": "Stocktwits",
    "name": "Stocktwits, « Deere Q4 Earnings Seen Under Pressure Amid Weak Farmer Sentiment », nov. 2026",
    "url": "https://stocktwits.com/news-articles/markets/equity/deere-q4-earnings-seen-under-pressure-amid-weak-farmer-sentiment/cL5bdq0REfH"
   },
   {
    "short": "Deere",
    "name": "Deere & Company, « Deere Reports Net Income of $1.051 Billion for Fourth Quarter, $4.860 Billion for Fiscal Year » (communiqué via PR Newswire), 25 nov. 2026",
    "url": "https://www.prnewswire.com/news-releases/deere-reports-net-income-of-1-051-billion-for-fourth-quarter-4-860-billion-for-fiscal-year-302950434.html"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com Canada, « Deere&Company earnings missed by $0.14, revenue topped estimates », 25 nov. 2026",
    "url": "https://ca.investing.com/news/earnings/deerecompany-earnings-missed-by-014-revenue-topped-estimates-4980513"
   },
   {
    "short": "Startup Fortune (Reuters)",
    "name": "Startup Fortune, « Deere forecasts 2027 profit well below Wall Street as shares slide », 25 nov. 2026",
    "url": "https://startupfortune.com/deere-forecasts-2027-profit-well-below-wall-street-as-shares-slide/"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Stocks making the biggest moves Wednesday: HP Inc, Ambarella, Nvidia, Sandisk & more », 25 nov. 2026",
    "url": "https://cnbc.com/2026/11/25/stocks-moving-the-most-today-live-updates.html"
   },
   {
    "short": "AskTraders",
    "name": "AskTraders, « Deere Shares Close 4.4% Higher on Fourth-Quarter Results Day », 25 nov. 2026",
    "url": "https://www.asktraders.com/analysis/deere-shares-close-4-4-higher-on-fourth-quarter-results-day/"
   },
   {
    "short": "Quad Cities Business",
    "name": "Quad Cities Business, « Deere reports net income of $1.051B for fourth quarter », 25 nov. 2026",
    "url": "https://quadcitiesbusiness.com/deere-reports-net-income-of-1-051b-for-fourth-quarter/"
   },
   {
    "short": "The Company Chronicle",
    "name": "The Company Chronicle, « Deere guides 2027 profit to $4.5 billion-$5.25 billion as big tractors stay weak but small ones rebound », 25 nov. 2026",
    "url": "https://thecompanychronicle.com/story/deere-q4-fy26-net-income-1-05-billion-2027-outlook-large-ag-up-5-15-percent-november-25-2026"
   },
   {
    "short": "Kalkine",
    "name": "Kalkine, « Trading Attention on Deere (NYSE:DE) Stock: Fourth Quarter Results, Fiscal 2027 Net Income Outlook and Pension Settlement Charge », nov. 2026",
    "url": "https://kalkine.com/news/industrials/trading-attention-on-deere-nysede-stock-fourth-quarter-results-fiscal-2027-net-income-outlook-and-pension-settlement-charge"
   }
  ],
  "time": "open",
  "verdict": "mitige",
  "guidance": {
   "dir": "abaisse",
   "text": "Deere vise un bénéfice net de 4,50 à 5,25 milliards de dollars pour l'exercice 2027 [5][11], bien en dessous des 5,91 milliards attendus selon LSEG, cité par Reuters [7] : même le haut de la fourchette est sous le consensus. Elle inclut une charge comptable de retraite, sans sortie d'argent [12]. Les ventes de la division grandes cultures (Production & Precision Ag) devraient progresser de 5 à 15 % [11]."
  },
  "move": {
   "value": "+4,4 %",
   "text": "à la clôture mercredi, à 641,02 dollars, selon AskTraders [9], après une hausse de plus de 3 % vers midi selon Quad Cities Business [10] et une chute de plus de 4 % avant l'ouverture selon CNBC [8]"
  }
 },
 {
  "id": "salesforce-t3-2027",
  "company": "Salesforce",
  "ticker": "CRM",
  "country": "US",
  "sector": "Logiciels (gestion clients)",
  "date": "2026-12-02",
  "time": "close",
  "period": "T3 de l'exercice 2027 (août-octobre 2026)",
  "lines": [
   {
    "label": "Chiffre d'affaires",
    "unit": "Md$",
    "exp": 11.45,
    "act": 11.63,
    "src": 2
   },
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$",
    "act": 4.14,
    "src": 4
   },
   {
    "label": "Objectif de chiffre d'affaires au T4 (milieu de fourchette)",
    "unit": "Md$",
    "exp": 12.34,
    "act": 12.215,
    "src": 2
   }
  ],
  "summary": "Salesforce bat les attentes au troisième trimestre et relève son objectif annuel, mais sa prévision pour le quatrième trimestre déçoit et l'action chute d'environ 11 % après la clôture, entraînant d'autres valeurs du logiciel [1][2][3][6].",
  "points": [
   "Chiffre d'affaires record de 11,63 milliards de dollars, en hausse de 13 % sur un an [1][4], contre 11,45 milliards attendus selon LSEG [2] ; le rachat d'Informatica en apporte 470 millions [4].",
   "Bénéfice par action ajusté de 4,14 dollars, en hausse de 27 % sur un an [4].",
   "Le carnet de commandes à facturer dans les douze mois (cRPO) atteint 33,6 milliards de dollars, en hausse de 14 % [1] ; le ralentissement attendu de cet indicateur montre que l'IA n'accélère pas encore la croissance à court terme, selon Reuters [2].",
   "Les réservations de produits d'intelligence artificielle (Agentforce) bondissent de 180 % sur un an, selon le compte rendu de BigGo Finance [7] et la présentation résumée par Investing.com [5].",
   "La prévision du quatrième trimestre (12,14 à 12,29 milliards de dollars) reste sous les 12,34 milliards attendus [2] ; la baisse de Salesforce a pesé sur tout le secteur du logiciel, selon Bloomberg [6]."
  ],
  "sources": [
   {
    "short": "Salesforce",
    "name": "Salesforce, « Salesforce Delivers Record Third Quarter Fiscal 2027 Results » (communiqué), 2 déc. 2026",
    "url": "https://www.salesforce.com/news/press-releases/2026/12/02/fy27-q3-earnings/"
   },
   {
    "short": "Investing.com (Reuters)",
    "name": "Investing.com (Reuters), « Salesforce shares slide on weaker-than-expected revenue forecast », 2 déc. 2026",
    "url": "https://www.investing.com/news/stock-market-news/salesforce-shares-slide-on-weakerthanexpected-revenue-forecast-5062856"
   },
   {
    "short": "piqmarkets",
    "name": "piqmarkets, « Salesforce guides fourth-quarter revenue below estimates, shares fall 11% », 2 déc. 2026",
    "url": "https://piqmarkets.com/story/salesforce-guides-fourth-quarter-revenue-below-estimates-shares-fall-11"
   },
   {
    "short": "Kalkine",
    "name": "Kalkine, « Salesforce (NYSE:CRM) Lifts Fiscal 2027 Guidance After a Q3 Beat and 13% Revenue Growth », déc. 2026",
    "url": "https://kalkine.ca/news/technology/salesforce-nysecrm-lifts-fiscal-2027-guidance-after-a-q3-beat-and-13-revenue-growth"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Salesforce Q3 FY27 slides: record results, AI surge, shares sink on outlook », déc. 2026",
    "url": "https://www.investing.com/news/company-news/salesforce-q3-fy27-slides-record-results-ai-surge-shares-sink-on-outlook-93CH-5062908"
   },
   {
    "short": "The Spokesman-Review (Bloomberg)",
    "name": "The Spokesman-Review (Bloomberg), « Salesforce tumbles on gloomy outlook, drags down software stocks », 3 déc. 2026",
    "url": "https://www.spokesman.com/stories/2026/dec/03/salesforce-tumbles-on-gloomy-outlook-drags-down-so/"
   },
   {
    "short": "BigGo Finance",
    "name": "BigGo Finance, « Salesforce Raises Full-Year Revenue Guidance to $46.4 Billion as AI Bookings Surge 180% » (compte rendu de la conférence), 2 déc. 2026",
    "url": "https://finance.biggo.com/news/US_CRM_2026-12-02"
   }
  ],
  "verdict": "mitige",
  "guidance": {
   "dir": "releve",
   "text": "Salesforce relève de 75 millions de dollars le milieu de sa fourchette annuelle, désormais de 46,25 à 46,40 milliards de dollars de chiffre d'affaires [4], mais vise 12,14 à 12,29 milliards au quatrième trimestre, sous les 12,34 milliards attendus selon LSEG [2]."
  },
  "move": {
   "value": "−11 %",
   "text": "dans les échanges après la clôture de mercredi, selon piqmarkets [3] ; Investing.com (Reuters) décrit une action qui glisse sur une prévision de chiffre d'affaires inférieure aux attentes [2]"
  }
 },
 {
  "id": "scotiabank-t4-2026",
  "company": "Banque Scotia",
  "ticker": "BNS",
  "country": "CA",
  "sector": "Banque",
  "date": "2026-12-02",
  "time": "open",
  "period": "T4 de l'exercice 2026 (août-octobre 2026)",
  "lines": [
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$ CA",
    "exp": 2.16,
    "act": 2.16,
    "prev": 1.93,
    "src": 3
   },
   {
    "label": "Provisions pour pertes sur créances",
    "unit": "Md$ CA",
    "act": 0.991,
    "prev": 1.113,
    "src": 2
   }
  ],
  "summary": "La Banque Scotia publie un bénéfice en nette hausse, conforme aux attentes, grâce à ses revenus d'intérêts et à des provisions pour créances douteuses en baisse ; l'action recule légèrement [3][4][5][6].",
  "points": [
   "Bénéfice net de 2,78 milliards de dollars canadiens au quatrième trimestre, contre 2,21 milliards un an plus tôt, soit 2,15 dollars par action contre 1,65 [1][4].",
   "Bénéfice par action ajusté de 2,16 dollars, contre 1,93 un an plus tôt, exactement la moyenne des analystes selon LSEG [3][5].",
   "Provisions pour pertes sur créances de 991 millions de dollars, contre 1,113 milliard un an plus tôt ; le ratio passe de 58 à 51 points de base [2][5].",
   "Sur l'exercice 2026, bénéfice par action ajusté de 8,51 dollars, contre 7,09 en 2025 [1].",
   "Avant la publication, l'action avait gagné 18,7 % depuis début 2026, moins que la Banque de Montréal [4]."
  ],
  "sources": [
   {
    "short": "Banque Scotia",
    "name": "Banque Scotia, « Scotiabank reports fourth quarter and 2026 results » (communiqué), 2 déc. 2026",
    "url": "https://scotiabank.investorroom.com/2026-12-02-Scotiabank-reports-fourth-quarter-and-2026-results"
   },
   {
    "short": "Banque Scotia",
    "name": "Banque Scotia, « Fourth Quarter 2026 Earnings » (communiqué détaillé, PDF), 2 déc. 2026",
    "url": "https://www.scotiabank.com/content/dam/scotiabank/corporate/quarterly-reports/2026/q4/Q426_Quarterly_Press_Release-EN.pdf"
   },
   {
    "short": "MPA Magazine",
    "name": "MPA Magazine, « Scotiabank reports fourth-quarter earnings », 2 déc. 2026",
    "url": "https://www.mpamag.com/ca/mortgage-industry/industry-trends/scotiabank-reports-fourth-quarter-earnings/599626"
   },
   {
    "short": "BNN Bloomberg (La Presse canadienne)",
    "name": "BNN Bloomberg, « Scotiabank posts jump in Q4 profit as turnaround plan progresses », 2 déc. 2026",
    "url": "https://www.bnnbloomberg.ca/business/economics/2026/12/02/scotiabank-posts-jump-in-q4-profit-as-turnaround-plan-progresses/"
   },
   {
    "short": "BNN Bloomberg (Reuters)",
    "name": "BNN Bloomberg, « Scotiabank reports higher quarterly profit on interest income boost », 2 déc. 2026",
    "url": "https://www.bnnbloomberg.ca/business/economics/2026/12/02/scotiabank-reports-higher-quarterly-profit-on-interest-income-boost/"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com Canada, « BMO, Scotiabank earnings show diverging performance as investors weigh results », 2 déc. 2026",
    "url": "https://ca.investing.com/news/stock-market-news/bmo-scotiabank-earnings-show-diverging-performance-as-investors-weigh-results-93CH-4991663"
   },
   {
    "short": "AOL (transcription)",
    "name": "AOL, « Scotiabank (BNS) Q4 2026 Earnings Call Transcript », déc. 2026",
    "url": "https://www.aol.com/articles/scotiabank-bns-q4-2026-earnings-002753000.html"
   },
   {
    "short": "The Library",
    "name": "The Library, « Canada Markets — Closing Report: TSX Leaps 416 Points for a Sixth Straight Gain as Bank Earnings Lead (Dec 2, 2026) »",
    "url": "https://thelibraryestate.com/canada-markets-closing-report-tsx-leaps-416-points-for-a-sixth-straight-gain-as-bank-earnings-lead-dec-2-2026/"
   }
  ],
  "verdict": "conforme",
  "guidance": {
   "dir": "releve",
   "text": "La banque dit s'attendre à dépasser ses objectifs à moyen terme dès l'exercice 2027, un an plus tôt que prévu, après un rendement des capitaux propres ajusté de 13,5 % en 2026 [7]."
  },
  "move": {
   "value": "−0,4 %",
   "text": "à Toronto le jour des résultats, selon Investing.com [6], alors que la Bourse de Toronto gagnait environ 1,2 % [8]"
  }
 },
 {
  "id": "bmo-t4-2026",
  "company": "BMO Groupe financier (Banque de Montréal)",
  "ticker": "BMO",
  "country": "CA",
  "sector": "Banque",
  "date": "2026-12-02",
  "time": "open",
  "period": "T4 de l'exercice 2026 (août-octobre 2026)",
  "lines": [
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$ CA",
    "exp": 3.74,
    "act": 3.74,
    "prev": 3.28,
    "src": 7
   },
   {
    "label": "Revenus",
    "unit": "Md$ CA",
    "exp": 9.93,
    "act": 9.68,
    "src": 7
   }
  ],
  "guidance": {
   "dir": "maintenu",
   "text": "BMO ne donne pas d'objectif chiffré trimestriel ; elle relève son dividende trimestriel de 6 cents, à 1,77 dollar canadien (+4 % sur le trimestre, +6 % sur un an) [6]."
  },
  "summary": "La Banque de Montréal publie un bénéfice ajusté en hausse de 14 % par action, conforme aux attentes, rate les revenus attendus mais relève son dividende ; son action grimpe [6][7][9].",
  "points": [
   "Bénéfice net de 2,520 milliards de dollars canadiens au quatrième trimestre (2,295 milliards un an plus tôt) ; bénéfice ajusté de 2,760 milliards, en hausse de 10 % [6].",
   "Bénéfice par action ajusté de 3,74 dollars, en hausse de 14 % sur un an [6], conforme au consensus d'environ 3,73 à 3,74 dollars cité par Investing.com [7] ; Chartmill attendait 3,78 dollars [3].",
   "Revenus de 9,68 milliards de dollars, sous les 9,93 milliards attendus [7][8].",
   "Sur l'exercice 2026, bénéfice par action ajusté de 14,85 dollars (+22 %) et bénéfice ajusté de 10,903 milliards [6].",
   "Dividende trimestriel porté à 1,77 dollar, en hausse de 6 % sur un an [6]."
  ],
  "sources": [
   {
    "short": "BMO",
    "name": "BMO Groupe financier, « Media Advisory - BMO Financial Group to Announce its Fourth Quarter and Fiscal 2026 Results » (via Placera), 5 nov. 2026",
    "url": "https://www.placera.se/pressmeddelanden/bank-of-montreal-media-advisory-bmo-financial-group-to-announce-its-fourth-quarter-and-fiscal-2026-results-20261105"
   },
   {
    "short": "BMO",
    "name": "BMO, « Q4|26 Investor Community Conference Call » (invitation)",
    "url": "https://www.bmo.com/ir/qtrinfo/1/2026-q4/Q4_26_Invite.pdf"
   },
   {
    "short": "Chartmill",
    "name": "Chartmill, « Bank of Montreal (BMO.CA) Earnings & Revenue Estimates »",
    "url": "https://www.chartmill.com/stock/quote/BMO.CA/estimates"
   },
   {
    "short": "BMO (SEC)",
    "name": "Banque de Montréal, communiqué du troisième trimestre 2026 (formulaire 6-K, sec.gov), août 2026",
    "url": "https://www.sec.gov/Archives/edgar/data/0000927971/000092797126000106/q32026earningsrelease.htm"
   },
   {
    "short": "BMO",
    "name": "BMO, « BMO Financial Group Reports Fourth Quarter and Fiscal 2025 Results », 4 déc. 2025",
    "url": "https://newsroom.bmo.com/2025-12-04-BMO-Financial-Group-Reports-Fourth-Quarter-and-Fiscal-2025-Results"
   },
   {
    "short": "BMO",
    "name": "BMO Groupe financier, « BMO Financial Group Reports Fourth Quarter and Fiscal 2026 Results » (communiqué), 2 déc. 2026",
    "url": "https://newsroom.bmo.com/2026-12-02-BMO-Financial-Group-Reports-Fourth-Quarter-and-Fiscal-2026-Results"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com Canada, « BMO, Scotiabank earnings show diverging performance as investors weigh results », 2 déc. 2026",
    "url": "https://ca.investing.com/news/stock-market-news/bmo-scotiabank-earnings-show-diverging-performance-as-investors-weigh-results-93CH-4991663"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « BMO Q4 2026 slides: record profit, revenue miss as ROE hits 13.3% », 2 déc. 2026",
    "url": "https://www.investing.com/news/company-news/bmo-q4-2026-slides-record-profit-revenue-miss-as-roe-hits-133-93CH-5061867"
   },
   {
    "short": "Kalkine",
    "name": "Kalkine, « Why TSX:BMO jumped on the S&P/TSX Composite: higher fourth-quarter profit, lower loan-loss provisions and a dividend hike », déc. 2026",
    "url": "https://kalkine.ca/news/premium/why-tsxbmo-jumped-on-the-sptsx-composite-higher-fourth-quarter-profit-lower-loan-loss-provisions-and-a-dividend-hike"
   },
   {
    "short": "MarketScreener",
    "name": "MarketScreener, « Transcript : Bank of Montreal, Q4 2026 Earnings Call, Dec 02, 2026 »",
    "url": "https://www.marketscreener.com/news/transcript-bank-of-montreal-q4-2026-earnings-call-dec-02-2026-ce7851dcdf81f421"
   }
  ],
  "verdict": "mitige",
  "move": {
   "value": "+3,5 à 4 %",
   "text": "à la clôture à Toronto mercredi : +3,5 % à 230,73 dollars canadiens selon Kalkine [9], environ +4 % à 231,91 dollars selon Investing.com [7] et MarketScreener [10]"
  }
 },
 {
  "id": "rbc-t4-2026",
  "company": "Banque Royale du Canada (RBC)",
  "ticker": "RY",
  "country": "CA",
  "sector": "Banque",
  "date": "2026-12-03",
  "time": "open",
  "period": "T4 de l'exercice 2026 (août-octobre 2026)",
  "lines": [
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$ CA",
    "exp": 4.14,
    "act": 4.13,
    "src": 4
   },
   {
    "label": "Revenus",
    "unit": "Md$ CA",
    "exp": 18.54,
    "act": 18.25,
    "src": 6
   }
  ],
  "summary": "La première banque du Canada voit son bénéfice progresser de 6 % mais rate d'un cent les attentes, une première depuis le printemps 2025 selon LSEG, et relève son dividende [3][4][7].",
  "points": [
   "Bénéfice net de 5,785 milliards de dollars canadiens, en hausse de 6 % sur un an et en baisse de 4 % sur le trimestre, soit 4,08 dollars par action [3][8] ; il y a un an, il était de 5,43 milliards [2][4].",
   "Bénéfice par action ajusté de 4,13 dollars, en hausse de 7 % sur un an [3], un cent sous les 4,14 dollars attendus selon LSEG [4][5] : premier raté depuis le deuxième trimestre 2025 [7]. Les revenus, 18,25 milliards, ratent les 18,54 milliards attendus [6].",
   "Les marchés des capitaux reculent de 2 %, à cause de provisions plus élevées et de dépenses technologiques ; la banque de détail et la gestion de patrimoine progressent [7].",
   "Sur l'exercice 2026, bénéfice net de 23,1 milliards de dollars (+13 %) et bénéfice par action ajusté de 16,40 dollars (+14 %) [3].",
   "Près de 5 milliards de dollars rendus aux actionnaires au trimestre : 2,4 milliards de dividendes et 2,5 milliards de rachats d'actions [10]."
  ],
  "sources": [
   {
    "short": "RBC",
    "name": "RBC, « RBC to announce fourth quarter and fiscal 2026 results », via Investing News",
    "url": "https://investingnews.com/rbc-to-announce-fourth-quarter-and-fiscal-2026-results/"
   },
   {
    "short": "WTOP (AP)",
    "name": "WTOP (Associated Press), « Royal Bank: Fiscal Q4 Earnings Snapshot », déc. 2025",
    "url": "https://wtop.com/news/2025/12/royal-bank-fiscal-q4-earnings-snapshot"
   },
   {
    "short": "RBC",
    "name": "Banque Royale du Canada, « Royal Bank of Canada reports fourth quarter and 2026 results » (communiqué via Newswire.ca), 3 déc. 2026",
    "url": "https://www.newswire.ca/news-releases/royal-bank-of-canada-reports-fourth-quarter-and-2026-results-864012592.html"
   },
   {
    "short": "Advisor.ca (La Presse canadienne)",
    "name": "Advisor.ca, « RBC reports Q4 profit up from year ago », 3 déc. 2026",
    "url": "https://www.advisor.ca/industry-news/rbc-reports-q4-profit-up-from-year-ago-2/"
   },
   {
    "short": "Yahoo Finance (La Presse canadienne)",
    "name": "Yahoo Finance Canada, « RBC reports Q4 profit up from year ago, raises quarterly dividend », 3 déc. 2026",
    "url": "https://ca.finance.yahoo.com/news/rbc-reports-q4-profit-ago-115414727.html"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com Canada, « RBC Q4 2026 slides: record segment revenues, slight EPS miss », 3 déc. 2026",
    "url": "https://ca.investing.com/news/stock-market-news/rbc-q4-2026-slides-record-segment-revenues-slight-eps-miss-93CH-4993740"
   },
   {
    "short": "MPA Magazine",
    "name": "MPA Magazine, « RBC's Q4 2026 earnings are in », 3 déc. 2026",
    "url": "https://www.mpamag.com/ca/mortgage-industry/industry-trends/rbcs-q4-2026-earnings-are-in/599810"
   },
   {
    "short": "MLQ.ai",
    "name": "MLQ.ai, « RBC raises dividend 7% as fourth-quarter profit rises 6% to C$5.8 billion », 3 déc. 2026",
    "url": "https://mlq.ai/news/rbc-raises-dividend-7-as-fourth-quarter-profit-rises-6-to-c58-billion/"
   },
   {
    "short": "BigGo Finance",
    "name": "BigGo Finance, « RBC Targets 18% ROE for Fiscal 2027 as Q4 Earnings Hit C$5.8 Billion » (compte rendu de la conférence), 3 déc. 2026",
    "url": "https://finance.biggo.com/news/US_RY_2026-12-03"
   },
   {
    "short": "The Motley Fool (transcription)",
    "name": "The Motley Fool, « Royal Bank (RY) Q4 2026 Earnings Call Transcript », 3 déc. 2026",
    "url": "https://www.fool.com/earnings/call-transcripts/2026/12/03/royal-bank-ry-q4-2026-earnings-call-transcript/"
   }
  ],
  "verdict": "moins",
  "guidance": {
   "dir": "maintenu",
   "text": "RBC ne donne pas d'objectif de bénéfice chiffré ; elle vise un rendement des capitaux propres de 18 % pour l'exercice 2027, selon le compte rendu de BigGo Finance [9], et relève son dividende trimestriel de 13 cents, à 1,89 dollar [4]."
  },
  "move": {
   "value": "−1,3 %",
   "text": "en début de séance à Toronto, vers 186 dollars canadiens, selon Investing.com [6]"
  }
 },
 {
  "id": "cibc-t4-2026",
  "company": "CIBC",
  "ticker": "CM",
  "country": "CA",
  "sector": "Banque",
  "date": "2026-12-03",
  "time": "open",
  "period": "T4 de l'exercice 2026 (août-octobre 2026)",
  "lines": [
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$ CA",
    "exp": 2.54,
    "act": 2.58,
    "prev": 2.21,
    "src": 4
   },
   {
    "label": "Revenus",
    "unit": "Md$ CA",
    "exp": 8.35,
    "act": 8.18,
    "src": 4
   }
  ],
  "summary": "CIBC bat les attentes de bénéfice, rate celles de revenus, mais relève son dividende de 19 % et son action grimpe [3][4][5][8].",
  "points": [
   "Bénéfice par action ajusté de 2,58 dollars canadiens, en hausse de 17 % sur un an [3], contre 2,54 attendus selon Investing.com [4] et environ 2,52 selon Tickeron [6].",
   "Bénéfice par action comptable de 2,41 dollars, contre 2,20 un an plus tôt, après une charge de 150 millions de dollars liée à sa filiale CIBC Caribbean [3].",
   "Revenus de 8,18 milliards de dollars, sous les 8,35 milliards attendus [4] ; provisions pour pertes sur créances de 625 millions, en hausse de 3 % sur un an [3].",
   "Sur l'exercice 2026, bénéfice ajusté de 10,3 milliards de dollars (+21 %) et bénéfice par action ajusté de 10,61 dollars (+23 %) [3].",
   "Dividende trimestriel porté de 1,07 à 1,27 dollar, soit +19 % [5]."
  ],
  "sources": [
   {
    "short": "CIBC",
    "name": "CIBC, « Media Advisory - CIBC to Announce Fourth Quarter 2026 Results on December 3, 2026 », 5 nov. 2026",
    "url": "https://cibc.mediaroom.com/2026-11-05-Media-Advisory-CIBC-to-Announce-Fourth-Quarter-2026-Results-on-December-3,-2026"
   },
   {
    "short": "TradingView (PR Newswire)",
    "name": "TradingView (PR Newswire), « Media Advisory - CIBC to Announce Fourth Quarter 2026 Results on December 3, 2026 »",
    "url": "https://www.tradingview.com/news/prnewswire:e5a2288ca9f06:0-media-advisory-cibc-to-announce-fourth-quarter-2026-results-on-december-3-2026/"
   },
   {
    "short": "CIBC",
    "name": "CIBC, « CIBC announces fourth quarter and fiscal 2026 results » (communiqué), 3 déc. 2026",
    "url": "https://cibc.mediaroom.com/2026-12-03-CIBC-announces-fourth-quarter-and-fiscal-2026-results"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « CIBC fourth-quarter adjusted EPS beats estimates, revenue misses », 3 déc. 2026",
    "url": "https://www.investing.com/news/earnings/cibc-fourthquarter-adjusted-eps-beats-estimates-revenue-misses-93CH-5063816"
   },
   {
    "short": "Trend and Ticker",
    "name": "Trend and Ticker, « CIBC earnings lift dividend 19% as Q4 adjusted EPS rises 17% », 3 déc. 2026",
    "url": "https://trendandticker.com/news/markets/banks/2026-12-03/cibc-cm-raises-dividend-19-percent-q4-results"
   },
   {
    "short": "Tickeron",
    "name": "Tickeron, « Canadian Imperial Bank of Commerce (CM) Q4 2026 Earnings Recap: Capping Off a Record Year »",
    "url": "https://tickeron.com/earnings/CM/"
   },
   {
    "short": "Investing.com (transcription)",
    "name": "Investing.com, « Earnings call transcript: CIBC tops Q4 EPS forecast as revenue misses, shares rise », 3 déc. 2026",
    "url": "https://www.investing.com/news/transcripts/earnings-call-transcript-cibc-tops-q4-eps-forecast-as-revenue-misses-shares-rise-93CH-5064473"
   },
   {
    "short": "The Library",
    "name": "The Library, « Canada Markets — Closing Report: Miners and CIBC Lift TSX as TD Falls After Results (Dec 3, 2026) »",
    "url": "https://thelibraryestate.com/canada-markets-closing-report-miners-and-cibc-lift-tsx-as-td-falls-after-results-dec-3-2026/"
   }
  ],
  "verdict": "mitige",
  "guidance": {
   "dir": "maintenu",
   "text": "CIBC ne donne pas d'objectif de bénéfice trimestriel ; elle affiche sa confiance en relevant son dividende trimestriel de 19 %, de 1,07 à 1,27 dollar canadien [5]."
  },
  "move": {
   "value": "+3,7 %",
   "text": "à la clôture à Toronto jeudi, plus forte hausse des grandes banques ce jour-là, selon The Library [8] ; Investing.com note aussi une action en hausse [7]"
  }
 },
 {
  "id": "td-t4-2026",
  "company": "Banque TD (Groupe Banque TD)",
  "ticker": "TD",
  "country": "CA",
  "sector": "Banque",
  "date": "2026-12-03",
  "time": "open",
  "period": "T4 de l'exercice 2026 (août-octobre 2026)",
  "lines": [
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$ CA",
    "exp": 2.48,
    "act": 2.44,
    "prev": 2.18,
    "src": 8
   }
  ],
  "guidance": {
   "dir": "releve",
   "text": "La TD relève son objectif de rendement des capitaux propres ajusté à 17 % d'ici l'exercice 2029, contre 16 % [12], vise une croissance de 8 à 10 % de son bénéfice par action ajusté en 2027 et plus de 10 milliards de dollars de rachats d'actions, selon The Fly [7] ; dividende relevé de 4 cents, à 1,16 dollar [12]."
  },
  "summary": "La Banque TD rate les attentes, pénalisée par des sinistres liés aux catastrophes naturelles dans l'assurance et des provisions en hausse ; l'action recule de près de 4 % malgré des objectifs relevés [6][8][9][10].",
  "points": [
   "Bénéfice de 4,2 milliards de dollars canadiens et bénéfice par action comptable de 2,43 dollars, contre 3,3 milliards et 1,82 dollar un an plus tôt ; bénéfice par action ajusté de 2,44 dollars, en hausse de 12 % [6].",
   "Le consensus était de 2,48 dollars selon un sondage Bloomberg [8], de 2,49 selon The Fly [7] ; Chartmill attendait 2,61 dollars [3]. Les revenus ajustés atteignent 16,722 milliards de dollars [6].",
   "Environ 130 millions de dollars de sinistres liés aux catastrophes, contre 15 millions un an plus tôt ; la gestion de patrimoine et l'assurance gagnent 733 millions, contre 841 millions au troisième trimestre [11].",
   "Provisions pour pertes sur créances de 1,055 milliard de dollars, contre 917 millions au trimestre précédent [9][11].",
   "Sur l'exercice 2026, bénéfice par action ajusté de 10,03 dollars, contre 8,37 en 2025 [6]."
  ],
  "sources": [
   {
    "short": "TD",
    "name": "Groupe Banque TD, « Media Advisory - TD Bank Group to Release Fourth Quarter 2026 Results », 12 nov. 2026",
    "url": "https://stories.td.com/ca/en/news/2026-11-12-media-advisory---td-bank-group-to-release-fourth-quarter-202"
   },
   {
    "short": "ScanX",
    "name": "ScanX, « TD Bank Group Q4FY26 Results: Release date set for Dec 3, 2026 », nov. 2026",
    "url": "https://scanx.trade/stock-market-news/companies/td-bank-group-q4fy26-results-release-date-set-dec-3-2026/56045352"
   },
   {
    "short": "Chartmill",
    "name": "Chartmill, « Toronto-Dominion Bank (TD.CA) Earnings & Revenue Estimates »",
    "url": "https://www.chartmill.com/stock/quote/TD.CA/estimates"
   },
   {
    "short": "Kalkine",
    "name": "Kalkine, « WHAT Should Investors Watch When TD Bank (TSX:TD) Reports Q4 Results on December 3? », nov. 2026",
    "url": "https://kalkine.ca/news/financial/what-should-investors-watch-when-td-bank-tsxtd-reports-q4-results-on-december-3"
   },
   {
    "short": "TD",
    "name": "Groupe Banque TD, « TD Bank Group Reports Fourth Quarter and Fiscal 2025 Results », 4 déc. 2025",
    "url": "https://stories.td.com/ca/en/news/2025-12-04-td-bank-group-reports-fourth-quarter-and-fiscal-2025-results"
   },
   {
    "short": "TD",
    "name": "Groupe Banque TD, « TD Bank Group Reports Fourth Quarter and Fiscal 2026 Results » (communiqué, PDF), 3 déc. 2026",
    "url": "https://www.td.com/content/dam/tdcom/canada/about-td/pdf/quarterly-results/2026/q4/2026-q4-earnings-newsrelease-en.pdf"
   },
   {
    "short": "TipRanks (The Fly)",
    "name": "TipRanks (The Fly), « TD Bank reports Q4 adjusted EPS C$2.44, consensus C$2.49 », 3 déc. 2026",
    "url": "https://www.tipranks.com/news/the-fly/td-bank-reports-q4-adjusted-eps-c2-44-consensus-c2-49-thefly-news"
   },
   {
    "short": "Yahoo Finance (Bloomberg)",
    "name": "Yahoo Finance (Bloomberg), « TD Misses Estimates as Wealth, Other Business Lines Fall Short », 3 déc. 2026",
    "url": "https://finance.yahoo.com/markets/stocks/articles/td-misses-estimates-wealth-other-115622267.html"
   },
   {
    "short": "Proactive Investors",
    "name": "Proactive Investors, « TD shares fall as higher loan provisions weigh on fourth-quarter earnings », 3 déc. 2026",
    "url": "https://www.proactiveinvestors.com/companies/news/1102935/td-shares-fall-as-higher-loan-provisions-weigh-on-fourth-quarter-earnings-1102935.html"
   },
   {
    "short": "TradingKey",
    "name": "TradingKey, « Toronto-Dominion Bank Stock (TD) Moved Down by 3.78% on Dec 3: A Full Analysis », 3 déc. 2026",
    "url": "https://www.tradingkey.com/news/market-movers/262333757-market-movers-td-20261203"
   },
   {
    "short": "Trend and Ticker",
    "name": "Trend and Ticker, « TD Bank earnings show Q4 adjusted EPS of C$2.44 », 3 déc. 2026",
    "url": "https://trendandticker.com/news/markets/banks/2026-12-03/td-td-q4-adjusted-eps-2-44-insurance-claims-wealth-unit"
   },
   {
    "short": "Wisevoter",
    "name": "Wisevoter, « TD Misses Q4 Earnings Estimates, Lifts Return Target », 3 déc. 2026",
    "url": "https://wisevoter.com/world/ca/2026/12/03/td-misses-q4-earnings-raises-return-target"
   }
  ],
  "verdict": "moins",
  "move": {
   "value": "−3,8 %",
   "text": "à Toronto jeudi, selon TradingKey [10] ; Proactive Investors décrit une action en baisse, plombée par des provisions plus élevées [9]"
  }
 },
 {
  "id": "banque-nationale-t4-2026",
  "company": "Banque Nationale du Canada",
  "ticker": "NA",
  "country": "CA",
  "sector": "Banque",
  "date": "2026-12-04",
  "time": "open",
  "period": "T4 de l'exercice 2026 (août-octobre 2026)",
  "lines": [
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$ CA",
    "exp": 3.26,
    "act": 3.29,
    "prev": 2.82,
    "src": 2
   },
   {
    "label": "Résultat net",
    "unit": "Md$ CA",
    "act": 1.256,
    "prev": 1.059,
    "src": 1
   },
   {
    "label": "Provisions pour pertes sur créances",
    "unit": "M$ CA",
    "exp": 241,
    "act": 240,
    "src": 7
   }
  ],
  "summary": "La Banque Nationale bat de peu les attentes au quatrième trimestre, relève son dividende et se fixe des objectifs plus ambitieux pour 2029 ; l'action grimpe à Toronto [1][2][3][6].",
  "points": [
   "Résultat net de 1,256 milliard de dollars canadiens au quatrième trimestre, en hausse de 19 % sur un an (1,059 milliard), soit 3,13 dollars par action dilué [1][9].",
   "Bénéfice par action ajusté de 3,29 dollars, contre 2,82 un an plus tôt : LSEG attendait 3,26 dollars [2], le consensus cité par Investing.com 3,27 dollars [4] ; en revanche, le résultat net reste sous la moyenne des analystes (1,28 milliard), selon CMT News [7].",
   "Provisions pour pertes sur créances de 240 millions de dollars, pour 241 millions attendus [7] ; le ratio de fonds propres CET1 recule à 13,2 %, contre 13,8 % un an plus tôt [9].",
   "Sur l'exercice 2026, bénéfice par action ajusté de 13,17 dollars (+17 %) et rendement des capitaux propres de 16,5 % [10] ; le dividende trimestriel est relevé de 11 cents, à 1,43 dollar (+8 %) [1].",
   "Le plan stratégique prévoit la fermeture de 30 % des succursales d'ici deux ans, après l'intégration de la Banque canadienne de l'Ouest [8]."
  ],
  "verdict": "mieux",
  "guidance": {
   "dir": "releve",
   "text": "Nouveaux objectifs pour l'exercice 2029 : une croissance du bénéfice par action d'environ 12 % par an, contre 5 à 10 % auparavant, et un rendement des capitaux propres de 18,5 % [6] ; pour 2027, la banque vise environ 10 % de croissance du bénéfice par action et un rendement supérieur à 17 % [10]."
  },
  "move": {
   "value": "+4,5 %",
   "text": "à la Bourse de Toronto le jour des résultats, selon Boursorama (Reuters) [3] ; le titre gagnait 3,1 % en matinée, à 208,37 dollars, selon Les Affaires [5]"
  },
  "sources": [
   {
    "short": "Banque Nationale",
    "name": "Banque Nationale du Canada, « La Banque Nationale du Canada divulgue ses résultats du quatrième trimestre et de l'exercice 2026 et hausse son dividende trimestriel de 11 cents, à 1,43 $ par action » (communiqué, Newswire), 4 déc. 2026",
    "url": "https://www.newswire.ca/fr/news-releases/la-banque-nationale-du-canada-divulgue-ses-resultats-du-quatrieme-trimestre-et-de-l-exercice-2026-et-hausse-son-dividende-trimestriel-de-11-cents-a-1-43-par-action-839407348.html"
   },
   {
    "short": "Boursorama (Reuters)",
    "name": "Boursorama (Reuters), « Le bénéfice trimestriel de la Banque Nationale du Canada bondit grâce à la bonne santé de ses activités bancaires nationales », 4 déc. 2026",
    "url": "https://www.boursorama.com/bourse/actualites/le-benefice-trimestriel-de-la-banque-nationale-du-canada-bondit-grace-a-la-bonne-sante-de-ses-activites-bancaires-nationales-e655ec284c29d89e836c4a26b3b701a8"
   },
   {
    "short": "Boursorama (Reuters)",
    "name": "Boursorama (Reuters), « La Banque Nationale du Canada dépasse les prévisions de bénéfices », 4 déc. 2026",
    "url": "https://www.boursorama.com/bourse/actualites/la-banque-nationale-du-canada-depasse-les-previsions-de-benefices-e655ec284c29d89e836c4a26b3b701a8"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Earnings call transcript: National Bank of Canada tops Q4 2026 EPS forecast », déc. 2026",
    "url": "https://www.investing.com/news/transcripts/earnings-call-transcript-national-bank-of-canada-tops-q4-2026-eps-forecast-93CH-5067590"
   },
   {
    "short": "Les Affaires",
    "name": "Les Affaires, « “On peut faire mieux” : Banque Nationale veut augmenter ses profits de 12 % par année », 4 déc. 2026",
    "url": "https://www.lesaffaires.com/bourse/actualites-boursieres/la-banque-nationale-augmente-son-dividende-apres-une-hausse-de-son-benefice/"
   },
   {
    "short": "Morningstar",
    "name": "Morningstar, « National Bank of Canada Earnings: Strong Results and Medium-Term Targets Raised », déc. 2026",
    "url": "https://global.morningstar.com/en-ca/stocks/national-bank-canada-earnings-strong-results-medium-term-targets-raised"
   },
   {
    "short": "CMT News",
    "name": "Canadian Mortgage Trends, « National Bank profit beats, eyeing 18.5% return target », déc. 2026",
    "url": "https://www.canadianmortgagetrends.com/2026/12/national-bank-profit-beats-eyeing-18-5-return-target/"
   },
   {
    "short": "La Presse",
    "name": "La Presse, « Banque Nationale : fermeture de 30 % des succursales d'ici deux ans », 4 déc. 2026",
    "url": "https://www.lapresse.ca/affaires/entreprises/2026-12-04/banque-nationale/fermeture-de-30-des-succursales-d-ici-deux-ans.php"
   },
   {
    "short": "TradingView",
    "name": "TradingView News, « National Bank of Canada (NA) Q4 Net Income Rises 19%; Dividend Up 8% », 4 déc. 2026",
    "url": "https://www.tradingview.com/news/tradingview:48d1360e4c7ba:0-national-bank-of-canada-na-q4-net-income-rises-19-dividend-up-8/"
   },
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « National Bank of Canada Q4 Earnings Call Highlights », 4 déc. 2026",
    "url": "https://finance.yahoo.com/markets/stocks/articles/national-bank-canada-q4-earnings-171309051.html"
   }
  ]
 },
 {
  "id": "lululemon-t3-2026",
  "company": "Lululemon",
  "ticker": "LULU",
  "country": "CA",
  "sector": "Vêtements de sport",
  "date": "2026-12-08",
  "time": "close",
  "period": "T3 de l'exercice 2026 (août-octobre 2026)",
  "lines": [
   {
    "label": "Chiffre d'affaires",
    "unit": "Md$",
    "exp": 2.31,
    "act": 2.34,
    "src": 5
   },
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$",
    "exp": 0.99,
    "act": 1.18,
    "src": 6
   }
  ],
  "guidance": {
   "dir": "abaisse",
   "text": "Ventes annuelles ramenées à 10,26-10,36 milliards de dollars, soit une baisse de 7 à 8 %, quand les analystes attendaient environ 10,46 milliards [5]."
  },
  "summary": "Le trimestre passe un peu au-dessus des attentes, mais les ventes reculent de 9 % et la marque abaisse ses objectifs annuels [5][6].",
  "points": [
   "Chiffre d'affaires de 2,34 milliards de dollars, en baisse de 9 % sur un an [5][7].",
   "Le bénéfice publié, 1,74 dollar par action, est gonflé par 0,56 dollar de droits de douane remboursés ; sans cela, 1,18 dollar, pour 0,99 attendu par Zacks [6].",
   "Les ventes à magasins comparables chutent de 13 %, et de 19 % dans les Amériques [5].",
   "Lululemon arrête les chaussures [5]."
  ],
  "sources": [
   {
    "short": "Lululemon (Yahoo Finance)",
    "name": "lululemon athletica inc., « lululemon athletica inc. announces third quarter fiscal 2026 earnings conference call » (communiqué, 24 nov. 2026), via Yahoo Finance",
    "url": "https://finance.yahoo.com/markets/stocks/articles/lululemon-athletica-inc-announces-third-113000424.html"
   },
   {
    "short": "TradingView (Zacks)",
    "name": "TradingView (Zacks), « lululemon Q3 Earnings Preview: Can Product Innovation Aid Results? »",
    "url": "https://www.tradingview.com/news/zacks:5fd643651094b:0-lululemon-q3-earnings-preview-can-product-innovation-aid-results/"
   },
   {
    "short": "The Motley Fool",
    "name": "The Motley Fool, « Lululemon's Turnaround Checklist: What Needs to Go Right » (4 déc. 2026)",
    "url": "https://www.fool.com/investing/2026/12/04/lululemon-s-turnaround-checklist-what-needs-to-go-right/"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Lululemon (LULU) Q3 2026 earnings », 8 déc. 2026",
    "url": "https://www.cnbc.com/2026/12/08/lululemon-lulu-q3-2026-earnings.html"
   },
   {
    "short": "Benzinga",
    "name": "Benzinga, « Lululemon Stock Sinks on Dismal Q3 Results, Exit from Footwear », déc. 2026",
    "url": "https://www.benzinga.com/markets/earnings/26/12/63978530/lulu-reports-q3-26-earnings"
   },
   {
    "short": "Nasdaq (Zacks)",
    "name": "Nasdaq (Zacks), « lululemon Beats Q3 Earnings Estimates, Cuts Outlook on Soft Demand », déc. 2026",
    "url": "https://www.nasdaq.com/articles/lululemon-beats-q3-earnings-estimates-cuts-outlook-soft-demand"
   },
   {
    "short": "SEC",
    "name": "lululemon athletica, communiqué des résultats du 3e trimestre 2026 (SEC), 8 déc. 2026",
    "url": "https://www.sec.gov/Archives/edgar/data/1397187/000139718726000149/lulu-20261101xex991.htm"
   }
  ],
  "verdict": "mitige",
  "move": {
   "value": "−6 %",
   "text": "environ, dans les échanges après la clôture du 8 décembre [5]"
  }
 },
 {
  "id": "broadcom-t4-2026",
  "company": "Broadcom",
  "ticker": "AVGO",
  "country": "US",
  "sector": "Puces et IA",
  "date": "2026-12-09",
  "time": "close",
  "period": "T4 de l'exercice 2026 (août-octobre 2026)",
  "lines": [
   {
    "label": "Chiffre d'affaires",
    "unit": "Md$",
    "exp": 34.88,
    "act": 35.44,
    "src": 6
   },
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$",
    "exp": 3.81,
    "act": 3.91,
    "src": 6
   }
  ],
  "guidance": {
   "dir": "releve",
   "text": "38,7 milliards de dollars de ventes attendus au prochain trimestre, contre 37,2 pour LSEG ; objectif de puces d'IA pour l'exercice 2027 porté de 115 à 125 milliards [6]."
  },
  "summary": "Broadcom double presque ses ventes en un an et relève encore ses ambitions dans l'intelligence artificielle [6][8].",
  "points": [
   "Chiffre d'affaires de 35,44 milliards de dollars, en hausse de 97 % sur un an, au-dessus des 34,88 attendus par LSEG [6].",
   "Les ventes de puces d'IA bondissent de 245 %, à 22,3 milliards de dollars [6].",
   "Rachat d'actions autorisé jusqu'à 20 milliards de dollars d'ici fin 2027, et dividende trimestriel relevé à 0,72 dollar [7].",
   "Avant ces chiffres, l'action avait perdu plus d'un tiers de sa valeur depuis son record de juin [6]."
  ],
  "sources": [
   {
    "short": "Broadcom",
    "name": "Broadcom, « Broadcom Inc. to Announce Fourth Quarter and Fiscal Year 2026 Financial Results on Wednesday, December 9, 2026 »",
    "url": "https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announce-fourth-quarter-and-fiscal-year-2026"
   },
   {
    "short": "Broadcom",
    "name": "Broadcom, « Q4 2026 Broadcom Earnings Conference Call » (relations investisseurs)",
    "url": "https://investors.broadcom.com/events/event-details/q4-2026-broadcom-earnings-conference-call"
   },
   {
    "short": "Benzinga",
    "name": "Benzinga, « Broadcom (AVGO) Earnings Forecasts »",
    "url": "https://www.benzinga.com/quote/AVGO/earnings-forecasts"
   },
   {
    "short": "Broadcom",
    "name": "Broadcom, « Broadcom Inc. Announces Third Quarter Fiscal Year 2026 Financial Results and Quarterly Dividend » (communiqué), sept. 2026",
    "url": "https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-third-quarter-fiscal-year-2026-financial"
   },
   {
    "short": "Chartmill",
    "name": "Chartmill, « Broadcom Inc (AVGO) Earnings & Revenue Estimates »",
    "url": "https://www.chartmill.com/stock/quote/AVGO/estimates"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Broadcom (AVGO) Q4 2026 earnings report », 9 déc. 2026",
    "url": "https://www.cnbc.com/2026/12/09/broadcom-avgo-q4-2026-earnings-report.html"
   },
   {
    "short": "Broadcom",
    "name": "Broadcom, « Broadcom Inc. Announces Fourth Quarter and Fiscal Year 2026 Financial Results and Quarterly Dividend », 9 déc. 2026",
    "url": "https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2026"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Earnings call transcript: Broadcom tops Q4 2026 forecasts, lifts AI outlook », déc. 2026",
    "url": "https://za.investing.com/news/stock-market-news/earnings-call-transcript-broadcom-tops-q4-2026-forecasts-lifts-ai-outlook-93CH-4620757"
   }
  ],
  "verdict": "mieux",
  "move": {
   "value": "+4 %",
   "text": "environ, dans les échanges après la clôture du 9 décembre [6]"
  }
 },
 {
  "id": "adobe-t4-2026",
  "company": "Adobe",
  "ticker": "ADBE",
  "country": "US",
  "sector": "Logiciels (création)",
  "date": "2026-12-09",
  "time": "close",
  "period": "T4 de l'exercice 2026 (septembre-novembre 2026)",
  "lines": [
   {
    "label": "Chiffre d'affaires",
    "unit": "Md$",
    "exp": 6.83,
    "act": 6.87,
    "src": 5
   },
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$",
    "exp": 6.33,
    "act": 6.38,
    "src": 5
   }
  ],
  "guidance": {
   "dir": "attendu",
   "text": "27,9 à 28,1 milliards de dollars de ventes visés sur l'exercice 2027, sous les 29 milliards attendus par les analystes [4]."
  },
  "summary": "Le trimestre dépasse de peu les attentes, mais l'objectif de ventes pour 2027 déçoit et l'action recule [4].",
  "points": [
   "Chiffre d'affaires de 6,87 milliards de dollars, en hausse de 11 % sur un an [3][5].",
   "Sur l'exercice 2026, les ventes atteignent 26,64 milliards de dollars, +12 % [3].",
   "Les revenus d'abonnement annualisés progressent de 9,5 %, moins que les 10,2 % visés [4]."
  ],
  "sources": [
   {
    "short": "Adobe",
    "name": "Adobe, Investor Relations, calendrier des événements (conférence sur les résultats du T4 2026, 9 déc. 2026, 14 h heure du Pacifique)",
    "url": "https://www.adobe.com/uk/investor-relations.html"
   },
   {
    "short": "Morningstar (Business Wire)",
    "name": "Morningstar, reprise du communiqué Business Wire « Adobe Reports Record Q3 Results », 10 sept. 2026",
    "url": "https://www.morningstar.com/news/business-wire/20260910832552/adobe-reports-record-q3-results"
   },
   {
    "short": "Adobe (SEC)",
    "name": "Adobe, communiqué des résultats du 4e trimestre 2026 (SEC), 9 déc. 2026",
    "url": "https://www.sec.gov/Archives/edgar/data/796343/000079634326000177/adbeex991q426.htm"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Earnings call transcript: Adobe beats Q4 2026 estimates but stock falls », déc. 2026",
    "url": "https://ph.investing.com/news/stock-market-news/earnings-call-transcript-adobe-beats-q4-2026-estimates-but-stock-falls-93CH-2745407"
   },
   {
    "short": "Rapid Trade View",
    "name": "Rapid Trade View, « Adobe (ADBE) Q4 FY2026 Earnings », déc. 2026",
    "url": "https://www.rapidtradeview.trade/earnings/reports/adbe-2026-q4"
   }
  ],
  "verdict": "mitige"
 },
 {
  "id": "costco-t1-2027",
  "company": "Costco",
  "ticker": "COST",
  "country": "US",
  "sector": "Distribution",
  "date": "2026-12-10",
  "time": "close",
  "period": "T1 de l'exercice 2027 (automne 2026)",
  "lines": [
   {
    "label": "Chiffre d'affaires",
    "unit": "Md$",
    "exp": 75.69,
    "act": 75.77,
    "prev": 67.31,
    "src": 4
   },
   {
    "label": "Bénéfice par action",
    "unit": "$",
    "act": 5.66,
    "prev": 4.5,
    "src": 3
   }
  ],
  "summary": "Costco dépasse de peu les ventes attendues ; les clients viennent plus souvent et dépensent plus [3][4].",
  "points": [
   "Chiffre d'affaires de 75,77 milliards de dollars, contre 75,69 attendus par FactSet et 67,31 un an plus tôt [4].",
   "Bénéfice de 5,66 dollars par action, aidé par des gains fiscaux et des droits de douane remboursés ; sans eux, la hausse est de 13,6 % [3].",
   "Ventes à magasins comparables : +11 %, et +7,7 % sans l'effet de l'essence et des monnaies [3].",
   "Les ventes en ligne grimpent de 19,6 % [3]."
  ],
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
   },
   {
    "short": "Costco",
    "name": "Costco, « Costco Wholesale Corporation Reports First Quarter Fiscal Year 2027 Operating Results », 10 déc. 2026",
    "url": "https://investor.costco.com/news/news-details/2026/Costco-Wholesale-Corporation-Reports-First-Quarter-Fiscal-Year-2027-Operating-Results/default.aspx"
   },
   {
    "short": "Blacklitt",
    "name": "Blacklitt, « Costco Q1 FY2027 Results: Net Income $2.51 Billion on Revenue of $75.77 Billion », déc. 2026",
    "url": "https://blacklitt.com/insights/costco-q1-fy2027-results"
   }
  ],
  "verdict": "mieux"
 },
 {
  "id": "oracle-t2-2027",
  "company": "Oracle",
  "ticker": "ORCL",
  "country": "US",
  "sector": "Logiciels et cloud",
  "date": "2026-12-14",
  "time": "close",
  "period": "T2 de l'exercice 2027 (septembre-novembre 2026)",
  "lines": [
   {
    "label": "Chiffre d'affaires",
    "unit": "Md$",
    "exp": 21.32,
    "act": 22.1,
    "src": 5
   },
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$",
    "exp": 1.89,
    "act": 2.04,
    "src": 5
   }
  ],
  "guidance": {
   "dir": "maintenu",
   "text": "Au moins 90 milliards de dollars de ventes et 8,10 dollars de bénéfice ajusté par action sur l'exercice 2027 [5]."
  },
  "summary": "Oracle bat les attentes sur les ventes et le bénéfice, mais son carnet de commandes recule et ses chantiers brûlent beaucoup d'argent [4][6].",
  "points": [
   "Chiffre d'affaires de 22,1 milliards de dollars, +38 % sur un an [4].",
   "Les revenus de l'infrastructure cloud bondissent de 146 %, à 10 milliards [4].",
   "Le carnet de commandes tombe à 638 milliards de dollars, contre 664 au trimestre précédent [6].",
   "La trésorerie fond de 24,4 milliards de dollars sur le trimestre, à cause de 30,8 milliards d'investissements [6]."
  ],
  "sources": [
   {
    "short": "Yahoo Finance",
    "name": "Yahoo Finance, « Dear Oracle Stock Fans, Mark Your Calendars for December 14 » (déc. 2026)",
    "url": "https://finance.yahoo.com/technology/ai/articles/dear-oracle-stock-fans-mark-152946203.html"
   },
   {
    "short": "El Fondo",
    "name": "El Fondo, « Oracle reports second-quarter results on Monday » (aperçu du T2 2027)",
    "url": "https://www.el-fondo.com/en/news/oracle-reports-second-quarter-results-on-monday"
   },
   {
    "short": "MarketBeat",
    "name": "MarketBeat, « Oracle (NYSE:ORCL) Updates Q2 2027 Earnings Guidance » (10 sept. 2026)",
    "url": "https://www.marketbeat.com/instant-alerts/guidance-oracle-nyse-orcl-updates-q2-2027-earnings-guidance-2026-09-10/"
   },
   {
    "short": "Oracle",
    "name": "Oracle, « Oracle Announces Strong Q2 Results, Beating Revenue Guidance by Nearly $1 Billion », 14 déc. 2026",
    "url": "https://www.oracle.com/news/announcement/q2fy27-earnings-release-2026-12-14/"
   },
   {
    "short": "Vested Finance",
    "name": "Vested Finance, « Oracle Q2 FY2027 results: $638B backlog, cash flow », déc. 2026",
    "url": "https://vestedfinance.com/blog/us-stocks/oracle-q2-fy2027-results-cloud-revenue-jumps-80-free-cash-flow-falls/"
   },
   {
    "short": "Every Megawatt",
    "name": "Every Megawatt, « Oracle Q2 FY27: RPO Drops to $638B », déc. 2026",
    "url": "https://everymegawatt.com/oracle-q2-fy27-earnings-rpo-638b-fcf-burn"
   }
  ],
  "verdict": "mitige"
 },
 {
  "id": "micron-t1-2027",
  "company": "Micron",
  "ticker": "MU",
  "country": "US",
  "sector": "Puces et IA",
  "date": "2026-12-17",
  "time": "close",
  "period": "T1 de l'exercice 2027 (septembre-novembre 2026)",
  "lines": [
   {
    "label": "Chiffre d'affaires",
    "unit": "Md$",
    "exp": 62.12,
    "act": 63.61,
    "src": 4
   },
   {
    "label": "Bénéfice par action ajusté",
    "unit": "$",
    "exp": 38.34,
    "act": 39.93,
    "src": 4
   }
  ],
  "guidance": {
   "dir": "releve",
   "text": "68 milliards de dollars de ventes visés au prochain trimestre, à 1,5 milliard près, contre 67,64 attendus par LSEG [4]."
  },
  "summary": "Micron signe le meilleur trimestre de son histoire et fait mieux que prévu, mais l'action recule : la croissance ralentit [3][4].",
  "points": [
   "Chiffre d'affaires record de 63,61 milliards de dollars, plus du quadruple d'il y a un an [3].",
   "Bénéfice ajusté de 39,93 dollars par action, pour 38,34 attendus par LSEG [4].",
   "Marge brute ajustée de 86,7 % : la rareté des mémoires pour l'IA fait grimper les prix [5].",
   "Le conseil ajoute 36 milliards de dollars au programme de rachat d'actions [4]."
  ],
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
   },
   {
    "short": "Micron (Yahoo Finance)",
    "name": "Micron Technology, « Reports Record Results for the First Quarter of Fiscal 2027 », via Yahoo Finance, 17 déc. 2026",
    "url": "https://finance.yahoo.com/technology/articles/micron-technology-inc-reports-record-210100143.html"
   },
   {
    "short": "Traders Agency",
    "name": "Traders Agency, « Micron Beats Fiscal Q1 2027 Estimates, Lifts Buyback by $36 Billion », déc. 2026",
    "url": "https://tradersagency.com/blog/micron-beats-fiscal-q1-2027-estimates-lifts-buyback-by-dollar36-billion"
   },
   {
    "short": "Shattered",
    "name": "Shattered.io, « Micron Q1 FY2027 Earnings: $63.61B Revenue, 87% Margin », déc. 2026",
    "url": "https://shattered.io/micron-q1-fy2027-earnings-63-61-billion-revenue-87-percent-margin-dec-18/"
   }
  ],
  "verdict": "mieux"
 },
 {
  "id": "accenture-t1-2027",
  "company": "Accenture",
  "ticker": "ACN",
  "country": "IE",
  "sector": "Conseil et services informatiques",
  "date": "2026-12-17",
  "time": "open",
  "period": "T1 de l'exercice 2027 (septembre-novembre 2026)",
  "lines": [
   {
    "label": "Chiffre d'affaires",
    "unit": "Md$",
    "exp": 19.4,
    "act": 19.4,
    "src": 3
   },
   {
    "label": "Bénéfice par action",
    "unit": "$",
    "act": 4.06,
    "prev": 3.94,
    "src": 3
   }
  ],
  "guidance": {
   "dir": "maintenu",
   "text": "Croissance annuelle de 3 à 6 % hors effet des monnaies, inchangée [3]."
  },
  "summary": "Accenture fait un peu mieux que prévu sur le bénéfice et garde ses objectifs annuels [3][4].",
  "points": [
   "Chiffre d'affaires de 19,4 milliards de dollars, +4 % en dollars [3].",
   "Bénéfice de 4,06 dollars par action, contre 3,94 ajusté un an plus tôt, et 2,8 % au-dessus des prévisions selon Investing.com [3][4].",
   "Nouvelles commandes de 21,5 milliards de dollars, +2 % [3]."
  ],
  "sources": [
   {
    "short": "Accenture",
    "name": "Accenture, « Accenture to Announce First-Quarter Fiscal 2027 Results » (communiqué, 1er déc. 2026)",
    "url": "https://newsroom.accenture.com/news/2026/accenture-to-announce-first-quarter-fiscal-2027-results"
   },
   {
    "short": "MarketBeat",
    "name": "MarketBeat, « Accenture (ACN) Earnings Date and Reports »",
    "url": "https://www.marketbeat.com/stocks/NYSE/ACN/earnings/"
   },
   {
    "short": "Business Wire (Accenture)",
    "name": "Accenture, « Accenture Reports First-Quarter Fiscal 2027 Results », Business Wire, 17 déc. 2026",
    "url": "https://www.businesswire.com/news/home/20261217903480/en/Accenture-Reports-First-Quarter-Fiscal-2027-Results"
   },
   {
    "short": "Investing.com",
    "name": "Investing.com, « Earnings call transcript: Accenture tops Q1 2027 estimates as shares rise premarket », déc. 2026",
    "url": "https://za.investing.com/news/stock-market-news/earnings-call-transcript-accenture-tops-q1-2027-estimates-as-shares-rise-premarket-93CH-4634028"
   }
  ],
  "verdict": "mieux"
 },
 {
  "id": "nike-t2-2027",
  "company": "Nike",
  "ticker": "NKE",
  "country": "US",
  "sector": "Vêtements de sport",
  "date": "2026-12-17",
  "time": "close",
  "period": "T2 de l'exercice 2027 (septembre-novembre 2026)",
  "lines": [
   {
    "label": "Chiffre d'affaires",
    "unit": "Md$",
    "exp": 11.15,
    "act": 11.02,
    "src": 4
   },
   {
    "label": "Bénéfice par action",
    "unit": "$",
    "exp": 0.38,
    "act": 0.37,
    "src": 4
   }
  ],
  "guidance": {
   "dir": "maintenu",
   "text": "Baisse des ventes d'environ 7 à 9 % sur l'année, et 1,15 à 1,35 dollar de bénéfice ajusté par action [4]."
  },
  "summary": "Les ventes de Nike reculent de 11 %, dans toutes les grandes régions, et l'action s'approche de son plus bas de l'année [3][4].",
  "points": [
   "Chiffre d'affaires de 11,02 milliards de dollars, en baisse de 11 % sur un an [3].",
   "Bénéfice net de 543 millions de dollars, −31 %, soit 0,37 dollar par action pour 0,38 attendu par LSEG [3][4].",
   "Plusieurs banques ont abaissé leur objectif de cours, dont UBS, de 33 à 32 dollars [5]."
  ],
  "sources": [
   {
    "short": "Nike",
    "name": "NIKE, Inc., « NIKE, Inc. Announces Second Quarter Fiscal 2027 Earnings and Conference Call » (communiqué, 20 nov. 2026)",
    "url": "https://investors.nike.com/news-events/press-releases/detail/580/nike-inc-announces-second-quarter-fiscal-2027-earnings-and-conference-call"
   },
   {
    "short": "Stockhouse",
    "name": "Stockhouse, reprise du communiqué de Nike (20 nov. 2026)",
    "url": "https://stockhouse.com/news/press-releases/2026/11/20/nike-inc-announces-second-quarter-fiscal-2027-earnings-and-conference-call"
   },
   {
    "short": "Nike",
    "name": "Nike, « NIKE, Inc. Reports Fiscal 2027 Second Quarter Results », 17 déc. 2026",
    "url": "https://about.nike.com/en/newsroom/releases/nike-inc-reports-fiscal-2027-second-quarter-results"
   },
   {
    "short": "CNBC",
    "name": "CNBC, « Nike misses earnings and revenue estimates as sales drop in all key markets », 17 déc. 2026",
    "url": "https://www.cnbc.com/2026/12/17/nike-nke-q2-2027-earnings.html"
   },
   {
    "short": "Benzinga",
    "name": "Benzinga, « Nike Analysts Slash Their Forecasts Following Downbeat Q2 Results », 18 déc. 2026",
    "url": "https://www.benzinga.com/analyst-stock-ratings/price-target/26/12/64304341/nike-analysts-slash-their-forecasts-following-downbeat-q2-results"
   }
  ],
  "verdict": "moins",
  "move": {
   "value": "−4,2 %",
   "text": "environ, vendredi 18 décembre, à 32,57 dollars [5]"
  }
 },
 {
  "id": "jpmorgan-t4-2026",
  "company": "JPMorgan Chase",
  "ticker": "JPM",
  "country": "US",
  "sector": "Banque",
  "date": "2027-01-14",
  "time": "open",
  "period": "T4 2026 (octobre-décembre 2026)",
  "lines": [
   {
    "label": "Bénéfice par action",
    "unit": "$",
    "exp": 5.84,
    "src": 1
   }
  ],
  "summary": "La première banque américaine ouvre la saison des résultats : ses comptes diront si les ménages et les entreprises remboursent toujours leurs crédits, avec des taux au plus haut [1].",
  "points": [
   "Résultats attendus le jeudi 14 janvier avant l'ouverture de Wall Street [1].",
   "Les calendriers boursiers situent le bénéfice attendu entre 5,82 et 5,86 dollars par action [1][2].",
   "On regardera les provisions pour crédits impayés et la prévision de revenus d'intérêts pour 2027."
  ],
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
  "id": "citigroup-t4-2026",
  "company": "Citigroup",
  "ticker": "C",
  "country": "US",
  "sector": "Banque",
  "date": "2027-01-14",
  "time": "open",
  "period": "T4 2026 (octobre-décembre 2026)",
  "lines": [
   {
    "label": "Bénéfice par action",
    "unit": "$",
    "exp": 2.34,
    "src": 1
   }
  ],
  "summary": "La plus internationale des grandes banques américaines publie le même matin que JPMorgan : un bon test pour le crédit hors des États-Unis [2].",
  "points": [
   "Résultats attendus le jeudi 14 janvier avant l'ouverture de Wall Street [2].",
   "Le bénéfice attendu varie selon les calendriers : 2,34 dollars par action selon Investing.com, 2,23 selon ETA Investing [1][3]."
  ],
  "sources": [
   {
    "short": "Investing.com",
    "name": "Investing.com, « Stocks with strong January 2027 catalysts: earnings, FDA dates and more » (décembre 2026)",
    "url": "https://www.investing.com/news/stock-market-news/stocks-with-strong-january-2027-catalysts-earnings-fda-dates-and-more-93CH-5067934"
   },
   {
    "short": "CM Elite Group",
    "name": "CM Elite Group, « Earnings Season Explained: Dates, Bank Kickoff and Beat Rates »",
    "url": "https://www.cmelitegroup.com/knowledge-hub/earnings-season/"
   },
   {
    "short": "ETA Investing",
    "name": "ETA Investing, calendrier des résultats",
    "url": "https://etainv.com/earnings"
   }
  ]
 },
 {
  "id": "wells-fargo-t4-2026",
  "company": "Wells Fargo",
  "ticker": "WFC",
  "country": "US",
  "sector": "Banque",
  "date": "2027-01-14",
  "time": "open",
  "period": "T4 2026 (octobre-décembre 2026)",
  "lines": [
   {
    "label": "Bénéfice par action",
    "unit": "$",
    "exp": 1.86,
    "src": 1
   }
  ],
  "summary": "Wells Fargo prête surtout aux ménages américains : ses comptes montreront si les crédits immobiliers et les cartes de paiement sont toujours remboursés [2].",
  "points": [
   "Résultats attendus le jeudi 14 janvier avant l'ouverture de Wall Street [2].",
   "Les analystes attendent 1,86 dollar par action selon Investing.com [1]."
  ],
  "sources": [
   {
    "short": "Investing.com",
    "name": "Investing.com, « Stocks with strong January 2027 catalysts: earnings, FDA dates and more » (décembre 2026)",
    "url": "https://www.investing.com/news/stock-market-news/stocks-with-strong-january-2027-catalysts-earnings-fda-dates-and-more-93CH-5067934"
   },
   {
    "short": "CM Elite Group",
    "name": "CM Elite Group, « Earnings Season Explained: Dates, Bank Kickoff and Beat Rates »",
    "url": "https://www.cmelitegroup.com/knowledge-hub/earnings-season/"
   }
  ]
 },
 {
  "id": "bank-of-america-t4-2026",
  "company": "Bank of America",
  "ticker": "BAC",
  "country": "US",
  "sector": "Banque",
  "date": "2027-01-15",
  "time": "open",
  "period": "T4 2026 (octobre-décembre 2026)",
  "lines": [
   {
    "label": "Bénéfice par action",
    "unit": "$",
    "exp": 1.12,
    "src": 1
   }
  ],
  "summary": "La deuxième banque américaine publie un jour après ses rivales : on verra ce que lui rapportent des taux élevés [2].",
  "points": [
   "Résultats attendus le vendredi 15 janvier [2].",
   "Le bénéfice attendu est de 1,12 dollar par action selon Investing.com et de 1,11 selon ETA Investing [1][3]."
  ],
  "sources": [
   {
    "short": "Investing.com",
    "name": "Investing.com, « Stocks with strong January 2027 catalysts: earnings, FDA dates and more » (décembre 2026)",
    "url": "https://www.investing.com/news/stock-market-news/stocks-with-strong-january-2027-catalysts-earnings-fda-dates-and-more-93CH-5067934"
   },
   {
    "short": "CM Elite Group",
    "name": "CM Elite Group, « Earnings Season Explained: Dates, Bank Kickoff and Beat Rates »",
    "url": "https://www.cmelitegroup.com/knowledge-hub/earnings-season/"
   },
   {
    "short": "ETA Investing",
    "name": "ETA Investing, calendrier des résultats",
    "url": "https://etainv.com/earnings"
   }
  ]
 }
];
