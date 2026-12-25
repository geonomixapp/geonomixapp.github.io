/* Contenu anglais.
   Réponses acceptées : [mot] = facultatif, {a|b} = au choix.
   Textes : [[expression|explication]] = expression cliquable.
   tn : clés de la bibliothèque de tournures (lib) travaillées dans l'exercice. */
window.CONTENT_EN = {
lib: {
  used:{f:'be / get used to + V-ing', fr:'Être habitué / s’habituer à. Toujours suivi du gérondif. À ne pas confondre avec « used to + base verbale » (habitude passée).', ex:'I’m used to working late.', tr:'J’ai l’habitude de travailler tard.', r:'\\b(am|is|are|was|were|be|been|get|got|getting|become|became) used to \\w+ing\\b'},
  more:{f:'The more…, the more / -er…', fr:'Plus…, plus… Comparatif répété en tête de chaque proposition, sans inversion.', ex:'The more you practise, the easier it gets.', tr:'Plus tu t’entraînes, plus c’est facile.', r:'\\bthe (more|less|\\w+er)\\b.{0,80}?\\bthe (more|less|\\w+er)\\b'},
  whereas:{f:'whereas / even though', fr:'Whereas oppose deux faits (alors que) ; even though concède un fait réel (bien que, même si).', ex:'Even though it was late, she kept working.', tr:'Bien qu’il soit tard, elle a continué à travailler.', r:'\\b(whereas|even though|although)\\b'},
  hightime:{f:'It’s high time + sujet + prétérit', fr:'Il est grand temps que… Le verbe est au prétérit alors que le sens est présent.', ex:'It’s high time we changed the way we work.', tr:'Il est grand temps que nous changions notre façon de travailler.', r:'\\bit is (high|about) time\\b'},
  notonly:{f:'Not only + inversion…, but… also', fr:'Non seulement… mais aussi. Après « Not only » en tête, l’auxiliaire passe devant le sujet (do / does / did si besoin).', ex:'Not only did she apologise, but she also paid for the damage.', tr:'Non seulement elle s’est excusée, mais elle a aussi payé les dégâts.', r:'\\bnot only (do|does|did|is|are|was|were|have|has|had|can|could|will|would|should|must)\\b'},
  had:{f:'Had + sujet + participe passé', fr:'Si + plus-que-parfait en registre soutenu : on supprime « if » et on inverse.', ex:'Had I known, I would have called you.', tr:'Si j’avais su, je t’aurais appelé.', r:'\\bhad (i|we|they|he|she|you|people|schools|governments|platforms) \\w+(ed|en|wn|ght|ne|t)\\b'},
  said:{f:'be said / thought to (have done)', fr:'Passif d’opinion : on dit que, on pense que. « to have + participe » pour un fait passé.', ex:'He is said to have left the country.', tr:'On dit qu’il a quitté le pays.', r:'\\b(is|are|was|were) (said|thought|believed|known|reported|alleged) to\\b'},
  nosooner:{f:'No sooner… than / Hardly… when', fr:'À peine… que. Adverbe négatif en tête, donc inversion, le plus souvent au plus-que-parfait.', ex:'No sooner had we arrived than it started to rain.', tr:'À peine étions-nous arrivés qu’il s’est mis à pleuvoir.', r:'\\b(no sooner|hardly|scarcely|barely) (had|did|was|were|has|have)\\b'},
  wish:{f:'I wish / If only + prétérit ou past perfect', fr:'Regret. Prétérit = regret sur le présent ; had + participe = regret sur le passé.', ex:'I wish I had listened to my teacher.', tr:'Si seulement j’avais écouté mon professeur.', r:'\\b(i wish|if only)\\b'},
  musthave:{f:'must / might / can’t have + participe', fr:'Déduction sur le passé : must have (sûrement), might have (peut-être), can’t have (impossible que).', ex:'She must have missed the train.', tr:'Elle a dû rater le train.', r:'\\b(must|might|may|could|cannot|should|would) have \\w+(ed|en|wn|ght|ne|t)\\b'},
  cleft:{f:'What… is / It is… that', fr:'Phrase clivée pour mettre une idée en relief : « Ce qui…, c’est… ».', ex:'What really matters is how you treat people.', tr:'Ce qui compte vraiment, c’est la façon dont on traite les gens.', r:'\\b(what (i|we|you|they|he|she|people|really|matters|surprised|struck)\\b.{0,50}?\\b(is|was)\\b|it (is|was) .{2,30}? (that|who)\\b)'},
  despite:{f:'despite / in spite of + nom ou V-ing', fr:'Malgré. Jamais suivi d’un sujet + verbe conjugué (sinon : although).', ex:'Despite being tired, he finished the race.', tr:'Malgré la fatigue, il a fini la course.', r:'\\b(despite|in spite of)\\b'},
  rather:{f:'would rather / had better', fr:'Préférer (would rather + base verbale) ; ferait mieux de (had better + base verbale).', ex:'You’d better leave now if you’d rather not miss the bus.', tr:'Tu ferais mieux de partir si tu préfères ne pas rater le bus.', r:'\\b(would rather|had better)\\b'},
  unless:{f:'unless / provided that / as long as', fr:'Conditions : à moins que (unless), à condition que (provided that, as long as). Présent après ces mots, même pour le futur.', ex:'You can borrow it as long as you bring it back.', tr:'Tu peux l’emprunter à condition de le rapporter.', r:'\\b(unless|provided that|providing that|as long as|on condition that)\\b'},
  sothat:{f:'so + adjectif + that / such + nom + that', fr:'Si… que, tellement… que. « So » devant un adjectif, « such (a) » devant un nom.', ex:'It was such a good film that we watched it twice.', tr:'Le film était tellement bon qu’on l’a regardé deux fois.', r:'\\b(so|such) .{1,25}? that\\b'},
  polite:{f:'Would you mind… / I was wondering if…', fr:'Demandes polies. « Would you mind + V-ing », « I was wondering if you could… ».', ex:'I was wondering if you could change my room.', tr:'Je me demandais si vous pourriez changer ma chambre.', r:'\\b(would you mind|i was wondering if|could you possibly|would it be possible)\\b'},
  connect:{f:'moreover / nevertheless / therefore', fr:'Connecteurs logiques : ajout (moreover, furthermore), opposition (nevertheless, however), conséquence (therefore, consequently).', ex:'The plan is expensive; nevertheless, it is necessary.', tr:'Le projet est coûteux ; il est néanmoins nécessaire.', r:'\\b(moreover|furthermore|nevertheless|nonetheless|however|therefore|consequently|thus|on the other hand|in addition)\\b'}
},

/* ==================== READING ==================== */
reading: [
{ id:'en-r1', level:'B2', genre:'Article', title:'The office that never came back', theme:'Le télétravail redessine les villes et les carrières.', tn:['used','more','whereas','hightime'], paras:[
  'When the pandemic forced offices to close in 2020, few people expected remote work to outlive the crisis. Yet five years on, millions of employees have [[got used to|se sont habitués à (+ V-ing)]] working from their kitchen tables, and many say they [[would rather|préféreraient]] change jobs than go back to the office full-time.',
  'The consequences reach far beyond the workplace. In city centres, cafés and sandwich shops that [[used to depend on|dépendaient autrefois de (habitude passée)]] commuters have seen their revenue fall, [[whereas|alors que (opposition)]] small towns two hours from the capital are booming. Property prices there have risen sharply, [[much to the frustration of|au grand dam de]] local families who can no longer afford to stay.',
  'Employers remain divided. Some argue that creativity suffers when colleagues never meet in person; others point out that productivity has, [[if anything|au contraire, voire]], increased. [[The more|Plus… (comparatif double)]] flexibility companies offer, [[the easier|plus c’est facile]] it becomes for them to attract talent from all over the country.',
  'Still, remote work is not for everyone. Young employees, in particular, [[miss out on|passent à côté de]] the informal advice they would once have picked up by the coffee machine. [[It’s high time|Il est grand temps que (+ prétérit)]] companies found new ways to train them.'],
  questions:[
    {t:'tf', q:'Most people expected in 2020 that remote work would become permanent.', a:false, quote:'few people expected remote work to outlive the crisis'},
    {t:'tf', q:'Housing has become more expensive in some small towns.', a:true, quote:'Property prices there have risen sharply'},
    {t:'mcq', q:'What does “if anything” suggest in paragraph 3?', o:['That productivity has, if it has changed at all, gone up rather than down','That nobody knows anything about productivity','That productivity has collapsed','That employers refuse to measure productivity'], a:0, why:'« If anything » corrige une idée attendue : loin de baisser, la productivité aurait plutôt augmenté.'},
    {t:'find', q:'Trouve le mot qui désigne les personnes qui font le trajet domicile-travail.', a:['commuters','commuter']},
    {t:'open', q:'Why are city-centre businesses struggling? Answer in your own words.', ideas:[
      {l:'Moins de travailleurs viennent en ville', k:['commut','fewer (people|workers|employees)','less (people|workers|employees)','no one','nobody','(not|no longer) (come|go|commute|travel)','(stay|work)(s|ing)? (at |from )?home','remote']},
      {l:'Ils perdent des clients / des revenus', k:['revenue','customer','client','money','sales','income','earn','lose','lost','profit']}], need:2,
      model:'Because fewer commuters come into the city centre now that so many people work from home, cafés and sandwich shops have lost a large share of their customers and revenue.'},
    {t:'open', q:'Why might remote work be a disadvantage for young employees?', ideas:[
      {l:'Ils ne reçoivent plus de conseils informels', k:['advice','tips','learn','mentor','guid','train','teach']},
      {l:'Moins de contacts avec les collègues expérimentés', k:['colleague','coffee','meet','informal','contact','interact','office','in person','senior','experienced']}], need:2,
      model:'They miss out on the informal advice they used to pick up from more experienced colleagues when they met them around the office.'},
    {t:'perso', q:'Would you rather work from home or in an office? Give one argument from the text and one of your own.', min:35}
  ]},
{ id:'en-r2', level:'C1', genre:'Article', title:'Why lies travel faster', theme:'Désinformation, réseaux sociaux et esprit critique.', tn:['notonly','said','nosooner','had'], paras:[
  '[[Not only do|Non seulement… (inversion)]] false stories spread faster than accurate ones online, [[but they also|mais en plus]] travel further. A widely cited study of Twitter found that lies were about seventy per cent more likely to be shared than the truth, largely because they tend to be more surprising.',
  'The people who share them are rarely malicious. Most [[are thought to|on pense qu’ils…]] pass on misleading posts out of outrage or a desire to warn their friends. [[No sooner has|À peine… (inversion)]] a dramatic headline appeared [[than|que]] thousands of users have reposted it, often without reading beyond the title.',
  'Platforms have experimented with labels, fact-checks and slowing down sharing, [[with mixed results|avec des résultats mitigés]]. Some researchers argue that the most effective tool is “prebunking”: teaching people the tricks of manipulators before they encounter them, much like a vaccine.',
  '[[Had schools taken|Si les écoles avaient pris (inversion)]] media literacy seriously twenty years ago, we might be better equipped today. Finland, which [[is said to have|aurait, dit-on]] one of the most resilient populations in Europe, has taught pupils to question sources since primary school. [[Rather than|Plutôt que de]] banning content, it bets on judgement.'],
  questions:[
    {t:'tf', q:'According to the text, false information is shared more because it is more surprising.', a:true, quote:'largely because they tend to be more surprising'},
    {t:'tf', q:'Most people who share misleading posts intend to deceive others.', a:false, quote:'The people who share them are rarely malicious'},
    {t:'mcq', q:'What is the author’s attitude towards platform measures such as labels and fact-checks?', o:['Cautious: they have helped only partly','Enthusiastic: they have solved the problem','Hostile: they have made things worse','Neutral: the author does not mention them'], a:0, why:'« With mixed results » : des résultats mitigés, ni succès ni échec.'},
    {t:'find', q:'Trouve le mot qui signifie « mal intentionné ».', a:['malicious']},
    {t:'open', q:'Explain the comparison between prebunking and a vaccine.', ideas:[
      {l:'On expose les gens aux techniques avant de les rencontrer', k:['before','in advance','beforehand','ahead','prepare','expos']},
      {l:'Cela les protège / les aide à les repérer', k:['protect','immun','resist','defen','recogni','spot','identif','detect','fight']}], need:2,
      model:'Like a vaccine, prebunking exposes people to manipulation techniques in advance, so that they can recognise and resist them when they come across real fake news.'},
    {t:'open', q:'What is Finland’s approach, and how does it differ from banning content?', ideas:[
      {l:'Apprendre dès l’école à questionner les sources', k:['school','pupil','children','teach','educat','question','critical','judg']},
      {l:'Former le jugement plutôt qu’interdire', k:['not ban','instead of','rather than','no ban','without banning','censor','does not ban']}], need:2,
      model:'Finland teaches pupils to question sources from primary school onwards: rather than banning content, it relies on people’s own judgement.'}
  ]},
{ id:'en-r3', level:'B2', genre:'Dissertation', title:'Should university be free?', theme:'Une dissertation argumentée : thèse, antithèse, synthèse.', tn:['whereas','unless','despite','connect'], paras:[
  'In many European countries, a university degree costs almost nothing, [[whereas|alors que]] students in England or the United States often graduate with debts of tens of thousands. Should higher education be free for everyone? The question is not only economic; it is about what kind of society we want.',
  'Supporters of free tuition argue that education is a public good. A country benefits when its nurses, engineers and teachers are well trained, so it makes sense for the state to pay. [[Moreover|De plus]], fees discourage students from poorer backgrounds, who are more afraid of debt. [[Unless|À moins que]] university is free, talent will be wasted.',
  'Critics reply that “free” is never really free: someone pays, and that someone is the taxpayer, including people who never went to university. [[In spite of|Malgré]] good intentions, free systems can be underfunded, with overcrowded lecture halls and long waiting lists for popular courses. [[Nevertheless|Néanmoins]], they concede that fees can be unfair.',
  'A middle way exists. Some countries charge nothing upfront and ask graduates to repay [[only as long as|seulement tant que]] they earn above a certain salary. This keeps universities funded [[while|tout en]] protecting those whose degrees do not lead to well-paid jobs. Perhaps the real question is not whether education should be free, but who should pay, and when.'],
  questions:[
    {t:'mcq', q:'What is the function of the first paragraph?', o:['It introduces the debate and shows that it goes beyond money','It gives the author’s final opinion','It describes the author’s own studies','It lists statistics on student debt in Europe'], a:0, why:'Une introduction de dissertation : constat, question, enjeu (« what kind of society we want »).'},
    {t:'tf', q:'According to supporters, fees especially discourage students from poorer families.', a:true, quote:'fees discourage students from poorer backgrounds, who are more afraid of debt'},
    {t:'tf', q:'Critics claim that free universities always offer better conditions.', a:false, quote:'free systems can be underfunded, with overcrowded lecture halls'},
    {t:'find', q:'Trouve l’expression qui signifie « payé d’avance, au départ ».', a:['upfront']},
    {t:'open', q:'Explain the “middle way” described in the last paragraph.', ideas:[
      {l:'On ne paie rien au départ', k:['nothing upfront','not pay (at first|upfront|before)','no fees? (at first|upfront)','free at first','later','after (they )?graduat']},
      {l:'On rembourse seulement si on gagne assez', k:['repay','pay back','salary','earn','income','well.paid','certain (level|amount)']}], need:2,
      model:'Students pay nothing upfront; graduates repay the cost later, but only as long as they earn above a certain salary.'},
    {t:'mcq', q:'Which plan does this essay follow?', o:['For, against, then a compromise','Against, for, then the author’s personal story','A chronological history of universities','A comparison of two countries only'], a:0, why:'Thèse (supporters), antithèse (critics), synthèse (a middle way) : le plan dialectique classique.'},
    {t:'perso', q:'Which position do you find most convincing, and why? Use “unless” or “provided that”.', min:40}
  ]},
{ id:'en-r4', level:'B2', genre:'Nouvelle', title:'The last train', theme:'Une nouvelle : un quai désert, un inconnu, un choix.', tn:['musthave','nosooner','wish'], paras:[
  'The station clock said 23:52 when Clara reached the platform, out of breath. The board was empty. She [[must have missed|a dû rater]] the last train by a minute, two at most. She sat down on the cold bench and took out her phone: three per cent battery. Of course.',
  'An old man was sweeping the far end of the platform. [[No sooner had she|À peine avait-elle…]] sat down [[than|que]] he walked over, leaning on his broom. “Missed it?” he asked. She nodded. “Happens to everyone. I missed one in 1974. Changed my whole life.” He laughed, but his eyes didn’t.',
  'He told her he had been on his way to a job interview in London that night. Instead, he had spent the night in the waiting room, talking to a young woman who had also missed the train. They had married eight months later. “[[I sometimes wish|Il m’arrive de regretter de ne pas…]] I’d caught it,” he said quietly, “and I sometimes thank God I didn’t. Both are true.”',
  'At 00:15, a light appeared at the end of the tunnel. A freight train, Clara thought, but it slowed down and stopped in front of her, its doors open. There was no one inside. The old man had disappeared; only his broom [[was leaning against|était appuyé contre]] the bench. Clara looked at the empty carriage, then at the waiting room, where a young man was reading by the window.'],
  questions:[
    {t:'mcq', q:'How does Clara feel at the start of the story?', o:['Frustrated and unlucky','Relieved and calm','Excited about her evening','Afraid of the old man'], a:0, why:'Essoufflée, train raté, batterie à 3 % : « Of course » montre son agacement ironique.'},
    {t:'tf', q:'The old man says that missing a train once changed his life.', a:true, quote:'I missed one in 1974. Changed my whole life'},
    {t:'open', q:'What do we learn about the old man’s past?', ideas:[
      {l:'Il allait à un entretien d’embauche', k:['interview','job','london']},
      {l:'Il a rencontré sa femme ce soir-là', k:['met','woman','wife','married','marry']}], need:2,
      model:'In 1974 he missed the train to a job interview in London, spent the night talking to a young woman in the waiting room and married her eight months later.'},
    {t:'mcq', q:'What does “Both are true” reveal about the old man?', o:['He has mixed feelings about the choice life made for him','He is lying to Clara','He regrets nothing at all','He is confused about the dates'], a:0, why:'Il regrette la carrière perdue et se réjouit d’avoir rencontré sa femme : ambivalence.'},
    {t:'find', q:'Trouve l’expression qui montre que Clara est essoufflée.', a:['out of breath']},
    {t:'open', q:'What is strange about the ending? Use a modal of deduction (must have, might have, can’t have).', ideas:[
      {l:'Le train vide / inattendu', k:['train','empty','no one','nobody','freight','carriage']},
      {l:'L’homme a disparu', k:['disappear','vanish','gone','old man','broom']},
      {l:'Une déduction au passé', k:['must have','might have','may have','can.?not have','could have']}], need:2,
      model:'An empty train stops although the last one has gone, and the old man has vanished, leaving only his broom: he might have been a ghost, or he can’t have been real. Clara must now choose between the train and the young man in the waiting room.'},
    {t:'perso', q:'What do you think Clara does next? Write two or three sentences.', min:30}
  ]},
{ id:'en-r5', level:'B2', genre:'Tribune', title:'In defence of boredom', theme:'Une tribune : et si s’ennuyer était utile ?', tn:['cleft','rather','connect'], paras:[
  'When did you last do nothing? Not scroll, not listen to a podcast, not “catch up” on messages, but simply stare out of a window? If you can’t remember, you are not alone. We have [[filled every gap|comblé chaque temps mort]] in our days with a screen.',
  '[[What worries me is|Ce qui m’inquiète, c’est]] not the screens themselves, but what they have replaced. Psychologists have long suggested that boredom plays a role in creativity: when the mind has nothing to hold on to, it [[wanders|vagabonde]], makes unexpected connections and comes up with ideas. A bored child invents a game; a child with a tablet plays someone else’s.',
  'Boredom is also a signal. It tells us that something in our lives is missing, that we [[had better|ferions mieux de]] change direction. If we silence it every time with a notification, we never hear what it has to say. [[Therefore|C’est pourquoi]] I propose a modest experiment: once a day, for ten minutes, do nothing at all.',
  'I tried it for a month. The first days were painful; I kept reaching for my phone [[out of habit|par habitude]]. By the third week, something had changed. I noticed the light on the buildings opposite, remembered a friend I had not called in years, and, for the first time in a long while, had an idea [[worth writing down|qui valait la peine d’être notée]].'],
  questions:[
    {t:'mcq', q:'What type of text is this?', o:['An opinion piece written in the first person','A scientific report','A news story about a study','A short story'], a:0, why:'« I propose », « I tried it » : une tribune engagée, à la première personne.'},
    {t:'tf', q:'The author thinks screens themselves are the main problem.', a:false, quote:'What worries me is not the screens themselves, but what they have replaced'},
    {t:'open', q:'According to the author, how can boredom help creativity?', ideas:[
      {l:'L’esprit vagabonde', k:['wander','mind','free','nothing to (do|hold)']},
      {l:'Il fait des liens et trouve des idées', k:['idea','connection','invent','creat','imagin','new']}], need:2,
      model:'When the mind has nothing to hold on to, it wanders, makes unexpected connections and comes up with new ideas.'},
    {t:'mcq', q:'“A bored child invents a game; a child with a tablet plays someone else’s.” What does this sentence suggest?', o:['Screens can make us consumers rather than creators','Tablets are bad for children’s eyes','Children should not play games','Bored children are unhappy'], a:0, why:'Opposition entre inventer son propre jeu et consommer celui d’un autre.'},
    {t:'find', q:'Trouve l’expression qui signifie « par habitude ».', a:['out of habit']},
    {t:'open', q:'What changed for the author during the experiment?', ideas:[
      {l:'Début difficile', k:['painful','difficult','hard','phone','habit']},
      {l:'Puis plus attentif, une idée, un ami', k:['noticed','light','friend','idea','remember','third week','changed']}], need:2,
      model:'The first days were painful, but by the third week the author noticed small details, remembered an old friend and finally had an idea worth writing down.'},
    {t:'perso', q:'Would you try this experiment? Start your answer with “What…”.', min:30}
  ]},
{ id:'en-r6', level:'B2', genre:'Article', title:'The four-day week', theme:'Travailler moins pour travailler mieux ? Résultats d’essais.', tn:['more','said','despite'], paras:[
  'In 2022, around sixty British companies agreed to try something radical: a four-day week with no loss of pay. Six months later, [[the vast majority|la grande majorité]] decided to keep it. Similar trials have since taken place in Spain, Portugal, Germany and Japan.',
  'The results [[are said to be|seraient, dit-on]] striking. Employees reported less stress, better sleep and more time for their families. [[Despite|Malgré]] working fewer hours, many teams kept the same level of output. Managers explained that people wasted less time in pointless meetings and focused on what really mattered.',
  'Not everyone is convinced. Critics point out that the companies taking part chose to [[sign up|s’inscrire]], so they were probably already open to new ideas. It is also harder to apply the model in hospitals, schools or shops, where someone has to be present every day. [[The fewer|Moins…]] hours staff work, [[the more|plus…]] people you need to hire.',
  'Still, the debate has shifted. A few years ago, the four-day week sounded like a utopia; today, governments and unions discuss it seriously. Its future may depend less on productivity figures than on a simple question: what do we want our time for?'],
  questions:[
    {t:'tf', q:'After the British trial, most companies went back to a five-day week.', a:false, quote:'the vast majority decided to keep it'},
    {t:'mcq', q:'Why, according to managers, did output stay the same?', o:['People wasted less time and focused on essentials','Employees worked longer days','Companies hired more staff','Salaries were increased'], a:0, why:'« Wasted less time in pointless meetings and focused on what really mattered ».'},
    {t:'open', q:'Give two limits of the trials mentioned by critics.', ideas:[
      {l:'Les entreprises étaient volontaires (biais)', k:['chose','volunt','sign','open','already','select']},
      {l:'Difficile dans les hôpitaux, écoles, commerces', k:['hospital','school','shop','present','every day','harder']},
      {l:'Il faut embaucher plus', k:['hire','more (people|staff|workers)','recruit']}], need:2,
      model:'The companies volunteered, so they were already open to change; and the model is harder to apply in hospitals, schools or shops, where you would need to hire more staff.'},
    {t:'find', q:'Trouve le mot qui signifie « un idéal irréalisable ».', a:['utopia','a utopia']},
    {t:'mcq', q:'What does the last sentence suggest?', o:['The debate is ultimately about values, not only numbers','Productivity figures are false','Governments have already decided','People want to work more'], a:0, why:'« Less on productivity figures than on a simple question » : c’est une question de choix de vie.'},
    {t:'perso', q:'Would a four-day week work in the job you would like to do? Use “the more…, the…”.', min:35}
  ]},
{ id:'en-r7', level:'B1', genre:'Lettre', title:'A letter to my younger self', theme:'Une lettre intime : regrets, conseils, tendresse.', tn:['wish','used','musthave'], paras:[
  'Dear sixteen-year-old me, I know you [[used to|avais l’habitude de]] hide at the back of the class, hoping no one would ask you a question. I know you thought everyone else had their lives figured out. They didn’t. They [[must have been|devaient être]] just as scared as you.',
  '[[I wish|Je regrette de ne pas…]] I had told you a few things earlier. First, being wrong is not the end of the world. You will make a fool of yourself many times, and each time you will survive. Second, the friends who laugh at your passion for old films are not your real friends. In a few years, you will find people who love the same things.',
  'You will move to another country at twenty-two. At first, you won’t [[be used to|être habitué à]] speaking a foreign language all day, and you will feel exhausted every evening. Then, one morning, you will realise you have dreamed in that language. Keep that moment; it is a small victory.',
  'Last thing: call Grandma more often. You think there will always be time. There won’t. [[If only|Si seulement]] I had listened to her stories more carefully. With love, from you, twenty years later.'],
  questions:[
    {t:'tf', q:'At sixteen, the writer was confident in class.', a:false, quote:'hide at the back of the class, hoping no one would ask you a question'},
    {t:'mcq', q:'What does “They didn’t” mean in the first paragraph?', o:['Other people did not really have their lives figured out','Other people did not hide in class','Other people did not answer questions','Other people did not like the writer'], a:0, why:'« They didn’t (have their lives figured out) » : reprise elliptique de la phrase précédente.'},
    {t:'open', q:'What two pieces of advice does the writer give about mistakes and friends?', ideas:[
      {l:'Se tromper n’est pas grave', k:['wrong','mistake','fool','surviv','not the end']},
      {l:'Les vrais amis partagent tes passions', k:['friend','laugh','passion','film','same things','real']}], need:2,
      model:'Being wrong is not the end of the world, and true friends will not laugh at your passions: you will find people who love the same things.'},
    {t:'find', q:'Trouve l’expression qui signifie « se ridiculiser ».', a:['make a fool of yourself','make a fool of']},
    {t:'open', q:'What “small victory” does the writer describe?', ideas:[{l:'Rêver dans la langue étrangère', k:['dream','language']}], need:1, model:'One morning, after moving abroad, the writer realises they have dreamed in the foreign language.'},
    {t:'perso', q:'Write two sentences to your younger self, starting with “I wish”.', min:20}
  ]},
{ id:'en-r8', level:'C1', genre:'Dissertation', title:'Is AI making us lazy thinkers?', theme:'Dissertation : l’intelligence artificielle et l’effort intellectuel.', tn:['notonly','cleft','unless','connect'], paras:[
  'Every major technology has been accused of making us stupid. Socrates [[feared|craignait]] that writing would destroy memory; teachers once banned calculators. Artificial intelligence is the latest suspect. [[Not only can it|Non seulement elle peut…]] write essays and summarise books, but it can also do so in seconds. Are we outsourcing the very act of thinking?',
  'There are reasons to worry. Learning is effortful [[by nature|par nature]]: we remember what we struggle with. A student who asks a machine for the answer skips the struggle, and with it, the learning. [[What is at stake|Ce qui est en jeu]] is not cheating, but the slow building of skills such as structuring an argument or doubting a source.',
  'Yet the comparison with calculators deserves attention. Calculators did not end mathematics; they shifted it. Pupils spend less time on long division and more on problems that require reasoning. AI could [[free us from|nous libérer de]] repetitive tasks in the same way, [[provided that|à condition que]] we use the time saved to think harder, not less.',
  'The answer, then, depends less on the tool than on how we use it. [[Unless|À moins que]] schools teach students to question, check and improve what AI produces, the pessimists will be right. Used as a sparring partner rather than a ghostwriter, however, it might make us sharper than ever.'],
  questions:[
    {t:'mcq', q:'Why does the author mention Socrates and calculators?', o:['To show that new technologies have always caused similar fears','To prove that AI is dangerous','To explain how AI works','To criticise teachers'], a:0, why:'Mise en perspective historique : chaque technologie a suscité la même crainte.'},
    {t:'open', q:'Why, according to the second paragraph, is the struggle important?', ideas:[
      {l:'On retient ce qui nous coûte un effort', k:['remember','struggle','effort']},
      {l:'Sauter l’effort, c’est sauter l’apprentissage', k:['skip','learn','skill','build']}], need:2,
      model:'Because we remember what we struggle with: if a machine gives the answer, the student skips the effort and therefore the learning.'},
    {t:'tf', q:'The author believes calculators destroyed mathematics teaching.', a:false, quote:'Calculators did not end mathematics; they shifted it'},
    {t:'mcq', q:'What is the difference between a “sparring partner” and a “ghostwriter”?', o:['One helps you train and improve, the other does the work in your place','One is human, the other is a machine','One is free, the other is expensive','There is no real difference'], a:0, why:'Le partenaire d’entraînement te fait progresser ; le prête-plume écrit à ta place.'},
    {t:'find', q:'Trouve le verbe qui signifie « sous-traiter, confier à l’extérieur ».', a:['outsourcing','outsource']},
    {t:'open', q:'What condition does the author set for AI to be beneficial?', ideas:[
      {l:'Utiliser le temps gagné pour réfléchir plus', k:['think harder','time saved','not less','more thinking']},
      {l:'Apprendre à questionner / vérifier / améliorer ses réponses', k:['question','check','improve','teach','school','critic','verif']}], need:1,
      model:'Schools must teach students to question, check and improve what AI produces, and we must use the time saved to think harder, not less.'},
    {t:'perso', q:'Do you agree with the conclusion? Use a cleft sentence (“What…is…”).', min:40}
  ]},
{ id:'en-r9', level:'B1', genre:'Article', title:'Tipping: an American puzzle', theme:'Choc culturel : le pourboire aux États-Unis.', tn:['sothat','whereas','used'], paras:[
  'For many European visitors, the bill at an American restaurant is a small shock. The price on the menu is not the price you pay: tax is added at the end, and then there is the tip, usually between fifteen and twenty per cent, [[sometimes more|parfois plus]].',
  'In France or Japan, service is included and tipping is optional, [[whereas|alors que]] in the United States it is almost compulsory. The reason is simple: in many states, waiters earn a very low basic wage and depend on tips to live. Forgetting to tip is not just impolite; it can mean your waiter loses part of their income.',
  'Recently, the system has become [[so widespread that|si répandu que]] Americans themselves complain of “tip fatigue”. Payment screens now suggest tips in coffee shops, bakeries and even self-service kiosks. Some customers feel pressured to tip for a bottle of water handed over a counter.',
  'If you travel to the US, a few rules help. In a sit-down restaurant, leave around eighteen per cent. In a bar, a dollar or two per drink is common. For a takeaway coffee, it is up to you. And don’t worry: after a few days, you will [[get used to|t’habituer à]] calculating tips in your head.'],
  questions:[
    {t:'tf', q:'In the US, the price on the menu usually includes tax.', a:false, quote:'tax is added at the end'},
    {t:'open', q:'Why is tipping almost compulsory in the US?', ideas:[
      {l:'Salaire de base très bas', k:['low','wage','salary','basic','earn']},
      {l:'Les serveurs dépendent des pourboires pour vivre', k:['depend','live','income','need']}], need:2,
      model:'Because in many states waiters earn a very low basic wage and depend on tips to live.'},
    {t:'find', q:'Trouve l’expression qui désigne la lassitude des Américains face aux pourboires.', a:['tip fatigue']},
    {t:'mcq', q:'Which situation is NOT given as an example of “tip fatigue”?', o:['Tipping a doctor after an appointment','Tipping in a bakery','Tipping at a self-service kiosk','Tipping for a bottle of water at a counter'], a:0, why:'Le texte cite cafés, boulangeries, bornes et bouteille d’eau, jamais le médecin.'},
    {t:'mcq', q:'How much should you tip in a sit-down restaurant, according to the text?', o:['Around 18%','Nothing','A dollar per dish','At least 30%'], a:0, why:'« In a sit-down restaurant, leave around eighteen per cent. »'},
    {t:'perso', q:'Is there a custom in your country that surprises foreigners? Use “so… that” or “such… that”.', min:30}
  ]},
{ id:'en-r10', level:'C1', genre:'Portrait', title:'The code that landed on the Moon', theme:'Portrait : Margaret Hamilton et le logiciel d’Apollo.', tn:['said','despite','nosooner','had'], paras:[
  'There is a famous photograph of Margaret Hamilton standing next to a pile of paper as tall as she is. The pile is code: the listings of the software she and her team at MIT wrote for the Apollo missions. In the 1960s, software [[was barely considered|était à peine considéré comme]] a serious field. Hamilton is often credited with popularising the term “software engineering” to give it the respect it deserved.',
  'On 20 July 1969, minutes before Apollo 11 touched down, alarms began flashing in the lunar module. The guidance computer was overloaded with tasks. [[Had the software been designed|Si le logiciel avait été conçu]] differently, the computer might have crashed and the landing been aborted.',
  'Instead, it did what Hamilton’s team had built it to do: it dropped low-priority tasks and kept the essential ones running. [[No sooner had|À peine… que]] the alarms been understood [[than|que]] mission control gave the order to continue. Armstrong and Aldrin landed safely.',
  '[[Despite|Malgré]] her role, Hamilton remained little known outside the field for decades. In 2016, she received the Presidential Medal of Freedom, the highest civilian honour in the United States. Today, she [[is said to have inspired|aurait inspiré]] a generation of engineers, and particularly women in a profession that still struggles to attract them.'],
  questions:[
    {t:'mcq', q:'What does the photograph described in the first paragraph show?', o:['Hamilton next to printed code as tall as herself','Hamilton inside the lunar module','The Apollo 11 astronauts on the Moon','A computer as tall as a building'], a:0, why:'« A pile of paper as tall as she is. The pile is code. »'},
    {t:'tf', q:'In the 1960s, software was already seen as a prestigious discipline.', a:false, quote:'software was barely considered a serious field'},
    {t:'open', q:'What happened during the landing, and why did it not fail?', ideas:[
      {l:'Des alarmes : ordinateur surchargé', k:['alarm','overload','too many tasks','warning']},
      {l:'Le logiciel a gardé les tâches essentielles', k:['priorit','essential','dropped','important tasks','low.priority']}], need:2,
      model:'Alarms flashed because the guidance computer was overloaded, but the software dropped low-priority tasks and kept the essential ones running, so the landing could continue.'},
    {t:'mcq', q:'Why is the inversion “Had the software been designed differently” used?', o:['To express a past hypothesis in a formal style','To ask a question','To describe a habit','To give an order'], a:0, why:'Had + sujet + participe = « Si le logiciel avait été conçu… », registre soutenu.'},
    {t:'find', q:'Trouve le mot qui signifie « annulé, interrompu (pour une mission) ».', a:['aborted']},
    {t:'open', q:'Why can Hamilton be seen as a role model today?', ideas:[
      {l:'Elle a inspiré des ingénieurs', k:['inspir','generation','engineer','model']},
      {l:'En particulier des femmes', k:['women','woman','female','girls']}], need:2,
      model:'She is said to have inspired a generation of engineers, especially women, in a profession that still struggles to attract them.'},
    {t:'perso', q:'Name another person whose work remained unknown for too long. Use “despite”.', min:30}
  ]},
{ id:'en-r11', level:'C2', genre:'Essai', title:'The tyranny of metrics', theme:'Essai : quand les indicateurs chiffrés finissent par fausser ce qu’ils mesurent.', tn:['cleft','notonly','said','connect'], paras:[
  'We live in an age that [[venerates|vénère]] numbers. Hospitals are ranked by waiting times, schools by exam results, academics by citations. The logic seems [[unimpeachable|irréprochable]]: what gets measured gets managed. Yet there is an old warning, often summarised as Goodhart’s law: when a measure becomes a target, it ceases to be a good measure.',
  'Consider a police force judged on the number of crimes it solves. [[Not only does it have|Non seulement elle a…]] an incentive to pursue easy cases, but it may also [[be tempted to|être tentée de]] reclassify offences so that fewer appear on the books. The figures improve; the streets do not. [[What is lost|Ce qui se perd]] in such systems is precisely what cannot be counted: judgement, trust, the quiet work that leaves no trace in a spreadsheet.',
  'None of this is to say that data are worthless. [[Far from it|Loin de là]]. Measurement has exposed scandals that anecdote alone could never have proved, and it remains indispensable to accountability. The problem arises when indicators, designed as tools for understanding, are [[repurposed|détournés]] as instruments of reward and punishment, and so [[gamed|manipulés (pour en tirer avantage)]] by the very people they were meant to assess.',
  'The remedy, then, lies not in abandoning metrics but in [[holding them lightly|les utiliser avec recul]]: combining them with professional judgement, changing them before they can be exploited, and remembering that a number is a question, not an answer.'],
  questions:[
    {t:'mcq', q:'What does “what gets measured gets managed” express?', o:['The belief that measuring something allows us to control and improve it','The idea that managers dislike numbers','A rule that only managers should measure things','The fact that numbers are always reliable'], a:0, why:'C’est la logique que l’auteur juge « unimpeachable » en apparence, avant de la nuancer.'},
    {t:'open', q:'Explain Goodhart’s law in your own words, using the police example.', ideas:[
      {l:'L’indicateur devient un objectif / une récompense', k:['target','goal','objective','incentive','reward','judged']},
      {l:'Les chiffres s’améliorent sans que la réalité change (manipulation)', k:['easy cases','reclassif','manipulat','gam','cheat','figures improve','numbers improve','reality','streets','not (safer|better)']}], need:2,
      model:'Once the number of solved crimes becomes the target, the police are pushed to choose easy cases and reclassify offences: the statistics look better, but the streets are no safer, so the figure no longer measures what it was meant to.'},
    {t:'tf', q:'The author argues that we should stop using data.', a:false, quote:'None of this is to say that data are worthless'},
    {t:'find', q:'Trouve le verbe qui signifie « détourner pour un autre usage ».', a:['repurposed','repurpose']},
    {t:'mcq', q:'“A number is a question, not an answer.” What does the author mean?', o:['A figure should prompt investigation rather than end the discussion','Numbers are useless','Statistics should be presented as questions','Only experts can understand figures'], a:0, why:'Un chiffre invite à chercher ce qu’il cache, il ne clôt pas le débat.'},
    {t:'mcq', q:'What is the tone of the final paragraph?', o:['Balanced and constructive','Furious and accusatory','Ironic and dismissive','Indifferent'], a:0, why:'L’auteur propose un remède nuancé (« holding them lightly ») plutôt qu’un rejet.'},
    {t:'perso', q:'Think of an indicator at school or work that people “game”. Describe it with a cleft sentence (“What…is…”).', min:40}
  ]}
],

/* ==================== LISTENING ==================== */
listening: [
{ id:'en-l1', level:'B2', genre:'Podcast', title:'Three years without an office', theme:'Maya interroge Tom, manager d’une entreprise passée au 100 % télétravail.', tn:['used','more','whereas','hightime'],
  vocab:[['fully remote','entièrement à distance'],['to get along','bien s’entendre'],['to cut by half','réduire de moitié'],['staff','le personnel']],
  lines:[
    {w:'Maya', v:'airy', t:'So Tom, your company went fully remote three years ago. Any regrets?'},
    {w:'Tom', v:'rounded', t:'Not really. At first, I wasn’t used to managing people I never saw, and I’ll admit it was quite stressful.'},
    {w:'Maya', v:'airy', t:'What changed?'},
    {w:'Tom', v:'rounded', t:'We started meeting in person once a month. The more we did it, the better the team got along.'},
    {w:'Maya', v:'airy', t:'And what about productivity?'},
    {w:'Tom', v:'rounded', t:'It actually went up, even though we cut the number of meetings by half.'},
    {w:'Maya', v:'airy', t:'Would you ever go back to the old way?'},
    {w:'Tom', v:'rounded', t:'Honestly, I’d rather quit. But I do think it’s high time we gave young staff more support.'}],
  gaps:[
    {s:'At first, I wasn’t ___ managing people I never saw.', a:['used to']},
    {s:'The more we did it, the ___ the team got along.', a:['better']},
    {s:'It actually went up, ___ we cut the number of meetings by half.', a:['even though']},
    {s:'Honestly, I’d ___ quit.', a:['rather']},
    {s:'It’s high time we ___ young staff more support.', a:['gave']}],
  questions:[
    {t:'mcq', q:'How did Tom feel at the beginning?', o:['Stressed, because he was not used to managing remotely','Excited and confident','Bored by his new job','Angry with his team'], a:0, why:'« I wasn’t used to managing people I never saw… it was quite stressful. »'},
    {t:'open', q:'How often does Tom’s team meet in person?', ideas:[{l:'Une fois par mois', k:['once a month','every month','monthly','one time a month','once per month']}], need:1, model:'Once a month.'},
    {t:'open', q:'What does Tom think the company should do now?', ideas:[
      {l:'Il s’agit des jeunes salariés', k:['young','junior','new (staff|employees|workers|recruits)']},
      {l:'Leur apporter plus de soutien', k:['support','help','train','mentor','guid']}], need:2, model:'He thinks it is high time the company gave young staff more support.'}
  ]},
{ id:'en-l2', level:'C1', genre:'Radio', title:'Is fact-checking enough?', theme:'Ruth, journaliste, interroge le Dr Amir, chercheur en sciences de l’information.', tn:['nosooner','had'],
  vocab:[['a claim','une affirmation'],['to benefit from','profiter de'],['second nature','une seconde nature'],['a waste of time','une perte de temps']],
  lines:[
    {w:'Ruth', v:'glassy', t:'Dr Amir, is fact-checking a waste of time?'},
    {w:'Dr Amir', v:'rounded', t:'Not at all, but it is slow. By the time a correction is published, the false claim has already been seen by millions.'},
    {w:'Ruth', v:'glassy', t:'So what would you recommend?'},
    {w:'Dr Amir', v:'rounded', t:'Hardly a week goes by without a new scandal, so we need habits, not just tools. Before sharing anything, ask yourself who benefits from it.'},
    {w:'Ruth', v:'glassy', t:'Isn’t that a lot to ask of ordinary users?'},
    {w:'Dr Amir', v:'rounded', t:'Perhaps. But had we started earlier, it would be second nature by now.'}],
  gaps:[
    {s:'By the time a correction is ___, the false claim has already been seen by millions.', a:['published']},
    {s:'___ a week goes by without a new scandal.', a:['Hardly']},
    {s:'We need habits, not ___ tools.', a:['just']},
    {s:'Before sharing anything, ask yourself who ___ from it.', a:['benefits']},
    {s:'Had we started ___, it would be second nature by now.', a:['earlier']}],
  questions:[
    {t:'open', q:'What is the main weakness of fact-checking, according to Dr Amir?', ideas:[{l:'C’est trop lent', k:['slow','too late','takes (too long|time)','already','late']}], need:1, model:'It is too slow: by the time a correction comes out, millions of people have already seen the false claim.'},
    {t:'open', q:'What simple question should users ask before sharing?', ideas:[{l:'À qui cela profite-t-il ?', k:['who benefits','who gains','who profits','benefit','advantage','gain']}], need:1, model:'They should ask themselves who benefits from the post.'},
    {t:'mcq', q:'What does “had we started earlier” express?', o:['A regret about the past','A plan for the future','A question','An order'], a:0, why:'Inversion = « si nous avions commencé plus tôt » : hypothèse irréelle sur le passé.'}
  ]},
{ id:'en-l3', level:'B1', genre:'TED', title:'Try something new for 30 days', theme:'Matt Cutts, ingénieur, raconte ses défis de 30 jours. Conférence courte, idéale pour commencer.',
  ted:{slug:'matt_cutts_try_something_new_for_30_days', speaker:'Matt Cutts', dur:'3 min'}, tn:['used','more'],
  vocab:[['to feel stuck in a rut','avoir l’impression de tourner en rond'],['a habit','une habitude'],['to stick','tenir, durer'],['sustainable','durable, tenable']],
  questions:[
    {t:'mcq', q:'Why did Matt Cutts start doing 30-day challenges?', o:['He felt stuck in a rut','His doctor asked him to','He wanted to become famous','He had lost his job'], a:0, why:'Il dit au début qu’il se sentait « stuck in a rut » et voulait changer.'},
    {t:'mcq', q:'According to him, what is 30 days the right amount of time for?', o:['To add a new habit or remove one','To learn a language fluently','To write a bestseller','To change job'], a:0, why:'30 jours : la bonne durée pour ajouter ou supprimer une habitude.'},
    {t:'tf', q:'His months became more memorable thanks to the challenges.', a:true, why:'Il explique que le temps lui a paru beaucoup plus mémorable.'},
    {t:'tf', q:'He wrote a 50,000-word novel in 30 days.', a:true, why:'Il évoque l’écriture d’un roman de 50 000 mots en un mois.'},
    {t:'open', q:'What does he say about small, sustainable changes compared with big, crazy challenges?', ideas:[
      {l:'Les petits changements tenables durent', k:['small','sustainable','stick','last','keep (doing|going)']},
      {l:'Les grands défis ne durent pas', k:['big','crazy','not (last|stick)','stop','after','fun']}], need:1,
      model:'Small, sustainable changes, things you can keep doing, are more likely to stick; big, crazy challenges are fun, but they don’t usually last.'},
    {t:'perso', q:'Which challenge would you try for 30 days, and why? Use “the more…, the…”.', min:30}
  ]},
{ id:'en-l4', level:'B2', genre:'TED', title:'Grit: the power of passion and perseverance', theme:'Angela Lee Duckworth, psychologue : qu’est-ce qui fait réussir, au-delà du QI ?',
  ted:{slug:'angela_lee_duckworth_grit_the_power_of_passion_and_perseverance', speaker:'Angela Lee Duckworth', dur:'6 min'}, tn:['cleft','despite','whereas'],
  vocab:[['grit','la ténacité, le cran'],['perseverance','la persévérance'],['a cadet','un élève officier'],['a growth mindset','un état d’esprit de développement']],
  questions:[
    {t:'mcq', q:'What did she leave at 27, and for what?', o:['A job in management consulting, to teach maths in a public school','A teaching job, to work in a bank','A medical career, to study psychology','A job in the army, to teach'], a:0, why:'Elle quitte le conseil en management pour enseigner les maths à des élèves de 12-13 ans.'},
    {t:'tf', q:'In her class, the best students were always those with the highest IQ.', a:false, why:'Certains de ses meilleurs élèves n’avaient pas un QI exceptionnel, et inversement.'},
    {t:'mcq', q:'Which groups did her research team study?', o:['West Point cadets, spelling bee contestants, new teachers and salespeople','Only university students','Professional athletes','Company CEOs'], a:0, why:'Elle cite l’académie militaire de West Point, le concours d’orthographe, les jeunes enseignants et des vendeurs.'},
    {t:'open', q:'How does she define grit?', ideas:[
      {l:'Passion', k:['passion']},
      {l:'Persévérance', k:['persever','stick','keep going','not give up']},
      {l:'Objectifs à très long terme', k:['long.term','future','years','marathon']}], need:2,
      model:'Grit is passion and perseverance for very long-term goals: sticking with your future, day in, day out, for years. Living life like a marathon, not a sprint.'},
    {t:'tf', q:'She says grit is closely linked to talent.', a:false, why:'Elle indique que la ténacité est souvent sans rapport, voire inversement liée, aux mesures de talent.'},
    {t:'mcq', q:'Which idea does she mention as the best she has heard for building grit in children?', o:['The growth mindset','Meditation','Competition between pupils','Longer school days'], a:0, why:'Elle cite le « growth mindset » de Carol Dweck : la capacité d’apprendre n’est pas figée.'},
    {t:'perso', q:'Is grit more important than talent? Answer with a cleft sentence (“What really matters is…”).', min:35}
  ]},
{ id:'en-l5', level:'B2', genre:'TED', title:'Inside the mind of a master procrastinator', theme:'Tim Urban, blogueur, explique avec humour pourquoi il remet tout à plus tard.',
  ted:{slug:'tim_urban_inside_the_mind_of_a_master_procrastinator', speaker:'Tim Urban', dur:'14 min'}, tn:['musthave','wish','nosooner'],
  vocab:[['to procrastinate','remettre à plus tard'],['a deadline','une échéance'],['instant gratification','la satisfaction immédiate'],['an all-nighter','une nuit blanche de travail']],
  questions:[
    {t:'mcq', q:'How did he write his 90-page university thesis?', o:['In about 72 hours, at the last minute','Over a whole year, a page a day','With the help of a friend','He never finished it'], a:0, why:'Il avait un an ; il a écrit les 90 pages en 72 heures, avec deux nuits blanches.'},
    {t:'open', q:'Name the three characters he imagines inside the procrastinator’s brain.', ideas:[
      {l:'The Rational Decision-Maker', k:['rational','decision']},
      {l:'The Instant Gratification Monkey', k:['monkey','instant','gratification']},
      {l:'The Panic Monster', k:['panic','monster']}], need:3,
      model:'The Rational Decision-Maker, the Instant Gratification Monkey and the Panic Monster.'},
    {t:'mcq', q:'What is the “Dark Playground”?', o:['Where you do fun things at the wrong time, and feel guilty','A video game he plays at night','His office at night','A park near his university'], a:0, why:'Le loisir qu’on s’accorde quand on ne devrait pas : il n’est pas vraiment agréable car on culpabilise.'},
    {t:'tf', q:'He thinks the most dangerous procrastination is the kind with no deadline.', a:true, why:'Sans échéance, le Panic Monster ne se réveille jamais : on peut repousser toute sa vie.'},
    {t:'mcq', q:'What is the “Life Calendar”?', o:['A grid with one box for each week of a 90-year life','His diary of deadlines','An app that blocks distractions','A list of his projects'], a:0, why:'Une grille d’une case par semaine d’une vie de 90 ans : on voit qu’il n’en reste pas tant.'},
    {t:'open', q:'What is his final message?', ideas:[
      {l:'Tout le monde procrastine sur quelque chose', k:['everyone','everybody','all of us','we all','all procrastinat']},
      {l:'Rester conscient du singe, commencer maintenant', k:['monkey','aware','start','today','now','not much time','boxes']}], need:2,
      model:'We are all procrastinators about something, so we should stay aware of the Instant Gratification Monkey and start today, because we don’t have that many boxes left.'},
    {t:'perso', q:'What do you tend to put off? Use “I wish I had…” or “I must have…”.', min:30}
  ]},
{ id:'en-l6', level:'C1', genre:'TED', title:'Do schools kill creativity?', theme:'Sir Ken Robinson : la conférence TED la plus vue de l’histoire, sur l’école et le talent.',
  ted:{slug:'sir_ken_robinson_do_schools_kill_creativity', speaker:'Sir Ken Robinson', dur:'19 min'}, tn:['cleft','notonly','unless','said'],
  vocab:[['literacy','la maîtrise de la lecture et de l’écriture'],['to stigmatise','stigmatiser'],['a hierarchy','une hiérarchie'],['to fidget','gigoter']],
  questions:[
    {t:'mcq', q:'What is his central argument?', o:['Creativity is now as important in education as literacy','Schools should teach more maths','Children should start school later','Arts should replace science'], a:0, why:'C’est sa thèse : la créativité doit être traitée avec le même statut que la lecture-écriture.'},
    {t:'tf', q:'He says children are naturally afraid of being wrong.', a:false, why:'Au contraire : les enfants osent ; c’est l’école qui leur apprend la peur de l’erreur.'},
    {t:'open', q:'Explain: “If you’re not prepared to be wrong, you’ll never come up with anything original.”', ideas:[
      {l:'Accepter l’erreur, le risque', k:['mistake','wrong','fail','risk','error']},
      {l:'Pour créer quelque chose de nouveau', k:['original','creat','new','idea','invent']}], need:2,
      model:'Creativity requires taking risks: if you are too afraid of making mistakes, you will never produce new or original ideas.'},
    {t:'mcq', q:'According to him, which subjects are at the bottom of the hierarchy in education systems?', o:['The arts, especially drama and dance','Mathematics and languages','The sciences','History and geography'], a:0, why:'En haut, maths et langues ; puis sciences humaines ; en bas, les arts, et tout en bas la danse et le théâtre.'},
    {t:'open', q:'Tell the story of Gillian Lynne. Why does he tell it?', ideas:[
      {l:'Enfant agitée, l’école pensait à un trouble', k:['school','problem','disorder','sit still','fidget','learning']},
      {l:'Un médecin comprend qu’elle est danseuse', k:['doctor','dancer','dance','music']},
      {l:'Elle devient une grande chorégraphe (Cats, Phantom)', k:['choreograph','cats','phantom','famous','success']}], need:2,
      model:'As a child she could not sit still and her school thought she had a learning disorder; a doctor realised she was a dancer. She went to dance school and became the choreographer of Cats and The Phantom of the Opera. It shows that schools can fail to recognise children’s real talents.'},
    {t:'perso', q:'Did your school encourage or discourage creativity? Start with “What I remember most is…”.', min:40}
  ]},
{ id:'en-l7', level:'B1', genre:'Message', title:'A message from the landlord', theme:'Un message vocal plein de détails pratiques : dates, horaires, consignes.', tn:['polite','unless'],
  vocab:[['the landlord','le propriétaire'],['a plumber','un plombier'],['the boiler','la chaudière'],['to turn off','couper, éteindre']],
  lines:[
    {w:'Mr Patel', v:'rounded', t:'Hi Emma, it’s Raj Patel, your landlord. I’m calling about the boiler. The plumber can come on Thursday the fourteenth, between nine and eleven in the morning.'},
    {w:'Mr Patel', v:'rounded', t:'Would you mind leaving the key with your neighbour at number twelve, unless you’re at home that day? He’ll need about two hours.'},
    {w:'Mr Patel', v:'rounded', t:'Also, could you possibly turn off the water before you go out? The valve is under the kitchen sink, on the left.'},
    {w:'Mr Patel', v:'rounded', t:'If Thursday doesn’t suit you, call me back before Monday evening on oh-seven-seven, double-four, five-nine, one-two. Thanks a lot, bye!'}],
  gaps:[
    {s:'The plumber can come on Thursday the ___.', a:['fourteenth','14th']},
    {s:'Would you mind ___ the key with your neighbour at number twelve?', a:['leaving']},
    {s:'___ you’re at home that day.', a:['unless']},
    {s:'The valve is under the kitchen sink, on the ___.', a:['left']},
    {s:'Call me back before Monday ___.', a:['evening']}],
  questions:[
    {t:'mcq', q:'What time will the plumber come?', o:['Between 9 and 11 a.m.','Between 11 a.m. and 1 p.m.','At 2 p.m.','In the evening'], a:0, why:'« between nine and eleven in the morning ».'},
    {t:'open', q:'What must Emma do before going out?', ideas:[{l:'Couper l’eau', k:['turn off','water','valve','switch off','close']}], need:1, model:'She must turn off the water; the valve is under the kitchen sink, on the left.'},
    {t:'tf', q:'Emma must call back before Sunday if Thursday is not convenient.', a:false, why:'Il faut rappeler avant lundi soir.'}
  ]},
{ id:'en-l8', level:'B2', genre:'Flash info', title:'Morning headlines', theme:'Un bulletin d’informations : trois brèves à saisir au vol.', tn:['said','despite'],
  vocab:[['a heatwave','une canicule'],['a strike','une grève'],['to be expected to','devoir (prévision)'],['a ban','une interdiction']],
  lines:[
    {w:'Presenter', v:'glassy', t:'Good morning, it’s eight o’clock. Temperatures are expected to reach thirty-eight degrees in the south today, as the heatwave enters its sixth day. Authorities are urging people to avoid going out between noon and four.'},
    {w:'Presenter', v:'glassy', t:'Rail workers will go on strike on Friday, despite last-minute talks with the government. Around two-thirds of trains are said to be cancelled, and commuters are advised to work from home if possible.'},
    {w:'Presenter', v:'glassy', t:'And finally, a secondary school in Leeds has reported better exam results one year after banning mobile phones. The head teacher said pupils were talking to each other again at lunchtime.'}],
  gaps:[
    {s:'Temperatures are expected to reach thirty-___ degrees in the south today.', a:['eight']},
    {s:'Authorities are ___ people to avoid going out between noon and four.', a:['urging']},
    {s:'Rail workers will go on strike on Friday, ___ last-minute talks with the government.', a:['despite']},
    {s:'Around two-thirds of trains are ___ to be cancelled.', a:['said']},
    {s:'Pupils were ___ to each other again at lunchtime.', a:['talking']}],
  questions:[
    {t:'mcq', q:'How long has the heatwave lasted?', o:['Six days','Two days','Eight days','Four days'], a:0, why:'« as the heatwave enters its sixth day ».'},
    {t:'open', q:'What are commuters advised to do on Friday, and why?', ideas:[
      {l:'Télétravailler', k:['work from home','home','remote']},
      {l:'Grève des trains', k:['strike','train','cancel','rail']}], need:2, model:'They are advised to work from home because of the rail strike: about two-thirds of trains will be cancelled.'},
    {t:'open', q:'What two effects of the phone ban are mentioned?', ideas:[
      {l:'Meilleurs résultats', k:['result','exam','grade','better']},
      {l:'Les élèves se parlent de nouveau', k:['talk','speak','each other','lunch']}], need:2, model:'Better exam results, and pupils talking to each other again at lunchtime.'}
  ]},
{ id:'en-l9', level:'C1', genre:'Débat', title:'Should zoos exist?', theme:'Un débat contradictoire entre une biologiste et un militant pour les animaux.', tn:['notonly','whereas','unless','connect'],
  vocab:[['captivity','la captivité'],['endangered species','les espèces menacées'],['breeding programme','programme de reproduction'],['to release','relâcher']],
  lines:[
    {w:'Host', v:'glassy', t:'Tonight’s question: should zoos still exist? Dr Hannah Okafor, you work for a conservation zoo.'},
    {w:'Hannah', v:'airy', t:'Modern zoos are not only places to see animals; they also run breeding programmes for endangered species. Some animals, like the Arabian oryx, survive today partly thanks to them.'},
    {w:'Host', v:'glassy', t:'Ben Ellis, you campaign against zoos.'},
    {w:'Ben', v:'rounded', t:'Those success stories are real, but they’re rare. Most animals in zoos are not endangered at all, whereas elephants or orcas clearly suffer in captivity. Moreover, very few animals are ever released into the wild.'},
    {w:'Hannah', v:'airy', t:'I agree that some species should no longer be kept. But unless we protect their habitats, there will soon be nowhere to release them.'},
    {w:'Ben', v:'rounded', t:'Then let’s spend the money on protecting habitats, not on building bigger cages.'}],
  gaps:[
    {s:'Modern zoos are ___ only places to see animals.', a:['not']},
    {s:'They also run breeding programmes for ___ species.', a:['endangered']},
    {s:'___ elephants or orcas clearly suffer in captivity.', a:['whereas']},
    {s:'Very few animals are ever ___ into the wild.', a:['released']},
    {s:'___ we protect their habitats, there will soon be nowhere to release them.', a:['unless']}],
  questions:[
    {t:'mcq', q:'Which example does Hannah give to support zoos?', o:['The Arabian oryx','The panda','The orca','The elephant'], a:0, why:'Elle cite l’oryx d’Arabie, sauvé en partie grâce aux zoos.'},
    {t:'open', q:'Summarise Ben’s two main arguments.', ideas:[
      {l:'La plupart des animaux ne sont pas menacés / peu sont relâchés', k:['not endangered','rare','few','released','release']},
      {l:'Certains animaux souffrent en captivité', k:['suffer','captivity','elephant','orca','cage']}], need:2,
      model:'Most zoo animals are not endangered and few are ever released, while large animals such as elephants and orcas clearly suffer in captivity.'},
    {t:'mcq', q:'On what point do they partly agree?', o:['Some species should no longer be kept in zoos','All zoos should close immediately','Breeding programmes are useless','Zoos should get more money'], a:0, why:'Hannah concède : « some species should no longer be kept ».'}
  ]},
{ id:'en-l10', level:'B2', genre:'Cours', title:'Why we forget', theme:'Un extrait de cours sur la courbe de l’oubli et la répétition espacée.', tn:['more','unless','cleft'],
  vocab:[['the forgetting curve','la courbe de l’oubli'],['spaced repetition','la répétition espacée'],['to cram','bachoter'],['to retrieve','récupérer (en mémoire)']],
  lines:[
    {w:'Lecturer', v:'rounded', t:'In the 1880s, the German psychologist Hermann Ebbinghaus tested his own memory by learning lists of nonsense syllables. What he discovered was surprising: most of what we learn is forgotten within a day or two, unless we review it.'},
    {w:'Lecturer', v:'rounded', t:'He drew this as the forgetting curve. It falls steeply at first, then more slowly. But each time you review the material, the curve becomes flatter. The more often you retrieve a memory, the longer it lasts.'},
    {w:'Lecturer', v:'rounded', t:'This is the idea behind spaced repetition: instead of cramming the night before an exam, you review after one day, then three days, then a week, then a month.'},
    {w:'Lecturer', v:'rounded', t:'And here’s the key point: it’s the effort of remembering that strengthens memory, not simply rereading your notes. So close your notebook and test yourself.'}],
  gaps:[
    {s:'Most of what we learn is forgotten within a day or two, ___ we review it.', a:['unless']},
    {s:'It falls ___ at first, then more slowly.', a:['steeply']},
    {s:'The more often you retrieve a memory, the ___ it lasts.', a:['longer']},
    {s:'Instead of ___ the night before an exam…', a:['cramming']},
    {s:'It’s the effort of remembering that ___ memory.', a:['strengthens']}],
  questions:[
    {t:'mcq', q:'What did Ebbinghaus use to test his memory?', o:['Lists of nonsense syllables','Poems','Pictures of faces','Historical dates'], a:0, why:'Des syllabes sans signification, pour éviter que le sens n’aide la mémoire.'},
    {t:'open', q:'Explain spaced repetition in your own words.', ideas:[
      {l:'Réviser plusieurs fois', k:['review','revise','repeat','again']},
      {l:'À intervalles de plus en plus longs', k:['day','week','month','interval','spaced','longer','increas']}], need:2,
      model:'You review the material several times at increasing intervals, after one day, three days, a week and a month, instead of cramming.'},
    {t:'mcq', q:'According to the lecturer, what strengthens memory most?', o:['Testing yourself','Rereading your notes','Highlighting the textbook','Studying all night'], a:0, why:'C’est l’effort de rappel qui consolide : « close your notebook and test yourself ».'},
    {t:'perso', q:'How will you use this to learn English? Use “the more…, the…”.', min:25}
  ]}
],

/* ==================== WRITING ====================
   Deux formats : « Sujet » (rédaction guidée : steps + bank de phrases utiles)
   et « Thème » (phrases utiles à traduire ou reformuler : drills). */
writing: [
{ id:'en-w1', level:'C1', genre:'Dissertation', title:'Should social media be held responsible?', theme:'Les plateformes sont-elles responsables des fausses informations qu’elles diffusent ?', tn:['notonly','had','said','connect'],
  free:{prompt:'Should social media platforms be held responsible for the fake news they host? Discuss.', min:200, max:280,
    steps:[
      {t:'Introduction', h:'Accroche (un fait, une question), définis « held responsible », pose la problématique et annonce ton plan.', ph:'In 2016, a single false story…'},
      {t:'Partie 1 : oui, elles sont responsables', h:'Leurs algorithmes amplifient ce qui choque ; elles en tirent profit ; elles ont les moyens techniques d’agir. Un exemple concret.', ph:'Firstly, it could be argued that…'},
      {t:'Partie 2 : mais leur responsabilité a des limites', h:'Liberté d’expression, risque de censure, volume impossible à contrôler, responsabilité des utilisateurs et de l’école.', ph:'However, holding platforms solely responsible…'},
      {t:'Conclusion', h:'Réponds clairement et nuance : responsabilité partagée ? Ouvre sur une autre question (éducation aux médias, IA…).', ph:'All in all,…'}],
    bank:[['It could be argued that…','On pourrait soutenir que…'],['This raises the question of whether…','Cela pose la question de savoir si…'],['Not only do platforms…, but they also…','Non seulement les plateformes…, mais en plus…'],['On the other hand,…','D’un autre côté,…'],['It would be naive to believe that…','Il serait naïf de croire que…'],['Had they acted sooner,…','Si elles avaient agi plus tôt,…'],['All things considered,…','Tout bien considéré,…']],
    extra:[{l:'Conclusion', r:'\\b(to conclude|in conclusion|all in all|to sum up|ultimately|all things considered)\\b'}]}},
{ id:'en-w2', level:'C1', genre:'Dissertation', title:'Specialise early or stay curious?', theme:'Vaut-il mieux se spécialiser tôt ou rester curieux de tout ?', tn:['cleft','whereas','unless','connect'],
  free:{prompt:'“It is better to specialise early than to try a bit of everything.” Discuss.', min:200, max:280,
    steps:[
      {t:'Introduction', h:'Accroche (un prodige, un « touche-à-tout » célèbre), définis les deux notions, problématique, annonce du plan.', ph:'Tiger Woods held a golf club before he could walk…'},
      {t:'Partie 1 : les atouts de la spécialisation', h:'Expertise, 10 000 heures de pratique, avantage dans des domaines très compétitifs (sport, musique).', ph:'There is no doubt that…'},
      {t:'Partie 2 : les atouts de la curiosité', h:'Adaptabilité, créativité née des liens entre domaines, métiers qui changent, risque de se tromper de voie.', ph:'Nevertheless, in a world where jobs…'},
      {t:'Conclusion', h:'Réponse nuancée (dépend du domaine ? explorer puis choisir ?) et ouverture.', ph:'In conclusion, what matters most is…'}],
    bank:[['There is no doubt that…','Il ne fait aucun doute que…'],['What matters most is…','Ce qui compte le plus, c’est…'],['Whereas specialists…, generalists…','Alors que les spécialistes…, les généralistes…'],['This is particularly true of…','C’est particulièrement vrai pour…'],['Unless you…, you risk…','À moins de…, on risque de…'],['A case in point is…','Un bon exemple en est…']],
    extra:[{l:'Annonce du plan', r:'\\b(first(ly)?|to begin with|we will|i will|this essay)\\b'},{l:'Conclusion', r:'\\b(to conclude|in conclusion|all in all|to sum up|ultimately)\\b'}]}},
{ id:'en-w3', level:'B2', genre:'Dissertation', title:'Should university be free?', theme:'Essai à partir du texte de Reading : qui doit payer les études ?', tn:['whereas','unless','despite','connect'],
  free:{prompt:'Should higher education be free for everyone? Write an essay giving your own opinion.', min:180, max:250,
    steps:[
      {t:'Introduction', h:'Situation contrastée selon les pays, problématique, ta position annoncée.', ph:'Whereas in some countries…'},
      {t:'Arguments pour', h:'Égalité des chances, bien public, peur de la dette.', ph:'To begin with,…'},
      {t:'Arguments contre / limites', h:'Coût pour les contribuables, sous-financement, amphithéâtres surchargés.', ph:'Despite these advantages,…'},
      {t:'Conclusion', h:'Ta solution (remboursement selon le salaire ?) et ouverture.', ph:'To sum up,…'}],
    bank:[['Equal opportunities','L’égalité des chances'],['Taxpayers','Les contribuables'],['To fall into debt','S’endetter'],['Provided that…','À condition que…'],['In spite of…','Malgré…'],['To strike a balance between… and…','Trouver un équilibre entre… et…']],
    extra:[{l:'Conclusion', r:'\\b(to conclude|in conclusion|all in all|to sum up|ultimately)\\b'}]}},
{ id:'en-w4', level:'B2', genre:'E-mail', title:'Negotiating remote work', theme:'Un e-mail formel pour négocier un rythme de travail hybride.', tn:['used','more','rather','whereas'],
  free:{prompt:'Your company wants everyone back in the office five days a week. Write an email to your manager to negotiate a hybrid arrangement.', min:120, max:180,
    steps:[
      {t:'Objet et formule d’appel', h:'Un objet précis et « Dear… ».', ph:'Subject: Request for a hybrid working arrangement'},
      {t:'La demande', h:'Rappelle la décision et formule ta demande clairement et poliment.', ph:'I am writing regarding…'},
      {t:'Les arguments', h:'Deux arguments concrets : productivité, trajet, concentration.', ph:'Over the past two years, I have got used to…'},
      {t:'Compromis et clôture', h:'Propose un compromis (3 jours / 2 jours), une rencontre, puis « Kind regards ».', ph:'I would be happy to discuss…'}],
    bank:[['I am writing regarding…','Je vous écris au sujet de…'],['I would be grateful if…','Je vous serais reconnaissant(e) si…'],['I would rather…','Je préférerais…'],['Would it be possible to…?','Serait-il possible de… ?'],['I look forward to hearing from you.','Dans l’attente de votre réponse.'],['Kind regards,','Cordialement,']],
    extra:[{l:'Formules d’un e-mail', r:'\\b(dear|best regards|kind regards|sincerely|yours)\\b'}]}},
{ id:'en-w5', level:'B2', genre:'Récit', title:'The last train, continued', theme:'Écris la suite de la nouvelle « The last train » (Reading).', tn:['musthave','nosooner','wish'],
  free:{prompt:'Continue the short story “The last train”: does Clara get on the empty train or go to the waiting room? Write what happens next.', min:150, max:220,
    steps:[
      {t:'L’hésitation', h:'Reprends quand le train s’arrête. Montre ce que ressent Clara (sens, pensées).', ph:'Clara stood still. The doors…'},
      {t:'Le choix', h:'Elle choisit. Utilise du dialogue et le past perfect pour les retours en arrière.', ph:'No sooner had she…'},
      {t:'La chute', h:'Une fin surprenante ou ouverte, qui fait écho à l’histoire du vieil homme.', ph:'Years later,…'}],
    bank:[['She hesitated for a moment.','Elle hésita un instant.'],['Her heart was pounding.','Son cœur battait à tout rompre.'],['Without a word,…','Sans un mot,…'],['She must have…','Elle avait dû…'],['As if nothing had happened,…','Comme si de rien n’était,…'],['It dawned on her that…','Elle comprit soudain que…']],
    extra:[{l:'Dialogue', r:'["“”]'},{l:'Past perfect', r:'\\bhad (already |just |never )?\\w+(ed|en|wn|ght)\\b'}]}},
{ id:'en-w6', level:'B1', genre:'Lettre', title:'Applying for a summer job', theme:'Lettre de motivation pour un job d’été dans un musée à Édimbourg.', tn:['polite','used','unless'],
  free:{prompt:'You want to work as a guide in a museum in Edinburgh this summer. Write a cover letter explaining who you are, your experience and why you are the right person.', min:120, max:170,
    steps:[
      {t:'Ouverture', h:'Formule d’appel, poste visé, où tu as vu l’annonce.', ph:'Dear Sir or Madam, I am writing to apply for…'},
      {t:'Qui tu es et pourquoi ce poste', h:'Études, langues, ce qui t’attire dans ce musée.', ph:'I am a … student and…'},
      {t:'Expérience et qualités', h:'Un exemple concret pour chaque qualité (contact, organisation, langues).', ph:'Last summer, I…'},
      {t:'Clôture', h:'Disponibilités, demande d’entretien, formule de politesse.', ph:'I am available from… I look forward to…'}],
    bank:[['I am writing to apply for the position of…','Je vous écris pour postuler au poste de…'],['I am used to dealing with…','J’ai l’habitude de gérer…'],['I would welcome the opportunity to…','Je serais ravi(e) d’avoir l’occasion de…'],['Please find attached my CV.','Veuillez trouver ci-joint mon CV.'],['Yours faithfully, / Yours sincerely,','Veuillez agréer… (destinataire inconnu / connu)']],
    extra:[{l:'Formules de lettre', r:'\\b(dear|yours (sincerely|faithfully)|kind regards|i look forward)\\b'}]}},
{ id:'en-w7', level:'B2', genre:'Thème', title:'Useful sentences: opinion and debate', theme:'Phrases utiles pour donner son avis, nuancer et débattre.', tn:['cleft','whereas','despite','connect'],
  drills:[
    {fr:'À mon avis, ce problème est plus complexe qu’il n’y paraît.', a:['In my {opinion|view}[,] this problem is more complex than it {seems|appears|looks}']},
    {fr:'Ce qui me frappe, c’est que personne n’en parle.', a:['What strikes me is that {no one|nobody} {talks|is talking} about it']},
    {fr:'Je comprends ton point de vue, mais je ne suis pas tout à fait d’accord.', a:['I {understand|see|get} your point [of view][,] but I do not {completely|totally|fully|entirely} agree','I {understand|see} your point [of view][,] but I am not {completely|totally|entirely} {sure|convinced}']},
    {fr:'Malgré ses défauts, ce système fonctionne plutôt bien.', a:['Despite its {flaws|faults|weaknesses|drawbacks}[,] this system works {rather|quite|fairly|pretty} well','In spite of its {flaws|faults|weaknesses|drawbacks}[,] this system works {rather|quite|fairly|pretty} well']},
    {fr:'Il faut reconnaître que les deux camps ont de bons arguments.', a:['{We|One} {must|have to} {admit|acknowledge|recognise|recognize} that both sides have good arguments','It must be {admitted|acknowledged} that both sides have good arguments']},
    {fr:'Par conséquent, il serait plus juste de partager les coûts.', a:['{Therefore|Consequently|As a result}[,] it would be fairer to share the costs']},
    {fr:'Alors que certains y voient une menace, d’autres y voient une chance.', a:['{Whereas|While} some see it as a threat[,] others see it as {an opportunity|a chance}']},
    {fr:'Tout bien considéré, je pense que nous devrions essayer.', a:['All things considered[,] I think {we should|that we should} {try|give it a try|give it a go}','{All in all|On balance}[,] I think {we should|that we should} {try|give it a try}']}
  ]},
{ id:'en-w8', level:'B2', genre:'Thème', title:'Habits, change and regrets', theme:'Phrases utiles avec used to, the more, high time, wish, must have.', tn:['used','more','hightime','wish','musthave'],
  drills:[
    {i:'Réécris avec « be used to ».', src:'Working at night is normal for me now.', a:['I am [now] used to working at night','I am used to working at night now']},
    {i:'Réécris avec « The more…, the… ».', src:'If you practise more, speaking becomes easier.', a:['The more you {practise|practice}[,] the easier {speaking becomes|it becomes|it gets|speaking gets|it is to speak}']},
    {fr:'Je n’ai pas l’habitude de parler anglais au travail.', a:['I am not {used|accustomed} to speaking English {at work|in the office}']},
    {fr:'Il est grand temps que nous prenions une décision.', a:['It is high time we {made|took} a decision','It is high time {for us to make|for us to take} a decision']},
    {fr:'Plus on attend, plus c’est difficile.', a:['The {longer|more} {we|you} wait[,] the {harder|more difficult} it {is|gets|becomes}']},
    {fr:'Je regrette de ne pas avoir appris l’espagnol plus tôt.', a:['I wish I had learnt Spanish earlier','I wish I had learned Spanish {earlier|sooner}','I regret not learning Spanish {earlier|sooner}','I regret not having learnt Spanish {earlier|sooner}']},
    {fr:'Elle a dû oublier notre rendez-vous.', a:['She must have forgotten {our appointment|our meeting|about our meeting|about our appointment}']},
    {fr:'Il ne peut pas avoir écrit ça tout seul.', a:['He {cannot|could not} have written {this|that|it} {alone|on his own|by himself}']}
  ]},
{ id:'en-w9', level:'C1', genre:'Thème', title:'Formal style and inversion', theme:'Le registre soutenu : Not only, Had I known, is said to, No sooner.', tn:['notonly','had','said','nosooner'],
  drills:[
    {i:'Commence par « Not only ».', src:'The article was false, and it was also widely shared.', a:['Not only was the article false[,] [but] it was also widely shared','Not only was the article false[,] but [it was] also widely shared']},
    {i:'Commence par « Had ».', src:'If I had checked the source, I wouldn’t have shared it.', a:['Had I checked the source[,] I would not have shared it']},
    {i:'Commence par « No sooner ».', src:'The video was posted and immediately went viral.', a:['No sooner had the video been posted than it went viral','No sooner was the video posted than it went viral']},
    {fr:'Non seulement il a menti, mais il a aussi accusé les journalistes.', a:['Not only did he lie[,] but he also {accused|blamed} the journalists','Not only did he lie[,] but [he] also {accused|blamed} the journalists']},
    {fr:'Si j’avais su, je ne l’aurais pas partagé.', a:['Had I known[,] I would not have shared it','If I had known[,] I would not have shared it']},
    {fr:'On pense que ce compte est géré par un robot.', a:['This account is {thought|believed} to be {run|managed|operated} by a {bot|robot}','It is {thought|believed} that this account is {run|managed|operated} by a {bot|robot}']},
    {fr:'On dit qu’elle a refusé le prix.', a:['She is said to have {refused|turned down|declined} the {prize|award}']},
    {fr:'À peine était-il arrivé que tout le monde est parti.', a:['No sooner had he arrived than everyone left','Hardly had he arrived when everyone left','No sooner had he arrived than everybody left']}
  ]},
{ id:'en-w10', level:'B2', genre:'Thème', title:'Everyday situations abroad', theme:'Phrases utiles pour se débrouiller : logement, travail, réclamations.', tn:['polite','unless','rather'],
  drills:[
    {fr:'Je me demandais si vous pourriez m’aider à remplir ce formulaire.', a:['I was wondering if you could help me {fill in|fill out|complete} this form']},
    {fr:'Ça vous dérangerait de parler un peu plus lentement ?', a:['Would you mind speaking a {bit|little} {more slowly|slower}']},
    {fr:'Je préférerais être payé à la fin de chaque semaine.', a:['I would rather be paid at the end of {each|every} week','I would prefer to be paid at the end of {each|every} week']},
    {fr:'À moins que ce soit réparé demain, je voudrais être remboursé.', a:['Unless it is {repaired|fixed} {by|} tomorrow[,] I would like {a refund|to be refunded|my money back}']},
    {fr:'Le loyer comprend-il les charges ?', a:['Does the rent include {bills|utilities|the bills|charges}','Are {bills|utilities} included in the rent']},
    {fr:'J’ai rendez-vous avec le responsable à quinze heures.', a:['I have {an appointment|a meeting} with the manager at {3 pm|three pm|3 o’clock|three o’clock|15:00|3 p m}']},
    {fr:'Pourriez-vous m’envoyer une confirmation par e-mail ?', a:['Could you {send me|email me} a confirmation [by email]','Could you {possibly|} send me a confirmation by email']},
    {fr:'Je suis désolé, je crois qu’il y a une erreur sur la facture.', a:['{I am sorry|Sorry|Excuse me}[,] I think there is {a mistake|an error} {on|in} the bill','{I am sorry|Sorry}[,] I think there is {a mistake|an error} {on|in} the invoice']}
  ]},
{ id:'en-w11', level:'C2', genre:'Dissertation', title:'Is civil disobedience ever justified?', theme:'Dissertation C2 : désobéir à la loi peut-il être légitime en démocratie ?', tn:['had','notonly','cleft','connect'],
  free:{prompt:'“In a democracy, breaking the law can never be justified.” Discuss.', min:250, max:350,
    steps:[
      {t:'Introduction', h:'Accroche historique (Rosa Parks refusant de céder sa place en 1955, Thoreau…), définis « civil disobedience », formule la tension entre légalité et légitimité, annonce ton plan.', ph:'In 1955, Rosa Parks refused…'},
      {t:'Partie 1 : la désobéissance peut être légitime', h:'Lois injustes, recours légaux épuisés, non-violence, acceptation de la sanction : des conditions qui distinguent la désobéissance civile du simple délit.', ph:'It could be argued that, far from undermining democracy,…'},
      {t:'Partie 2 : mais elle comporte des risques', h:'Qui décide de ce qui est injuste ? L’État de droit, le précédent, la pente glissante. Un contre-exemple.', ph:'One might object, however, that…'},
      {t:'Conclusion', h:'Une réponse nuancée : à quelles conditions ? Ouvre sur une question actuelle (climat, numérique…).', ph:'In the final analysis,…'}],
    bank:[['It is incumbent upon citizens to…','Il incombe aux citoyens de…'],['One might object that…','On pourrait objecter que…'],['This is not to say that…','Cela ne veut pas dire que…'],['Far from undermining democracy,…','Loin de saper la démocratie,…'],['Were everyone to…, …','Si chacun venait à…, …'],['Had it not been for…, …','Sans…, (s’il n’y avait pas eu…)'],['the rule of law','l’État de droit'],['In the final analysis,…','En dernière analyse,…']],
    extra:[{l:'Concession', r:'\\b(admittedly|granted|this is not to say|one might object|it is true that)\\b'},{l:'Conclusion', r:'\\b(to conclude|in conclusion|in the final analysis|all things considered|ultimately)\\b'}]}}
],

/* ==================== SPEAKING ==================== */
speaking: [
{ id:'en-s1', level:'B2', genre:'Opinion', title:'Home or office?', theme:'Prendre position et justifier.', tn:['rather','used','more','whereas'],
  shadow:['I’m still not used to working from home.','The more flexible the job, the happier the staff.','It’s high time we rethought the way we work.'],
  prompt:{q:'Would you rather work from home or in an office? Speak for about one minute and give at least two reasons.', hint:'Pistes : trajet, concentration, isolement, équilibre vie pro / vie perso.'}},
{ id:'en-s2', level:'C1', genre:'Récit', title:'The day I got fooled', theme:'Raconter une anecdote et en tirer une leçon.', tn:['had','notonly','said','musthave'],
  shadow:['Not only do lies spread faster, but they also travel further.','Had I known it was fake, I would never have shared it.','No sooner had the post gone viral than it was deleted.'],
  prompt:{q:'Have you ever believed or shared something that turned out to be false? Tell the story and what you learned from it.', hint:'Raconte au passé, puis tire une leçon : « Had I known… », « Not only did I… ».'}},
{ id:'en-s3', level:'B1', genre:'Description', title:'The place where I grew up', theme:'Décrire un lieu et ses changements.', tn:['used','wish','sothat'],
  shadow:['There used to be a bakery on the corner.','It was such a quiet street that we played football in the middle of it.','I wish they hadn’t closed the old cinema.'],
  prompt:{q:'Describe the place where you grew up and how it has changed since you were a child.', hint:'« There used to be… », « Nowadays… », « I wish… ».'}},
{ id:'en-s4', level:'B1', genre:'Jeu de rôle', title:'Complaining at a hotel', theme:'Jeu de rôle : réclamer poliment mais fermement.', tn:['polite','unless','rather'],
  shadow:['I was wondering if you could give me another room.','Would you mind checking the air conditioning?','Unless it’s fixed tonight, I’d rather have a refund.'],
  prompt:{q:'You are at a hotel reception. Your room is noisy, the air conditioning doesn’t work and the Wi-Fi is down. Explain the problems politely and ask for a solution.', hint:'Rôle : client poli mais déterminé. Propose deux solutions possibles.'}},
{ id:'en-s5', level:'C1', genre:'Débat', title:'Zoos should be banned', theme:'Défendre un point de vue dans un débat.', tn:['notonly','whereas','despite','connect'],
  shadow:['Not only do zoos protect species, but they also educate the public.','Whereas some animals adapt, others clearly suffer in captivity.','Despite their efforts, very few animals are released into the wild.'],
  prompt:{q:'“Zoos should be banned.” Do you agree? Present your position, answer one counter-argument and conclude.', hint:'Structure : position → 2 arguments → objection + réponse → conclusion. Écoute d’abord le débat de Listening.'}},
{ id:'en-s6', level:'B2', genre:'Entretien', title:'Job interview', theme:'Entretien d’embauche : raconter un défi surmonté.', tn:['cleft','had','musthave'],
  shadow:['What I learned from that experience was to ask for help earlier.','Had I given up, I would never have finished the project.','It was my team that made the difference.'],
  prompt:{q:'Interview question: “Tell me about a challenge you faced and how you overcame it.”', hint:'Méthode STAR : Situation, Tâche, Action, Résultat.'}},
{ id:'en-s7', level:'B2', genre:'Exposé', title:'A person who inspires me', theme:'Présenter une personne et expliquer son influence.', tn:['cleft','said','despite'],
  shadow:['What I admire most about her is her courage.','She is said to have changed the lives of thousands of people.','Despite many obstacles, she never gave up.'],
  prompt:{q:'Present a person (famous or not) who inspires you, and explain why.', hint:'Qui ? Ce qu’elle a fait. Ce que tu admires. Ce que cela change pour toi.'}},
{ id:'en-s8', level:'C1', genre:'Réflexion', title:'One decision I would change', theme:'Parler de ses regrets avec nuance.', tn:['wish','had','musthave'],
  shadow:['If only I had taken that chance.','Had I stayed, my life would be completely different.','I might have regretted it even more.'],
  prompt:{q:'If you could change one decision you made in the past, what would it be? Imagine how your life would be different.', hint:'Hypothèses : « Had I…, I would have… », « I might have… », « I wish… ».'}},
{ id:'en-s9', level:'B2', genre:'Plaidoyer', title:'A four-day school week', theme:'Convaincre un auditoire.', tn:['more','unless','connect','notonly'],
  shadow:['The more rested we are, the better we learn.','Unless we try, we will never know.','Moreover, teachers would have time to prepare better lessons.'],
  prompt:{q:'Convince your class to adopt a four-day school week. Give at least three arguments and answer one objection.', hint:'Lis l’article « The four-day week » (Reading) pour trouver des idées.'}},
{ id:'en-s10', level:'B2', genre:'Récit', title:'A misunderstanding', theme:'Raconter un quiproquo avec rythme.', tn:['nosooner','musthave','sothat'],
  shadow:['No sooner had I said it than I realised my mistake.','He must have thought I was joking.','It was so embarrassing that I couldn’t stop laughing.'],
  prompt:{q:'Tell the story of a misunderstanding (with a friend, a teacher, or in a foreign country). What happened, and how did it end?', hint:'Prétérit pour les actions, past perfect pour l’arrière-plan, et une chute.'}}
],

/* ==================== VOCABULARY (cartes) ==================== */
vocabulary: [
{ id:'en-v1', level:'C2', genre:'Cartes', title:'Nuance and judgement', theme:'Des mots pour nuancer, juger et décrire avec précision.', cards:[
  {w:'to belie', pos:'verbe', fr:'démentir, masquer (une réalité)', def:'to give a false impression of something', ex:'Her calm smile belied her anxiety.', s:{fr:'Les chiffres impressionnants masquent une réalité plus sombre.', a:['The impressive figures belie a {darker|grimmer|bleaker} reality']}},
  {w:'disingenuous', pos:'adjectif', fr:'de mauvaise foi, faussement naïf', def:'not candid or sincere, pretending to know less than one does', ex:'It would be disingenuous to claim we had no idea.', s:{fr:'Il serait malhonnête de prétendre que personne n’était au courant.', a:['It would be disingenuous to {claim|pretend|say} that {no one|nobody} {knew|was aware}','It would be disingenuous to {claim|pretend|say} {no one|nobody} {knew|was aware}']}},
  {w:'to dovetail', pos:'verbe', fr:'concorder, s’emboîter parfaitement', def:'to fit together easily or conveniently', ex:'Her research dovetails neatly with ours.', s:{fr:'Nos projets concordent parfaitement.', a:['Our {plans|projects} dovetail {perfectly|neatly}']}},
  {w:'a quandary', pos:'nom', fr:'un dilemme, l’embarras', def:'a state of uncertainty about what to do', ex:'She was in a quandary about whether to accept the offer.', s:{fr:'Je suis face à un dilemme.', a:['I am in a quandary','I am facing a quandary','I find myself in a quandary']}},
  {w:'ubiquitous', pos:'adjectif', fr:'omniprésent', def:'present or found everywhere', ex:'Smartphones have become ubiquitous.', s:{fr:'Les écrans sont devenus omniprésents.', a:['Screens have become ubiquitous']}},
  {w:'to exacerbate', pos:'verbe', fr:'aggraver, exacerber', def:'to make a bad situation worse', ex:'The drought exacerbated the food crisis.', s:{fr:'Cette décision n’a fait qu’aggraver les tensions.', a:['This decision {only|merely} exacerbated [the] tensions','This decision has {only|merely} exacerbated [the] tensions']}},
  {w:'a moot point', pos:'expression', fr:'une question discutable, devenue sans intérêt', def:'a matter that is open to debate or no longer relevant', ex:'Whether he meant it is a moot point now.', s:{fr:'C’est désormais une question sans importance.', a:['It is a moot point now','It is now a moot point','That is a moot point now']}},
  {w:'to pander to', pos:'verbe', fr:'flatter, céder (bassement) à', def:'to gratify someone’s desires to gain favour', ex:'Some politicians pander to people’s fears.', s:{fr:'Ce journal flatte les préjugés de ses lecteurs.', a:['This {newspaper|paper} panders to {its|the} readers’ prejudices','This {newspaper|paper} panders to the prejudices of its readers']}},
  {w:'erstwhile', pos:'adjectif', fr:'ancien, d’autrefois', def:'former, belonging to the past', ex:'He was abandoned by his erstwhile allies.', s:{fr:'Ses anciens alliés l’ont trahi.', a:['His erstwhile allies {betrayed|have betrayed} him']}},
  {w:'to hedge one’s bets', pos:'expression', fr:'se couvrir, ménager ses options', def:'to avoid committing oneself to reduce the risk of loss', ex:'Investors are hedging their bets until the election.', s:{fr:'Elle préfère se couvrir en postulant ailleurs.', a:['She {prefers to|would rather} hedge her bets by applying {elsewhere|somewhere else}']}}
]},
{ id:'en-v2', level:'C2', genre:'Cartes', title:'Argument and debate', theme:'Le lexique de l’argumentation soutenue : dissertations et débats.', cards:[
  {w:'to undermine', pos:'verbe', fr:'saper, miner', def:'to weaken gradually or secretly', ex:'These leaks undermine trust in the government.', s:{fr:'Ces mensonges sapent la confiance du public.', a:['These lies undermine {public trust|the public’s trust|the trust of the public}']}},
  {w:'a fallacy', pos:'nom', fr:'une idée fausse, un sophisme', def:'a mistaken belief or a flawed argument', ex:'It is a fallacy that money buys happiness.', s:{fr:'C’est une idée fausse de croire que l’argent fait le bonheur.', a:['It is a fallacy {to believe|to think} that money {buys|brings} happiness','It is a fallacy that money {buys|brings} happiness']}},
  {w:'cogent', pos:'adjectif', fr:'convaincant, solide (argument)', def:'clear, logical and convincing', ex:'She made a cogent case for reform.', s:{fr:'Elle a présenté un argument convaincant.', a:['She {presented|made|put forward|gave} a cogent argument']}},
  {w:'to concede', pos:'verbe', fr:'concéder, admettre', def:'to admit that something is true, often reluctantly', ex:'He conceded that the plan had flaws.', s:{fr:'Je concède que le projet est coûteux.', a:['I concede that the project is {expensive|costly}']}},
  {w:'notwithstanding', pos:'préposition', fr:'nonobstant, malgré', def:'in spite of', ex:'Notwithstanding the risks, they went ahead.', s:{fr:'Malgré ces difficultés, le projet a réussi.', a:['Notwithstanding these difficulties[,] the project {succeeded|was a success|was successful}','These difficulties notwithstanding[,] the project {succeeded|was a success|was successful}']}},
  {w:'to buttress', pos:'verbe', fr:'étayer, renforcer', def:'to support or strengthen an argument', ex:'New data buttress her claim.', s:{fr:'Ces chiffres étayent son argument.', a:['These figures buttress {his|her} argument']}},
  {w:'tenuous', pos:'adjectif', fr:'ténu, fragile', def:'very weak or slight', ex:'The link between the two events is tenuous.', s:{fr:'Le lien entre les deux est très ténu.', a:['The {link|connection} between {the two|them} is {very|extremely} tenuous']}},
  {w:'to gloss over', pos:'verbe', fr:'passer sous silence, glisser sur', def:'to treat briefly to avoid embarrassment', ex:'The speech glossed over the company’s losses.', s:{fr:'Le rapport passe sous silence les vrais problèmes.', a:['The report glosses over the real {problems|issues}']}},
  {w:'a straw man', pos:'expression', fr:'un homme de paille (caricature d’argument)', def:'a distorted version of an argument, easier to attack', ex:'That’s a straw man: nobody suggested banning cars.', s:{fr:'Tu attaques un homme de paille.', a:['You are attacking a straw man']}},
  {w:'by the same token', pos:'expression', fr:'de même, pour la même raison', def:'for the same reason, similarly', ex:'By the same token, we should support local farmers.', s:{fr:'De même, nous devrions protéger les forêts.', a:['By the same token[,] we should protect [the] forests']}}
]},
{ id:'en-v3', level:'C1', genre:'Cartes', title:'Work and the economy', theme:'Le vocabulaire du travail, de l’entreprise et de l’économie.', cards:[
  {w:'a bottleneck', pos:'nom', fr:'un goulet d’étranglement', def:'a point of congestion that slows a process', ex:'Customs checks have become a bottleneck.', s:{fr:'La livraison est le principal goulet d’étranglement.', a:['Delivery is the main bottleneck']}},
  {w:'to lay off', pos:'verbe', fr:'licencier (pour raisons économiques)', def:'to dismiss workers because there is not enough work', ex:'The firm laid off a third of its staff.', s:{fr:'L’usine a licencié deux cents ouvriers.', a:['The factory {laid off|has laid off} two hundred workers']}},
  {w:'a windfall', pos:'nom', fr:'une aubaine, un gain inattendu', def:'an unexpected amount of money', ex:'The tax refund was a welcome windfall.', s:{fr:'Cette subvention est une véritable aubaine.', a:['This {grant|subsidy} is a {real|genuine|true} windfall']}},
  {w:'to cut corners', pos:'expression', fr:'bâcler, rogner sur la qualité', def:'to do something badly or cheaply to save time or money', ex:'The builders cut corners on safety.', s:{fr:'Ils ont bâclé le travail pour gagner du temps.', a:['They cut corners to save time']}},
  {w:'sluggish', pos:'adjectif', fr:'atone, au ralenti', def:'slow-moving, lacking energy', ex:'Sales have been sluggish this quarter.', s:{fr:'La croissance reste atone.', a:['Growth {remains|is still} sluggish']}},
  {w:'a stopgap', pos:'nom', fr:'une solution provisoire, un bouche-trou', def:'a temporary solution until a better one is found', ex:'The loan is only a stopgap.', s:{fr:'Ce n’est qu’une solution provisoire.', a:['{It|This} is {only|just|merely} a stopgap [measure|solution]']}},
  {w:'to outsource', pos:'verbe', fr:'externaliser, sous-traiter', def:'to obtain services from an outside supplier', ex:'Many firms outsource their IT support.', s:{fr:'Nous externalisons notre service client.', a:['We outsource our customer service']}},
  {w:'a perk', pos:'nom', fr:'un avantage (en nature)', def:'a benefit you get from a job in addition to salary', ex:'Free lunches are one of the perks.', s:{fr:'C’est l’un des avantages du poste.', a:['It is one of the perks of the job']}},
  {w:'burnout', pos:'nom', fr:'l’épuisement professionnel, le burn-out', def:'physical or mental collapse caused by overwork', ex:'Burnout is common among junior doctors.', s:{fr:'Elle a fait un burn-out l’an dernier.', a:['She {had|suffered|suffered from|went through} burnout last year','She burned out last year']}},
  {w:'to be on the line', pos:'expression', fr:'être en jeu', def:'to be at risk', ex:'Our reputation is on the line.', s:{fr:'Des milliers d’emplois sont en jeu.', a:['Thousands of jobs are {on the line|at stake}']}}
]},
{ id:'en-v4', level:'C2', genre:'Cartes', title:'Idioms of a native speaker', theme:'Les expressions idiomatiques qui font sonner ton anglais naturel.', cards:[
  {w:'a far cry from', pos:'expression', fr:'très loin de, sans commune mesure avec', def:'very different from', ex:'The hotel was a far cry from the photos.', s:{fr:'Ce résultat est très loin de nos attentes.', a:['{This|The} result is a far cry from our expectations']}},
  {w:'to beg the question', pos:'expression', fr:'soulever la question', def:'to invite an obvious question', ex:'Rising prices beg the question of who benefits.', s:{fr:'Cela soulève la question de savoir qui paiera.', a:['{This|It|That} begs the question of who will pay']}},
  {w:'to throw the baby out with the bathwater', pos:'expression', fr:'jeter le bébé avec l’eau du bain', def:'to discard something valuable along with something unwanted', ex:'Reform the system, but don’t throw the baby out with the bathwater.', s:{fr:'Ne jetons pas le bébé avec l’eau du bain.', a:['{Let us not|Let’s not|We should not} throw the baby out with the bathwater']}},
  {w:'to touch a nerve', pos:'expression', fr:'toucher un point sensible', def:'to upset someone by mentioning a sensitive subject', ex:'Her question clearly touched a nerve.', s:{fr:'Sa remarque a touché un point sensible.', a:['{His|Her} {remark|comment} {touched|struck|hit} a nerve']}},
  {w:'to bite the bullet', pos:'expression', fr:'prendre son courage à deux mains', def:'to face a difficult situation bravely', ex:'I finally bit the bullet and called the bank.', s:{fr:'Il a fini par prendre son courage à deux mains et a démissionné.', a:['He {finally|eventually} bit the bullet and {resigned|quit}','In the end[,] he bit the bullet and {resigned|quit}']}},
  {w:'the elephant in the room', pos:'expression', fr:'le sujet que tout le monde évite', def:'an obvious problem that people avoid discussing', ex:'Nobody mentioned the budget, the elephant in the room.', s:{fr:'Personne n’ose parler du sujet que tout le monde évite.', a:['{No one|Nobody} dares [to] {talk|speak} about the elephant in the room','{No one|Nobody} dares [to] mention the elephant in the room']}},
  {w:'to have second thoughts', pos:'expression', fr:'avoir des doutes, hésiter', def:'to start doubting a decision', ex:'He’s having second thoughts about the move.', s:{fr:'Je commence à avoir des doutes.', a:['I am {starting|beginning} to have second thoughts']}},
  {w:'a blessing in disguise', pos:'expression', fr:'un mal pour un bien', def:'something that seems bad but turns out good', ex:'Losing that job was a blessing in disguise.', s:{fr:'Finalement, cet échec a été un mal pour un bien.', a:['{In the end|Ultimately|Eventually}[,] this failure {was|turned out to be|proved to be} a blessing in disguise']}},
  {w:'to play devil’s advocate', pos:'expression', fr:'se faire l’avocat du diable', def:'to argue the opposite view to test an argument', ex:'Let me play devil’s advocate for a moment.', s:{fr:'Laisse-moi me faire l’avocat du diable.', a:['Let me play devil’s advocate']}},
  {w:'to go the extra mile', pos:'expression', fr:'ne pas ménager ses efforts', def:'to make more effort than is expected', ex:'Good teachers go the extra mile for their pupils.', s:{fr:'Elle fait toujours un effort supplémentaire pour ses clients.', a:['She always goes the extra mile for her {clients|customers}']}}
]}
]
};
