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
    "id": "nvidia-t3-2027",
    "company": "Nvidia",
    "ticker": "NVDA",
    "country": "US",
    "sector": "Puces et IA",
    "date": "2026-11-17",
    "time": "close",
    "period": "T3 de l'exercice 2027 (août-octobre 2026)",
    "lines": [
      {
        "label": "Chiffre d'affaires",
        "unit": "Md$",
        "exp": 108.8,
        "act": 115.8,
        "src": 1
      },
      {
        "label": "Bénéfice par action ajusté",
        "unit": "$",
        "exp": 2.49,
        "act": 2.68,
        "src": 2
      },
      {
        "label": "Objectif de chiffre d'affaires au T4",
        "unit": "Md$",
        "exp": 125,
        "act": 130,
        "src": 5
      }
    ],
    "verdict": "mieux",
    "guidance": {
      "dir": "releve",
      "text": "Nvidia vise 130 milliards de dollars de chiffre d'affaires au trimestre suivant, à 3 % près, sans compter aucune vente de puces pour centres de données en Chine [7], au-dessus des quelque 125 milliards attendus [5]. La marge brute visée recule à 71-72 %, contre 74,8 % ce trimestre [7], et la croissance attendue pour l'exercice 2028 passe à environ 75 %, contre 70 % auparavant [4][6]."
    },
    "move": {
      "value": "+4 %",
      "text": "dans les échanges après la clôture selon CNBC [6], plus de 3 % selon Zonebourse [4]"
    },
    "summary": "Pour son premier trimestre sans Jensen Huang, Nvidia pulvérise les attentes avec un chiffre d'affaires doublé sur un an et un objectif de 130 milliards de dollars pour le trimestre suivant [3][4][7].",
    "points": [
      "Chiffre d'affaires de 115,8 milliards de dollars, en hausse de 103 % sur un an et de 20 % sur un trimestre [3], contre environ 108,8 milliards attendus selon MarketBeat et 109,1 milliards selon LSEG [1][6].",
      "Les centres de données, où Nvidia vend ses puces pour l'intelligence artificielle, pèsent 107,6 milliards de dollars, en hausse de 110 % sur un an [3].",
      "Le bénéfice par action ajusté ressort à 2,68 dollars, contre 2,49 dollars attendus selon Zacks et 2,48 dollars selon LSEG ; selon les normes comptables américaines (GAAP), il est de 2,70 dollars [3][2][6].",
      "L'objectif du quatrième trimestre, 130 milliards de dollars à 3 % près, dépasse les quelque 125 milliards attendus, même sans la Chine [5][7]. Nvidia ajoute aussi 150 milliards de dollars à son programme de rachat d'actions [9].",
      "C'est la directrice financière Colette Kress, patronne par intérim depuis le départ de Jensen Huang le 12 novembre, qui a présenté les comptes [4][10]. Le titre avait reculé d'environ 25 % en novembre avant la publication [8]."
    ],
    "sources": [
      {
        "short": "Yahoo Finance",
        "name": "Yahoo Finance (Barchart), « What to Expect From NVIDIA's Next Quarterly Earnings Report », nov. 2026",
        "url": "https://finance.yahoo.com/markets/stocks/articles/expect-nvidias-next-quarterly-earnings-151739351.html"
      },
      {
        "short": "Zacks",
        "name": "Zacks via TradingView, « NVIDIA Gears Up for Q3 Earnings », nov. 2026",
        "url": "https://www.tradingview.com/news/zacks:58c899221094b:0-nvidia-gears-up-for-q3-earnings-should-investors-buy-the-stock/"
      },
      {
        "short": "Nvidia",
        "name": "Nvidia, « NVIDIA Announces Financial Results for Third Quarter Fiscal 2027 » (communiqué), 17 nov. 2026",
        "url": "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-third-quarter-fiscal-2027"
      },
      {
        "short": "Zonebourse",
        "name": "Zonebourse, « Dans la tourmente, Nvidia publie des résultats rutilants, prévisions relevées », 17 nov. 2026",
        "url": "https://www.zonebourse.com/actualite-bourse/dans-la-tourmente-nvidia-publie-des-resultats-rutilants-previsions-relevees-ce785edcdf8ff423"
      },
      {
        "short": "Yahoo Finance",
        "name": "Yahoo Finance France, « Le dernier trimestre de Jensen Huang dépasse les prévisions : l'action Nvidia peut-elle rebondir sans lui ? », 17 nov. 2026",
        "url": "https://fr.finance.yahoo.com/actualites/dernier-trimestre-jensen-huang-d%C3%A9passe-214126235.html"
      },
      {
        "short": "CNBC",
        "name": "CNBC, « Stock futures rise as Nvidia gains on earnings beat and solid outlook: Live updates », 17 nov. 2026",
        "url": "https://www.cnbc.com/2026/11/17/stock-market-today-live-updates.html"
      },
      {
        "short": "Stock Titan",
        "name": "Stock Titan, « NVIDIA expects $130 billion, plus or minus 3%, next quarter and assumes no data center compute revenue from China », 17 nov. 2026",
        "url": "https://www.stocktitan.net/news/NVDA/nvidia-announces-financial-results-for-third-quarter-fiscal-fpx9dw5egxqa.html"
      },
      {
        "short": "Investing.com",
        "name": "Investing.com France, « Les futures américains bondissent après les résultats de Nvidia », 17 nov. 2026",
        "url": "https://fr.investing.com/news/stock-market-news/les-futures-americains-bondissent-apres-les-resultats-de-nvidia-3701486"
      },
      {
        "short": "CoinDesk",
        "name": "CoinDesk, « Nvidia shares rise after big earnings beat, 2028 outlook raise despite leadership uncertainty », 17 nov. 2026",
        "url": "https://www.coindesk.com/markets/2026/11/17/nvidia-tops-estimates-issues-strong-guidance-adds-usd150-billion-to-buyback-authorization"
      },
      {
        "short": "Nvidia",
        "name": "Nvidia, « NVIDIA Announces CEO Transition » (communiqué), 12 nov. 2026",
        "url": "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition"
      },
      {
        "short": "Boursorama",
        "name": "Boursorama (Reuters), « La semaine à venir à Wall Street : les résultats de Nvidia et l'introduction en bourse d'Anthropic… », 13 nov. 2026",
        "url": "https://www.boursorama.com/bourse/actualites/la-semaine-a-venir-a-wall-street-les-resultats-de-nvidia-et-l-introduction-en-bourse-d-anthropic-mettent-a-l-epreuve-un-secteur-de-l-ia-en-pleine-effervescence-9d0368751163fed3759e651cd72c6849"
      }
    ]
  },
  {
    "id": "home-depot-t3-2026",
    "company": "Home Depot",
    "ticker": "HD",
    "country": "US",
    "sector": "Distribution (bricolage)",
    "date": "2026-11-17",
    "time": "open",
    "period": "T3 2026",
    "lines": [
      {
        "label": "Chiffre d'affaires",
        "unit": "Md$",
        "exp": 42.8,
        "act": 43.4,
        "src": 1
      },
      {
        "label": "Bénéfice par action ajusté",
        "unit": "$",
        "exp": 3.84,
        "act": 3.86,
        "prev": 3.74,
        "src": 4
      }
    ],
    "verdict": "mieux",
    "guidance": {
      "dir": "maintenu",
      "text": "Home Depot resserre ses objectifs annuels sans les relever : environ 4,5 % de croissance des ventes (contre 2,5 à 4,5 % avant), environ 1,4 % pour les ventes à magasins comparables (contre 0 à 2 %) et environ 2 % de hausse du bénéfice par action ajusté (contre 0 à 4 %) [6][4]. Un objectif de bénéfice jugé sous les attentes de Wall Street [6]."
    },
    "move": {
      "value": "−3 %",
      "text": "l'action a perdu plus de 3 % après l'annonce selon CNBC [4], après un recul d'environ 2 % avant l'ouverture selon Boursorama (Reuters) [5]"
    },
    "summary": "Home Depot bat de peu les attentes grâce à ses meilleures ventes comparables en quatre ans, mais un objectif de bénéfice prudent et la nomination d'un nouveau patron font reculer l'action [3][4][6].",
    "points": [
      "Chiffre d'affaires de 43,4 milliards de dollars, en hausse de 4,9 % sur un an [3], contre 42,8 milliards attendus selon MarketBeat et 42,72 milliards selon Zacks [1][7].",
      "Le bénéfice par action ajusté ressort à 3,86 dollars, contre 3,84 dollars attendus et 3,74 dollars un an plus tôt ; selon les normes comptables américaines (GAAP), il est de 3,72 dollars, contre 3,62 [3][4]. Zacks, qui attendait 3,81 dollars, parle de résultat « conforme » [2][7].",
      "Les ventes à magasins comparables progressent de 2,2 %, la meilleure hausse en quatre ans selon le groupe : moins de passages en caisse (−0,5 %), mais un panier moyen en hausse de 3 % [3]. Les ventes en ligne comparables gagnent environ 13 % [4].",
      "Le directeur financier Richard McPhail est nommé directeur général ; Ann-Marie Campbell devient présidente et directrice des opérations, et Jordan Broggi remplace Richard McPhail aux finances [5][8].",
      "Les objectifs annuels sont resserrés : ventes au plus haut de l'ancienne fourchette, mais ventes comparables et bénéfice au milieu, ce qui a déçu les investisseurs [6][4]."
    ],
    "sources": [
      {
        "short": "MarketBeat",
        "name": "MarketBeat, « Home Depot (HD) Set to Post Earnings on Tuesday », 10 nov. 2026",
        "url": "https://www.marketbeat.com/instant-alerts/upcoming-home-depot-hd-set-to-post-earnings-on-tuesday-2026-11-10/"
      },
      {
        "short": "Yahoo Finance",
        "name": "Yahoo Finance (Zacks), « Home Depot Pre-Q3 Earnings: Should You Buy or Stay Cautious? », nov. 2026",
        "url": "https://finance.yahoo.com/markets/stocks/articles/home-depot-pre-q3-earnings-135400927.html"
      },
      {
        "short": "Home Depot",
        "name": "Home Depot, « The Home Depot Announces Third Quarter Fiscal 2026 Results; Updates Fiscal 2026 Guidance » (communiqué), 17 nov. 2026",
        "url": "https://ir.homedepot.com/news-releases/2026/11-17-2026-110221331"
      },
      {
        "short": "CNBC",
        "name": "CNBC, « Home Depot names Richard McPhail as new CEO, beats earnings expectations », 17 nov. 2026",
        "url": "https://www.cnbc.com/2026/11/17/home-depot-hd-q3-earnings-2026.html"
      },
      {
        "short": "Boursorama",
        "name": "Boursorama (Reuters), « Home Depot nomme McPhail, un cadre de l'entreprise, au poste de directeur général dans un contexte de faiblesse des dépenses de consommation », 17 nov. 2026",
        "url": "https://www.boursorama.com/bourse/actualites/home-depot-nomme-mcphail-un-cadre-de-l-entreprise-au-poste-de-directeur-general-dans-un-contexte-de-faiblesse-des-depenses-de-consommation-ecf4dbb667b6d1ad6fd85a1057fdfcf5"
      },
      {
        "short": "Benzinga",
        "name": "Benzinga, « Why Is Home Depot Stock Falling Tuesday? », 17 nov. 2026",
        "url": "https://www.benzinga.com/markets/earnings/26/11/63340816/home-depot-taps-cfo-richard-mcphail-to-lead-narrows-profit-outlook"
      },
      {
        "short": "Yahoo Finance",
        "name": "Yahoo Finance (Zacks), « Home Depot Q3 Earnings Meet Estimates, Sales Beat on Comps Growth », 17 nov. 2026",
        "url": "https://finance.yahoo.com/markets/stocks/articles/home-depot-q3-earnings-meet-154400748.html"
      },
      {
        "short": "Investing.com",
        "name": "Investing.com France, « Home Depot nomme son directeur financier McPhail comme prochain PDG », 17 nov. 2026",
        "url": "https://fr.investing.com/news/earnings/home-depot-nomme-son-directeur-financier-mcphail-comme-prochain-pdg-3699918"
      }
    ]
  },
  {
    "id": "target-t3-2026",
    "company": "Target",
    "ticker": "TGT",
    "country": "US",
    "sector": "Distribution",
    "date": "2026-11-18",
    "time": "open",
    "period": "T3 2026 (août-octobre 2026)",
    "lines": [
      {
        "label": "Chiffre d'affaires",
        "unit": "Md$",
        "act": 27.1,
        "prev": 25.3,
        "src": 1
      },
      {
        "label": "Ventes à magasins comparables",
        "unit": "%",
        "exp": 3.8,
        "act": 5.6,
        "src": 3
      },
      {
        "label": "Bénéfice par action ajusté",
        "unit": "$",
        "exp": 2.07,
        "act": 2.65,
        "prev": 1.78,
        "src": 4
      }
    ],
    "verdict": "mieux",
    "guidance": {
      "dir": "releve",
      "text": "Target vise désormais un bénéfice par action ajusté de 10,65 à 11,40 dollars sur l'année, contre 9,90 à 10,90 dollars auparavant, dont environ 2,14 dollars de remboursements de droits de douane déjà comptabilisés [10]. La croissance des ventes annuelles est relevée à environ 6 % [10][8], et le groupe dit que ses ventes de novembre accélèrent par rapport à octobre [8]."
    },
    "move": {
      "value": "+6 %",
      "text": "l'action gagnait 6,1 % en séance mercredi selon MarketBeat [6], plus de 5 % selon GuruFocus [7], après un début de matinée hésitant selon Investing.com [4]"
    },
    "summary": "Target signe ses meilleures ventes depuis plus de cinq ans, porté par le retour des clients en magasin, et relève ses objectifs avant les fêtes [5][1][10].",
    "points": [
      "Chiffre d'affaires d'environ 27,1 milliards de dollars, en hausse de 7,1 % sur un an [1][2] : la plus forte croissance des ventes depuis plus de cinq ans, selon AP cité par Quartz [5].",
      "Les ventes à magasins comparables progressent de 5,6 % (4,6 % en magasin, 9,8 % en ligne) [10][11], contre environ 3,8 % attendus selon StreetAccount, cité par CNBC [3]. La fréquentation augmente d'environ 5 % [11].",
      "Le bénéfice par action, ajusté comme publié, est de 2,65 dollars, contre 1,78 dollar ajusté un an plus tôt [10]. Il comprend 301 millions de dollars avant impôts (0,50 dollar par action) de remboursements de droits de douane [1][10].",
      "Même sans ces remboursements, le bénéfice ajusté (2,15 dollars) dépasse les attentes : 2,07 dollars selon Investing.com, 2,05 dollars selon Zacks et AP [4][9][5].",
      "Le patron Michael Fiddelke, qui pilote le redressement de l'enseigne, voit l'action progresser de plus de 60 % depuis le début de l'année, selon CNBC [3]."
    ],
    "sources": [
      {
        "short": "Target",
        "name": "Target, « Target Corporation Reports Third Quarter Earnings » (communiqué), 18 nov. 2026",
        "url": "https://corporate.target.com/press/release/2026/11/target-corporation-reports-third-quarter-earnings"
      },
      {
        "short": "SEC",
        "name": "Target Corporation, formulaire 8-K (communiqué du troisième trimestre 2026), sec.gov, 18 nov. 2026",
        "url": "https://www.sec.gov/Archives/edgar/data/0000027419/000002741926000051/a2026q3ex-99.htm"
      },
      {
        "short": "CNBC",
        "name": "CNBC, « Target (TGT) Q3 2026 earnings », 18 nov. 2026",
        "url": "https://www.cnbc.com/2026/11/18/target-tgt-q3-2026-earnings.html"
      },
      {
        "short": "Investing.com",
        "name": "Investing.com, « Earnings call transcript: Target beats Q3 2026 estimates as sales accelerate », 18 nov. 2026",
        "url": "https://www.investing.com/news/transcripts/earnings-call-transcript-target-beats-q3-2026-estimates-as-sales-accelerate-93CH-5036340"
      },
      {
        "short": "Quartz",
        "name": "Quartz (AP), « Target posted best sales growth in over five years in Q3 2026 earnings », 18 nov. 2026",
        "url": "https://qz.com/target-earnings-sales-growth-forecast-raised-111826"
      },
      {
        "short": "MarketBeat",
        "name": "MarketBeat, « Target (NYSE:TGT) Shares Climb 6.1% on Earnings Beat », 18 nov. 2026",
        "url": "https://www.marketbeat.com/instant-alerts/price-target-nyse-tgt-shares-climb-61-on-earnings-beat-2026-11-18/"
      },
      {
        "short": "GuruFocus",
        "name": "GuruFocus, « Target (TGT) Shares Rise Over 5% After Strong Q3 Results Beat Expectations », 18 nov. 2026",
        "url": "https://www.gurufocus.com/news/9208236/target-tgt-shares-rise-over-5-after-strong-q3-results-beat-expectations"
      },
      {
        "short": "Boursorama",
        "name": "Boursorama (Reuters), « Target aborde la période des fêtes avec des perspectives de ventes plus optimistes », 18 nov. 2026",
        "url": "https://www.boursorama.com/bourse/actualites/target-aborde-la-periode-des-fetes-avec-des-perspectives-de-ventes-plus-optimistes-2cdcea8d578821256913b03fe9044002"
      },
      {
        "short": "Yahoo Finance",
        "name": "Yahoo Finance (Zacks), « Target (TGT) Q3 Earnings and Revenues Beat Estimates », 18 nov. 2026",
        "url": "https://ca.finance.yahoo.com/news/target-tgt-q3-earnings-revenues-114001075.html"
      },
      {
        "short": "Target",
        "name": "Target, « Target Q3 2026 Earnings Highlights », 18 nov. 2026",
        "url": "https://corporate.target.com/news-features/article/2026/11/q3-2026-earnings"
      },
      {
        "short": "GuruFocus",
        "name": "GuruFocus, « Target Corp (TGT) (Q3 2026) Earnings Call Highlights: Comparable Sales Jump 5.6% as Traffic Accelerates and Guidance Rises », 18 nov. 2026",
        "url": "https://www.gurufocus.com/news/9208407/target-corp-tgt-q3-2026-earnings-call-highlights-comparable-sales-jump-56-as-traffic-accelerates-and-guidance-rises"
      }
    ]
  },
  {
    "id": "lowes-t3-2026",
    "company": "Lowe's",
    "ticker": "LOW",
    "country": "US",
    "sector": "Distribution (bricolage)",
    "date": "2026-11-18",
    "time": "open",
    "period": "T3 2026",
    "lines": [
      {
        "label": "Chiffre d'affaires",
        "unit": "Md$",
        "exp": 22.42,
        "act": 22.8,
        "prev": 20.8,
        "src": 3
      },
      {
        "label": "Bénéfice par action ajusté",
        "unit": "$",
        "exp": 2.87,
        "act": 3.1,
        "src": 2
      }
    ],
    "verdict": "mieux",
    "guidance": {
      "dir": "releve",
      "text": "Lowe's vise désormais environ 92,5 milliards de dollars de ventes sur l'année, contre 92,0 milliards auparavant, et des ventes à magasins comparables en hausse d'environ 0,5 %, au lieu d'une stabilité [5][7]. L'objectif de bénéfice par action ajusté, environ 12,25 dollars avec une marge opérationnelle ajustée d'environ 11,5 % [9], reste un peu sous les 12,28 dollars attendus selon Benzinga [10]."
    },
    "move": {
      "value": "+0,8 %",
      "text": "l'action montait de 1,66 dollar, à 222,12 dollars, en séance mercredi selon MarketBeat [9], après avoir cédé 0,8 % en matinée selon Schaeffer's [8] et 0,56 % avant l'ouverture selon Investing.com [7]"
    },
    "summary": "Lowe's bat les attentes et relève son objectif de ventes grâce au commerce en ligne et à ses rachats, mais le coup de pouce des remboursements de droits de douane et un marché du logement grippé tempèrent l'enthousiasme [5][6][8].",
    "points": [
      "Chiffre d'affaires de 22,8 milliards de dollars, en hausse de 9,3 % sur un an (20,8 milliards un an plus tôt) [5][12], contre 22,41 milliards attendus selon CNBC et 22,4 milliards selon Investing.com [6][7].",
      "Le bénéfice par action ajusté ressort à 3,10 dollars (+1,3 % sur un an) et à 2,98 dollars selon les normes comptables américaines (GAAP) [5], contre 2,88 dollars attendus selon CNBC et MarketBeat, 2,89 selon Investing.com [6][9][7].",
      "Ces deux chiffres comprennent 0,34 dollar par action de remboursements de droits de douane (IEEPA) [5] : sans eux, le bénéfice ajusté serait d'environ 2,76 dollars, sous le consensus.",
      "Les ventes à magasins comparables progressent de 1,8 %, sixième trimestre de hausse d'affilée selon Stock Titan [5][11], et les ventes en ligne bondissent de 17,4 % [5][12].",
      "Pour le quatrième trimestre, Lowe's attend des ventes comparables en légère hausse, freinées en janvier par la comparaison avec les achats liés aux tempêtes de l'an dernier [7]."
    ],
    "sources": [
      {
        "short": "Lowe's",
        "name": "Lowe's (PR Newswire via Finviz), « Lowe's Companies, Inc. to Host Third Quarter 2026 Earnings Conference Call on Nov. 18 », 11 nov. 2026",
        "url": "https://finviz.com/news/420806/lowes-companies-inc-to-host-third-quarter-2026-earnings-conference-call-on-nov-18"
      },
      {
        "short": "AAII",
        "name": "AAII, « What You Need to Know About Lowe's Companies, Inc.'s Q3 Earnings », nov. 2026",
        "url": "https://www.aaii.com/investingideas/article/534503-what-you-need-to-know-about-lowes-companies-incs-q3-earnings"
      },
      {
        "short": "Tiger Brokers",
        "name": "Tiger Brokers, « Earning Preview: Lowe's Q3 revenue is expected to increase by 7.70% », nov. 2026",
        "url": "https://www.itiger.com/news/1132260854"
      },
      {
        "short": "Zacks",
        "name": "Zacks, « What's Lowe's Probability of an Earnings Beat This Season? », nov. 2026",
        "url": "https://zacks.com/stock/news/3027978/what-s-lowe-s-probability-of-an-earnings-beat-this-season"
      },
      {
        "short": "Lowe's",
        "name": "Lowe's, « Lowe's Reports Third Quarter 2026 Sales And Earnings Results » (communiqué), 18 nov. 2026",
        "url": "https://corporate.lowes.com/newsroom/press-releases/lowes-reports-third-quarter-2026-sales-and-earnings-results"
      },
      {
        "short": "CNBC",
        "name": "CNBC, « Lowe's posts strong online sales, raises outlook despite slow housing market », 18 nov. 2026",
        "url": "https://www.cnbc.com/2026/11/18/lowes-low-q3-2026-earnings.html"
      },
      {
        "short": "Investing.com",
        "name": "Investing.com, « Earnings call transcript: Lowe's tops Q3 2026 estimates as sales rise », 18 nov. 2026",
        "url": "https://www.investing.com/news/transcripts/earnings-call-transcript-lowes-tops-q3-2026-estimates-as-sales-rise-93CH-5036540"
      },
      {
        "short": "Schaeffer's",
        "name": "Schaeffer's Investment Research, « Lowe's Stock Brushes Off Earnings Beat, Outlook Hike », 18 nov. 2026",
        "url": "https://www.schaeffersresearch.com/content/news/2026/11/18/lowes-brushes-off-q3-earnings-beat-outlook-hike"
      },
      {
        "short": "MarketBeat",
        "name": "MarketBeat, « Lowe's Companies (NYSE:LOW) Releases Earnings Results, Beats Estimates By $0.22 EPS », 18 nov. 2026",
        "url": "https://www.marketbeat.com/instant-alerts/earnings-lowes-companies-nyse-low-releases-earnings-results-beats-estimates-by-022-eps-2026-11-18/"
      },
      {
        "short": "Benzinga",
        "name": "Benzinga, « Lowe's Delivers Resilient Quarter Despite Challenging Housing Market », 18 nov. 2026",
        "url": "https://www.benzinga.com/markets/earnings/26/11/63382548/lowes-delivers-resilient-quarter-despite-challenging-housing-market"
      },
      {
        "short": "Stock Titan",
        "name": "Stock Titan, « Lowe's Q3 earnings: Sales rise 9.3% to $22.8B », 18 nov. 2026",
        "url": "https://www.stocktitan.net/news/LOW/lowe-s-reports-third-quarter-2026-sales-and-earnings-1dcu9fqyhwws.html"
      },
      {
        "short": "GuruFocus",
        "name": "GuruFocus, « Lowe's Companies Inc (LOW) (Q3 2026) Earnings Call Highlights: Sales Up 9.3% to $22.8 Billion as Online Growth Hits 17.4% », 18 nov. 2026",
        "url": "https://www.gurufocus.com/news/9208416/lowes-companies-inc-low-q3-2026-earnings-call-highlights-sales-up-93-to-228-billion-as-online-growth-hits-174"
      }
    ]
  },
  {
    "id": "tjx-t3-2027",
    "company": "TJX (T.J. Maxx)",
    "ticker": "TJX",
    "country": "US",
    "sector": "Distribution (déstockage)",
    "date": "2026-11-18",
    "time": "open",
    "period": "T3 de l'exercice 2027 (août-octobre 2026)",
    "lines": [
      {
        "label": "Chiffre d'affaires",
        "unit": "Md$",
        "exp": 15.81,
        "act": 16,
        "src": 1
      },
      {
        "label": "Bénéfice par action ajusté",
        "unit": "$",
        "exp": 1.33,
        "act": 1.34,
        "src": 1
      },
      {
        "label": "Ventes à magasins comparables",
        "unit": "%",
        "act": 4,
        "src": 6
      }
    ],
    "verdict": "mieux",
    "guidance": {
      "dir": "releve",
      "text": "TJX relève le bas de sa fourchette annuelle : 5,17 à 5,20 dollars de bénéfice par action ajusté, contre 5,15 à 5,20 auparavant, et 5,33 à 5,36 dollars en comptant les remboursements de droits de douane (contre 5,31 à 5,36) ; il vise désormais 4 % de hausse des ventes comparables, contre 3 à 4 % [6][10]. Pour le quatrième trimestre, il prévoit 1,42 à 1,45 dollar par action ajusté [6]."
    },
    "move": {
      "value": "hausse",
      "text": "le titre « s'envole » selon CNBC [8], après avoir progressé avant l'ouverture selon Chartmill [9]"
    },
    "summary": "Le roi du déstockage tient sa promesse : ventes comparables en hausse de 4 %, marge et bénéfice au-dessus de son plan, et objectif annuel relevé à l'approche des fêtes [6][8].",
    "points": [
      "Chiffre d'affaires d'environ 16 milliards de dollars, en hausse de 6 % sur un an [6][10], au-dessus des 15,81 milliards attendus selon Börse Express et des 15,86 milliards selon Benzinga [1][3].",
      "Le bénéfice par action ressort à 1,39 dollar (+9 %, contre 1,28 un an plus tôt) ; hors 0,05 dollar de remboursements de droits de douane, il est de 1,34 dollar (+5 %) [10], juste au-dessus des 1,33 dollar attendus selon Börse Express et au-dessus de la fourchette de 1,30 à 1,32 dollar que TJX s'était fixée [1][4].",
      "Les ventes à magasins comparables progressent de 4 %, dans toutes les divisions : +2 % chez Marmaxx (T.J. Maxx et Marshalls aux États-Unis) et +8 % à l'international [6][10].",
      "Chartmill juge le bénéfice « conforme » aux attentes, mais salue la hausse de la rentabilité [9] ; selon 24/7 Wall St., TJX bat les prévisions pour le sixième trimestre d'affilée [12].",
      "La marge avant impôts et le bénéfice par action dépassent le plan que s'était fixé l'entreprise, selon son communiqué [6][7]."
    ],
    "sources": [
      {
        "short": "Börse Express",
        "name": "Börse Express, « TJX Aktie: Q3-Zahlen kommen am 18. November », nov. 2026",
        "url": "https://www.boerse-express.com/news/articles/tjx-aktie-q3-zahlen-kommen-am-18-november-959218"
      },
      {
        "short": "Chartmill",
        "name": "Chartmill, « TJX Companies (TJX) Earnings & Revenue Estimates »",
        "url": "https://www.chartmill.com/stock/quote/TJX/estimates"
      },
      {
        "short": "Benzinga",
        "name": "Benzinga, « TJX Earnings Forecasts »",
        "url": "https://www.benzinga.com/quote/TJX/earnings-forecasts"
      },
      {
        "short": "Finviz",
        "name": "Finviz, « TJX Shares Fall as Third-Quarter Profit Forecast Misses Expectations », août 2026",
        "url": "https://finviz.com/news/383755/tjx-shares-fall-as-third-quarter-profit-forecast-misses-expectations"
      },
      {
        "short": "SentiSense",
        "name": "SentiSense, « TJX Beats Q2 Estimates and Raises FY2027 Outlook, Yet Shares Slip on Weak Q3 Guidance », 19 août 2026",
        "url": "https://app.sentisense.ai/stories/tjx-beats-q2-estimates-and-raises-fy2027-outlook-yet-shares-slip-on-weak-q3-guid-08192026"
      },
      {
        "short": "TJX",
        "name": "TJX (Business Wire), « The TJX Companies, Inc. Reports Q3 FY27 Results; Comp Sales Growth of 4%, Pretax Profit Margin, and Diluted Earnings Per Share All Above Plan » (communiqué), 18 nov. 2026",
        "url": "https://www.businesswire.com/news/home/20261117527150/en/The-TJX-Companies-Inc.-Reports-Q3-FY27-Results-Comp-Sales-Growth-of-4-Pretax-Profit-Margin-and-Diluted-Earnings-Per-Share-All-Above-Plan"
      },
      {
        "short": "SEC",
        "name": "TJX Companies, formulaire 8-K (communiqué du T3 de l'exercice 2027), sec.gov, nov. 2026",
        "url": "https://www.sec.gov/Archives/edgar/data/0000109198/000010919826000058/tjxq3fy27earningspressrele.htm"
      },
      {
        "short": "CNBC",
        "name": "CNBC Investing Club, « Off-price retailer TJX keeps its promise and the stock soars. We're satisfied, for now », 18 nov. 2026",
        "url": "https://www.cnbc.com/investingclub/2026/11/18/off-price-retailer-tjx-keeps-its-promise-and-the-stock-soars-were-satisfied-for-now.html"
      },
      {
        "short": "Chartmill",
        "name": "Chartmill, « TJX Companies (NYSE:TJX) Q3 Earnings In Line as Profitability Lifts Premarket Shares », 18 nov. 2026",
        "url": "https://www.chartmill.com/news/TJX/Chartmill-58884-TJX-Companies-NYSETJX-Q3-Earnings-In-Line-as-Profitability-Lifts-Premarket-Shares"
      },
      {
        "short": "Quantisnow",
        "name": "Quantisnow, « TJX Q3 EPS $1.39, up 9%, comps up 4%; adjusted EPS $1.34 beat plan; FY27 EPS guide $5.33-$5.36 incl. tariff refunds », 18 nov. 2026",
        "url": "https://www.quantisnow.com/insight/tjx-companies-inc-filed-sec-form-8-k-results-of-operations-6798309"
      },
      {
        "short": "Motley Fool",
        "name": "The Motley Fool, « TJX (TJX) Q3 2027 Earnings Call Transcript », 18 nov. 2026",
        "url": "https://www.fool.com/earnings/call-transcripts/2026/11/18/tjx-tjx-q3-2027-earnings-call-transcript/"
      },
      {
        "short": "24/7 Wall St.",
        "name": "24/7 Wall St., « TJX Companies beats Q3 2027 estimates for the sixth straight quarter », 18 nov. 2026",
        "url": "https://247wallst.com/cards/tjx-companies-q3-2027-earnings-tjx-01m7qgmydsz2rzayw8j50pj38d"
      }
    ]
  },
  {
    "id": "palo-alto-t1-2027",
    "company": "Palo Alto Networks",
    "ticker": "PANW",
    "country": "US",
    "sector": "Cybersécurité",
    "date": "2026-11-18",
    "period": "T1 de l'exercice 2027 (août-octobre 2026)",
    "lines": [
      {
        "label": "Chiffre d'affaires",
        "unit": "Md$",
        "exp": 3.31,
        "act": 3.44,
        "src": 6
      },
      {
        "label": "Bénéfice par action ajusté",
        "unit": "$",
        "exp": 0.97,
        "act": 1.05,
        "src": 6
      },
      {
        "label": "ARR « nouvelle génération »",
        "unit": "Md$",
        "act": 9.73,
        "src": 6
      }
    ],
    "verdict": "mieux",
    "guidance": {
      "dir": "maintenu",
      "text": "Pour l'exercice 2027, Palo Alto maintient son objectif de 14,10 à 14,20 milliards de dollars de chiffre d'affaires, la fourchette déjà donnée en septembre [6][2]."
    },
    "summary": "Le numéro un mondial de la cybersécurité dépasse ses propres objectifs : 3,44 milliards de dollars de ventes (+39 % sur un an) et 1,05 dollar de bénéfice par action ajusté, contre 0,97 attendu, et annonce le rachat d'Applied Compute dans l'IA [6].",
    "points": [
      "Chiffre d'affaires de 3,44 milliards de dollars, en hausse de 39 % sur un an, au-dessus de la fourchette de 3,30 à 3,31 milliards que l'entreprise s'était fixée [6] et du consensus de 3,31 milliards [2].",
      "Bénéfice par action ajusté de 1,05 dollar, contre 0,97 attendu selon Earnings Whispers [6][2] ; en normes comptables américaines (GAAP), le bénéfice net atteint 482 millions de dollars, soit 0,57 dollar par action [6].",
      "Les revenus récurrents annuels (ARR) « nouvelle génération » progressent de 66 %, à 9,73 milliards de dollars, au-dessus de l'objectif de 9,54 à 9,56 milliards [6].",
      "Le carnet de commandes restant à facturer (RPO) augmente de 35 %, à 21,0 milliards de dollars [6].",
      "Palo Alto annonce son intention de racheter Applied Compute, une plateforme qui sert à entraîner et faire tourner des modèles d'IA ouverts [6]. La réaction de l'action n'a pas pu être confirmée par une source fiable au moment de la rédaction."
    ],
    "sources": [
      {
        "short": "Palo Alto Networks",
        "name": "Palo Alto Networks (PR Newswire via Finviz), « Palo Alto Networks to Announce Fiscal First Quarter 2027 Financial Results on Wednesday, November 18, 2026 », 3 nov. 2026",
        "url": "https://finviz.com/news/414245/palo-alto-networks-to-announce-fiscal-first-quarter-2027-financial-results-on-wednesday-november-18-2026"
      },
      {
        "short": "Earnings Whispers",
        "name": "Earnings Whispers, aperçu des résultats de Palo Alto Networks, nov. 2026",
        "url": "https://www.earningswhispers.com/article/PANW/23140"
      },
      {
        "short": "TIKR",
        "name": "TIKR, « Palo Alto Networks Is Down 27% From Its High: Is It Time to Sell, or Load Up? », nov. 2026",
        "url": "https://www.tikr.com/blog/palo-alto-networks-is-down-27-from-its-high-is-it-time-to-sell-or-load-up"
      },
      {
        "short": "Finviz",
        "name": "Finviz, « Palo Alto Networks faces a credibility test as stock lags its upbeat AI security story », nov. 2026",
        "url": "https://finviz.com/news/420783/palo-alto-networks-faces-a-credibility-test-as-stock-lags-its-upbeat-ai-security-story"
      },
      {
        "short": "FXEmpire",
        "name": "FXEmpire, « Palo Alto Networks (PANW) Earnings »",
        "url": "https://www.fxempire.com/stocks/panw/earnings"
      },
      {
        "short": "Palo Alto Networks (SEC)",
        "name": "Palo Alto Networks, communiqué des résultats du premier trimestre de l'exercice 2027, annexe 99.1 du formulaire 8-K déposé à la SEC, nov. 2026",
        "url": "https://www.sec.gov/Archives/edgar/data/0001327567/000132756726000030/ex991q127earningsrelease.htm"
      }
    ]
  },
  {
    "id": "walmart-t3-2027",
    "company": "Walmart",
    "ticker": "WMT",
    "country": "US",
    "sector": "Distribution",
    "date": "2026-11-19",
    "time": "open",
    "period": "T3 de l'exercice 2027 (août-octobre 2026)",
    "lines": [
      {
        "label": "Chiffre d'affaires",
        "unit": "Md$",
        "exp": 187.2,
        "act": 188.8,
        "src": 1
      },
      {
        "label": "Bénéfice par action ajusté",
        "unit": "$",
        "exp": 0.63,
        "act": 0.65,
        "src": 1
      }
    ],
    "verdict": "mieux",
    "guidance": {
      "dir": "releve",
      "text": "Walmart relève ses objectifs annuels pour la troisième fois de l'année : hausse des ventes de 4,9 à 5,2 %, contre 4 à 5 % jusqu'ici [3], et bénéfice par action ajusté de 2,84 à 2,89 dollars, contre 2,80 à 2,87 dollars [2][7]. C'est moins que ce qu'espérait Wall Street : 5,5 % de hausse des ventes selon LSEG [4] et 2,88 dollars de bénéfice par action, au-dessus du milieu de la fourchette, selon Reuters [5]."
    },
    "move": {
      "value": "−1 à −2 %",
      "text": "en séance jeudi : environ −2 %, à 125,43 dollars, selon Boursorama (Reuters) [4], −1,6 % selon Invezz [11] et −1,4 % selon The Globe and Mail [10], après une légère hausse avant l'ouverture selon AP [3]"
    },
    "summary": "Walmart bat de peu les attentes et relève encore ses objectifs avant les fêtes, mais des prévisions jugées trop prudentes et la flambée du diesel font reculer l'action [3][4][5].",
    "points": [
      "Chiffre d'affaires de 188,8 milliards de dollars, en hausse de 5,2 % sur un an [4][8], contre 187,2 milliards attendus selon Zacks et 187,38 milliards selon FactSet, cité par AP [1][3].",
      "Le bénéfice par action ajusté ressort à 65 cents, contre 64 cents attendus selon AP et 63 cents selon Zacks [3][1].",
      "Les ventes à magasins comparables progressent de 2,9 %, mieux que les 2,6 % du trimestre précédent [3], et les ventes en ligne du groupe bondissent de 17 % [8].",
      "Le groupe met en garde contre la flambée des prix du diesel et du transport [5] : selon le directeur financier John David Rainey, le diesel représente environ 2 milliards de dollars de coûts supplémentaires cette année [9]. Le patron John Furner assure vouloir garder des prix bas malgré tout [6].",
      "C'est la troisième hausse d'objectifs de l'année, mais la nouvelle fourchette de ventes (4,9 à 5,2 %) reste sous les 5,5 % attendus par les analystes selon LSEG, ce qui explique le recul du titre [3][4]."
    ],
    "sources": [
      {
        "short": "Zacks",
        "name": "Zacks via TradingView, « Walmart, Target, and Nvidia Headline a Pivotal Week for Q3 Earnings », nov. 2026",
        "url": "https://www.tradingview.com/news/zacks:baeac9437094b:0-walmart-target-and-nvidia-headline-a-pivotal-week-for-q3-earnings/"
      },
      {
        "short": "GuruFocus",
        "name": "GuruFocus via TradingView, « Walmart Q3 2026 Preview: Is the Consumer Still Holding Up? », nov. 2026",
        "url": "https://www.tradingview.com/news/gurufocus:740281e5c094b:0-walmart-q3-2026-preview-is-the-consumer-still-holding-up/"
      },
      {
        "short": "AP (WRAL)",
        "name": "Associated Press via WRAL, « Walmart raises outlook for 3rd time this year after a solid quarter », 19 nov. 2026",
        "url": "https://www.wral.com/news/ap/d711a-walmart-raises-outlook-for-3rd-time-this-year-after-a-solid-quarter/"
      },
      {
        "short": "Boursorama",
        "name": "Boursorama (Reuters), « Walmart en baisse après avoir annoncé des prévisions de chiffre d'affaires annuel inférieures aux estimations », 19 nov. 2026",
        "url": "https://www.boursorama.com/bourse/actualites/walmart-en-baisse-apres-avoir-annonce-des-previsions-de-chiffre-d-affaires-annuel-inferieures-aux-estimations-055f41b062949b6b2c7651fdce8150ef"
      },
      {
        "short": "Boursorama",
        "name": "Boursorama (Reuters), « Walmart met en garde contre la pression exercée par le coût du carburant et revoit à la hausse ses objectifs annuels à l'approche des fêtes de fin d'année », 19 nov. 2026",
        "url": "https://www.boursorama.com/bourse/actualites/walmart-met-en-garde-contre-la-pression-exercee-par-le-cout-du-carburant-et-revoit-a-la-hausse-ses-objectifs-annuels-a-l-approche-des-fetes-de-fin-d-annee-f68ea5e94d1f93a032fd236bf345589a"
      },
      {
        "short": "CNBC",
        "name": "CNBC, « Walmart hikes outlook as CEO tells CNBC retailer aims to keep prices low despite soaring fuel costs », 19 nov. 2026",
        "url": "https://www.cnbc.com/2026/11/19/walmart-wmt-q3-2026-earnings.html"
      },
      {
        "short": "Investing.com",
        "name": "Investing.com, « Walmart beats third quarter expectations, raises guidance », 19 nov. 2026",
        "url": "https://www.investing.com/news/earnings/walmart-beats-third-quarter-expectations-raises-guidance-5038647"
      },
      {
        "short": "TradingKey",
        "name": "TradingKey, « Walmart Q3 FY27 Earnings: Revenue Rises 5.2% as E-Commerce Grows 17% », 19 nov. 2026",
        "url": "https://www.tradingkey.com/news/earnings/262313079-"
      },
      {
        "short": "Yahoo Finance",
        "name": "Yahoo Finance, « Sky-high diesel prices take a $2 billion bite out of Walmart », 19 nov. 2026",
        "url": "https://finance.yahoo.com/markets/stocks/article/sky-high-diesel-prices-take-a-2-billion-bite-out-of-walmart-163930973.html"
      },
      {
        "short": "The Globe and Mail",
        "name": "The Globe and Mail, « Walmart raises forecasts ahead of holidays, warns of rising fuel costs », 19 nov. 2026",
        "url": "https://www.theglobeandmail.com/business/article-walmart-results-sales-and-profit-outlook/"
      },
      {
        "short": "Invezz",
        "name": "Invezz, « Why is Walmart stock falling despite Q3 earnings beat, raised outlook? », 19 nov. 2026",
        "url": "https://invezz.com/news/2026/11/19/why-is-walmart-stock-falling-despite-q3-earnings-beat-raised-outlook/"
      }
    ]
  },
  {
    "id": "alibaba-t2-2027",
    "company": "Alibaba",
    "ticker": "BABA",
    "country": "CN",
    "sector": "Commerce en ligne et cloud",
    "date": "2026-11-19",
    "time": "open",
    "period": "Trimestre de septembre 2026 (T2 de l'exercice 2027)",
    "lines": [
      {
        "label": "Chiffre d'affaires",
        "unit": "Md¥",
        "exp": 269.81,
        "act": 271.52,
        "src": 3
      },
      {
        "label": "Bénéfice ajusté par ADS",
        "unit": "$",
        "exp": 1.65,
        "act": 1.21,
        "src": 4
      },
      {
        "label": "Croissance du cloud et de l'IA",
        "unit": "%",
        "exp": 50,
        "act": 53,
        "src": 7
      }
    ],
    "verdict": "mitige",
    "guidance": {
      "dir": "maintenu",
      "text": "Alibaba ne donne pas d'objectif chiffré de chiffre d'affaires. Le patron Eddie Wu confirme viser 30 milliards de yuans de revenus récurrents annuels dans la vente d'accès à ses modèles d'IA sur l'exercice, et assure que les pertes de la livraison rapide continuent de se réduire nettement [8]."
    },
    "move": {
      "value": "+2,6 %",
      "text": "à New York jeudi, à 86,54 dollars, selon HDFC Sky [6] ; à Hong Kong, l'action a gagné jusqu'à 2,7 % vendredi, à 83,15 dollars de Hong Kong, selon Investing.com [5]"
    },
    "summary": "Alibaba dépasse les attentes de chiffre d'affaires grâce à un cloud en hausse de 53 %, mais son bénéfice ajusté par action reste loin du consensus, plombé par ses dépenses dans l'IA [1][3][4].",
    "points": [
      "Chiffre d'affaires de 271,52 milliards de yuans, en hausse de 10 % sur un an (247,8 milliards un an plus tôt) [1], contre 269,81 milliards attendus selon LSEG [3].",
      "La division cloud et IA (AI Cloud and Compute Services) atteint 60,97 milliards de yuans, en hausse de 53 % [1], au-dessus des quelque 50 % attendus par les analystes [7] ; le chiffre d'affaires réalisé avec les clients extérieurs progresse de 64 % [1].",
      "Le bénéfice ajusté (non-GAAP) par ADS, le certificat d'action coté à New York, ressort à 1,21 dollar, contre 1,65 dollar attendu selon Koyfin [4]. Le bénéfice net comptable bondit de 213 %, à 64,42 milliards de yuans, surtout grâce à des plus-values sur investissements [1][3].",
      "Le bénéfice net ajusté remonte de 92 %, à 19,9 milliards de yuans, après un recul de 38 % au trimestre d'avril-juin [1][2], porté par la forte réduction des pertes dans la livraison rapide (« quick commerce »), dont le chiffre d'affaires progresse de 22 %, à 58,76 milliards de yuans [1][8].",
      "Les investissements restent lourds : 50,5 milliards de yuans (7,5 milliards de dollars) de dépenses d'équipement ce trimestre, surtout pour l'infrastructure d'IA [9]."
    ],
    "sources": [
      {
        "short": "Alibaba",
        "name": "Alibaba Group, « Alibaba Group Announces September Quarter 2026 Results and Interim Results for the Six Months Ended September 30, 2026 » (communiqué, Business Wire), 19 nov. 2026",
        "url": "https://www.financialcontent.com/article/bizwire-2026-11-19-alibaba-group-announces-september-quarter-2026-results-and-interim-results-for-the-six-months-ended-september-30-2026"
      },
      {
        "short": "SEC",
        "name": "Alibaba Group, formulaire 6-K (résultats du trimestre de juin 2026), sec.gov, 20 août 2026",
        "url": "https://www.sec.gov/Archives/edgar/data/0001577552/000110465926099220/tm2623667d1_ex99-1.htm"
      },
      {
        "short": "RTÉ (Reuters)",
        "name": "RTÉ (Reuters), « Alibaba tops revenue estimates on AI cloud growth », 19 nov. 2026",
        "url": "https://www.rte.ie/news/business/2026/1119/1599869-alibaba-quarterly-results/"
      },
      {
        "short": "Stocktwits",
        "name": "Stocktwits via TradingView, « BABA Stock Edges Lower Premarket After Q2 Earnings — Alibaba's Adjusted Earnings Miss Estimates, AI Cloud Revenue Jumps 53% », 19 nov. 2026",
        "url": "https://www.tradingview.com/news/stocktwits:828a64a9c094b:0-baba-stock-edges-lower-premarket-after-q2-earnings-alibaba-s-adjusted-earnings-miss-estimates-ai-cloud-revenue-jumps-53/"
      },
      {
        "short": "Investing.com",
        "name": "Investing.com, « Alibaba HK shares rise as Q2 topline beat invites some bargain buying », 20 nov. 2026",
        "url": "https://in.investing.com/news/stock-market-news/alibaba-hk-shares-rise-as-q2-topline-beat-invites-some-bargain-buying-5716728"
      },
      {
        "short": "HDFC Sky",
        "name": "HDFC Sky, « US Stocks Today: Alibaba, Valvoline Rally; NetEase Falls », 19 nov. 2026",
        "url": "https://hdfcsky.com/news/alibaba-valvoline-shares-rise-2-57percent-and-13-10percent-on-ai-revenue-growth-and-us2-1-billion-sales-newgenivf-and-trident-digital-plunge-on-funding-deals"
      },
      {
        "short": "SCMP",
        "name": "South China Morning Post, « Alibaba's AI cloud revenue set to surge over 50% as investment blitz pays off: analysts », nov. 2026",
        "url": "https://www.scmp.com/tech/big-tech/article/3370209/alibabas-ai-cloud-revenue-set-surge-over-50-investment-blitz-pays-analysts"
      },
      {
        "short": "Yahoo Finance",
        "name": "Yahoo Finance (MarketBeat), « What Alibaba Group (BABA) Said on Its Q2 Earnings Call », 19 nov. 2026",
        "url": "https://finance.yahoo.com/markets/stocks/articles/alibaba-group-baba-said-q2-151430025.html"
      },
      {
        "short": "The Singju Post",
        "name": "The Singju Post, « Transcript: Alibaba (BABA) September Quarter 2026 Earnings Call », 19 nov. 2026",
        "url": "https://singjupost.com/transcript-alibaba-baba-september-quarter-2026-earnings-call/"
      }
    ]
  },
  {
    "id": "intuit-t1-2027",
    "company": "Intuit",
    "ticker": "INTU",
    "country": "US",
    "sector": "Logiciels (TurboTax, QuickBooks)",
    "date": "2026-11-19",
    "time": "close",
    "period": "T1 de l'exercice 2027 (août-octobre 2026)",
    "lines": [
      {
        "label": "Chiffre d'affaires",
        "unit": "Md$",
        "act": 4.354,
        "prev": 3.885,
        "src": 1
      },
      {
        "label": "Bénéfice par action ajusté",
        "unit": "$",
        "exp": 2.46,
        "act": 2.91,
        "prev": 1.87,
        "src": 3
      }
    ],
    "verdict": "mieux",
    "guidance": {
      "dir": "abaisse",
      "text": "Intuit abaisse son objectif de chiffre d'affaires pour l'exercice 2027 à 23,08-23,37 milliards de dollars, contre 23,28-23,51 milliards auparavant, en partie à cause de Credit Karma [4][8] ; pour le deuxième trimestre, il vise 4,93 à 4,95 milliards de dollars et 3,17 à 3,22 dollars par action ajusté, moins que ce qu'attendaient les analystes [3][4]."
    },
    "move": {
      "value": "≈ −10 %",
      "text": "−15 % dans les échanges après la clôture selon CNBC [5], puis environ −10 % vendredi matin selon Yahoo Finance [4]"
    },
    "summary": "Le trimestre d'Intuit dépasse les attentes, mais un objectif annuel abaissé et la vente de Mailchimp à prix cassé font chuter l'action [3][4][5].",
    "points": [
      "Chiffre d'affaires de 4,354 milliards de dollars, en hausse de 12 % sur un an [1], au-dessus de la fourchette de 4,294 à 4,313 milliards que visait le groupe [6].",
      "Bénéfice par action ajusté de 2,91 dollars, contre 1,87 dollar un an plus tôt [3] : 2,46 dollars étaient attendus selon Finimize [3], 2,70 dollars selon Investing.com [2], et l'entreprise visait 2,44 à 2,48 dollars [6].",
      "Les services aux entreprises (QuickBooks) progressent de 15 %, à 3,1 milliards de dollars, l'activité grand public de 7 %, à 958 millions, tandis que Mailchimp recule de 1 %, à 313 millions [1][2].",
      "Intuit vend Mailchimp à l'italien Bending Spoons pour environ 3,68 milliards de dollars (3,31 milliards en espèces et 368 millions en actions), moins d'un tiers des 12 milliards payés en 2021 ; la vente doit être bouclée début 2027 [4][5].",
      "Les prévisions abaissées pour Credit Karma, le service de crédit en ligne du groupe, pèsent sur l'objectif annuel [8][7]."
    ],
    "sources": [
      {
        "short": "GuruFocus",
        "name": "GuruFocus, « Intuit Inc (INTU) Reports Strong Q1 FY27 Results with GAAP EPS of $2.59 and Revenue of $4.354 Billion, Exceeding Analyst Estimates », 19 nov. 2026",
        "url": "https://www.gurufocus.com/news/9210926/intuit-inc-intu-reports-strong-q1-fy27-results-with-gaap-eps-of-259-and-revenue-of-4354-billion-exceeding-analyst-estimates"
      },
      {
        "short": "Investing.com",
        "name": "Investing.com, « Earnings call transcript: Intuit tops Q1 2027 estimates but shares fall », nov. 2026",
        "url": "https://in.investing.com/news/stock-market-news/earnings-call-transcript-intuit-tops-q1-2027-estimates-but-shares-fall-93CH-5716416"
      },
      {
        "short": "Finimize",
        "name": "Finimize, « Intuit Beat Q1 Estimates, But Its Q2 Outlook Fell Short », nov. 2026",
        "url": "https://finimize.com/content/intuit-beat-q1-estimates-but-its-q2-outlook-fell-short"
      },
      {
        "short": "Yahoo Finance",
        "name": "Yahoo Finance, « Intuit Shares Fall 11% as Company Agrees $3.68 Billion Mailchimp Sale and Cuts Revenue Outlook », 20 nov. 2026",
        "url": "https://finance.yahoo.com/markets/stocks/articles/intuit-shares-fall-11-company-103434995.html"
      },
      {
        "short": "CNBC",
        "name": "CNBC, « Intuit to sell Mailchimp to Bending Spoons for $3.68 billion », 19 nov. 2026",
        "url": "https://www.cnbc.com/2026/11/19/intuit-mailchimp-sale-bending-spoons.html"
      },
      {
        "short": "RTTNews",
        "name": "RTTNews, « Intuit Reiterates Q1 FY27 Outlook », sept. 2026",
        "url": "https://www.rttnews.com/3691925/intuit-reiterates-q1-fy27-outlook.aspx"
      },
      {
        "short": "MarketScreener",
        "name": "MarketScreener, « Intuit plunges on disappointing outlook and divestiture », 20 nov. 2026",
        "url": "https://www.marketscreener.com/quote/stock/INTUIT-INC-23277275/news/Intuit-plunges-on-disappointing-outlook-and-divestiture-54793063/"
      },
      {
        "short": "BigGo Finance",
        "name": "BigGo Finance, « Intuit Shares Fall as Credit Karma Weakness Triggers Guidance Cut, Mailchimp Sold to Bending Spoons », 19 nov. 2026",
        "url": "https://finance.biggo.com/news/US_INTU_2026-11-19"
      }
    ]
  },
  {
    "id": "ross-stores-t3-2026",
    "company": "Ross Stores",
    "ticker": "ROST",
    "country": "US",
    "sector": "Distribution (déstockage)",
    "date": "2026-11-19",
    "time": "close",
    "period": "T3 de l'exercice 2026 (août-octobre 2026)",
    "lines": [
      {
        "label": "Bénéfice par action",
        "unit": "$",
        "act": 1.91,
        "prev": 1.58,
        "src": 1
      },
      {
        "label": "Ventes à magasins comparables",
        "unit": "%",
        "act": 8,
        "src": 1
      },
      {
        "label": "Marge opérationnelle",
        "unit": "%",
        "act": 12.3,
        "src": 1
      }
    ],
    "verdict": "mieux",
    "guidance": {
      "dir": "releve",
      "text": "Ross relève son objectif de bénéfice par action pour l'exercice 2026 à 8,75-8,84 dollars, dont environ 60 cents de remboursements de droits de douane [1][6], mais sa prévision pour le quatrième trimestre, qui inclut un fret plus cher à cause du carburant, reste sous les attentes des analystes [4][6]."
    },
    "move": {
      "value": "≈ −7 %",
      "text": "près de −7 % selon Financial News [5], l'action reculant aussi avant l'ouverture vendredi [7]"
    },
    "summary": "Le roi américain du déstockage pulvérise ses propres objectifs grâce à l'afflux de clients, mais une prévision de fin d'année jugée prudente fait reculer l'action [1][3][5].",
    "points": [
      "Les ventes progressent de 12 % sur un an et les ventes à magasins comparables de 8 %, surtout grâce à la fréquentation [1].",
      "Le bénéfice par action de 1,91 dollar dépasse la fourchette de 1,75 à 1,83 dollar que visait le groupe [1] et les attentes des analystes [3][4].",
      "La marge opérationnelle atteint 12,3 %, en hausse de 0,7 point, au-dessus des 11,7 à 12,0 % prévus [1].",
      "Pour le quatrième trimestre, Ross maintient une hausse des ventes comparables de 4 à 5 % [6] ; la direction prévoit un fret plus cher à cause de la hausse des prix du carburant et des dépenses de fin d'année plus élevées [6]."
    ],
    "sources": [
      {
        "short": "SEC (Ross Stores)",
        "name": "Ross Stores, communiqué du T3 2026, formulaire 8-K (pièce 99.1), SEC, 19 nov. 2026",
        "url": "https://www.sec.gov/Archives/edgar/data/0000745732/000074573226000047/q326exhibit991.htm"
      },
      {
        "short": "Ross Stores",
        "name": "Ross Stores, « Ross Stores Reports Strong Third Quarter Sales and Earnings Results », 19 nov. 2026",
        "url": "https://investors.rossstores.com/news-releases/news-release-details/ross-stores-reports-strong-third-quarter-sales-and-earnings"
      },
      {
        "short": "Investing.com",
        "name": "Investing.com, « Earnings call transcript: Ross Stores tops Q3 2026 estimates, shares fall after hours », nov. 2026",
        "url": "https://in.investing.com/news/stock-market-news/earnings-call-transcript-ross-stores-tops-q3-2026-estimates-shares-fall-after-hours-93CH-5716398"
      },
      {
        "short": "Longbridge",
        "name": "Longbridge, « Ross Stores Q3 Revenue and Profit Beat Expectations; Q4 Guidance Misses », nov. 2026",
        "url": "https://longbridge.com/en/news/306184107"
      },
      {
        "short": "Financial News",
        "name": "Financial News, « Ross Stores guidance cut sends shares down nearly 7% », nov. 2026",
        "url": "https://www.financial-news.co.uk/ross-stores-guidance-cut-sends-shares-down-nearly-7/"
      },
      {
        "short": "Traders Agency",
        "name": "Traders Agency, « Ross Stores Raises Fiscal 2026 EPS Outlook After Strong Q3 Beat, but Shares Slide on Soft Q4 Guidance », nov. 2026",
        "url": "https://tradersagency.com/blog/ross-stores-raises-fiscal-2026-eps-outlook-after-strong-q3-beat-but-shares-slide-on-soft-q4-guidance"
      },
      {
        "short": "Benzinga",
        "name": "Benzinga, « Ross Stores, Intuit, Anthropic And Other Big Stocks Moving Lower In Friday's Pre-Market Session », 20 nov. 2026",
        "url": "https://www.benzinga.com/trading-ideas/movers/26/11/63468329/ross-stores-intuit-anthropic-and-other-big-stocks-moving-lower-in-fridays-pre-market-session"
      }
    ]
  },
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
        "src": 2
      },
      {
        "label": "Bénéfice par action",
        "unit": "$",
        "exp": 0.98,
        "src": 2
      }
    ],
    "guidance": {
      "dir": "attendu",
      "text": "La direction avait annoncé 2,29 à 2,32 milliards de dollars de ventes et 0,93 à 0,98 dollar de bénéfice par action pour le trimestre [2]."
    },
    "summary": "La marque canadienne de vêtements de sport publie ses comptes d'automne, les premiers sous sa nouvelle directrice générale [1][3].",
    "points": [
      "Résultats le mardi 8 décembre après la clôture de Wall Street, conférence à 16 h 30, heure de New York [1].",
      "Zacks attend environ 2,31 milliards de dollars de chiffre d'affaires, en recul de 10,1 % sur un an, et 0,98 dollar de bénéfice par action [2].",
      "Première conférence de résultats pour Heidi O'Neill, directrice générale depuis le 8 septembre [3].",
      "On regardera les ventes en Amérique du Nord et les prévisions pour la saison des fêtes."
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
      }
    ]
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
        "exp": 35.03,
        "src": 3
      },
      {
        "label": "Bénéfice par action ajusté",
        "unit": "$",
        "exp": 3.79,
        "src": 3
      }
    ],
    "guidance": {
      "dir": "attendu",
      "text": "Broadcom vise environ 34,8 milliards de dollars de chiffre d'affaires au quatrième trimestre, en hausse de 93 % sur un an, dont 21,7 milliards de puces pour l'intelligence artificielle et environ 8,7 milliards de logiciels d'infrastructure [4]."
    },
    "summary": "Le fabricant américain de puces et de logiciels doit confirmer un quasi-doublement de son chiffre d'affaires sur un an [3][4].",
    "points": [
      "Résultats le mercredi 9 décembre après la clôture de Wall Street, conférence à 14 h, heure du Pacifique (23 h à Paris) [1][2].",
      "Benzinga attend 3,79 dollars par action et 35,03 milliards de dollars de chiffre d'affaires [3] ; Chartmill est plus optimiste, à 3,90 dollars et 35,57 milliards [5].",
      "Le chiffre clé : les ventes de puces pour l'IA, que Broadcom attend à 21,7 milliards de dollars ce trimestre [4].",
      "On regardera aussi la marge opérationnelle, visée à environ 66 % [4], et le premier objectif pour l'exercice 2027."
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
      }
    ]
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
    "lines": [],
    "guidance": {
      "dir": "attendu",
      "text": "Adobe vise 6,80 à 6,85 milliards de dollars de chiffre d'affaires au quatrième trimestre [2]."
    },
    "summary": "L'éditeur de Photoshop et d'Acrobat publie ses comptes annuels ; ses objectifs 2027 diront si l'intelligence artificielle générative menace ou dope ses logiciels [1][2].",
    "points": [
      "Résultats le mercredi 9 décembre après la clôture de Wall Street, conférence à 14 h, heure du Pacifique (23 h à Paris) [1].",
      "Objectif de chiffre d'affaires du trimestre : 6,80 à 6,85 milliards de dollars, fixé en septembre [2].",
      "On regardera le premier objectif pour l'exercice 2027 et les revenus tirés de l'IA."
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
      }
    ]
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
        "exp": 74.4,
        "src": 2
      },
      {
        "label": "Bénéfice par action",
        "unit": "$",
        "exp": 4.92,
        "src": 2
      }
    ],
    "summary": "Le géant américain des entrepôts-clubs publie ses comptes d'automne, un baromètre de la consommation américaine en pleine saison des fêtes [1][2].",
    "points": [
      "Résultats le jeudi 10 décembre après la clôture de Wall Street, conférence à 14 h, heure du Pacifique [1].",
      "MarketBeat attend environ 74,4 milliards de dollars de chiffre d'affaires et 4,92 dollars de bénéfice par action [2].",
      "On regardera les ventes à magasins comparables et les renouvellements d'abonnements."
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
      }
    ]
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
        "exp": 21.75,
        "src": 2
      },
      {
        "label": "Bénéfice par action ajusté",
        "unit": "$",
        "exp": 1.93,
        "src": 2
      }
    ],
    "guidance": {
      "dir": "attendu",
      "text": "En septembre, Oracle avait annoncé pour ce trimestre un bénéfice par action ajusté de 1,85 à 1,93 dollar, selon MarketBeat [3]."
    },
    "summary": "Oracle, devenu un baromètre des dépenses dans l'intelligence artificielle, publie ses comptes du deuxième trimestre de son exercice [1][2].",
    "points": [
      "Résultats attendus le lundi 14 décembre après la clôture de Wall Street [1][2].",
      "Les analystes attendent environ 21,75 milliards de dollars de chiffre d'affaires et 1,93 dollar de bénéfice par action ajusté, selon El Fondo [2].",
      "On regardera le carnet de commandes du cloud, les dépenses d'investissement dans les centres de données et la dette."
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
      }
    ]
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
        "label": "Objectif de chiffre d'affaires",
        "unit": "Md$",
        "exp": 61.5,
        "src": 2
      }
    ],
    "guidance": {
      "dir": "attendu",
      "text": "Micron vise 61,5 milliards de dollars de chiffre d'affaires, à 1,5 milliard près, après un record de 54,2 milliards au trimestre précédent [2]."
    },
    "summary": "Le fabricant américain de mémoires publie ses comptes d'automne ; ses prévisions diront si la ruée sur les puces pour l'intelligence artificielle tient toujours [1][2].",
    "points": [
      "Résultats le jeudi 17 décembre après la clôture de Wall Street [1].",
      "Objectif du trimestre : 61,5 milliards de dollars de chiffre d'affaires, à 1,5 milliard près [2].",
      "Au trimestre précédent, Micron avait réalisé un chiffre d'affaires record de 54,2 milliards de dollars [2].",
      "On regardera les prix des mémoires à haut débit (HBM) et l'objectif pour le deuxième trimestre."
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
      }
    ]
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
        "src": 2
      }
    ],
    "guidance": {
      "dir": "attendu",
      "text": "Accenture avait annoncé le 1er octobre un chiffre d'affaires de 19,0 à 19,6 milliards de dollars pour ce trimestre, selon MarketBeat [2]."
    },
    "summary": "Le géant du conseil publie ses comptes d'automne, un baromètre des dépenses des entreprises en informatique et en intelligence artificielle [1][2].",
    "points": [
      "Communiqué avant l'ouverture de Wall Street, puis conférence le jeudi 17 décembre à 8 h, heure de New York [1].",
      "Le consensus cité par MarketBeat attend environ 19,4 milliards de dollars de chiffre d'affaires [2].",
      "On regardera les nouvelles commandes, en particulier dans l'IA générative."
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
      }
    ]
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
    "lines": [],
    "guidance": {
      "dir": "attendu",
      "text": "Nike donnera ses perspectives pour la suite de l'exercice lors de sa conférence de 14 h, heure du Pacifique [1]."
    },
    "summary": "Nike publie ses comptes du deuxième trimestre, qui couvrent le début de la saison des fêtes [1].",
    "points": [
      "Résultats vers 13 h 15, heure du Pacifique, le jeudi 17 décembre, après la clôture de Wall Street, puis conférence à 14 h [1].",
      "On regardera les ventes en Chine et en Amérique du Nord, les stocks et l'effet des droits de douane sur les marges."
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
      }
    ]
  }
];
