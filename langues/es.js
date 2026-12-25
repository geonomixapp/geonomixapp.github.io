/* Contenu espagnol. Même format que en.js.
   Les expressions régulières (r) s'appliquent au texte en minuscules, sans accents. */
window.CONTENT_ES = {
lib: {
  llevar:{f:'llevar + durée + gérondif', fr:'Action qui dure depuis un certain temps (= « depuis »). Très idiomatique.', ex:'Llevo dos años estudiando inglés.', tr:'J’étudie l’anglais depuis deux ans.', r:'\\bllev(o|as|a|amos|ais|an|aba|abas|abamos|aban) .{1,25}?\\w+(ando|iendo|yendo)\\b'},
  aunque:{f:'aunque + indicatif / subjonctif', fr:'Indicatif = fait réel (bien que). Subjonctif = hypothèse ou fait qu’on ne discute pas (même si).', ex:'Aunque gane más, no podrá comprar.', tr:'Même s’il gagne plus, il ne pourra pas acheter.', r:'\\baunque\\b'},
  esnec:{f:'Es necesario / urgente que + subjonctif', fr:'Une expression impersonnelle de jugement suivie de « que » entraîne le subjonctif.', ex:'Es necesario que bajen los precios.', tr:'Il faut que les prix baissent.', r:'\\b(es|sera|seria|era) (necesario|urgente|importante|fundamental|imprescindible|mejor|logico|normal) que\\b'},
  ojala:{f:'Ojalá + subjonctif', fr:'Souhait. Subjonctif présent = encore possible ; subjonctif imparfait = peu probable ou irréel.', ex:'Ojalá tuviera más tiempo.', tr:'Si seulement j’avais plus de temps.', r:'\\bojala\\b'},
  sicond:{f:'Si + subjonctif imparfait, conditionnel', fr:'Hypothèse sur le présent. Jamais de conditionnel ni de futur après « si ».', ex:'Si tuviera tiempo, viajaría más.', tr:'Si j’avais le temps, je voyagerais plus.', r:'\\bsi (yo |tu |no |se )?\\w+(ra|ras|ramos|ran|se|ses|semos|sen)\\b'},
  pormucho:{f:'Por mucho que + subjonctif', fr:'On a beau… Concession forte : l’effort n’y change rien.', ex:'Por mucho que lo intente, no lo consigue.', tr:'Il a beau essayer, il n’y arrive pas.', r:'\\bpor (mucho|mas) que\\b'},
  cuanto:{f:'Cuanto(s) más…, más / menos…', fr:'Plus…, plus / moins… « Cuanto » s’accorde avec le nom : cuantos más turistas, cuanta más gente.', ex:'Cuanto más practicas, más fácil resulta.', tr:'Plus tu pratiques, plus c’est facile.', r:'\\bcuant(o|a|os|as) (mas|menos)\\b'},
  deahi:{f:'De ahí que + subjonctif', fr:'D’où le fait que. Introduit une conséquence, toujours au subjonctif.', ex:'Llovió mucho, de ahí que se cancelara el partido.', tr:'Il a beaucoup plu, d’où l’annulation du match.', r:'\\bde ahi que\\b'},
  cuando:{f:'Cuando + subjonctif (futur)', fr:'Pour une action future, « cuando » est suivi du subjonctif présent, jamais du futur.', ex:'Cuando termine la carrera, viajaré.', tr:'Quand je finirai mes études, je voyagerai.', r:'\\b(cuando|en cuanto|hasta que|antes de que) (\\w+ )?\\w+(e|es|emos|en|a|as|amos|an)\\b'},
  cambio:{f:'ponerse, volverse, hacerse, quedarse', fr:'Verbes de changement : ponerse (passager), volverse (profond), hacerse (volontaire), quedarse (résultat).', ex:'Se puso nervioso y se quedó callado.', tr:'Il est devenu nerveux et s’est tu.', r:'\\b(se|me|te|nos) (puso|pone|ponen|pusieron|pongo|puse|volvio|vuelve|vuelven|volvi|hizo|hace|hacen|hice|quedo|queda|quedan|quede)\\b'},
  seguir:{f:'seguir + gérondif / dejar de + infinitif', fr:'Continuer à faire (seguir + gérondif) ; arrêter de faire (dejar de + infinitif).', ex:'Sigue viviendo con sus padres, pero ha dejado de fumar.', tr:'Il vit toujours chez ses parents, mais il a arrêté de fumer.', r:'\\b(sig(o|ues|ue|uen|uio|uieron|uiendo)|segu(imos|ir|ia)) \\w+(ando|iendo)\\b|\\bdej\\w* de \\w+(ar|er|ir)\\b'},
  loadj:{f:'Lo + adjectif', fr:'« Lo importante », « lo mejor », « lo curioso » : l’article neutre transforme l’adjectif en idée (ce qui est…).', ex:'Lo curioso es que nadie se dio cuenta.', tr:'Ce qui est curieux, c’est que personne ne s’en est rendu compte.', r:'\\blo (mas |menos )?(importante|mejor|peor|curioso|interesante|bueno|malo|raro|grave|positivo|negativo|dificil|facil|esencial|unico|primero|que mas)\\b'},
  sentim:{f:'Me molesta / me preocupa que + subjonctif', fr:'Après un verbe de sentiment + que, le verbe passe au subjonctif.', ex:'Me preocupa que pases tanto tiempo con el móvil.', tr:'Ça m’inquiète que tu passes autant de temps sur ton portable.', r:'\\b(me|te|le|nos|les) (molesta|gusta|encanta|preocupa|sorprende|parece (bien|mal)|da miedo|da pena|alegra|indigna) que\\b'},
  comosi:{f:'como si + subjonctif imparfait', fr:'Comme si… : toujours suivi du subjonctif imparfait (ou plus-que-parfait).', ex:'Habla como si lo supiera todo.', tr:'Il parle comme s’il savait tout.', r:'\\bcomo si\\b'},
  paraque:{f:'para que + subjonctif', fr:'But avec changement de sujet : pour que… = subjonctif.', ex:'Te lo explico para que lo entiendas.', tr:'Je te l’explique pour que tu le comprennes.', r:'\\bpara que\\b'},
  cortesia:{f:'¿Podría…? / Me gustaría que…', fr:'Politesse : conditionnel (podría, querría) ou « quisiera » ; « me gustaría que » + subjonctif imparfait.', ex:'Me gustaría que me cambiaran la habitación.', tr:'J’aimerais qu’on me change de chambre.', r:'\\b(podria|podrian|me gustaria|le importaria|seria posible|quisiera|querria)\\b'},
  consejo:{f:'Te aconsejo que… / Yo que tú…', fr:'Conseiller : « te aconsejo que » + subjonctif, « yo que tú » + conditionnel, « deberías » + infinitif.', ex:'Yo que tú, hablaría con ella.', tr:'À ta place, je lui parlerais.', r:'\\b(te (aconsejo|recomiendo|sugiero) que|yo que tu|deberias|si yo fuera tu)\\b'},
  soler:{f:'soler + infinitif / imparfait d’habitude', fr:'Avoir l’habitude de. Au passé, « solía » + infinitif ou l’imparfait.', ex:'De pequeño solía pasar los veranos en el pueblo.', tr:'Petit, je passais d’habitude l’été au village.', r:'\\bsol(ia|ias|iamos|ian|ian|o|emos|eis|es|e|ian) \\w+(ar|er|ir)\\b'},
  conect:{f:'sin embargo / no obstante / por lo tanto', fr:'Connecteurs : opposition (sin embargo, no obstante, en cambio), ajout (además), conséquence (por lo tanto, por consiguiente).', ex:'Es caro; sin embargo, merece la pena.', tr:'C’est cher ; cependant, ça en vaut la peine.', r:'\\b(sin embargo|no obstante|por lo tanto|por consiguiente|ademas|en cambio|asi pues|en definitiva|en primer lugar|por un lado|por otro lado)\\b'},
  relato:{f:'de repente / en cuanto / al final', fr:'Récit : passé simple (indefinido) pour les actions, imparfait pour le décor, et des marqueurs de temps.', ex:'Estábamos cenando cuando, de repente, se fue la luz.', tr:'Nous étions en train de dîner quand, soudain, la lumière s’est éteinte.', r:'\\b(de repente|de pronto|en cuanto|al final|al cabo de|mientras|justo cuando|entonces)\\b'}
},

/* ==================== READING ==================== */
reading: [
{ id:'es-r1', level:'B2', genre:'Artículo', title:'Treinta años y todavía en casa', theme:'Le logement des jeunes en Espagne : loyers, colocation et départ tardif du foyer.', tn:['llevar','aunque','esnec','ojala'], paras:[
  'En España, la edad media a la que los jóvenes se independizan ronda los treinta años, una de las más altas de Europa. [[Aunque|Bien que (+ indicatif : fait réel)]] muchos tienen trabajo, los sueldos no [[siguen el ritmo de|suivent le rythme de]] los alquileres, que en ciudades como Madrid o Barcelona han subido con fuerza en la última década.',
  'Lucía, de 28 años, [[lleva tres años buscando|cherche depuis trois ans (llevar + gérondif)]] un piso que pueda pagar sola. «Cada vez que encuentro algo razonable, [[ya lo han alquilado|il est déjà loué]] antes de que pueda visitarlo», explica. Mientras tanto, comparte piso con otras tres personas y destina casi la mitad de su sueldo al alquiler.',
  'Los expertos señalan varias causas: la escasez de vivienda pública, la [[proliferación|multiplication]] de pisos turísticos y la llegada de grandes inversores. [[Es urgente que|Il est urgent que (+ subjonctif)]] las administraciones construyan más, afirman, pero los proyectos tardan años en [[salir adelante|aboutir]].',
  'Algunos jóvenes han optado por soluciones nuevas: cooperativas de vivienda, pueblos que ofrecen casas a quien se empadrone allí o, simplemente, quedarse en el hogar familiar. «[[Ojalá|Si seulement (+ subjonctif imparfait)]] no tuviera que elegir entre mi independencia y mi futuro», resume Lucía.'],
  questions:[
    {t:'tf', q:'Los jóvenes españoles se independizan antes que la media europea.', a:false, quote:'una de las más altas de Europa'},
    {t:'tf', q:'Lucía vive sola en un piso pequeño.', a:false, quote:'comparte piso con otras tres personas'},
    {t:'mcq', q:'¿Qué expresa la frase final de Lucía?', o:['Un deseo poco probable: le gustaría no tener que elegir','Una decisión firme de irse de España','Una crítica a sus padres','Su alegría por haber encontrado piso'], a:0, why:'« Ojalá + subjonctif imparfait » : un souhait qu’elle juge peu réalisable.'},
    {t:'find', q:'Trouve le mot qui signifie « manque, pénurie ».', a:['escasez','la escasez']},
    {t:'open', q:'¿Por qué muchos jóvenes no consiguen independizarse aunque tengan trabajo?', ideas:[
      {l:'Les salaires sont trop bas', k:['sueldo','salario','ganan poco','no ganan','dinero','ingreso']},
      {l:'Les loyers sont trop chers et augmentent', k:['alquiler','caro','precio','suben','subido','subida','pagar']}], need:2,
      model:'Porque los sueldos no siguen el ritmo de los alquileres, que han subido muchísimo en las grandes ciudades.'},
    {t:'open', q:'Cita dos causas del problema según los expertos.', ideas:[
      {l:'Pas assez de logements publics', k:['vivienda publica','viviendas publicas','vivienda social','escasez','pocas viviendas','falta de vivienda']},
      {l:'Les logements touristiques', k:['turist','airbnb','vacacional']},
      {l:'L’arrivée des investisseurs', k:['inversor','fondos','invers']}], need:2,
      model:'La escasez de vivienda pública y la proliferación de pisos turísticos, además de la llegada de grandes inversores.'},
    {t:'perso', q:'¿Cuál de las soluciones del último párrafo te parece mejor? Usa «es necesario que».', min:30}
  ]},
{ id:'es-r2', level:'C1', genre:'Artículo', title:'Barrios convertidos en decorado', theme:'Tourisme de masse : quand les habitants ne se reconnaissent plus dans leur ville.', tn:['deahi','pormucho','cuanto','sicond'], paras:[
  'Cada verano, ciudades como Barcelona, Palma o San Sebastián reciben a millones de visitantes. El turismo es uno de los motores de la economía española y da empleo a millones de personas, [[de ahí que|d’où le fait que (+ subjonctif)]] pocos políticos se atrevan a cuestionarlo.',
  'Sin embargo, el malestar crece. En 2024, miles de vecinos salieron a la calle con pistolas de agua y pancartas que decían «Tourists go home». [[Por mucho que|Ils ont beau (+ subjonctif)]] los manifestantes insistan en que no están contra los turistas, sino contra un modelo, el mensaje ha [[dado la vuelta al mundo|fait le tour du monde]].',
  'Los vecinos denuncian que los barrios históricos se han convertido en parques temáticos: las tiendas de siempre cierran y en su lugar abren tiendas de recuerdos. [[Cuantos más|Plus il y a de… (accord avec « turistas »)]] turistas llegan, más suben los precios y menos vecinos pueden quedarse.',
  'Las soluciones no son sencillas. Algunas ciudades han limitado los pisos turísticos o subido la tasa turística. [[Si se repartieran|Si l’on répartissait (subjonctif imparfait)]] mejor los visitantes a lo largo del año y del territorio, dicen algunos expertos, el problema [[sería|serait]] mucho menos grave. Otros [[acaban de|viennent de]] proponer limitar directamente el número de cruceros.'],
  questions:[
    {t:'tf', q:'El turismo tiene un peso importante en la economía española.', a:true, quote:'El turismo es uno de los motores de la economía española'},
    {t:'tf', q:'Los manifestantes dicen que están en contra de los turistas.', a:false, quote:'no están contra los turistas, sino contra un modelo'},
    {t:'mcq', q:'¿Por qué el autor menciona las «pistolas de agua»?', o:['Para mostrar una protesta simbólica y llamativa','Porque hacía mucho calor','Para criticar la violencia de los vecinos','Porque es una tradición local'], a:0, why:'Un geste spectaculaire mais inoffensif, qui a fait le tour du monde.'},
    {t:'find', q:'Trouve le mot qui signifie « mécontentement ».', a:['malestar','el malestar']},
    {t:'open', q:'¿Por qué dicen los vecinos que los barrios se han convertido en parques temáticos?', ideas:[
      {l:'Les commerces traditionnels ferment', k:['tiendas de siempre','cierran','cerrado','comercio','tradicional','desaparec']},
      {l:'Remplacés par des boutiques de souvenirs', k:['recuerdo','souvenir','para turistas','turistic']}], need:2,
      model:'Porque las tiendas de siempre cierran y en su lugar abren tiendas de recuerdos pensadas solo para los turistas.'},
    {t:'open', q:'¿Qué solución proponen algunos expertos?', ideas:[
      {l:'Mieux répartir les visiteurs', k:['repart','distribu']},
      {l:'Sur l’année et sur le territoire', k:['a lo largo del ano','todo el ano','territorio','temporada','otras zonas','otras regiones','estaciones']}], need:2,
      model:'Repartir mejor a los visitantes a lo largo del año y del territorio, para que no se concentren en los mismos lugares en verano.'},
    {t:'perso', q:'Si fueras alcalde de una ciudad turística, ¿qué harías? (Si + subjonctif imparfait)', min:30}
  ]},
{ id:'es-r3', level:'B2', genre:'Ensayo', title:'¿Móviles fuera de las aulas?', theme:'Un essai argumenté sur l’interdiction des portables à l’école.', tn:['aunque','esnec','paraque','conect'], paras:[
  'Varias comunidades autónomas han prohibido el uso del móvil en los colegios, y otros países europeos han tomado medidas parecidas. ¿Se trata de una decisión sensata o de una reacción [[exagerada|excessive]] ante una tecnología que forma parte de nuestra vida?',
  'Los defensores de la prohibición tienen argumentos sólidos. [[En primer lugar|Premièrement]], el móvil distrae: basta una notificación para perder la concentración durante varios minutos. [[Además|De plus]], los profesores observan que en los recreos los alumnos ya no juegan ni hablan, sino que miran la pantalla. [[Es necesario que|Il faut que (+ subjonctif)]] la escuela sea un espacio protegido.',
  'Los críticos, [[en cambio|en revanche]], recuerdan que el móvil también es una herramienta: sirve para buscar información, grabar un experimento o comunicarse en caso de emergencia. Prohibirlo, dicen, no enseña a usarlo bien. [[Aunque|Même si (+ subjonctif)]] se prohíba en clase, los jóvenes lo usarán en cuanto salgan.',
  'Quizás la cuestión no sea elegir entre prohibir y permitir, sino educar. Las normas claras son útiles, pero solo funcionan si van acompañadas de una reflexión sobre el uso de las pantallas, [[para que|pour que (+ subjonctif)]] los alumnos aprendan a decidir por sí mismos cuándo apagar el teléfono.'],
  questions:[
    {t:'mcq', q:'¿Cuál es la función del primer párrafo?', o:['Plantear el debate con una pregunta','Dar la conclusión del autor','Contar una anécdota personal','Presentar estadísticas'], a:0, why:'Introduction : contexte + problématique sous forme de question.'},
    {t:'tf', q:'Según los defensores de la prohibición, en los recreos los alumnos hablan más que antes.', a:false, quote:'los alumnos ya no juegan ni hablan, sino que miran la pantalla'},
    {t:'open', q:'Cita dos usos positivos del móvil mencionados por los críticos.', ideas:[
      {l:'Chercher des informations', k:['buscar','informacion','investig']},
      {l:'Filmer / enregistrer une expérience', k:['grabar','experimento','video','foto']},
      {l:'Communiquer en cas d’urgence', k:['emergencia','urgencia','comunicar','llamar']}], need:2,
      model:'Sirve para buscar información, grabar un experimento o comunicarse en caso de emergencia.'},
    {t:'mcq', q:'En «Aunque se prohíba en clase», ¿por qué se usa el subjuntivo?', o:['Porque es una hipótesis: incluso si se prohíbe','Porque es un hecho real y comprobado','Porque es una orden','Porque el verbo es irregular'], a:0, why:'Aunque + subjonctif = « même si » : on envisage l’hypothèse sans la discuter.'},
    {t:'find', q:'Trouve l’expression qui signifie « en revanche ».', a:['en cambio']},
    {t:'open', q:'¿Qué propone el autor en la conclusión?', ideas:[
      {l:'Éduquer plutôt que choisir entre interdire et permettre', k:['educar','educacion','ensenar','reflexion']},
      {l:'Apprendre à décider soi-même quand l’éteindre', k:['decidir','apagar','por si mismos','autonom','uso']}], need:2,
      model:'Propone educar: acompañar las normas de una reflexión sobre las pantallas para que los alumnos aprendan a decidir por sí mismos cuándo apagar el móvil.'},
    {t:'perso', q:'¿Estás a favor o en contra de la prohibición? Usa «aunque» y un conector.', min:35}
  ]},
{ id:'es-r4', level:'B2', genre:'Relato', title:'La carta que nunca envié', theme:'Une nouvelle : une lettre retrouvée, vingt ans après.', tn:['comosi','cambio','sicond','relato'], paras:[
  'Encontré la carta un domingo de lluvia, mientras vaciaba el piso de mi madre. Estaba dentro de un libro de poemas, doblada en cuatro, con mi letra de adolescente. La reconocí enseguida y [[me quedé helada|je suis restée pétrifiée]]: era la carta que había escrito a Daniel el verano en que cumplí diecisiete años.',
  'En ella le decía todo lo que nunca me atreví a decirle en voz alta. Que [[me ponía nerviosa|je devenais nerveuse]] cada vez que entraba en la biblioteca, que había memorizado su horario de clases, que pensaba en él [[como si|comme si (+ subjonctif imparfait)]] lo conociera de toda la vida. La había escrito tres veces y, al final, no la envié.',
  'Daniel se fue a estudiar a Buenos Aires aquel otoño. [[De vez en cuando|De temps en temps]] me llegaban noticias suyas: que se había hecho arquitecto, que se había casado, que tenía dos hijas. Yo también seguí con mi vida, y la carta [[se convirtió en|est devenue]] un recuerdo cada vez más borroso.',
  'Ahora la tenía en las manos y me pregunté qué habría pasado [[si la hubiera enviado|si je l’avais envoyée]]. Probablemente nada. O quizá todo. Esa misma noche busqué su nombre en internet. Su estudio estaba en Madrid, a diez minutos de mi casa.'],
  questions:[
    {t:'mcq', q:'¿Dónde y cuándo encuentra la narradora la carta?', o:['En un libro, mientras vaciaba el piso de su madre','En su buzón, un lunes','En la biblioteca del instituto','En el despacho de Daniel'], a:0, why:'« mientras vaciaba el piso de mi madre… dentro de un libro de poemas ».'},
    {t:'tf', q:'La narradora envió la carta pero Daniel nunca contestó.', a:false, quote:'La había escrito tres veces y, al final, no la envié'},
    {t:'open', q:'¿Qué sentía la narradora por Daniel a los diecisiete años? Da dos detalles.', ideas:[
      {l:'Elle devenait nerveuse en le voyant', k:['nerviosa','biblioteca']},
      {l:'Elle connaissait son emploi du temps', k:['horario','clases','memoriz']},
      {l:'Elle pensait à lui comme si elle le connaissait', k:['pensaba','como si','de toda la vida','enamorada','le gustaba','amor']}], need:2,
      model:'Estaba enamorada de él: se ponía nerviosa cuando entraba en la biblioteca, había memorizado su horario y pensaba en él como si lo conociera de toda la vida.'},
    {t:'mcq', q:'«Probablemente nada. O quizá todo.» ¿Qué expresa esta frase?', o:['La duda sobre lo que podría haber cambiado','La certeza de que no habría cambiado nada','La rabia contra Daniel','La alegría de haber encontrado la carta'], a:0, why:'Deux phrases courtes qui s’opposent : incertitude sur le « et si… ? ».'},
    {t:'find', q:'Trouve le verbe qui indique que Daniel est devenu architecte (changement volontaire).', a:['se había hecho','hecho','se hizo']},
    {t:'open', q:'¿Por qué el final queda abierto?', ideas:[
      {l:'Daniel est tout près (à Madrid, à dix minutes)', k:['madrid','cerca','diez minutos','estudio']},
      {l:'On ne sait pas si elle va le contacter', k:['no sabemos','quiza','contactar','llamar','ir a verlo','decidir','buscar']}], need:1,
      model:'Porque descubre que el estudio de Daniel está a diez minutos de su casa, pero no sabemos si va a ir a verlo o a enviarle por fin la carta.'},
    {t:'perso', q:'¿Qué harías tú en su lugar? Usa «si + subjuntivo imperfecto».', min:30}
  ]},
{ id:'es-r5', level:'B1', genre:'Artículo', title:'La siesta, ¿mito o realidad?', theme:'Clichés sur l’Espagne : la sieste existe-t-elle vraiment ?', tn:['loadj','aunque','soler','seguir'], paras:[
  'Para muchos extranjeros, España es el país de la siesta. Sin embargo, la realidad es bastante diferente: según varias encuestas, la mayoría de los españoles no duerme la siesta [[de forma habitual|habituellement]]. Con los horarios de trabajo actuales, simplemente no hay tiempo.',
  'La siesta [[solía|avait l’habitude de]] tener sentido en una sociedad agrícola, donde los trabajadores empezaban muy temprano y descansaban en las horas de más calor. Hoy, en las ciudades, muchos trabajan con jornada continua y comen en media hora delante del ordenador.',
  '[[Lo curioso|Ce qui est curieux]] es que la ciencia ha empezado a defender la siesta. Una siesta corta, de unos veinte minutos, mejora la concentración y el estado de ánimo, [[aunque|bien que]] una siesta demasiado larga puede producir el efecto contrario y dejarnos aturdidos.',
  'Así que el cliché no es del todo falso: la siesta [[sigue formando|continue de faire]] parte de la cultura, sobre todo los fines de semana y en vacaciones. [[Lo que ha cambiado|Ce qui a changé]] es la vida que la rodea.'],
  questions:[
    {t:'tf', q:'Según el texto, la mayoría de los españoles duerme la siesta todos los días.', a:false, quote:'la mayoría de los españoles no duerme la siesta de forma habitual'},
    {t:'open', q:'¿Por qué la siesta tenía sentido en el pasado?', ideas:[
      {l:'Société agricole, travail tôt le matin', k:['agricol','campo','temprano','trabajadores']},
      {l:'Repos aux heures les plus chaudes', k:['calor','descans','horas']}], need:2, model:'Porque en una sociedad agrícola se empezaba a trabajar muy temprano y se descansaba en las horas de más calor.'},
    {t:'mcq', q:'¿Qué dice la ciencia sobre la siesta?', o:['Una siesta corta es beneficiosa; una larga puede ser contraproducente','Toda siesta es mala para la salud','Hay que dormir al menos dos horas','No tiene ningún efecto'], a:0, why:'« Una siesta corta… mejora la concentración… aunque una siesta demasiado larga puede producir el efecto contrario. »'},
    {t:'find', q:'Trouve le mot qui signifie « étourdis, groggy ».', a:['aturdidos','aturdido']},
    {t:'mcq', q:'¿Cuál es la conclusión del texto?', o:['El cliché tiene algo de verdad, pero la vida moderna ha cambiado la costumbre','La siesta ha desaparecido totalmente','Todos los españoles deberían dormir la siesta','La siesta es un invento de los turistas'], a:0, why:'« el cliché no es del todo falso… lo que ha cambiado es la vida que la rodea ».'},
    {t:'perso', q:'¿Qué cliché existe sobre tu país? ¿Es verdad? Usa «lo + adjetivo».', min:25}
  ]},
{ id:'es-r6', level:'B2', genre:'Reportaje', title:'Volver al pueblo', theme:'La « España vaciada » : des jeunes repeuplent les villages.', tn:['llevar','deahi','cuando','sentim'], paras:[
  'Durante décadas, miles de pueblos del interior de España perdieron a sus habitantes, que se marcharon a las ciudades en busca de trabajo. Hoy se habla de la «España vaciada»: comarcas enteras donde quedan pocos vecinos, la mayoría mayores, y donde cierran la escuela, el médico y el bar.',
  'Pero algo está cambiando. Marta y Óscar [[llevan dos años viviendo|vivent depuis deux ans]] en un pueblo de Teruel de apenas ochenta habitantes. Ella es diseñadora gráfica y trabaja a distancia; él ha abierto una panadería. «[[Cuando tengamos|Quand nous aurons (+ subjonctif)]] hijos, queremos que crezcan aquí», dice Marta.',
  'No todo es fácil. La conexión a internet [[falla a menudo|tombe souvent en panne]], el hospital más cercano está a una hora y en invierno el pueblo se queda casi vacío. «[[Me preocupa que|Ça m’inquiète que (+ subjonctif)]] cierren la escuela si no llegan más familias», reconoce Óscar.',
  'Algunos ayuntamientos ofrecen viviendas baratas o ayudas para quien quiera instalarse. Los resultados son todavía modestos, [[de ahí que|d’où le fait que]] muchos expertos pidan políticas más ambiciosas: transporte, servicios públicos y, sobre todo, buena conexión.'],
  questions:[
    {t:'mcq', q:'¿Qué significa la expresión «España vaciada»?', o:['Zonas rurales que han perdido a gran parte de su población','Ciudades sin turistas en invierno','Regiones sin agua','Pueblos destruidos por la guerra'], a:0, why:'Des régions « vidées » par l’exode rural.'},
    {t:'tf', q:'Marta y Óscar acaban de llegar al pueblo.', a:false, quote:'llevan dos años viviendo en un pueblo de Teruel'},
    {t:'open', q:'Cita dos dificultades de la vida en el pueblo.', ideas:[
      {l:'Internet qui tombe en panne', k:['internet','conexion']},
      {l:'L’hôpital loin', k:['hospital','medico','lejos','una hora']},
      {l:'Le village vide en hiver', k:['invierno','vacio']},
      {l:'L’école menacée', k:['escuela','cierren','colegio']}], need:2,
      model:'La conexión a internet falla a menudo, el hospital está a una hora y en invierno el pueblo se queda casi vacío.'},
    {t:'mcq', q:'En «Cuando tengamos hijos», ¿por qué se usa el subjuntivo?', o:['Porque se refiere a una acción futura','Porque es una costumbre','Porque es una orden','Porque expresa una duda sobre el pasado'], a:0, why:'Cuando + action future = subjonctif présent.'},
    {t:'open', q:'¿Qué piden los expertos y por qué?', ideas:[
      {l:'Des politiques plus ambitieuses', k:['politica','ambicios','mas']},
      {l:'Transports, services publics, connexion', k:['transporte','servicios','conexion','internet']}], need:2,
      model:'Piden políticas más ambiciosas (transporte, servicios públicos y buena conexión) porque las ayudas actuales dan resultados todavía modestos.'},
    {t:'perso', q:'¿Te gustaría vivir en un pueblo? Usa «cuando + subjuntivo».', min:30}
  ]},
{ id:'es-r7', level:'C1', genre:'Opinión', title:'El español no es de nadie', theme:'Tribune : les variétés de l’espagnol et le mythe du « bon » espagnol.', tn:['pormucho','loadj','comosi','conect'], paras:[
  'Con cerca de quinientos millones de hablantes nativos, el español es una de las lenguas más habladas del mundo. Y, sin embargo, todavía hay quien habla [[como si|comme si (+ subj.)]] existiera un español «correcto», el de un lugar concreto, y todos los demás fueran variantes de segunda.',
  'Un mexicano dice «carro», un madrileño dice «coche» y un argentino dice «auto». Un colombiano usa «usted» con su madre; un español la tutea. [[Ninguno se equivoca|Aucun ne se trompe]]. [[Lo fascinante|Ce qui est fascinant]] es que, [[por mucho que|on a beau (+ subj.)]] cambien el vocabulario, el acento o la gramática, todos se entienden sin dificultad.',
  'Las academias de la lengua de los distintos países trabajan juntas desde hace años y reconocen esta diversidad en sus diccionarios. No obstante, en las aulas de idiomas de muchos países se sigue enseñando un único modelo, [[a menudo|souvent]] el peninsular, como si fuera la norma.',
  'Para quien aprende español, la lección es sencilla: no hay que tener miedo de escoger un acento ni de mezclar. Lo importante es ser coherente y, sobre todo, escuchar mucho. El español no pertenece a un país: pertenece a quien lo habla.'],
  questions:[
    {t:'mcq', q:'¿Contra qué idea escribe el autor?', o:['La idea de que existe un solo español correcto','La enseñanza del español en el extranjero','El uso de «usted»','Las academias de la lengua'], a:0, why:'Il critique ceux qui parlent « como si existiera un español correcto ».'},
    {t:'open', q:'Da dos ejemplos de diferencias entre variedades del español citados en el texto.', ideas:[
      {l:'carro / coche / auto', k:['carro','coche','auto']},
      {l:'usted / tú avec la mère', k:['usted','tutea','tu ']}], need:2,
      model:'La palabra para «voiture» cambia (carro, coche, auto) y un colombiano puede tratar de usted a su madre mientras que un español la tutea.'},
    {t:'tf', q:'Según el autor, los hablantes de distintas variedades tienen dificultades para entenderse.', a:false, quote:'todos se entienden sin dificultad'},
    {t:'find', q:'Trouve l’expression qui signifie « de second ordre, de moindre valeur ».', a:['de segunda']},
    {t:'mcq', q:'¿Qué consejo da el autor a quien aprende español?', o:['Elegir un acento sin miedo, ser coherente y escuchar mucho','Aprender solo el español de España','Evitar los acentos latinoamericanos','Estudiar primero la gramática de la RAE'], a:0, why:'« no hay que tener miedo de escoger un acento… Lo importante es ser coherente y… escuchar mucho ».'},
    {t:'open', q:'Explica la frase final: «El español no pertenece a un país: pertenece a quien lo habla».', ideas:[
      {l:'Aucun pays n’en est propriétaire', k:['ningun pais','no es de','nadie','ningun']},
      {l:'Tous les locuteurs ont la même légitimité', k:['hablantes','todos','quien lo habla','legitim','igual','diversidad']}], need:2,
      model:'Ningún país es dueño de la lengua: todos los hablantes, nativos o no, tienen la misma legitimidad para usarla a su manera.'},
    {t:'perso', q:'¿Qué variedad del español te gustaría aprender y por qué? Usa «lo + adjetivo».', min:30}
  ]},
{ id:'es-r8', level:'B1', genre:'Carta', title:'Carta a mi profesora', theme:'Une lettre de remerciement à une professeure d’espagnol.', tn:['ojala','seguir','cuando','soler'], paras:[
  'Querida Carmen: Seguramente no se acuerda de mí. Fui su alumna hace diez años, en un instituto de Lyon. Me sentaba al fondo de la clase y casi nunca hablaba. Le escribo porque hoy he dado mi primera clase de español en un colegio de Valencia, y he pensado en usted todo el día.',
  'Usted [[solía|avait l’habitude de]] empezar las clases con una canción. Al principio nos parecía ridículo; después, esperábamos ese momento toda la semana. Gracias a usted descubrí a Mercedes Sosa, a Jorge Drexler y la palabra «sobremesa», que todavía no sé traducir.',
  'Un día me dijo: «No tengas miedo de equivocarte; los errores son la prueba de que estás intentando». Nunca lo olvidé. Desde entonces [[he seguido estudiando|j’ai continué d’étudier]], viví un año en Sevilla con una beca y ahora enseño a mi vez.',
  '[[Cuando vuelva|Quand je reviendrai (+ subj.)]] a Lyon en Navidad, me encantaría invitarla a un café. [[Ojalá|J’espère que (+ subj.)]] siga enseñando y ojalá sus alumnos de hoy sepan la suerte que tienen. Un abrazo muy fuerte, Léa.'],
  questions:[
    {t:'tf', q:'Léa era una alumna muy participativa.', a:false, quote:'Me sentaba al fondo de la clase y casi nunca hablaba'},
    {t:'open', q:'¿Por qué escribe Léa a su antigua profesora precisamente hoy?', ideas:[{l:'Elle a donné son premier cours d’espagnol', k:['primera clase','ensen','profesora','colegio','valencia']}], need:1, model:'Porque hoy ha dado su primera clase de español en un colegio de Valencia.'},
    {t:'mcq', q:'¿Cómo cambió la opinión de los alumnos sobre las canciones?', o:['Primero les parecían ridículas y luego las esperaban con ganas','Siempre les encantaron','Nunca les gustaron','No las entendían'], a:0, why:'« Al principio nos parecía ridículo; después, esperábamos ese momento ».'},
    {t:'find', q:'Trouve le mot espagnol que Léa ne sait toujours pas traduire.', a:['sobremesa']},
    {t:'open', q:'¿Qué consejo de Carmen nunca olvidó Léa? Explícalo con tus palabras.', ideas:[
      {l:'Ne pas avoir peur de se tromper', k:['miedo','equivoc','error']},
      {l:'L’erreur prouve qu’on essaie', k:['intent','prueba','aprend']}], need:2, model:'No tener miedo de equivocarse, porque los errores demuestran que uno está intentando aprender.'},
    {t:'perso', q:'Escribe dos frases a un profesor que te marcó. Usa «solía».', min:20}
  ]},
{ id:'es-r9', level:'B2', genre:'Artículo', title:'¿Por qué cenamos tan tarde?', theme:'Les horaires espagnols : une histoire de fuseau horaire.', tn:['deahi','aunque','cuanto','loadj'], paras:[
  'Comer a las dos y media y cenar a las diez de la noche: los horarios españoles sorprenden a casi todos los visitantes. Pero hay una explicación que pocos conocen. Geográficamente, la mayor parte de España está alineada con Londres y Lisboa. Sin embargo, desde 1940 el país utiliza la hora de Europa central, la misma que Berlín.',
  'El cambio se decidió durante la dictadura de Franco, por afinidad con la Alemania de la época, y nunca se corrigió. El resultado es que el sol sale y se pone más tarde de lo que «debería», [[de ahí que|d’où le fait que (+ subj.)]] la vida social se desplace también hacia la noche.',
  '[[Lo paradójico|Ce qui est paradoxal]] es que los españoles duermen de media menos que sus vecinos europeos: se acuestan tarde, pero el trabajo y la escuela empiezan a la misma hora que en otros países. Algunos expertos creen que [[cuanto más|plus…]] tarde se cena, peor se duerme.',
  'Desde hace años se debate volver al huso horario de Londres. [[Aunque|Bien que]] la idea tiene defensores, los cambios de costumbres son lentos: no basta con mover el reloj para que la gente cene a las ocho.'],
  questions:[
    {t:'mcq', q:'¿Qué hora oficial utiliza España desde 1940?', o:['La de Europa central, como Berlín','La de Londres','La de Lisboa','Una hora propia'], a:0, why:'« desde 1940 el país utiliza la hora de Europa central, la misma que Berlín ».'},
    {t:'open', q:'¿Por qué se cambió la hora en 1940?', ideas:[
      {l:'Sous la dictature de Franco', k:['franco','dictadura']},
      {l:'Par affinité avec l’Allemagne', k:['alemania','afinidad','berlin','alemana']}], need:2, model:'Se decidió durante la dictadura de Franco, por afinidad con la Alemania de aquella época.'},
    {t:'tf', q:'Los españoles duermen más que sus vecinos europeos porque se levantan más tarde.', a:false, quote:'los españoles duermen de media menos que sus vecinos europeos'},
    {t:'find', q:'Trouve l’expression qui signifie « fuseau horaire ».', a:['huso horario','el huso horario']},
    {t:'mcq', q:'¿Qué sugiere la última frase?', o:['Cambiar la hora oficial no basta para cambiar las costumbres','El cambio de hora es imposible','Los españoles quieren cenar más tarde','El gobierno ya ha cambiado la hora'], a:0, why:'« no basta con mover el reloj para que la gente cene a las ocho ».'},
    {t:'perso', q:'¿Te adaptarías a los horarios españoles? Usa «cuanto más…, más…».', min:25}
  ]},
{ id:'es-r10', level:'C1', genre:'Ensayo', title:'Adolescentes conectados', theme:'Essai : réseaux sociaux et santé mentale des adolescents.', tn:['sentim','paraque','sicond','pormucho'], paras:[
  'Nunca una generación había crecido tan conectada. Muchos adolescentes reciben su primer móvil antes de los doce años y pasan varias horas al día en redes sociales. A muchos padres [[les preocupa que|ça inquiète que (+ subj.)]] esta exposición afecte a la salud mental de sus hijos. ¿Tienen razón?',
  'Numerosos estudios señalan una relación entre el uso intensivo de las redes y la ansiedad, sobre todo entre las chicas. La comparación constante con vidas aparentemente perfectas, el miedo a quedarse fuera y la falta de sueño crean un cóctel peligroso. [[Por mucho que|On a beau (+ subj.)]] los adolescentes sepan que las fotos están retocadas, la presión sigue ahí.',
  'Otros investigadores piden prudencia: correlación no significa causalidad. Puede que los jóvenes que ya se sienten mal usen más las redes, y no al revés. Además, las redes también permiten mantener amistades, encontrar comunidades y expresarse, algo especialmente valioso para quienes se sienten aislados.',
  'Prohibir parece tan ineficaz como dejar hacer. [[Si las plataformas diseñaran|Si les plateformes concevaient (subj. imparfait)]] sus aplicaciones pensando en el bienestar y no solo en el tiempo de pantalla, el debate sería otro. Mientras tanto, la mejor herramienta sigue siendo la conversación: hablar con los adolescentes [[para que|pour que (+ subj.)]] entiendan cómo funcionan las redes, en lugar de limitarse a vigilarlos.'],
  questions:[
    {t:'mcq', q:'¿Qué preocupa a muchos padres?', o:['Que las redes afecten a la salud mental de sus hijos','Que sus hijos no tengan móvil','Que las redes sean demasiado caras','Que sus hijos no tengan amigos'], a:0, why:'« les preocupa que esta exposición afecte a la salud mental ».'},
    {t:'open', q:'¿Qué elementos forman el «cóctel peligroso»?', ideas:[
      {l:'La comparaison avec des vies parfaites', k:['compar','perfect']},
      {l:'La peur de rester à l’écart', k:['miedo','quedarse fuera','fuera']},
      {l:'Le manque de sommeil', k:['sueno','dormir']}], need:2,
      model:'La comparación constante con vidas aparentemente perfectas, el miedo a quedarse fuera y la falta de sueño.'},
    {t:'mcq', q:'¿Qué significa «correlación no significa causalidad» en este contexto?', o:['Que las redes no son necesariamente la causa del malestar: puede ser al revés','Que las redes curan la ansiedad','Que los estudios son falsos','Que los adolescentes mienten'], a:0, why:'Ceux qui vont déjà mal utilisent peut-être plus les réseaux.'},
    {t:'tf', q:'El autor considera que las redes no tienen ningún aspecto positivo.', a:false, quote:'las redes también permiten mantener amistades, encontrar comunidades y expresarse'},
    {t:'find', q:'Trouve l’expression qui signifie « laisser faire ».', a:['dejar hacer']},
    {t:'open', q:'¿Qué soluciones propone el autor?', ideas:[
      {l:'Des applications pensées pour le bien-être', k:['plataforma','disen','bienestar','aplicacion']},
      {l:'Le dialogue avec les adolescents plutôt que la surveillance', k:['hablar','conversacion','dialog','explicar','entiendan']}], need:2,
      model:'Que las plataformas diseñen sus aplicaciones pensando en el bienestar y, sobre todo, hablar con los adolescentes para que entiendan cómo funcionan las redes.'},
    {t:'perso', q:'¿Qué le dirías a un adolescente que pasa seis horas al día en redes? Usa «para que» o «me preocupa que».', min:35}
  ]},
{ id:'es-r11', level:'C2', genre:'Ensayo', title:'Elogio de la lentitud', theme:'Essai : la vitesse, la productivité et le droit de ralentir.', tn:['pormucho','deahi','sicond','conect'], paras:[
  'Vivimos [[instalados en|installés dans]] la prisa. Respondemos correos mientras comemos, escuchamos pódcasts a doble velocidad y medimos el éxito de un día por el número de tareas tachadas. [[Por mucho que|On a beau (+ subjonctif)]] nos prometan que la tecnología nos ahorra tiempo, la sensación de no llegar a todo no hace sino crecer.',
  'El movimiento slow, nacido en Italia en los años ochenta como reacción a la comida rápida, propone justo lo contrario: hacer menos cosas, pero hacerlas mejor. No se trata de [[hacer el vago|paresser]], sino de recuperar el control sobre el propio ritmo. [[Cabe preguntarse|On peut se demander]] si no hemos confundido estar ocupados con ser productivos.',
  'Los críticos [[tachan|qualifient (péjoratif)]] esta filosofía de privilegio: solo puede permitirse ir despacio quien no tiene que encadenar dos empleos para pagar el alquiler. La objeción es pertinente, [[de ahí que|d’où le fait que (+ subjonctif)]] los defensores más lúcidos del movimiento insistan en su dimensión colectiva: jornadas laborales razonables, derecho a la desconexión, ciudades pensadas para caminar.',
  '[[Si dedicáramos|Si nous consacrions (subj. imparfait)]] a pensar una parte del tiempo que dedicamos a reaccionar, quizá descubriríamos que lo urgente rara vez coincide con lo importante. La lentitud no es un lujo: es, [[a todas luces|de toute évidence]], una forma de lucidez.'],
  questions:[
    {t:'mcq', q:'¿Qué paradoja señala el primer párrafo?', o:['La tecnología promete ahorrarnos tiempo, pero sentimos que tenemos cada vez menos','Trabajamos menos que antes pero ganamos más','Los pódcasts nos hacen más lentos','Comemos más despacio que nuestros abuelos'], a:0, why:'« Por mucho que nos prometan que la tecnología nos ahorra tiempo, la sensación de no llegar a todo no hace sino crecer. »'},
    {t:'tf', q:'El movimiento slow defiende la pereza.', a:false, quote:'No se trata de hacer el vago'},
    {t:'open', q:'¿Cuál es la crítica principal al movimiento slow?', ideas:[
      {l:'C’est un privilège', k:['privilegio','privilegiad','ricos','no todo el mundo','no todos','lujo']},
      {l:'Ceux qui cumulent les emplois ne peuvent pas ralentir', k:['empleo','trabajo','alquiler','dinero','pagar']}], need:2,
      model:'Que es una filosofía de privilegiados: quien tiene que encadenar dos empleos para pagar el alquiler no puede permitirse ir despacio.'},
    {t:'find', q:'Trouve l’expression qui signifie « ne fait que croître ».', a:['no hace sino crecer']},
    {t:'open', q:'¿Cómo responden los defensores más lúcidos a esa crítica?', ideas:[
      {l:'Insister sur la dimension collective', k:['colectiv','todos','sociedad','politic','derecho']},
      {l:'Journées raisonnables, déconnexion, villes à pied', k:['jornada','desconexion','ciudad','caminar']}], need:2,
      model:'Insisten en su dimensión colectiva: jornadas laborales razonables, derecho a la desconexión y ciudades pensadas para caminar.'},
    {t:'mcq', q:'«Lo urgente rara vez coincide con lo importante» significa que…', o:['Lo que nos presiona no suele ser lo que más importa','Nunca hay que hacer nada urgente','Lo importante siempre es urgente','Hay que hacerlo todo deprisa'], a:0, why:'Distinction classique entre urgence et importance : la précipitation nous détourne de l’essentiel.'},
    {t:'perso', q:'¿Vives con prisa? Responde usando «por mucho que» o «si + subjuntivo imperfecto».', min:40}
  ]}
],

/* ==================== LISTENING ==================== */
listening: [
{ id:'es-l1', level:'B2', genre:'Conversación', title:'¿Te mudas?', theme:'Carmen et Javi, deux amis madrilènes, parlent du départ de Javi pour Valence.', tn:['llevar','aunque','ojala'],
  vocab:[['mudarse','déménager'],['una habitación','une chambre'],['¡Qué barbaridad!','C’est fou !'],['un acuerdo','un arrangement']],
  lines:[
    {w:'Carmen', v:'airy', t:'Javi, ¿al final te mudas a Valencia?'},
    {w:'Javi', v:'rounded', t:'Sí, llevo meses pensándolo. Aquí en Madrid pago ochocientos euros por una habitación.'},
    {w:'Carmen', v:'airy', t:'¡Qué barbaridad! ¿Y allí cuánto vas a pagar?'},
    {w:'Javi', v:'rounded', t:'Algo menos, aunque tampoco es barato. Pero puedo teletrabajar, así que no necesito vivir cerca de la oficina.'},
    {w:'Carmen', v:'airy', t:'Ojalá yo pudiera hacer lo mismo. Mi jefe quiere que vayamos todos los días.'},
    {w:'Javi', v:'rounded', t:'Pues ya es hora de que le propongas un acuerdo. ¡Nunca se sabe!'}],
  gaps:[
    {s:'Sí, llevo meses ___.', a:['pensándolo']},
    {s:'Aquí en Madrid pago ochocientos euros por una ___.', a:['habitación']},
    {s:'Algo menos, ___ tampoco es barato.', a:['aunque']},
    {s:'Ojalá yo ___ hacer lo mismo.', a:['pudiera','pudiese']},
    {s:'Mi jefe quiere que ___ todos los días.', a:['vayamos']}],
  questions:[
    {t:'open', q:'¿Por qué Javi puede mudarse a Valencia?', ideas:[{l:'Il peut télétravailler', k:['teletrabaj','desde casa','a distancia','remoto','no necesita (ir|vivir)']}], need:1, model:'Porque puede teletrabajar y no necesita vivir cerca de la oficina.'},
    {t:'mcq', q:'¿Qué siente Carmen?', o:['Envidia: le gustaría poder hacer lo mismo','Tristeza porque Javi se va','Enfado con Javi','Indiferencia'], a:0, why:'« Ojalá yo pudiera hacer lo mismo » : un souhait teinté d’envie.'},
    {t:'open', q:'¿Qué le aconseja Javi a Carmen?', ideas:[{l:'Proposer un arrangement à son chef', k:['acuerdo','propon','negoci','hablar con (su|el) jefe','pedir']}], need:1, model:'Le aconseja que le proponga un acuerdo a su jefe.'}
  ]},
{ id:'es-l2', level:'C1', genre:'Reportaje', title:'Mi barrio ya no es mío', theme:'Une journaliste interroge Rosa, qui vit depuis quarante ans dans le centre de Barcelone.', tn:['pormucho','sicond','cuanto'],
  vocab:[['un imán','un aimant (souvenir)'],['la riqueza','la richesse'],['el ayuntamiento','la mairie'],['bajísimo','très bas']],
  lines:[
    {w:'Periodista', v:'glassy', t:'Rosa, usted lleva cuarenta años en este barrio. ¿Qué ha cambiado?'},
    {w:'Rosa', v:'airy', t:'Todo. Donde antes estaba la panadería, ahora venden camisetas e imanes. Ya no conozco a mis vecinos.'},
    {w:'Periodista', v:'glassy', t:'¿Y no cree que el turismo también trae riqueza?'},
    {w:'Rosa', v:'airy', t:'Claro que sí, pero no para nosotros. Por mucho que digan que crea empleo, los sueldos son bajísimos.'},
    {w:'Periodista', v:'glassy', t:'¿Qué le pediría al ayuntamiento?'},
    {w:'Rosa', v:'airy', t:'Si dependiera de mí, prohibiría los pisos turísticos en el centro. Cuantos menos haya, mejor.'}],
  gaps:[
    {s:'Donde antes estaba la ___, ahora venden camisetas e imanes.', a:['panadería']},
    {s:'Ya no ___ a mis vecinos.', a:['conozco']},
    {s:'Por mucho que ___ que crea empleo, los sueldos son bajísimos.', a:['digan']},
    {s:'Si ___ de mí, prohibiría los pisos turísticos en el centro.', a:['dependiera','dependiese']},
    {s:'Cuantos menos haya, ___.', a:['mejor']}],
  questions:[
    {t:'open', q:'¿Qué tipo de tiendas han sustituido a la panadería?', ideas:[{l:'Des boutiques de souvenirs (t-shirts, aimants)', k:['camiseta','iman','recuerdo','souvenir','turist']}], need:1, model:'Tiendas para turistas, que venden camisetas e imanes.'},
    {t:'mcq', q:'¿Qué piensa Rosa de la riqueza que trae el turismo?', o:['Existe, pero no beneficia a los vecinos','No existe','Beneficia a todo el mundo','Es la solución para el barrio'], a:0, why:'« Claro que sí, pero no para nosotros. »'},
    {t:'open', q:'¿Qué haría Rosa si pudiera decidir?', ideas:[
      {l:'Interdire', k:['prohib','eliminar','quitar','cerrar','no permit','limitar']},
      {l:'Les logements touristiques du centre', k:['piso','centro','alojamiento','apartamento']}], need:2, model:'Prohibiría los pisos turísticos en el centro de la ciudad.'}
  ]},
{ id:'es-l3', level:'B1', genre:'Mensaje', title:'Cambio de planes', theme:'Un message vocal plein d’informations pratiques : horaires, lieux, consignes.', tn:['cuando','cortesia'],
  vocab:[['el andén','le quai'],['retrasarse','être en retard'],['la consigna','la consigne (bagages)'],['avisar','prévenir']],
  lines:[
    {w:'Lucía', v:'airy', t:'¡Hola, Thomas! Soy Lucía. Te llamo porque ha habido un cambio de planes: mi tren se retrasa y no llego a Sevilla hasta las siete y cuarto, no a las cinco.'},
    {w:'Lucía', v:'airy', t:'Cuando llegues a la estación, deja la maleta en la consigna, está al lado de la cafetería. Así no tienes que cargar con ella toda la tarde.'},
    {w:'Lucía', v:'airy', t:'Podríamos vernos directamente en la plaza de España a las siete y media. Si te pierdes, pregunta a cualquiera, todo el mundo la conoce.'},
    {w:'Lucía', v:'airy', t:'Y una cosa más: ¿podrías comprar pan antes de venir? Mi madre ha preparado gazpacho para cenar. ¡Avísame cuando escuches esto! Un beso.'}],
  gaps:[
    {s:'No llego a Sevilla hasta las siete y ___.', a:['cuarto']},
    {s:'Cuando ___ a la estación, deja la maleta en la consigna.', a:['llegues']},
    {s:'Está al lado de la ___.', a:['cafetería']},
    {s:'¿___ comprar pan antes de venir?', a:['Podrías']},
    {s:'Mi madre ha preparado ___ para cenar.', a:['gazpacho']}],
  questions:[
    {t:'mcq', q:'¿A qué hora llega finalmente Lucía?', o:['A las 19:15','A las 17:00','A las 19:30','A las 15:15'], a:0, why:'« no llego… hasta las siete y cuarto ».'},
    {t:'open', q:'¿Dónde y a qué hora quedan?', ideas:[
      {l:'Plaza de España', k:['plaza de espana','plaza']},
      {l:'À 19h30', k:['siete y media','19.?30','7.?30']}], need:2, model:'En la plaza de España, a las siete y media.'},
    {t:'tf', q:'Thomas tiene que comprar el gazpacho.', a:false, why:'Il doit acheter du pain ; le gazpacho est préparé par la mère de Lucía.'}
  ]},
{ id:'es-l4', level:'B2', genre:'Noticias', title:'Boletín de la mañana', theme:'Un flash d’informations : trois brèves à saisir au vol.', tn:['deahi','aunque'],
  vocab:[['una ola de calor','une canicule'],['una huelga','une grève'],['los incendios','les incendies'],['el aforo','la jauge, la capacité']],
  lines:[
    {w:'Presentadora', v:'glassy', t:'Buenos días, son las ocho. La ola de calor continúa en el sur de la península, con temperaturas que podrían superar los cuarenta y dos grados en Córdoba. Las autoridades recomiendan no hacer deporte al aire libre en las horas centrales del día.'},
    {w:'Presentadora', v:'glassy', t:'Los trabajadores del metro de Madrid han convocado una huelga para el próximo lunes, aunque los sindicatos siguen negociando con la empresa. Se prevén servicios mínimos del cincuenta por ciento.'},
    {w:'Presentadora', v:'glassy', t:'Y en cultura, el museo del Prado ha batido su récord de visitantes este año, de ahí que la dirección estudie ampliar el horario los fines de semana.'}],
  gaps:[
    {s:'Temperaturas que podrían superar los cuarenta y ___ grados en Córdoba.', a:['dos']},
    {s:'Las autoridades recomiendan no hacer deporte al ___ libre.', a:['aire']},
    {s:'Han convocado una ___ para el próximo lunes.', a:['huelga']},
    {s:'Se prevén servicios mínimos del ___ por ciento.', a:['cincuenta']},
    {s:'De ahí que la dirección ___ ampliar el horario.', a:['estudie']}],
  questions:[
    {t:'open', q:'¿Qué recomiendan las autoridades durante la ola de calor?', ideas:[{l:'Ne pas faire de sport dehors aux heures chaudes', k:['deporte','aire libre','horas centrales','calor','fuera']}], need:1, model:'No hacer deporte al aire libre en las horas centrales del día.'},
    {t:'mcq', q:'¿Es segura la huelga del metro?', o:['No del todo: los sindicatos siguen negociando','Sí, está confirmada y será total','No, ya se ha cancelado','No se dice nada'], a:0, why:'« aunque los sindicatos siguen negociando ».'},
    {t:'open', q:'¿Por qué el Prado quiere ampliar su horario?', ideas:[{l:'Record de visiteurs', k:['record','visitantes','mas gente','muchos']}], need:1, model:'Porque ha batido su récord de visitantes este año.'}
  ]},
{ id:'es-l5', level:'B2', genre:'Entrevista', title:'Cocina de aprovechamiento', theme:'Interview d’une cheffe qui lutte contre le gaspillage alimentaire.', tn:['seguir','loadj','paraque'],
  vocab:[['el desperdicio','le gaspillage'],['las sobras','les restes'],['aprovechar','tirer parti de'],['caducar','expirer, se périmer']],
  lines:[
    {w:'Periodista', v:'glassy', t:'Elena, en su restaurante no se tira casi nada. ¿Cómo lo consigue?'},
    {w:'Elena', v:'airy', t:'Lo más importante es planificar. Compramos poco y a menudo, y diseñamos el menú para que las sobras de un plato sirvan para otro. Con el pan duro hacemos migas o torrijas.'},
    {w:'Periodista', v:'glassy', t:'¿Y qué consejo daría a las familias?'},
    {w:'Elena', v:'airy', t:'Que miren la nevera antes de ir al supermercado. Y que no confundan «consumir preferentemente» con «fecha de caducidad». Muchos productos siguen siendo buenos después de esa fecha.'},
    {w:'Periodista', v:'glassy', t:'¿Cree que las cosas están cambiando?'},
    {w:'Elena', v:'airy', t:'Sí, aunque despacio. Lo curioso es que nuestras abuelas ya cocinaban así. Hemos dejado de hacerlo solo en las últimas décadas.'}],
  gaps:[
    {s:'Compramos poco y a ___.', a:['menudo']},
    {s:'Diseñamos el menú para que las sobras de un plato ___ para otro.', a:['sirvan']},
    {s:'Que miren la ___ antes de ir al supermercado.', a:['nevera']},
    {s:'Muchos productos ___ siendo buenos después de esa fecha.', a:['siguen']},
    {s:'Hemos ___ de hacerlo solo en las últimas décadas.', a:['dejado']}],
  questions:[
    {t:'open', q:'¿Cuál es el secreto del restaurante de Elena?', ideas:[
      {l:'Planifier, acheter peu et souvent', k:['planific','compr','poco','menudo']},
      {l:'Réutiliser les restes', k:['sobras','aprovech','pan duro','otro plato']}], need:2, model:'Planificar: compran poco y a menudo y diseñan el menú para que las sobras de un plato sirvan para otro.'},
    {t:'mcq', q:'¿Qué confusión quiere evitar Elena?', o:['Entre «consumir preferentemente» y «fecha de caducidad»','Entre fruta y verdura','Entre precio y calidad','Entre receta y menú'], a:0, why:'La date de durabilité minimale n’est pas une date limite de sécurité.'},
    {t:'open', q:'¿Qué dice Elena de las abuelas?', ideas:[{l:'Elles cuisinaient déjà ainsi', k:['abuela','ya cocinaban','asi','antes']}], need:1, model:'Que ya cocinaban así, aprovechándolo todo; hemos dejado de hacerlo hace poco.'}
  ]},
{ id:'es-l6', level:'B2', genre:'Pódcast', title:'Aprender un idioma de adulto', theme:'Un podcast sur l’apprentissage des langues après 20 ans.', tn:['cuanto','llevar','consejo'],
  vocab:[['la soltura','l’aisance'],['equivocarse','se tromper'],['el acento','l’accent'],['a diario','quotidiennement']],
  lines:[
    {w:'Andrés', v:'rounded', t:'Hoy hablamos con Sofía, que llegó a Madrid desde Polonia sin saber una palabra de español y ahora trabaja como intérprete.'},
    {w:'Sofía', v:'airy', t:'Llevo ocho años aquí. Al principio me daba mucha vergüenza hablar, me quedaba callada en las reuniones.'},
    {w:'Andrés', v:'rounded', t:'¿Y qué te ayudó más?'},
    {w:'Sofía', v:'airy', t:'Apuntarme a un grupo de teatro. Cuanto más hacía el ridículo, menos miedo tenía. Y escuchar la radio a diario, aunque no lo entendiera todo.'},
    {w:'Andrés', v:'rounded', t:'¿Es verdad que de adulto es imposible perder el acento?'},
    {w:'Sofía', v:'airy', t:'Es difícil, pero da igual. Yo que tú, me preocuparía más por la soltura que por el acento. Lo que importa es que te entiendan.'}],
  gaps:[
    {s:'___ ocho años aquí.', a:['Llevo']},
    {s:'Al principio me daba mucha ___ hablar.', a:['vergüenza']},
    {s:'Cuanto más hacía el ridículo, ___ miedo tenía.', a:['menos']},
    {s:'Escuchar la radio a diario, aunque no lo ___ todo.', a:['entendiera','entendiese']},
    {s:'Yo que tú, me ___ más por la soltura.', a:['preocuparía']}],
  questions:[
    {t:'mcq', q:'¿Cuál es la profesión actual de Sofía?', o:['Intérprete','Actriz','Profesora de polaco','Periodista de radio'], a:0, why:'« ahora trabaja como intérprete ».'},
    {t:'open', q:'¿Qué dos cosas la ayudaron a aprender?', ideas:[
      {l:'Le théâtre', k:['teatro']},
      {l:'La radio tous les jours', k:['radio']}], need:2, model:'Apuntarse a un grupo de teatro y escuchar la radio a diario.'},
    {t:'open', q:'¿Qué consejo da sobre el acento?', ideas:[{l:'L’aisance compte plus que l’accent', k:['soltura','entiendan','da igual','no importa','mas importante']}], need:1, model:'Que no hay que obsesionarse con el acento: lo importante es la soltura y que te entiendan.'}
  ]},
{ id:'es-l7', level:'C1', genre:'Debate', title:'¿Semana laboral de cuatro días?', theme:'Débat radio entre une économiste et un chef d’entreprise.', tn:['sicond','pormucho','conect','aunque'],
  vocab:[['la productividad','la productivité'],['una pyme','une PME'],['el sueldo','le salaire'],['a costa de','au détriment de']],
  lines:[
    {w:'Moderador', v:'glassy', t:'¿Debería España adoptar la semana laboral de cuatro días? Lo debatimos con la economista Inés Valle y el empresario Ramón Gil.'},
    {w:'Inés', v:'airy', t:'Las pruebas en varios países muestran menos estrés y, en muchos casos, la misma productividad. Además, si la gente tuviera más tiempo libre, consumiría más en ocio y cultura.'},
    {w:'Ramón', v:'rounded', t:'Eso funciona en una oficina, no en una pyme con cinco empleados o en un hospital. Por mucho que se hable de productividad, alguien tiene que abrir la tienda el viernes.'},
    {w:'Inés', v:'airy', t:'Nadie dice que haya que aplicarlo igual en todas partes. Sin embargo, podríamos empezar por los sectores donde es viable.'},
    {w:'Ramón', v:'rounded', t:'De acuerdo, pero siempre que no sea a costa de los sueldos ni de las pequeñas empresas.'}],
  gaps:[
    {s:'Las pruebas muestran menos ___ y, en muchos casos, la misma productividad.', a:['estrés']},
    {s:'Si la gente ___ más tiempo libre, consumiría más.', a:['tuviera','tuviese']},
    {s:'Por mucho que se ___ de productividad…', a:['hable']},
    {s:'Alguien tiene que abrir la ___ el viernes.', a:['tienda']},
    {s:'Siempre que no sea a ___ de los sueldos.', a:['costa']}],
  questions:[
    {t:'open', q:'Resume los dos argumentos de Inés a favor.', ideas:[
      {l:'Moins de stress / même productivité', k:['estres','productividad']},
      {l:'Plus de consommation de loisirs', k:['consum','ocio','cultura','tiempo libre']}], need:2, model:'Menos estrés con la misma productividad y, con más tiempo libre, más consumo en ocio y cultura.'},
    {t:'mcq', q:'¿Cuál es la principal objeción de Ramón?', o:['No es aplicable a pequeñas empresas ni a servicios que deben abrir todos los días','La productividad bajaría siempre','Los trabajadores no lo quieren','Es demasiado caro para el Estado'], a:0, why:'Il cite la PME de cinq salariés, l’hôpital et la boutique du vendredi.'},
    {t:'mcq', q:'¿En qué terminan coincidiendo?', o:['En empezar por los sectores donde sea viable, sin bajar sueldos','En rechazar totalmente la idea','En aplicarla en todos los sectores ya','En no hablar más del tema'], a:0, why:'Inés propose de commencer là où c’est viable ; Ramón accepte sous conditions.'}
  ]},
{ id:'es-l8', level:'B1', genre:'Estación', title:'En la estación de tren', theme:'Annonce en gare puis échange au guichet.', tn:['cortesia','cuando'],
  vocab:[['el andén','le quai'],['la taquilla','le guichet'],['ida y vuelta','aller-retour'],['con destino a','à destination de']],
  lines:[
    {w:'Megafonía', v:'glassy', t:'Atención, por favor. El tren con destino a Granada, con salida prevista a las diez y diez, efectuará su salida por la vía cuatro con un retraso aproximado de veinte minutos.'},
    {w:'Viajero', v:'rounded', t:'Buenos días. Quisiera un billete para Granada, por favor. ¿Me podría decir si el de las diez y diez va lleno?'},
    {w:'Taquillera', v:'airy', t:'Queda alguna plaza, sí. ¿Solo ida o ida y vuelta?'},
    {w:'Viajero', v:'rounded', t:'Ida y vuelta. Vuelvo el domingo por la tarde, cuando termine el congreso.'},
    {w:'Taquillera', v:'airy', t:'Son sesenta y cuatro euros. Tiene asiento de ventanilla en el coche seis.'}],
  gaps:[
    {s:'Efectuará su salida por la vía ___.', a:['cuatro']},
    {s:'Con un retraso aproximado de ___ minutos.', a:['veinte']},
    {s:'¿Me ___ decir si el de las diez y diez va lleno?', a:['podría']},
    {s:'Vuelvo el domingo por la tarde, cuando ___ el congreso.', a:['termine']},
    {s:'Tiene asiento de ventanilla en el coche ___.', a:['seis']}],
  questions:[
    {t:'mcq', q:'¿A qué hora saldrá el tren, aproximadamente?', o:['A las 10:30','A las 10:10','A las 10:20','A las 11:00'], a:0, why:'Départ prévu 10h10 + environ 20 minutes de retard.'},
    {t:'open', q:'¿Por qué vuelve el viajero el domingo?', ideas:[{l:'Le congrès se termine', k:['congreso','termine','acabe']}], need:1, model:'Porque el congreso termina el domingo.'},
    {t:'mcq', q:'¿Cuánto cuesta el billete?', o:['64 €','46 €','74 €','60 €'], a:0, why:'« Son sesenta y cuatro euros. »'}
  ]},
{ id:'es-l9', level:'C1', genre:'Conferencia', title:'Dormir para recordar', theme:'Extrait d’une conférence sur le sommeil et la mémoire.', tn:['deahi','cuanto','loadj','sicond'],
  vocab:[['consolidar','consolider'],['el cerebro','le cerveau'],['trasnochar','veiller tard'],['repasar','réviser']],
  lines:[
    {w:'Conferenciante', v:'rounded', t:'Durante mucho tiempo se pensó que dormir era simplemente descansar. Hoy sabemos que, mientras dormimos, el cerebro trabaja intensamente: ordena y consolida lo que hemos aprendido durante el día.'},
    {w:'Conferenciante', v:'rounded', t:'En varios experimentos, los participantes que dormían después de aprender una lista de palabras la recordaban mejor que quienes permanecían despiertos. De ahí que muchos investigadores desaconsejen trasnochar antes de un examen.'},
    {w:'Conferenciante', v:'rounded', t:'Lo interesante es que no hace falta dormir ocho horas seguidas para notar el efecto: incluso una siesta corta puede ayudar. Pero cuanto menos dormimos de forma habitual, peor funciona nuestra memoria.'},
    {w:'Conferenciante', v:'rounded', t:'Así que, si tuviera que darles un solo consejo, sería este: repasen por la tarde y duerman bien por la noche.'}],
  gaps:[
    {s:'El cerebro ordena y ___ lo que hemos aprendido.', a:['consolida']},
    {s:'De ahí que muchos investigadores ___ trasnochar.', a:['desaconsejen']},
    {s:'Lo ___ es que no hace falta dormir ocho horas seguidas.', a:['interesante']},
    {s:'Cuanto menos dormimos, ___ funciona nuestra memoria.', a:['peor']},
    {s:'Si ___ que darles un solo consejo…', a:['tuviera','tuviese']}],
  questions:[
    {t:'mcq', q:'¿Qué hace el cerebro mientras dormimos?', o:['Ordena y consolida lo aprendido','Borra todos los recuerdos','Descansa completamente','Aprende palabras nuevas'], a:0, why:'« ordena y consolida lo que hemos aprendido durante el día ».'},
    {t:'open', q:'Describe el experimento mencionado y su resultado.', ideas:[
      {l:'Apprendre une liste de mots', k:['lista','palabras','aprend']},
      {l:'Ceux qui dormaient se souvenaient mieux', k:['dormian','recordaban mejor','mejor','despiertos']}], need:2, model:'Los participantes aprendían una lista de palabras; los que dormían después la recordaban mejor que los que se quedaban despiertos.'},
    {t:'open', q:'¿Cuál es el consejo final?', ideas:[
      {l:'Réviser le soir / l’après-midi', k:['repas','tarde']},
      {l:'Bien dormir la nuit', k:['dorm','noche']}], need:2, model:'Repasar por la tarde y dormir bien por la noche.'}
  ]},
{ id:'es-l10', level:'B2', genre:'Radio', title:'Consultorio: mi compañero de piso', theme:'Une auditrice appelle une émission de conseils.', tn:['consejo','sentim','esnec'],
  vocab:[['el compañero de piso','le colocataire'],['las tareas de la casa','les tâches ménagères'],['estar harto/a','en avoir marre'],['un cuadrante','un planning']],
  lines:[
    {w:'Locutor', v:'rounded', t:'Buenas noches, tenemos una llamada. Adelante, Marina.'},
    {w:'Marina', v:'airy', t:'Hola. Comparto piso con un chico muy simpático, pero nunca limpia. Me molesta que deje los platos sucios días y días, y ya estoy harta.'},
    {w:'Locutor', v:'rounded', t:'¿Has hablado con él?'},
    {w:'Marina', v:'airy', t:'Alguna vez, pero siempre me dice que sí y luego no cambia nada.'},
    {w:'Locutor', v:'rounded', t:'Mira, yo que tú, haría un cuadrante con las tareas de cada semana y lo pondría en la nevera. Es importante que las normas estén claras y por escrito. Y te aconsejo que se lo propongas en un momento tranquilo, no cuando estés enfadada.'}],
  gaps:[
    {s:'Me molesta que ___ los platos sucios días y días.', a:['deje']},
    {s:'Ya estoy ___.', a:['harta']},
    {s:'Yo que tú, ___ un cuadrante.', a:['haría']},
    {s:'Es importante que las normas ___ claras.', a:['estén']},
    {s:'Te aconsejo que se lo ___ en un momento tranquilo.', a:['propongas']}],
  questions:[
    {t:'open', q:'¿Cuál es el problema de Marina?', ideas:[{l:'Son colocataire ne nettoie jamais', k:['limpia','platos','sucio','tareas']}], need:1, model:'Su compañero de piso nunca limpia y deja los platos sucios durante días.'},
    {t:'mcq', q:'¿Por qué no ha funcionado hablar con él?', o:['Dice que sí pero no cambia nada','Se niega a hablar','Se enfada siempre','Nunca está en casa'], a:0, why:'« siempre me dice que sí y luego no cambia nada ».'},
    {t:'open', q:'Resume los consejos del locutor.', ideas:[
      {l:'Faire un planning des tâches', k:['cuadrante','tareas','nevera','escrito']},
      {l:'En parler à un moment calme', k:['tranquilo','no (este|estes) enfadada','calma','momento']}], need:2, model:'Hacer un cuadrante de tareas por escrito y ponerlo en la nevera, y proponérselo en un momento tranquilo, no cuando esté enfadada.'}
  ]}
],

/* ==================== WRITING ==================== */
writing: [
{ id:'es-w1', level:'C1', genre:'Disertación', title:'¿Debería limitarse el turismo?', theme:'Faut-il limiter le nombre de touristes dans les villes espagnoles ?', tn:['sicond','pormucho','cuanto','deahi','conect'],
  free:{prompt:'¿Debería limitarse el número de turistas en las ciudades españolas? Redacta una disertación.', min:200, max:280,
    steps:[
      {t:'Introducción', h:'Accroche (un chiffre, une image des manifestations), problématique, annonce du plan.', ph:'Cada verano, miles de vecinos…'},
      {t:'Primera parte: los beneficios del turismo', h:'Emploi, économie, échanges culturels, entretien du patrimoine.', ph:'En primer lugar, hay que reconocer que…'},
      {t:'Segunda parte: los límites del modelo', h:'Loyers, commerces de proximité, saturation, environnement. Utilise « cuantos más…, más… ».', ph:'Sin embargo, cuantos más turistas…'},
      {t:'Conclusión', h:'Ta position nuancée et une proposition concrète (« si se repartieran… »). Ouverture.', ph:'En definitiva,…'}],
    bank:[['En primer lugar / En segundo lugar','Premièrement / Deuxièmement'],['Hay que reconocer que…','Il faut reconnaître que…'],['Por mucho que + subj.','On a beau…'],['Cabe preguntarse si…','On peut se demander si…'],['De ahí que + subj.','D’où le fait que…'],['En definitiva,…','En définitive,…'],['A mi juicio,…','À mon sens,…']],
    extra:[{l:'Conclusión', r:'\\b(en conclusion|en definitiva|para concluir|en resumen|a modo de conclusion)\\b'}]}},
{ id:'es-w2', level:'C1', genre:'Disertación', title:'Redes sociales y adolescencia', theme:'Faut-il interdire les réseaux sociaux aux moins de 16 ans ?', tn:['sentim','paraque','sicond','conect'],
  free:{prompt:'«Habría que prohibir las redes sociales a los menores de dieciséis años.» ¿Estás de acuerdo?', min:200, max:280,
    steps:[
      {t:'Introducción', h:'Accroche, contexte (âge du premier portable), problématique, plan.', ph:'Hoy en día, muchos niños reciben su primer móvil…'},
      {t:'Primera parte: argumentos a favor de la prohibición', h:'Santé mentale, comparaison, sommeil, harcèlement.', ph:'Por un lado, a muchos padres les preocupa que…'},
      {t:'Segunda parte: los límites de una prohibición', h:'Difficile à appliquer, aspects positifs (amitiés, communautés), éducation plutôt que interdiction.', ph:'Por otro lado, prohibir no…'},
      {t:'Conclusión', h:'Réponse claire et solution alternative (« para que… »).', ph:'En conclusión,…'}],
    bank:[['Por un lado… por otro lado…','D’un côté… de l’autre…'],['Me preocupa que + subj.','Ça m’inquiète que…'],['Cabe destacar que…','Il convient de souligner que…'],['No obstante,…','Néanmoins,…'],['Para que + subj.','Pour que…'],['Sería más eficaz + infinitif','Il serait plus efficace de…']],
    extra:[{l:'Conclusión', r:'\\b(en conclusion|en definitiva|para concluir|en resumen)\\b'}]}},
{ id:'es-w3', level:'B2', genre:'Disertación', title:'¿Móviles en clase?', theme:'Essai à partir du texte de Reading : faut-il interdire les portables à l’école ?', tn:['aunque','esnec','paraque','conect'],
  free:{prompt:'¿Hay que prohibir los móviles en los centros educativos? Da tu opinión de forma argumentada.', min:180, max:250,
    steps:[
      {t:'Introducción', h:'Situation et ta position annoncée.', ph:'Varias comunidades autónomas han prohibido…'},
      {t:'Argumentos a favor', h:'Distraction, récréation, concentration.', ph:'En primer lugar,…'},
      {t:'Argumentos en contra', h:'Outil pédagogique, urgences, éducation au bon usage.', ph:'Sin embargo,…'},
      {t:'Conclusión', h:'Ta solution (règles claires + éducation).', ph:'Para concluir, es necesario que…'}],
    bank:[['Es necesario que + subj.','Il faut que…'],['Aunque + subj.','Même si…'],['Además,…','De plus,…'],['En cambio,…','En revanche,…'],['Desde mi punto de vista,…','De mon point de vue,…']],
    extra:[{l:'Conclusión', r:'\\b(en conclusion|en definitiva|para concluir|en resumen)\\b'}]}},
{ id:'es-w4', level:'B2', genre:'Carta formal', title:'Carta al ayuntamiento', theme:'Proposer deux mesures pour le logement des jeunes.', tn:['llevar','esnec','ojala','aunque'],
  free:{prompt:'Escribe una carta al ayuntamiento de tu ciudad para proponer dos medidas que faciliten el acceso de los jóvenes a la vivienda.', min:130, max:180,
    steps:[
      {t:'Encabezamiento y saludo', h:'Destinataire, objet, « Estimados señores: ».', ph:'Estimados señores:'},
      {t:'Presentación y problema', h:'Qui tu es, depuis quand tu cherches (llevar + gérondif), la situation.', ph:'Me dirijo a ustedes para…'},
      {t:'Dos propuestas', h:'Deux mesures concrètes, chacune justifiée (« es necesario que… »).', ph:'En primer lugar, propongo que…'},
      {t:'Despedida', h:'Un souhait (ojalá…) et une formule de politesse.', ph:'Atentamente,'}],
    bank:[['Me dirijo a ustedes para…','Je m’adresse à vous pour…'],['Llevo… meses buscando…','Je cherche… depuis… mois'],['Propongo que + subj.','Je propose que…'],['Les agradecería que + subj. imparfait','Je vous serais reconnaissant(e) de…'],['Atentamente,','Veuillez agréer…']],
    extra:[{l:'Fórmulas de carta', r:'\\b(estimad[oa]s?|atentamente|un saludo|cordialmente|me dirijo)\\b'}]}},
{ id:'es-w5', level:'B2', genre:'Relato', title:'La carta que nunca envié (continuación)', theme:'Écris la suite de la nouvelle de Reading : la narratrice va-t-elle voir Daniel ?', tn:['relato','comosi','cambio','sicond'],
  free:{prompt:'Continúa el relato «La carta que nunca envié»: ¿qué hace la narradora después de descubrir dónde trabaja Daniel?', min:150, max:220,
    steps:[
      {t:'La decisión', h:'Ce qu’elle ressent cette nuit-là (imparfait pour l’état, passé simple pour les actions).', ph:'Esa noche no pude dormir…'},
      {t:'El encuentro (o no)', h:'Raconte avec des marqueurs : de repente, en cuanto, al final. Ajoute un dialogue.', ph:'A la mañana siguiente,…'},
      {t:'El final', h:'Une fin surprenante ou ouverte (« como si… »).', ph:'Al final,…'}],
    bank:[['De repente,…','Soudain,…'],['En cuanto + passé simple','Dès que…'],['Me quedé sin palabras.','Je suis restée sans voix.'],['Como si + subj. imparfait','Comme si…'],['Se me puso la piel de gallina.','J’ai eu la chair de poule.'],['Al cabo de un rato,…','Au bout d’un moment,…']],
    extra:[{l:'Diálogo', r:'[«»—"]'}]}},
{ id:'es-w6', level:'B2', genre:'Reseña', title:'Una película que me marcó', theme:'Critique d’un film ou d’une série en espagnol pour un blog.', tn:['loadj','aunque','sentim','conect'],
  free:{prompt:'Escribe una reseña para un blog sobre una película o una serie que te haya marcado.', min:150, max:220,
    steps:[
      {t:'Título y presentación', h:'Titre accrocheur, genre, réalisateur, année.', ph:'«…»: una película que…'},
      {t:'Argumento', h:'Résumé sans tout dévoiler (présent de narration).', ph:'La historia cuenta…'},
      {t:'Valoración', h:'Ce qui t’a marqué (lo mejor, lo más emocionante…) et un point faible (aunque…).', ph:'Lo que más me impresionó fue…'},
      {t:'Recomendación', h:'À qui la recommandes-tu ?', ph:'Se la recomiendo a…'}],
    bank:[['Lo mejor / lo peor de la película es…','Le meilleur / le pire du film, c’est…'],['Me encantó que + subj.','J’ai adoré que…'],['Aunque el ritmo es lento,…','Même si le rythme est lent,…'],['Merece la pena verla.','Ça vaut la peine de le voir.'],['Te deja sin aliento.','Ça te coupe le souffle.']],
    extra:[{l:'Recomendación', r:'\\b(recomiendo|merece la pena|no te la pierdas|imprescindible|vale la pena)\\b'}]}},
{ id:'es-w7', level:'B2', genre:'Tema', title:'Frases útiles: opinar y debatir', theme:'Phrases utiles pour donner son avis, nuancer et débattre.', tn:['conect','aunque','loadj','sentim'],
  drills:[
    {fr:'À mon avis, ce problème est plus complexe qu’il n’y paraît.', a:['{En mi opinión|A mi juicio|Desde mi punto de vista|Para mí}[,] este problema es más complejo de lo que parece']},
    {fr:'Ce qui me frappe, c’est que personne n’en parle.', a:['Lo que me {llama la atención|sorprende|impresiona} es que nadie {habla de ello|habla de eso|lo menciona}']},
    {fr:'Je comprends ton point de vue, mais je ne suis pas tout à fait d’accord.', a:['{Entiendo|Comprendo} tu punto de vista[,] pero no estoy {del todo|totalmente|completamente} de acuerdo']},
    {fr:'Même si c’est cher, ça en vaut la peine.', a:['Aunque sea caro[,] {merece|vale} la pena','Aunque es caro[,] {merece|vale} la pena']},
    {fr:'Le plus important, c’est de respecter les autres.', a:['Lo más importante es respetar a los demás','Lo más importante es respetar a {los otros|la gente}']},
    {fr:'Ça m’inquiète que les jeunes lisent de moins en moins.', a:['Me preocupa que los jóvenes lean cada vez menos']},
    {fr:'Cependant, il faut reconnaître que la situation s’améliore.', a:['{Sin embargo|No obstante}[,] hay que reconocer que la situación {está mejorando|mejora|va mejorando}']},
    {fr:'Par conséquent, il serait plus juste de partager les frais.', a:['{Por lo tanto|Por consiguiente|Por eso}[,] sería más justo {compartir|repartir} los gastos']}
  ]},
{ id:'es-w8', level:'B2', genre:'Tema', title:'Duración, deseos y obligación', theme:'Phrases utiles avec llevar + gérondif, ojalá, es necesario que, aunque.', tn:['llevar','ojala','esnec','aunque'],
  drills:[
    {i:'Réécris avec « llevar + gérondif ».', src:'Busco piso desde hace dos años.', a:['Llevo dos años buscando piso']},
    {i:'Réécris avec « Es necesario que » (sujet : el gobierno).', src:'Hay que construir más viviendas públicas.', a:['Es necesario que el gobierno construya más viviendas públicas']},
    {i:'Réécris avec « Ojalá » (souhait peu probable).', src:'Me gustaría tener un piso con terraza, pero es imposible.', a:['Ojalá {tuviera|tuviese} un piso con terraza']},
    {fr:'J’apprends l’espagnol depuis trois ans.', a:['Llevo tres años {aprendiendo|estudiando} español','{Aprendo|Estudio} español desde hace tres años','Hace tres años que {aprendo|estudio} español']},
    {fr:'Pourvu que le loyer n’augmente pas !', a:['Ojalá no suba el alquiler','Ojalá el alquiler no suba']},
    {fr:'Même s’ils gagnent plus, ils ne pourront pas acheter.', a:['Aunque ganen más[,] no {podrán|van a poder} comprar']},
    {fr:'Il est urgent que nous trouvions une solution.', a:['Es urgente que {encontremos|busquemos} una solución']},
    {fr:'Si seulement j’avais plus de temps libre !', a:['Ojalá {tuviera|tuviese} más tiempo libre']}
  ]},
{ id:'es-w9', level:'B2', genre:'Tema', title:'El subjuntivo en acción', theme:'Cuando, para que, como si, si + subjonctif imparfait : les déclencheurs du subjonctif.', tn:['cuando','paraque','comosi','sicond','pormucho'],
  drills:[
    {fr:'Quand je finirai mes études, je partirai vivre au Mexique.', a:['Cuando {termine|acabe} {mis estudios|la carrera}[,] me iré a vivir a México']},
    {fr:'Je te le dis pour que tu le saches.', a:['Te lo digo para que lo sepas']},
    {fr:'Il parle comme s’il était le chef.', a:['Habla como si fuera el jefe','Habla como si fuese el jefe']},
    {fr:'Si j’avais de l’argent, je voyagerais davantage.', a:['Si {tuviera|tuviese} dinero[,] viajaría más']},
    {fr:'On a beau protester, rien ne change.', a:['Por mucho que {protestemos|se proteste|protesten}[,] nada cambia','Por mucho que {protestemos|se proteste|protesten}[,] no cambia nada']},
    {i:'Réécris avec « Cuantos más…, más… ».', src:'Si llegan más cruceros, hay más contaminación.', a:['Cuantos más cruceros {llegan|lleguen|hay|haya}[,] más contaminación hay']},
    {i:'Réécris avec « de ahí que ».', src:'Los alquileres son muy caros; por eso los vecinos se van.', a:['Los alquileres son muy caros[,] de ahí que los vecinos se {vayan|marchen}']},
    {fr:'Appelle-moi dès que tu arrives.', a:['Llámame en cuanto llegues','Llámame cuando llegues']}
  ]},
{ id:'es-w10', level:'B1', genre:'Tema', title:'Situaciones cotidianas', theme:'Phrases utiles pour se débrouiller : logement, travail, réclamations.', tn:['cortesia','consejo','cambio','seguir'],
  drills:[
    {fr:'Pourriez-vous m’aider à remplir ce formulaire ?', a:['¿{Podría|Me podría} ayudar{me|} a rellenar este formulario?','¿Me podría ayudar a {rellenar|completar} este formulario?','¿Podría ayudarme a {rellenar|completar} este formulario?']},
    {fr:'J’aimerais qu’on me change de chambre.', a:['Me gustaría que me {cambiaran|cambiasen} de habitación']},
    {fr:'Le loyer comprend-il les charges ?', a:['¿{El alquiler incluye|Incluye el alquiler} los gastos?','¿Los gastos están incluidos en el alquiler?']},
    {fr:'À ta place, je lui en parlerais.', a:['Yo que tú[,] {se lo diría|hablaría con {él|ella}|se lo comentaría}']},
    {fr:'Je te conseille de réserver à l’avance.', a:['Te {aconsejo|recomiendo} que reserves con antelación','Te {aconsejo|recomiendo} reservar con antelación','Te {aconsejo|recomiendo} que reserves antes']},
    {fr:'Il est devenu très nerveux pendant l’entretien.', a:['Se puso muy nervioso {durante|en} la entrevista']},
    {fr:'Elle vit toujours chez ses parents.', a:['Sigue viviendo {con sus padres|en casa de sus padres}']},
    {fr:'J’ai arrêté de fumer il y a un an.', a:['Dejé de fumar hace un año','He dejado de fumar hace un año','Hace un año que dejé de fumar']}
  ]},
{ id:'es-w11', level:'C2', genre:'Disertación', title:'¿Debe el Estado decidir por nosotros?', theme:'Dissertation C2 : liberté individuelle et paternalisme de l’État.', tn:['sicond','pormucho','deahi','conect'],
  free:{prompt:'«El Estado no debería decidir lo que es bueno para nosotros.» Discute esta afirmación.', min:250, max:350,
    steps:[
      {t:'Introducción', h:'Accroche avec un exemple concret (taxe sur le tabac ou le sucre, ceinture obligatoire), définis le paternalisme, problématique, annonce du plan.', ph:'Cada vez que se sube el impuesto sobre el tabaco…'},
      {t:'Primera parte: en defensa de la libertad individual', h:'Chacun est le mieux placé pour juger de son bien ; risque d’un État moralisateur ; respect de l’autonomie.', ph:'Si bien es cierto que…, no lo es menos que…'},
      {t:'Segunda parte: los límites de esa libertad', h:'Coûts collectifs (santé publique), information imparfaite, protection des plus vulnérables, « nudges ».', ph:'Sin embargo, por mucho que…'},
      {t:'Conclusión', h:'Réponse nuancée : où placer la limite ? Ouvre sur une question actuelle (données, écrans, alimentation).', ph:'A fin de cuentas,…'}],
    bank:[['Cabe preguntarse si…','On peut se demander si…'],['Si bien es cierto que…, no lo es menos que…','S’il est vrai que…, il n’en est pas moins vrai que…'],['Lejos de + infinitif','Loin de…'],['Dicho de otro modo,…','Autrement dit,…'],['No es de extrañar que + subj.','Il n’est pas étonnant que…'],['En aras de…','Au nom de…'],['A fin de cuentas,…','Au bout du compte,…']],
    extra:[{l:'Concesión', r:'\\b(si bien|bien es cierto|es cierto que|hay que reconocer|cabe admitir)\\b'},{l:'Conclusión', r:'\\b(en conclusion|en definitiva|a fin de cuentas|para concluir|en resumidas cuentas)\\b'}]}}
],

/* ==================== SPEAKING ==================== */
speaking: [
{ id:'es-s1', level:'B2', genre:'Opinión', title:'¿Solo, en piso compartido o con la familia?', theme:'Prendre position et justifier.', tn:['llevar','aunque','ojala','esnec'],
  shadow:['Llevo tres años buscando un piso que pueda pagar.','Aunque tenga trabajo, no puedo independizarme.','Ojalá no tuviera que elegir entre mi independencia y mi futuro.'],
  prompt:{q:'¿Prefieres vivir solo, compartir piso o quedarte con tu familia? Explica tus razones durante un minuto.', hint:'Pistes : le prix, la liberté, la cohabitation, ton projet d’avenir.'}},
{ id:'es-s2', level:'C1', genre:'Juego de rol', title:'Si yo fuera alcalde…', theme:'Se mettre dans la peau d’un maire face au tourisme de masse.', tn:['sicond','pormucho','cuanto','deahi'],
  shadow:['Si se repartieran mejor los visitantes, el problema sería menos grave.','Por mucho que insistan, el mensaje ha dado la vuelta al mundo.','Cuantos más turistas llegan, más suben los precios.'],
  prompt:{q:'Imagina que eres alcalde o alcaldesa de una ciudad muy turística. ¿Qué medidas tomarías? Habla durante un minuto.', hint:'Utilise au moins une hypothèse : « Si yo fuera alcalde… ».'}},
{ id:'es-s3', level:'B1', genre:'Descripción', title:'Mi barrio de infancia', theme:'Décrire un lieu et ses changements.', tn:['soler','seguir','loadj'],
  shadow:['De pequeño solía jugar en la plaza con mis vecinos.','Antes había una panadería en la esquina.','Lo que más echo de menos es el silencio.'],
  prompt:{q:'Describe el barrio o el pueblo donde creciste y cómo ha cambiado.', hint:'Imparfait pour le passé (« antes había… », « solía… »), présent pour aujourd’hui.'}},
{ id:'es-s4', level:'B1', genre:'Juego de rol', title:'Una reclamación en el restaurante', theme:'Réclamer poliment mais fermement.', tn:['cortesia','consejo','aunque'],
  shadow:['Disculpe, ¿podría traernos la carta otra vez?','Me gustaría que me cambiaran este plato, está frío.','Aunque el servicio ha sido lento, la comida estaba buena.'],
  prompt:{q:'Estás en un restaurante: el plato llega frío, la cuenta tiene un error y llevas cuarenta minutos esperando el postre. Habla con el camarero.', hint:'Rôle : client poli mais déterminé. Utilise le conditionnel de politesse.'}},
{ id:'es-s5', level:'C1', genre:'Debate', title:'La semana de cuatro días', theme:'Défendre une position dans un débat.', tn:['sicond','pormucho','conect','aunque'],
  shadow:['Si trabajáramos menos, seríamos más productivos.','Por mucho que se hable de productividad, alguien tiene que abrir la tienda.','Sin embargo, podríamos empezar por los sectores donde es viable.'],
  prompt:{q:'¿Debería adoptarse la semana laboral de cuatro días? Da tu opinión, responde a una objeción y concluye.', hint:'Écoute d’abord le débat de Listening. Structure : position → arguments → objection → conclusion.'}},
{ id:'es-s6', level:'B2', genre:'Entrevista', title:'Entrevista de trabajo', theme:'Raconter un défi surmonté.', tn:['relato','llevar','loadj','cambio'],
  shadow:['Lo más difícil fue organizar a todo el equipo.','Me puse muy nervioso, pero al final salió bien.','Llevo dos años trabajando como voluntario.'],
  prompt:{q:'Pregunta de entrevista: «Háblame de un reto que hayas superado y de lo que aprendiste».', hint:'Situation, ce que tu as fait, le résultat, la leçon.'}},
{ id:'es-s7', level:'B2', genre:'Exposición', title:'Una persona que admiro', theme:'Présenter une personne et son influence.', tn:['loadj','sentim','seguir'],
  shadow:['Lo que más admiro de ella es su valentía.','Me encanta que siempre diga lo que piensa.','Sigue luchando por sus ideas a pesar de todo.'],
  prompt:{q:'Presenta a una persona, famosa o no, que admiras, y explica por qué.', hint:'Qui ? Ce qu’elle a fait. Ce que tu admires (« lo que más admiro… »).'}},
{ id:'es-s8', level:'B2', genre:'Consejos', title:'Mi amigo quiere dejar la universidad', theme:'Donner des conseils nuancés.', tn:['consejo','sicond','esnec','cuando'],
  shadow:['Yo que tú, lo pensaría un poco más.','Te aconsejo que hables con tus padres antes de decidir.','Es importante que sepas lo que quieres hacer después.'],
  prompt:{q:'Un amigo quiere dejar la universidad para dedicarse a la música. ¿Qué le aconsejas?', hint:'« Te aconsejo que… », « yo que tú… », « cuando termines… ».'}},
{ id:'es-s9', level:'C1', genre:'Imaginación', title:'Un día invisible', theme:'Imaginer et argumenter sur un mode hypothétique.', tn:['sicond','comosi','ojala'],
  shadow:['Si fuera invisible durante un día, entraría en el Museo del Prado de noche.','Caminaría por la calle como si nadie existiera.','Ojalá pudiera hacerlo de verdad.'],
  prompt:{q:'Si pudieras ser invisible durante un día, ¿qué harías? ¿Y qué no harías nunca?', hint:'Enchaîne les conditionnels et au moins un « como si ».'}},
{ id:'es-s10', level:'B2', genre:'Anécdota', title:'Un viaje que salió mal', theme:'Raconter une anecdote avec rythme.', tn:['relato','cambio','comosi'],
  shadow:['Estábamos en el aeropuerto cuando, de repente, anunciaron que el vuelo estaba cancelado.','Me quedé sin palabras.','Al final, fue el mejor viaje de mi vida.'],
  prompt:{q:'Cuenta un viaje o una salida en la que todo salió mal. ¿Cómo terminó?', hint:'Imparfait pour le décor, passé simple pour les actions, une chute.'}}
],

/* ==================== VOCABULARY (cartes) ==================== */
vocabulary: [
{ id:'es-v1', level:'C2', genre:'Cartas', title:'Matices y juicio', theme:'Des mots soutenus pour nuancer, juger et argumenter avec finesse.', cards:[
  {w:'soslayar', pos:'verbe', fr:'éluder, contourner', def:'evitar tratar una dificultad', ex:'El informe soslaya el problema de fondo.', s:{fr:'Le gouvernement élude la question.', a:['El gobierno soslaya {la cuestión|el tema|el asunto}']}},
  {w:'paliar', pos:'verbe', fr:'pallier, atténuer', def:'mitigar los efectos de algo negativo', ex:'Se aprobaron medidas para paliar la crisis.', s:{fr:'Ces aides atténuent à peine la crise.', a:['Estas ayudas apenas palían la crisis']}},
  {w:'ningunear', pos:'verbe', fr:'mépriser, traiter comme quantité négligeable', def:'no tener en cuenta a alguien, despreciarlo', ex:'Se sintió ninguneada en la reunión.', s:{fr:'Il s’est senti méprisé par ses collègues.', a:['Se sintió ninguneado por sus {compañeros|colegas}']}},
  {w:'a regañadientes', pos:'expression', fr:'à contrecœur', def:'de mala gana, sin querer', ex:'Aceptó la propuesta a regañadientes.', s:{fr:'Elle a accepté à contrecœur.', a:['{Aceptó|Ha aceptado} a regañadientes']}},
  {w:'una perogrullada', pos:'nom', fr:'une lapalissade, une évidence', def:'una verdad tan evidente que resulta tonto decirla', ex:'Decir que el agua moja es una perogrullada.', s:{fr:'C’est une lapalissade.', a:['Es una perogrullada']}},
  {w:'desdeñar', pos:'verbe', fr:'dédaigner, mépriser', def:'despreciar algo por considerarlo poco valioso', ex:'No conviene desdeñar la experiencia de los mayores.', s:{fr:'Il ne faut pas dédaigner cette offre.', a:['No hay que desdeñar esta oferta','No {se debe|debemos|debes} desdeñar esta oferta']}},
  {w:'ineludible', pos:'adjectif', fr:'inévitable, incontournable', def:'que no se puede evitar', ex:'Es una reforma ineludible.', s:{fr:'C’est une étape incontournable.', a:['Es {un paso|una etapa} ineludible']}},
  {w:'a todas luces', pos:'expression', fr:'de toute évidence', def:'claramente, sin ninguna duda', ex:'La medida es, a todas luces, insuficiente.', s:{fr:'C’est de toute évidence une erreur.', a:['Es a todas luces un error','A todas luces[,] es un error']}},
  {w:'sopesar', pos:'verbe', fr:'peser, évaluer (le pour et le contre)', def:'examinar con atención las ventajas y los inconvenientes', ex:'Hay que sopesar bien cada opción.', s:{fr:'Nous devons peser le pour et le contre.', a:['{Debemos|Tenemos que|Hay que} sopesar {los pros y los contras|las ventajas y los inconvenientes}']}},
  {w:'dar pie a', pos:'expression', fr:'donner lieu à, prêter à', def:'ofrecer ocasión o motivo para algo', ex:'Sus palabras dieron pie a malentendidos.', s:{fr:'Ses propos ont donné lieu à une polémique.', a:['Sus {palabras|declaraciones|comentarios} {dieron|han dado} pie a una polémica']}}
]},
{ id:'es-v2', level:'C2', genre:'Cartas', title:'Conectores para argumentar', theme:'Les connecteurs et formules qui font une dissertation de haut niveau.', cards:[
  {w:'no obstante', pos:'connecteur', fr:'néanmoins, toutefois', def:'sin embargo', ex:'Es caro; no obstante, merece la pena.', s:{fr:'Néanmoins, le projet reste viable.', a:['No obstante[,] el proyecto sigue siendo viable']}},
  {w:'cabe destacar', pos:'expression', fr:'il convient de souligner', def:'es oportuno subrayar', ex:'Cabe destacar el papel de los voluntarios.', s:{fr:'Il convient de souligner que la situation s’améliore.', a:['Cabe destacar que la situación {mejora|está mejorando|va mejorando}']}},
  {w:'en aras de', pos:'locution', fr:'au nom de, dans l’intérêt de', def:'con el fin de, en favor de', ex:'Renunció a ciertos privilegios en aras de la paz.', s:{fr:'Au nom de la transparence, il a tout publié.', a:['En aras de la transparencia[,] {lo publicó todo|publicó todo|lo ha publicado todo}']}},
  {w:'dicho sea de paso', pos:'expression', fr:'soit dit en passant', def:'se dice para añadir un comentario secundario', ex:'Dicho sea de paso, nadie lo sabía.', s:{fr:'Soit dit en passant, il avait raison.', a:['Dicho sea de paso[,] tenía razón']}},
  {w:'a raíz de', pos:'locution', fr:'à la suite de', def:'como consecuencia de', ex:'A raíz del accidente, cambiaron las normas.', s:{fr:'À la suite de ce scandale, le ministre a démissionné.', a:['A raíz {de este|de ese|del} escándalo[,] el ministro {dimitió|ha dimitido|renunció}']}},
  {w:'desmentir', pos:'verbe', fr:'démentir', def:'negar la verdad de algo que se ha dicho', ex:'La empresa desmintió los rumores.', s:{fr:'Le ministère a démenti l’information.', a:['El ministerio {desmintió|ha desmentido} la {información|noticia}']}},
  {w:'poner de manifiesto', pos:'expression', fr:'mettre en évidence', def:'mostrar algo con claridad', ex:'La crisis puso de manifiesto nuestras debilidades.', s:{fr:'Cette étude met en évidence les inégalités.', a:['Este estudio pone de manifiesto las desigualdades']}},
  {w:'con creces', pos:'expression', fr:'largement, amplement', def:'más de lo necesario o esperado', ex:'Cumplió con creces su objetivo.', s:{fr:'Il a largement dépassé les objectifs.', a:['{Superó|Ha superado} con creces los objetivos']}},
  {w:'huelga decir', pos:'expression', fr:'inutile de dire', def:'no hace falta decir', ex:'Huelga decir que la situación es grave.', s:{fr:'Inutile de dire que nous sommes déçus.', a:['Huelga decir que estamos decepcionados']}},
  {w:'en definitiva', pos:'connecteur', fr:'en définitive, en somme', def:'en conclusión', ex:'En definitiva, todo depende de la voluntad política.', s:{fr:'En définitive, tout dépend de nous.', a:['En definitiva[,] todo depende de nosotros']}}
]},
{ id:'es-v3', level:'C1', genre:'Cartas', title:'Trabajo y economía', theme:'Le vocabulaire du travail et de l’entreprise en Espagne.', cards:[
  {w:'el despido', pos:'nom', fr:'le licenciement', def:'acción de echar a alguien de su trabajo', ex:'Hubo varios despidos tras la fusión.', s:{fr:'L’entreprise a annoncé des licenciements.', a:['La empresa {ha anunciado|anunció} despidos']}},
  {w:'el paro', pos:'nom', fr:'le chômage', def:'situación de quien no tiene trabajo', ex:'Lleva un año en el paro.', s:{fr:'Le chômage des jeunes reste élevé.', a:['El paro juvenil sigue siendo {alto|elevado}']}},
  {w:'la plantilla', pos:'nom', fr:'l’effectif, le personnel', def:'conjunto de trabajadores de una empresa', ex:'La plantilla ha crecido un veinte por ciento.', s:{fr:'L’entreprise a réduit son personnel.', a:['La empresa {ha reducido|redujo} {su|la} plantilla']}},
  {w:'la precariedad', pos:'nom', fr:'la précarité', def:'falta de estabilidad en el empleo', ex:'La precariedad retrasa la emancipación.', s:{fr:'La précarité touche surtout les jeunes.', a:['La precariedad afecta {sobre todo|especialmente|principalmente} a los jóvenes']}},
  {w:'teletrabajar', pos:'verbe', fr:'télétravailler', def:'trabajar a distancia desde casa', ex:'Teletrabaja tres días a la semana.', s:{fr:'Je télétravaille deux jours par semaine.', a:['{Teletrabajo|Hago teletrabajo} dos días {a la|por} semana']}},
  {w:'ascender', pos:'verbe', fr:'obtenir une promotion, promouvoir', def:'pasar a un puesto superior', ex:'La ascendieron a directora.', s:{fr:'Elle a été promue l’an dernier.', a:['{La ascendieron|Ascendió|Fue ascendida} el año pasado']}},
  {w:'el becario', pos:'nom', fr:'le stagiaire', def:'estudiante en prácticas en una empresa', ex:'El becario cobra muy poco.', s:{fr:'Le stagiaire fait tout le travail.', a:['El becario hace todo el trabajo']}},
  {w:'la huelga', pos:'nom', fr:'la grève', def:'interrupción colectiva del trabajo para reivindicar algo', ex:'Convocaron una huelga general.', s:{fr:'Les médecins sont en grève.', a:['Los médicos están en huelga']}},
  {w:'echar horas', pos:'expression', fr:'faire beaucoup d’heures', def:'trabajar muchas horas', ex:'En esa empresa se echan muchas horas.', s:{fr:'Il fait beaucoup d’heures supplémentaires.', a:['{Echa|Hace} muchas horas {extra|extras}']}},
  {w:'estar quemado', pos:'expression', fr:'être épuisé, à bout (burn-out)', def:'estar agotado y desmotivado por el trabajo', ex:'Después de diez años, está quemado.', s:{fr:'Après dix ans, elle est complètement épuisée.', a:['Después de diez años[,] está {completamente|totalmente} quemada']}}
]},
{ id:'es-v4', level:'C2', genre:'Cartas', title:'Modismos de nativo', theme:'Les expressions idiomatiques qui font sonner ton espagnol naturel.', cards:[
  {w:'no tener pelos en la lengua', pos:'expression', fr:'ne pas mâcher ses mots', def:'decir lo que se piensa sin rodeos', ex:'Mi jefa no tiene pelos en la lengua.', s:{fr:'Ma grand-mère ne mâche pas ses mots.', a:['Mi abuela no tiene pelos en la lengua']}},
  {w:'estar en las nubes', pos:'expression', fr:'être dans la lune', def:'estar distraído', ex:'Perdona, estaba en las nubes.', s:{fr:'Tu es dans la lune aujourd’hui.', a:['Hoy estás en las nubes','Estás en las nubes hoy']}},
  {w:'tirar la toalla', pos:'expression', fr:'jeter l’éponge', def:'rendirse, abandonar', ex:'Estuvo a punto de tirar la toalla.', s:{fr:'Ne jette pas l’éponge maintenant !', a:['¡No tires la toalla ahora!']}},
  {w:'meter la pata', pos:'expression', fr:'faire une gaffe', def:'equivocarse de forma inoportuna', ex:'Metí la pata al mencionar a su ex.', s:{fr:'J’ai fait une gaffe pendant le dîner.', a:['{Metí|He metido} la pata {durante|en} la cena']}},
  {w:'costar un ojo de la cara', pos:'expression', fr:'coûter les yeux de la tête', def:'ser muy caro', ex:'Las entradas cuestan un ojo de la cara.', s:{fr:'Cet appartement coûte les yeux de la tête.', a:['Este {piso|apartamento} cuesta un ojo de la cara']}},
  {w:'dar en el clavo', pos:'expression', fr:'mettre dans le mille', def:'acertar plenamente', ex:'Con ese regalo diste en el clavo.', s:{fr:'Tu as mis dans le mille.', a:['{Has dado|Diste} en el clavo']}},
  {w:'hacer la vista gorda', pos:'expression', fr:'fermer les yeux (sur quelque chose)', def:'fingir no ver algo', ex:'El árbitro hizo la vista gorda.', s:{fr:'Le professeur a fermé les yeux sur l’erreur.', a:['El profesor {hizo|ha hecho} la vista gorda {con|ante} el error']}},
  {w:'ser pan comido', pos:'expression', fr:'être du gâteau', def:'ser muy fácil', ex:'Para ella, el examen fue pan comido.', s:{fr:'Cet examen, c’était du gâteau.', a:['{Este|El} examen {fue|era|ha sido} pan comido']}},
  {w:'echar una mano', pos:'expression', fr:'donner un coup de main', def:'ayudar', ex:'¿Me echas una mano con la mudanza?', s:{fr:'Tu peux me donner un coup de main ?', a:['¿Me {echas|puedes echar} una mano?','¿Puedes echarme una mano?']}},
  {w:'estar hasta las narices', pos:'expression', fr:'en avoir ras-le-bol', def:'estar harto de algo', ex:'Estoy hasta las narices de tanto ruido.', s:{fr:'J’en ai ras-le-bol de ce bruit.', a:['Estoy hasta las narices de {este|ese} ruido']}}
]}
]
};
