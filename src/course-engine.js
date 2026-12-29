export const LEVELS = [
  { id:'A1', name:'Principiante', goal:'Comprender y utilizar expresiones cotidianas y presentarse.', units:['Saludos y presentación','Datos personales y familia','Números, hora y rutina','Comida, compras y direcciones'], skills:['Comprensión lectora','Comprensión auditiva','Interacción','Producción escrita'] },
  { id:'A2', name:'Elemental', goal:'Resolver intercambios sencillos sobre asuntos habituales.', units:['Pasado y experiencias','Vivienda y entorno','Viajes y servicios','Salud, planes y comparaciones'], skills:['Comprensión lectora','Comprensión auditiva','Interacción','Producción escrita'] },
  { id:'B1', name:'Intermedio', goal:'Desenvolverse en situaciones habituales y expresar experiencias y opiniones.', units:['Narrar experiencias','Trabajo y formación','Opiniones y argumentos','Problemas y soluciones'], skills:['Comprensión lectora','Comprensión auditiva','Interacción','Producción escrita'] },
  { id:'B2', name:'Intermedio alto', goal:'Comprender textos complejos e interactuar con fluidez y espontaneidad.', units:['Argumentación','Medios y sociedad','Registro y matices','Textos formales'], skills:['Comprensión lectora','Comprensión auditiva','Interacción','Producción escrita'] },
  { id:'C1', name:'Avanzado', goal:'Usar el idioma con flexibilidad, precisión y eficacia en contextos exigentes.', units:['Discurso académico','Inferencia y pragmática','Estilo y cohesión','Comunicación profesional'], skills:['Comprensión lectora','Comprensión auditiva','Interacción','Producción escrita'] },
  { id:'C2', name:'Maestría', goal:'Comprender prácticamente todo y expresar matices con precisión.', units:['Matices semánticos','Ironía e implícitos','Síntesis de fuentes','Producción y mediación complejas'], skills:['Comprensión lectora','Comprensión auditiva','Interacción','Producción escrita'] }
];


export const UNIT_LESSONS = {
 A1:[
  {title:'Saludos y presentación',objective:'Saludar, despedirse, decir tu nombre y presentar a otra persona.',explain:'En alemán se distingue el trato informal (du) del formal (Sie). Hallo y Guten Morgen sirven para saludar; Tschüss es informal y Auf Wiedersehen es formal. Para presentarte: Ich heiße … / Mein Name ist … Para preguntar: Wie heißt du? (informal) y Wie heißen Sie? (formal).',examples:[['Guten Tag!','¡Buenos días! / ¡Buenas tardes!'],['Ich heiße Anna.','Me llamo Anna.'],['Wie heißen Sie?','¿Cómo se llama usted?'],['Freut mich.','Encantado/a.']],quiz:[{q:'¿Cuál es la forma formal de preguntar el nombre?',a:['Wie heißt du?','Wie heißen Sie?','Wo wohnst du?'],correct:1,why:'Sie exige la forma verbal heißen.'},{q:'Completa: Ich ___ Carlos.',a:['heiße','heißt','heißen'],correct:0,why:'Con ich, heißen se conjuga heiße.'},{q:'¿Qué despedida es formal?',a:['Tschüss','Ciao','Auf Wiedersehen'],correct:2,why:'Auf Wiedersehen es una despedida formal.'}]},
  {title:'Datos personales y familia',objective:'Dar edad, nacionalidad, residencia y hablar de familiares.',explain:'Para indicar procedencia se usa kommen aus: Ich komme aus Spanien. Para residencia: Ich wohne in Berlin. La edad se expresa con sein: Ich bin 20 Jahre alt. Los posesivos mein/dein cambian según género y número del sustantivo: mein Bruder, meine Schwester.',examples:[['Ich bin 20 Jahre alt.','Tengo 20 años.'],['Ich komme aus Peru.','Soy de Perú.'],['Meine Schwester heißt Eva.','Mi hermana se llama Eva.'],['Wo wohnst du?','¿Dónde vives?']],quiz:[{q:'Completa: Ich ___ aus Chile.',a:['kommt','komme','kommen'],correct:1,why:'Con ich se usa komme.'},{q:'¿Cuál es «mi hermana»?',a:['mein Schwester','meine Schwester','meinen Schwester'],correct:1,why:'Schwester es femenino: meine.'},{q:'¿Cómo se expresa la edad?',a:['Ich habe 18 Jahre.','Ich bin 18 Jahre alt.','Ich mache 18.'],correct:1,why:'En alemán se usa sein + Jahre alt.'}]},
  {title:'Números, hora y rutina',objective:'Decir la hora, fechas sencillas y describir la rutina diaria.',explain:'Los números del 13 al 19 suelen terminar en -zehn; las decenas en -zig (con excepciones como sechzehn y siebzehn). La hora formal usa Es ist acht Uhr fünfzehn. En el habla cotidiana, Viertel nach acht equivale a 8:15. Los verbos separables colocan el prefijo al final: Ich stehe um sieben Uhr auf.',examples:[['Es ist halb neun.','Son las ocho y media (8:30).'],['Ich arbeite am Montag.','Trabajo el lunes.'],['Ich stehe früh auf.','Me levanto temprano.'],['Um wie viel Uhr?','¿A qué hora?']],quiz:[{q:'¿Qué hora es «halb neun»?',a:['8:30','9:30','8:15'],correct:0,why:'En alemán se dice «media hacia las nueve»: 8:30.'},{q:'Completa: Ich stehe um 7 Uhr ___.',a:['auf','an','ein'],correct:0,why:'aufstehen es separable: el prefijo auf va al final.'},{q:'¿Qué significa «am Montag»?',a:['En mayo','El lunes','Por la mañana'],correct:1,why:'am + día de la semana indica ese día.'}]},
  {title:'Comida, compras y direcciones',objective:'Pedir comida, comprar productos y preguntar cómo llegar.',explain:'Para pedir con cortesía: Ich möchte …, bitte. En una tienda: Was kostet das? (¿Cuánto cuesta?). Para ubicación: Wo ist …? y para direcciones: Gehen Sie geradeaus (siga recto), links (izquierda), rechts (derecha). En acusativo, el artículo masculino cambia de der a den: Ich nehme den Kaffee.',examples:[['Ich möchte einen Tee, bitte.','Quisiera un té, por favor.'],['Was kostet das?','¿Cuánto cuesta?'],['Gehen Sie geradeaus.','Siga recto.'],['Ich nehme den Apfel.','Tomo/compro la manzana.']],quiz:[{q:'¿Cuál es una petición cortés?',a:['Ich möchte Wasser, bitte.','Ich Wasser will bitte?','Gib Wasser jetzt.'],correct:0,why:'Ich möchte… es una fórmula cortés.'},{q:'¿Qué significa «links»?',a:['Derecha','Izquierda','Recto'],correct:1,why:'links significa izquierda.'},{q:'Completa el acusativo: Ich nehme ___ Kaffee.',a:['der','den','dem'],correct:1,why:'El masculino cambia der → den en acusativo.'}]}
 ],
 A2:[
  {title:'Pasado y experiencias',objective:'Narrar hechos recientes y experiencias pasadas.',explain:'El Perfekt se forma con haben o sein + Partizip II. Muchos verbos usan haben: ich habe gelernt. Verbos de movimiento o cambio de estado suelen usar sein: ich bin gefahren, ich bin aufgestanden. El participio suele ir al final de la oración.',examples:[['Ich habe gestern gekocht.','Ayer cociné.'],['Wir sind nach Wien gefahren.','Viajamos a Viena.'],['Hast du den Film gesehen?','¿Viste la película?']],quiz:[{q:'Completa: Ich ___ Deutsch gelernt.',a:['bin','habe','werde'],correct:1,why:'lernen forma el Perfekt con haben.'},{q:'Completa: Wir ___ nach Hause gegangen.',a:['haben','sind','werden'],correct:1,why:'gehen usa sein en Perfekt.'},{q:'¿Dónde va el participio en una frase principal?',a:['Al principio','Después del sujeto siempre','Al final'],correct:2,why:'El Partizip II se coloca al final.'}]},
  {title:'Vivienda y entorno',objective:'Describir vivienda, barrio y ubicación de objetos.',explain:'Los verbos stehen, liegen y hängen describen posición. Wechselpräpositionen como in, an y auf usan dativo para ubicación (Wo?) y acusativo para dirección (Wohin?). Ejemplo: Das Buch liegt auf dem Tisch (posición); Ich lege das Buch auf den Tisch (movimiento hacia).',examples:[['Ich wohne in einer Wohnung.','Vivo en un apartamento.'],['Die Lampe hängt an der Wand.','La lámpara está colgada en la pared.'],['Ich stelle den Stuhl neben den Tisch.','Pongo la silla junto a la mesa.']],quiz:[{q:'Para ubicación estática (Wo?) se usa normalmente:',a:['Dativo','Acusativo','Genitivo'],correct:0,why:'Las preposiciones de doble caso usan dativo para ubicación.'},{q:'Completa: Das Bild hängt an ___ Wand.',a:['die','der','den'],correct:1,why:'Ubicación estática: dativo femenino der.'},{q:'¿Qué pregunta significa «hacia dónde»?',a:['Wo?','Wohin?','Wessen?'],correct:1,why:'Wohin pregunta por dirección o destino.'}]},
  {title:'Viajes y servicios',objective:'Organizar desplazamientos y resolver situaciones en hoteles y transporte.',explain:'Para hablar de planes se usa werden + infinitivo o el presente con marcador temporal. En transporte: einsteigen (subir), aussteigen (bajar), umsteigen (hacer transbordo). Con müssen, können y dürfen, el verbo principal va en infinitivo al final.',examples:[['Ich muss den Zug erreichen.','Tengo que alcanzar el tren.'],['Wo kann ich ein Ticket kaufen?','¿Dónde puedo comprar un billete?'],['Wir steigen in München um.','Hacemos transbordo en Múnich.']],quiz:[{q:'Completa: Ich kann Deutsch ___.',a:['spreche','sprechen','gesprochen'],correct:1,why:'Tras können se usa infinitivo al final.'},{q:'¿Qué significa umsteigen?',a:['Bajar del tren','Hacer transbordo','Comprar un billete'],correct:1,why:'umsteigen significa cambiar de transporte.'},{q:'¿Cuál es la pregunta correcta para pedir un billete?',a:['Wo kann ich ein Ticket kaufen?','Wo ich kann ein Ticket kaufen?','Wo kann kaufen ich Ticket?'],correct:0,why:'En pregunta con palabra interrogativa el verbo conjugado va en segunda posición.'}]},
  {title:'Salud, planes y comparaciones',objective:'Explicar síntomas sencillos, proponer planes y comparar opciones.',explain:'Para expresar obligación o consejo se usa sollen: Du solltest dich ausruhen (deberías descansar). Comparativo: schnell → schneller; schön → schöner; gut → besser. Para planes: Ich habe vor, … zu + infinitivo.',examples:[['Ich habe Kopfschmerzen.','Me duele la cabeza.'],['Du solltest Wasser trinken.','Deberías beber agua.'],['Der Zug ist schneller als der Bus.','El tren es más rápido que el autobús.']],quiz:[{q:'¿Cuál es el comparativo de gut?',a:['Guter','Besser','Gutest'],correct:1,why:'gut tiene comparativo irregular: besser.'},{q:'¿Qué expresa «Du solltest schlafen»?',a:['Una recomendación','Una prohibición','Una acción pasada'],correct:0,why:'solltest expresa consejo.'},{q:'Completa: Ich habe vor, mehr ___ lernen.',a:['zu','am','bei'],correct:0,why:'La construcción es vorhaben, etwas zu tun.'}]}
 ],
 B1:[
  {title:'Narrar experiencias',objective:'Contar experiencias con secuencia temporal y contraste.',explain:'El Präteritum es frecuente en narración escrita y con sein/haben y modales; el Perfekt domina en conversación. Con als se habla de un hecho único en el pasado; wenn puede expresar repetición o condición. Los conectores deshalb, trotzdem y während organizan relaciones lógicas.',examples:[['Als ich klein war, spielte ich draußen.','Cuando era pequeño, jugaba afuera.'],['Ich war müde, trotzdem ging ich zur Arbeit.','Estaba cansado, aun así fui a trabajar.']],quiz:[{q:'Para un hecho único en el pasado se usa normalmente:',a:['als','wenn','obwohl'],correct:0,why:'als introduce un momento o periodo único del pasado.'},{q:'¿Qué significa trotzdem?',a:['Por eso','A pesar de ello','Mientras'],correct:1,why:'trotzdem marca contraste concesivo.'},{q:'En narración escrita aparece con frecuencia:',a:['Präteritum','Futur II únicamente','Imperativo'],correct:0,why:'Präteritum es habitual en narración escrita.'}]},
  {title:'Trabajo y formación',objective:'Describir experiencia, responsabilidades y objetivos profesionales.',explain:'Las subordinadas con weil, dass y obwohl envían el verbo conjugado al final. Las relativas aportan información sobre un sustantivo: Das ist der Kollege, der hier arbeitet. Para solicitudes y entrevistas conviene distinguir registro formal e informal.',examples:[['Ich bewerbe mich um eine Stelle.','Solicito un puesto.'],['Ich habe Erfahrung, weil ich dort gearbeitet habe.','Tengo experiencia porque trabajé allí.']],quiz:[{q:'Completa: Ich lerne Deutsch, weil ich in Berlin ___.',a:['arbeite','arbeiten','arbeitest'],correct:0,why:'En subordinada el verbo conjugado va al final; sujeto ich: arbeite.'},{q:'¿Qué significa sich bewerben um?',a:['Solicitar/postularse a','Renunciar a','Aplazar'],correct:0,why:'sich um eine Stelle bewerben es postularse a un puesto.'},{q:'¿Qué pronombre relativo corresponde a «der Mann» como sujeto?',a:['die','der','das'],correct:1,why:'Masculino nominativo: der.'}]},
  {title:'Opiniones y argumentos',objective:'Expresar opiniones, justificar y responder a argumentos.',explain:'Una argumentación clara presenta tesis, razones, ejemplos y conclusión. Meiner Meinung nach introduce opinión; einerseits/andererseits presenta perspectivas; daher/deshalb expresa consecuencia; allerdings introduce una reserva. Distingue hechos (Tatsachen) de valoraciones (Bewertungen).',examples:[['Meiner Meinung nach ist das sinnvoll.','En mi opinión, eso tiene sentido.'],['Einerseits ist es günstig, andererseits dauert es länger.','Por un lado es barato, por otro tarda más.']],quiz:[{q:'¿Qué expresión introduce una opinión?',a:['Meiner Meinung nach','Infolgedessen','Sobald'],correct:0,why:'Meiner Meinung nach equivale a en mi opinión.'},{q:'¿Qué relación expresa einerseits … andererseits?',a:['Causa','Dos perspectivas contrapuestas','Finalidad'],correct:1,why:'Presenta dos lados de un asunto.'},{q:'¿Qué conector expresa consecuencia?',a:['deshalb','obwohl','während'],correct:0,why:'deshalb introduce una consecuencia.'}]},
  {title:'Problemas y soluciones',objective:'Describir dificultades, negociar alternativas y proponer soluciones.',explain:'Konjunktiv II permite formular peticiones corteses y propuestas: Könnten Sie …? / Wir könnten …. um … zu expresa finalidad. falls introduce una condición posible. Para describir un problema, concreta causa, impacto y solución propuesta.',examples:[['Könnten Sie mir bitte helfen?','¿Podría ayudarme, por favor?'],['Wir könnten eine andere Lösung versuchen.','Podríamos intentar otra solución.']],quiz:[{q:'¿Qué forma es más cortés?',a:['Gib mir das!','Könnten Sie mir helfen?','Du musst jetzt!'],correct:1,why:'Konjunktiv II suaviza peticiones.'},{q:'¿Qué expresa um … zu?',a:['Finalidad','Contraste','Tiempo pasado'],correct:0,why:'um … zu indica propósito.'},{q:'¿Qué introduce falls?',a:['Una condición','Una conclusión','Una comparación'],correct:0,why:'falls significa en caso de que.'}]}
 ],
 B2:[
  {title:'Argumentación',objective:'Construir argumentos matizados y evaluar contraargumentos.',explain:'Una argumentación B2 desarrolla tesis, evidencia, contraargumento y refutación. Con obwohl/trotzdem se expresa concesión; insofern/insoweit limita el alcance; folglich y demnach introducen inferencias. Evita presentar correlación como causalidad.',examples:[['Dafür spricht, dass …','A favor de ello habla que…'],['Dem steht entgegen, dass …','A ello se opone que…']],quiz:[{q:'¿Qué introduce una consecuencia lógica?',a:['folglich','obgleich','während'],correct:0,why:'folglich significa por consiguiente.'},{q:'Una buena refutación debe:',a:['Atacar a quien habla','Responder a la evidencia del argumento','Ignorar la tesis'],correct:1,why:'Se evalúa el razonamiento, no a la persona.'},{q:'¿Qué expresa obgleich?',a:['Concesión','Finalidad','Instrumento'],correct:0,why:'obgleich equivale a aunque.'}]},
  {title:'Medios y sociedad',objective:'Analizar información, fuentes y efectos de los medios.',explain:'Distingue Bericht (información), Kommentar (opinión) y Werbung (publicidad). Comprueba autoría, fecha, evidencia y propósito. El Konjunktiv I aparece en estilo indirecto: Er sagt, er sei krank. Los nominalizadores permiten condensar ideas, pero no deben reducir claridad.',examples:[['Laut dem Bericht …','Según el informe…'],['Die Quelle belegt diese Aussage nicht.','La fuente no demuestra esta afirmación.']],quiz:[{q:'¿Qué género expresa principalmente una opinión?',a:['Kommentar','Wetterbericht','Fahrplan'],correct:0,why:'Kommentar es un texto de opinión.'},{q:'¿Qué conviene verificar en una fuente?',a:['Solo el diseño','Autoría, fecha y evidencias','El número de anuncios'],correct:1,why:'Son criterios básicos de evaluación de fuentes.'},{q:'El Konjunktiv I se usa especialmente para:',a:['Estilo indirecto','Órdenes directas','Preguntas de sí/no'],correct:0,why:'Permite reportar declaraciones.'}]},
  {title:'Registro y matices',objective:'Adaptar tono, cortesía y precisión al contexto.',explain:'El registro depende de destinatario, propósito y medio. En correos formales: Sehr geehrte …, Ich würde mich freuen, wenn …, Mit freundlichen Grüßen. Modalpartikeln como doch, ja y eben alteran el matiz pragmático y se interpretan según contexto, no mediante traducción literal.',examples:[['Ich wäre Ihnen dankbar, wenn …','Le agradecería que…'],['Das ist ja interessant.','Vaya, eso sí que es interesante (matiz contextual).']],quiz:[{q:'¿Qué cierre es adecuado para un correo formal?',a:['Mit freundlichen Grüßen','Tschüssi','Bis dann, Alter'],correct:0,why:'Es una fórmula estándar formal.'},{q:'Las partículas doch/ja/eben:',a:['Siempre se traducen igual','Aportan matices dependientes del contexto','Son artículos'],correct:1,why:'Su valor es pragmático y contextual.'},{q:'El registro debe elegirse según:',a:['Destinatario, propósito y medio','La longitud del nombre','La hora del día solamente'],correct:0,why:'Son las variables centrales del registro.'}]},
  {title:'Textos formales',objective:'Comprender y producir textos formales cohesionados.',explain:'En textos formales, organiza introducción, desarrollo y cierre. Usa referencias anafóricas claras, conectores variados y nominalizaciones con moderación. La pasiva enfoca el proceso o resultado: Der Antrag wurde geprüft. El Konjunktiv II permite formular hipótesis y cortesía.',examples:[['Der Antrag wurde gestern eingereicht.','La solicitud fue presentada ayer.'],['Im Folgenden werden die Ergebnisse erläutert.','A continuación se explican los resultados.']],quiz:[{q:'¿Qué frase está en pasiva?',a:['Der Antrag wurde geprüft.','Man prüft den Antrag.','Der Antrag prüft.'],correct:0,why:'werden + Partizip II forma la pasiva de proceso.'},{q:'La cohesión textual se mejora con:',a:['Referencias claras y conectores','Repeticiones sin control','Frases inconexas'],correct:0,why:'La cohesión conecta ideas y referentes.'},{q:'¿Qué estructura es más adecuada?',a:['Introducción, desarrollo y cierre','Conclusión antes del tema sin contexto','Solo una lista de frases'],correct:0,why:'La estructura ayuda a guiar al lector.'}]}
 ],
 C1:[
  {title:'Discurso académico',objective:'Sintetizar fuentes y presentar razonamientos especializados.',explain:'El discurso académico diferencia pregunta de investigación, marco conceptual, método, resultados y limitaciones. Las afirmaciones deben calibrarse: Die Ergebnisse deuten darauf hin… / Es lässt sich vermuten… Evita verbos absolutos cuando la evidencia es provisional.',examples:[['Die Befunde legen nahe, dass …','Los hallazgos sugieren que…'],['Die Aussage bedarf weiterer Überprüfung.','La afirmación requiere más comprobación.']],quiz:[{q:'¿Qué fórmula calibra prudentemente una afirmación?',a:['Die Befunde deuten darauf hin','Damit ist alles bewiesen','Es ist zweifellos immer so'],correct:0,why:'deuten darauf hin expresa indicios, no certeza absoluta.'},{q:'Una síntesis académica debe:',a:['Integrar ideas y atribuir fuentes','Copiar párrafos sin atribución','Eliminar matices'],correct:0,why:'La síntesis integra y atribuye correctamente.'},{q:'¿Qué sección presenta límites del estudio?',a:['Limitaciones','Título','Dedicatoria'],correct:0,why:'La sección de limitaciones explicita el alcance.'}]},
  {title:'Inferencia y pragmática',objective:'Interpretar presuposiciones, implicaturas y postura del hablante.',explain:'La pragmática estudia cómo el contexto modifica el significado. Una implicatura se infiere sin expresarse literalmente; una presuposición se da por sentada en el enunciado. Modalizadores como offenbar, angeblich y wohl marcan distintos grados de compromiso.',examples:[['Er ist offenbar schon gegangen.','Al parecer ya se ha ido.'],['Angeblich war alles geplant.','Supuestamente todo estaba planeado.']],quiz:[{q:'Una implicatura es:',a:['Un significado inferido por contexto','Una declinación','Un tiempo verbal'],correct:0,why:'Se comunica indirectamente y depende del contexto.'},{q:'angeblich suele marcar:',a:['Información atribuida no confirmada','Certeza propia','Una orden'],correct:0,why:'Indica que algo se afirma o atribuye, sin avalarlo necesariamente.'},{q:'La pragmática analiza:',a:['Uso contextual del lenguaje','Solo ortografía','Solo sonidos'],correct:0,why:'Estudia significado en uso y contexto.'}]},
  {title:'Estilo y cohesión',objective:'Controlar ritmo, cohesión, énfasis y densidad informativa.',explain:'La cohesión gramatical usa pronombres, elipsis y conectores; la cohesión léxica recurre a repetición controlada, sinonimia y campos semánticos. La tematización permite destacar información, pero el orden marcado debe tener una función comunicativa.',examples:[['Entscheidend ist dabei nicht die Menge, sondern die Qualität.','Lo decisivo no es la cantidad, sino la calidad.'],['Daran knüpft die folgende Analyse an.','A ello se enlaza el análisis siguiente.']],quiz:[{q:'La cohesión léxica puede lograrse mediante:',a:['Sinonimia y campos semánticos','Cambiar de tema al azar','Eliminar todos los sustantivos'],correct:0,why:'Relaciona vocabulario de forma controlada.'},{q:'La tematización sirve para:',a:['Gestionar el foco informativo','Cambiar el género de sustantivos','Marcar el plural'],correct:0,why:'El orden de palabras puede destacar el tema o foco.'},{q:'Un estilo C1 busca:',a:['Precisión y cohesión flexible','Frases siempre más largas','Evitar conectores'],correct:0,why:'La complejidad debe servir a la claridad.'}]},
  {title:'Comunicación profesional',objective:'Negociar, moderar y presentar propuestas con diplomacia.',explain:'En contextos profesionales se combinan claridad, cortesía y orientación a resultados. Formulaciones como Ich schlage vor, dass… o Wäre es denkbar, …? permiten proponer. Para moderar: Lassen Sie uns zum Ausgangspunkt zurückkehren. Distingue desacuerdo factual de desacuerdo sobre prioridades.',examples:[['Ich möchte einen Vorschlag zur Diskussion stellen.','Quisiera someter una propuesta a discusión.'],['Könnten wir die Frist neu bewerten?','¿Podríamos reconsiderar el plazo?']],quiz:[{q:'¿Qué fórmula introduce una propuesta profesional?',a:['Ich schlage vor, dass …','Du liegst immer falsch','Mach einfach'],correct:0,why:'Es una fórmula neutral y orientada a la acción.'},{q:'Para retomar el tema se puede decir:',a:['Lassen Sie uns zum Ausgangspunkt zurückkehren.','Das ist mir egal.','Thema kaputt.'],correct:0,why:'La fórmula reconduce la conversación.'},{q:'Una negociación eficaz debe:',a:['Aclarar intereses y opciones','Ocultar todas las condiciones','Evitar escuchar'],correct:0,why:'Comprender intereses permite construir acuerdos.'}]}
 ],
 C2:[
  {title:'Matices semánticos',objective:'Distinguir connotación, registro y significado preciso.',explain:'A nivel C2, la elección léxica exige atender a colocaciones, connotaciones, restricciones de uso y registro. Sinónimos cercanos rara vez son intercambiables en todos los contextos. Contrasta corpus y ejemplos auténticos cuando una diferencia sea sutil.',examples:[['eine Entscheidung treffen','tomar una decisión'],['Kritik üben an + Dativ','criticar algo/a alguien'],['etwas in Frage stellen','cuestionar algo']],quiz:[{q:'Una colocación es:',a:['Una combinación léxica convencional','Una lista aleatoria de palabras','Una regla de acentuación'],correct:0,why:'Las colocaciones son combinaciones habituales en el uso.'},{q:'Dos sinónimos cercanos:',a:['Siempre son intercambiables','Pueden diferir en registro y connotación','Tienen idéntica frecuencia'],correct:1,why:'El matiz y la distribución contextual limitan la sustitución.'},{q:'Para verificar uso idiomático conviene:',a:['Consultar ejemplos contextualizados','Traducir palabra por palabra','Ignorar el registro'],correct:0,why:'Los ejemplos contextualizados muestran colocaciones y registro.'}]},
  {title:'Ironía e implícitos',objective:'Reconocer ironía, subtexto y dobles sentidos según contexto.',explain:'La ironía surge de una discrepancia entre significado literal e intención comunicativa. Se interpreta con prosodia, situación, conocimiento compartido y señales lingüísticas. No se debe atribuir ironía sin evidencia contextual.',examples:[['Das hast du ja großartig gemacht!','¡Vaya, lo has hecho de maravilla! (puede ser irónico según contexto).'],['Na, das ist ja ein Zufall.','Vaya, qué casualidad (posible ironía contextual).']],quiz:[{q:'La ironía se interpreta mediante:',a:['Solo el significado literal','Contexto, prosodia y conocimiento compartido','La longitud de la frase'],correct:1,why:'La intención irónica depende de señales contextuales.'},{q:'¿Es correcto asumir ironía siempre que hay exageración?',a:['Sí, siempre','No; requiere indicios contextuales','Solo en textos escritos'],correct:1,why:'La exageración por sí sola no demuestra ironía.'},{q:'El subtexto es:',a:['Contenido implícito inferido','Un subtítulo','Un error ortográfico'],correct:0,why:'Es el sentido que se comunica indirectamente.'}]},
  {title:'Síntesis de fuentes',objective:'Integrar perspectivas divergentes y conservar atribución y matices.',explain:'Una síntesis avanzada organiza coincidencias, divergencias, calidad de evidencia y límites de cada fuente. Usa verbos de atribución (einräumen, hervorheben, bestreiten) con precisión. No borres desacuerdos entre autores para producir una falsa conclusión común.',examples:[['Während A … betont, relativiert B …','Mientras A destaca…, B matiza…'],['Beide Positionen stimmen darin überein, dass …','Ambas posturas coinciden en que…']],quiz:[{q:'Una síntesis rigurosa debe:',a:['Conservar diferencias relevantes','Forzar consenso','Eliminar atribuciones'],correct:0,why:'La síntesis integra sin falsear discrepancias.'},{q:'¿Qué expresa relativieren?',a:['Matizar o relativizar','Confirmar absolutamente','Traducir literalmente'],correct:0,why:'Relativieren limita el alcance de una afirmación.'},{q:'Un verbo de atribución sirve para:',a:['Indicar quién sostiene una idea','Cambiar el tiempo verbal','Marcar el plural'],correct:0,why:'Permite atribuir con precisión las posturas.'}]},
  {title:'Producción y mediación complejas',objective:'Reformular contenido complejo para distintos públicos sin perder precisión.',explain:'La mediación no es traducción literal: selecciona, reorganiza y explica información para un destinatario concreto. Conserva las ideas centrales, distingue hechos de interpretaciones y adapta terminología y densidad. En C2 se espera flexibilidad estilística y control de matices.',examples:[['Anders formuliert bedeutet das …','Dicho de otro modo, eso significa…'],['Für ein nicht spezialisiertes Publikum lässt sich festhalten, dass …','Para un público no especializado cabe señalar que…']],quiz:[{q:'La mediación lingüística consiste en:',a:['Reformular para un destinatario conservando sentido','Traducir siempre palabra por palabra','Eliminar información central'],correct:0,why:'Adapta la información sin distorsionar su contenido.'},{q:'Al simplificar un texto especializado se debe:',a:['Conservar ideas clave y precisión','Borrar las condiciones','Inventar ejemplos como hechos'],correct:0,why:'La claridad no justifica alterar el contenido.'},{q:'Una reformulación adecuada debe considerar:',a:['Público, propósito y contexto','Solo el número de palabras','El idioma del autor únicamente'],correct:0,why:'Son variables centrales de la mediación.'}]}
 ]
};

export const EXAMS = {
 A1:[
  {skill:'Comprensión lectora',q:'Du liest: „Der Zug fährt um 8:15 Uhr ab.“ Wann fährt der Zug?',a:['Um Viertel nach acht','Um Viertel vor acht','Um halb neun'],correct:0,why:'8:15 Uhr significa las ocho y cuarto.'},
  {skill:'Comprensión lectora',q:'„Marias Bruder ist 20 Jahre alt.“ Wie alt ist Marias Bruder?',a:['Zwölf','Zwanzig','Dreißig'],correct:1,why:'20 se expresa como zwanzig.'},
  {skill:'Gramática y vocabulario',q:'Completa: Ich ___ aus Spanien.',a:['komme','kommt','kommen'],correct:0,why:'Con ich, kommen se conjuga komme.'},
  {skill:'Gramática y vocabulario',q:'Welcher Artikel ist richtig? ___ Mädchen spielt.',a:['Der','Die','Das'],correct:2,why:'Mädchen es neutro: das Mädchen.'},
  {skill:'Interacción',q:'Alguien dice „Wie geht es Ihnen?“. ¿Cuál es una respuesta adecuada?',a:['Danke, gut. Und Ihnen?','Ich heiße gut.','Auf Wiedersehen gestern.'],correct:0,why:'La respuesta devuelve la cortesía y mantiene el intercambio.'},
  {skill:'Producción escrita',q:'Elige la frase correcta para decir «Vivo en Berlín».',a:['Ich wohne in Berlin.','Ich wohnen Berlin.','Ich bin wohnen in Berlin.'],correct:0,why:'wohnen se conjuga con ich y la ciudad usa in.'}
 ],
 A2:[
  {skill:'Comprensión lectora',q:'„Letzte Woche bin ich nach Köln gefahren.“ Wann war die Reise?',a:['Nächste Woche','Letzte Woche','Jeden Tag'],correct:1,why:'Letzte Woche indica la semana pasada.'},
  {skill:'Gramática y vocabulario',q:'Gestern ___ ich lange gearbeitet.',a:['habe','bin','werde'],correct:0,why:'El Perfekt de arbeiten se forma con haben.'},
  {skill:'Gramática y vocabulario',q:'Ich fahre ___ dem Bus.',a:['mit','für','ohne'],correct:0,why:'mit rige dativo y expresa el medio de transporte.'},
  {skill:'Interacción',q:'En una tienda: „Kann ich Ihnen helfen?“',a:['Ja, ich suche eine Jacke.','Ich bin gestern.','Es regnet blau.'],correct:0,why:'Es una respuesta natural para expresar qué se busca.'},
  {skill:'Comprensión lectora',q:'„Wegen Krankheit bleibt die Praxis heute geschlossen.“ Was ist passiert?',a:['La consulta está cerrada por enfermedad.','La consulta abre más temprano.','El médico está de vacaciones un mes.'],correct:0,why:'wegen Krankheit expresa la causa del cierre.'},
  {skill:'Producción escrita',q:'Elige una invitación correcta.',a:['Hast du am Samstag Zeit?','Du Zeit Samstag hast?','Hast Zeit du am?'],correct:0,why:'La pregunta sí/no coloca el verbo conjugado en primera posición.'}
 ],
 B1:[
  {skill:'Comprensión lectora',q:'„Obwohl es stark regnete, fand das Konzert statt.“ Was bedeutet das?',a:['El concierto se canceló.','El concierto tuvo lugar a pesar de la lluvia.','No llovió durante el concierto.'],correct:1,why:'obwohl introduce una concesión.'},
  {skill:'Gramática y vocabulario',q:'Wenn ich mehr Zeit hätte, ___ ich öfter lesen.',a:['würde','werde','bin'],correct:0,why:'Konjunktiv II expresa una situación hipotética.'},
  {skill:'Interacción',q:'¿Cómo expresas desacuerdo de forma respetuosa?',a:['Ich sehe das etwas anders.','Das ist immer dumm.','Du musst schweigen.'],correct:0,why:'La fórmula suaviza el desacuerdo.'},
  {skill:'Comprensión lectora',q:'„Die Stelle setzt Berufserfahrung voraus.“ Was braucht man?',a:['Berufserfahrung','Einen Führerschein zwingend','Ein Sprachzertifikat C2'],correct:0,why:'voraussetzen significa requerir o presuponer.'},
  {skill:'Gramática y vocabulario',q:'Er sagte, dass er später ___.',a:['kommt','kommen würde','gekommen'],correct:1,why:'En estilo indirecto y contexto hipotético, el verbo conjugado va al final.'},
  {skill:'Producción escrita',q:'Selecciona el conector causal correcto: ___ des schlechten Wetters blieben wir zu Hause.',a:['Wegen','Trotz','Während'],correct:0,why:'wegen expresa causa y rige genitivo en el registro estándar formal.'}
 ],
 B2:[
  {skill:'Comprensión lectora',q:'„Die Maßnahme ist umstritten, zumal ihre Finanzierung ungeklärt bleibt.“ ¿Qué añade zumal?',a:['Una razón adicional relevante','Una consecuencia temporal','Una comparación'],correct:0,why:'zumal introduce una justificación adicional.'},
  {skill:'Gramática y vocabulario',q:'Die Entscheidung, ___ lange diskutiert wurde, steht nun fest.',a:['über die','deren','womit'],correct:0,why:'diskutieren über requiere über; el relativo refiere a die Entscheidung.'},
  {skill:'Interacción',q:'En un debate formal, ¿qué frase introduce una objeción matizada?',a:['Dabei sollte jedoch berücksichtigt werden, dass …','Das ist Quatsch.','Egal, weiter.'],correct:0,why:'Introduce una reserva argumentativa con registro formal.'},
  {skill:'Comprensión lectora',q:'„Die Nachfrage ging zurück, während das Angebot zunahm.“ ¿Qué relación hay?',a:['Contraste simultáneo','Causa directa','Finalidad'],correct:0,why:'während marca simultaneidad y contraste en este contexto.'},
  {skill:'Gramática y vocabulario',q:'Er tat so, als ___ er nichts davon gewusst.',a:['hätte','hat','wird'],correct:0,why:'als ob/als introduce una comparación irreal con Konjunktiv II.'},
  {skill:'Producción escrita',q:'¿Qué formulación es más adecuada para un informe?',a:['Die Ergebnisse weisen auf einen deutlichen Zusammenhang hin.','Die Sache ist mega krass.','Ich find das halt so.'],correct:0,why:'La primera mantiene registro académico y precisión.'}
 ],
 C1:[
  {skill:'Comprensión lectora',q:'„Die These lässt sich nicht ohne Weiteres auf sämtliche Fälle übertragen.“ ¿Qué implica?',a:['La generalización requiere cautela.','La tesis se aplica siempre.','La tesis carece de autor.'],correct:0,why:'nicht ohne Weiteres limita la transferencia automática.'},
  {skill:'Gramática y vocabulario',q:'Kaum ___ die Sitzung begonnen, kam es zu Einwänden.',a:['hatte','hat','hätte'],correct:0,why:'La construcción kaum …, da/als suele usar inversión con pluscuamperfecto.'},
  {skill:'Interacción',q:'¿Qué expresión permite discrepar diplomáticamente en una reunión?',a:['Ich würde gern einen etwas anderen Aspekt in den Vordergrund rücken.','Das ist völliger Unsinn.','Reden wir nicht darüber.'],correct:0,why:'Reformula el foco sin atacar a la persona.'},
  {skill:'Comprensión lectora',q:'„Die Befunde legen nahe, dass weitere Untersuchungen erforderlich sind.“ ¿Qué grado de certeza expresa?',a:['Indicio razonable, no prueba definitiva','Certeza absoluta','Negación de los resultados'],correct:0,why:'nahelegen sugiere una inferencia respaldada, no certeza concluyente.'},
  {skill:'Gramática y vocabulario',q:'Nicht nur die Kosten, ___ auch der Zeitaufwand sprechen dagegen.',a:['sondern','aber','denn'],correct:0,why:'La correlación es nicht nur …, sondern auch …'},
  {skill:'Producción escrita',q:'¿Qué conector expresa una concesión formal?',a:['Ungeachtet dessen','Infolgedessen','Zwecks'],correct:0,why:'ungeachtet dessen significa a pesar de ello.'}
 ],
 C2:[
  {skill:'Comprensión lectora',q:'„Seine Antwort war von entwaffnender Nüchternheit.“ ¿Qué matiz transmite?',a:['Una sobriedad tan franca que desarma','Una respuesta agresiva','Una respuesta confusa'],correct:0,why:'entwaffnend es metafórico: desarma por su efecto; Nüchternheit es sobriedad.'},
  {skill:'Gramática y vocabulario',q:'„Er tat, als wäre ihm die Tragweite entgangen.“ ¿Qué comunica?',a:['Aparentaba no haber comprendido el alcance.','Comprendió todo de inmediato.','Se negó a responder.'],correct:0,why:'als wäre … entgangen construye una apariencia irreal.'},
  {skill:'Interacción',q:'En una negociación compleja, ¿qué fórmula mantiene firmeza y apertura?',a:['Unter diesen Voraussetzungen wäre ein Kompromiss denkbar, sofern …','Das kommt nie infrage, Ende.','Machen wir einfach irgendwas.'],correct:0,why:'Condiciona el acuerdo sin cerrar el diálogo.'},
  {skill:'Comprensión lectora',q:'„Der Text arbeitet mit einer bewusst gebrochenen Chronologie.“ ¿Qué significa?',a:['La secuencia temporal se altera deliberadamente.','El texto carece de fechas.','El texto está incompleto por error.'],correct:0,why:'gebrochene Chronologie alude a una estructura temporal no lineal.'},
  {skill:'Gramática y vocabulario',q:'Welche Wendung bedeutet „etwas nur andeutungsweise sagen“?',a:['etwas durch die Blume sagen','etwas in Kauf nehmen','etwas auf die lange Bank schieben'],correct:0,why:'durch die Blume sagen significa insinuar o decir indirectamente.'},
  {skill:'Producción escrita',q:'¿Qué frase sintetiza una postura con cautela epistemológica?',a:['Die vorliegenden Daten erlauben allenfalls eine vorläufige Einordnung.','Damit ist endgültig alles bewiesen.','Das ist halt die Wahrheit.'],correct:0,why:'allenfalls y vorläufig limitan prudentemente el alcance de la conclusión.'}
 ]
};

export const PASS_THRESHOLD = 80;
export function normalizeCourseProgress(progress = {}) {
 progress = progress && typeof progress === 'object' ? progress : {};
 const attempts = progress.attempts && typeof progress.attempts === 'object' ? progress.attempts : {};
 const passed = {};
 for (const level of LEVELS) passed[level.id] = progress.passed?.[level.id] === true;
 for (let i=1;i<LEVELS.length;i++) if (!passed[LEVELS[i-1].id]) passed[LEVELS[i].id]=false;
 return {passed, attempts};
}
export function isLevelUnlocked(levelId, progress = {}) {
 const p=normalizeCourseProgress(progress), i=LEVELS.findIndex(x=>x.id===levelId);
 return i===0 || (i>0 && p.passed[LEVELS[i-1].id]);
}
export function evaluateExam(levelId, answers) {
 const questions=EXAMS[levelId];
 if (!questions) throw new RangeError('Nivel no válido');
 if (!Array.isArray(answers) || answers.length!==questions.length) throw new TypeError('La evaluación está incompleta');
 let correct=0; const skills={};
 questions.forEach((q,i)=>{ const ok=Number(answers[i])===q.correct; if(ok) correct++; skills[q.skill] ||= {correct:0,total:0}; skills[q.skill].total++; if(ok) skills[q.skill].correct++; });
 const score=Math.round(correct/questions.length*100);
 return {level:levelId,correct,total:questions.length,score,passed:score>=PASS_THRESHOLD,skills,feedback:questions.map((q,i)=>({skill:q.skill,correct:Number(answers[i])===q.correct,expected:q.a[q.correct],why:q.why}))};
}
export function recordExam(progress, result) {
 const next=normalizeUnitProgress(progress);
 if (!result || !LEVELS.some(level => level.id === result.level)) throw new RangeError('Nivel no válido');
 if (!isLevelUnlocked(result.level, next)) throw new Error('Debes aprobar el nivel anterior');
 if (!areUnitsComplete(result.level,next)) throw new Error('Debes completar todas las unidades del nivel');
 if (!Number.isFinite(result.score) || result.score < 0 || result.score > 100 || result.passed !== (result.score >= PASS_THRESHOLD)) throw new TypeError('Resultado de evaluación no válido');
 next.attempts[result.level]=[...(next.attempts[result.level]||[]),{score:result.score,passed:result.passed,at:new Date().toISOString()}].slice(-20);
 if(result.passed) next.passed[result.level]=true;
 return next;
}

export function normalizeUnitProgress(progress = {}) {
 const source = progress && typeof progress === 'object' ? progress : {};
 const units = {};
 for (const level of LEVELS) {
  const values = source.units?.[level.id];
  units[level.id] = Array.isArray(values) ? values.slice(0,4).map(value => value === true) : [false,false,false,false];
  while (units[level.id].length < 4) units[level.id].push(false);
 }
 return { ...normalizeCourseProgress(source), units };
}
export function isUnitUnlocked(levelId, unitIndex, progress = {}) {
 const p=normalizeUnitProgress(progress);
 if (!isLevelUnlocked(levelId,p) || !Number.isInteger(unitIndex) || unitIndex<0 || unitIndex>3) return false;
 return unitIndex===0 || p.units[levelId].slice(0,unitIndex).every(Boolean);
}
export function evaluateUnit(levelId, unitIndex, answers) {
 const lesson = UNIT_LESSONS[levelId]?.[unitIndex];
 if (!lesson) throw new RangeError('Unidad no válida');
 if (!Array.isArray(answers) || answers.length !== lesson.quiz.length) throw new TypeError('La práctica está incompleta');
 let correct=0;
 const feedback=lesson.quiz.map((q,i)=>{const ok=Number(answers[i])===q.correct;if(ok)correct++;return {correct:ok,expected:q.a[q.correct],why:q.why};});
 const score=Math.round(correct/lesson.quiz.length*100);
 return {level:levelId,unitIndex,correct,total:lesson.quiz.length,score,passed:score>=67,feedback};
}
export function recordUnit(progress,result) {
 const next=normalizeUnitProgress(progress);
 if(!result || !UNIT_LESSONS[result.level]?.[result.unitIndex]) throw new RangeError('Unidad no válida');
 if(!isUnitUnlocked(result.level,result.unitIndex,next)) throw new Error('Completa primero la unidad anterior');
 if(!Number.isFinite(result.score) || result.score<0 || result.score>100 || result.passed!==(result.score>=67)) throw new TypeError('Resultado de unidad no válido');
 if(result.passed) next.units[result.level][result.unitIndex]=true;
 return next;
}
export function areUnitsComplete(levelId,progress={}) {
 const p=normalizeUnitProgress(progress);
 return Boolean(p.units[levelId]?.every(Boolean));
}

function shuffledIndices(length, random) {
 const indices=Array.from({length},(_,i)=>i);
 for(let i=indices.length-1;i>0;i--){
  const j=Math.floor(random()*(i+1));
  [indices[i],indices[j]]=[indices[j],indices[i]];
 }
 return indices;
}
export function shuffleAssessment(questions, random=Math.random) {
 if(!Array.isArray(questions)) throw new TypeError('Evaluación no válida');
 return shuffledIndices(questions.length,random).map(originalIndex=>{
  const q=questions[originalIndex];
  const optionMap=shuffledIndices(q.a.length,random);
  return {...q,a:optionMap.map(i=>q.a[i]),correct:optionMap.indexOf(q.correct),originalIndex,optionMap};
 });
}

export const LESSON_EXTENSIONS = {
 A1:[
  {
   vocabulary:[['Hallo','Hola'],['Guten Morgen','Buenos días'],['Guten Tag','Buenos días / buenas tardes'],['Auf Wiedersehen','Hasta luego (formal)'],['Tschüss','Chao (informal)'],['Bitte','Por favor / de nada'],['Danke','Gracias'],['Freut mich','Encantado/a']],
   dialogue:[['Anna','Guten Tag! Ich heiße Anna. Wie heißen Sie?'],['Luis','Guten Tag! Mein Name ist Luis. Freut mich.'],['Anna','Freut mich auch. Woher kommen Sie?'],['Luis','Ich komme aus Spanien. Und Sie?'],['Anna','Ich komme aus Deutschland. Auf Wiedersehen!'],['Luis','Auf Wiedersehen!']],
   task:'Preséntate en voz alta en alemán. Di tu nombre, pregunta el nombre de otra persona, saluda formalmente y despídete.',
   selfCheck:['He usado Ich heiße… o Mein Name ist…','He distinguido du de Sie.','He incluido un saludo y una despedida.']
  },
  {
   vocabulary:[['die Familie','la familia'],['der Vater','el padre'],['die Mutter','la madre'],['der Bruder','el hermano'],['die Schwester','la hermana'],['das Kind','el niño / la niña'],['alt','años de edad / viejo'],['wohnen','vivir / residir']],
   dialogue:[['Mia','Hast du Geschwister?'],['Tom','Ja, ich habe einen Bruder und eine Schwester.'],['Mia','Wie alt ist dein Bruder?'],['Tom','Er ist zwölf Jahre alt.'],['Mia','Wo wohnt deine Familie?'],['Tom','Wir wohnen in Hamburg.']],
   task:'Describe a dos personas de tu familia. Incluye parentesco, edad y ciudad donde viven.',
   selfCheck:['He usado mein / meine correctamente.','He expresado la edad con ist … Jahre alt.','He usado wohnen para indicar residencia.']
  },
  {
   vocabulary:[['die Uhr','el reloj / la hora'],['um sieben Uhr','a las siete'],['halb neun','ocho y media'],['am Montag','el lunes'],['aufstehen','levantarse'],['frühstücken','desayunar'],['arbeiten','trabajar'],['schlafen','dormir']],
   dialogue:[['Lea','Wann stehst du auf?'],['Ben','Ich stehe um sieben Uhr auf.'],['Lea','Und wann beginnt die Arbeit?'],['Ben','Um halb neun.'],['Lea','Was machst du am Abend?'],['Ben','Ich lerne Deutsch und gehe um zehn Uhr schlafen.']],
   task:'Explica tu rutina de un día normal usando al menos cuatro horas y tres verbos de actividad.',
   selfCheck:['He colocado el prefijo separable al final: stehe … auf.','He interpretado halb neun como 8:30.','He usado um + hora para indicar cuándo ocurre algo.']
  },
  {
   vocabulary:[['Ich möchte …','Quisiera …'],['Was kostet das?','¿Cuánto cuesta?'],['die Rechnung','la cuenta'],['das Wasser','el agua'],['der Tee','el té'],['links','izquierda'],['rechts','derecha'],['geradeaus','todo recto']],
   dialogue:[['Kellnerin','Guten Tag! Was möchten Sie?'],['Gast','Ich möchte einen Tee und ein Wasser, bitte.'],['Kellnerin','Gern. Noch etwas?'],['Gast','Nein, danke. Was kostet das?'],['Kellnerin','Das macht fünf Euro.'],['Gast','Bitte schön. Danke!']],
   task:'Simula que pides algo en una cafetería y luego pregunta cómo llegar a una estación. Usa fórmulas corteses.',
   selfCheck:['He usado Ich möchte… para pedir.','He usado bitte y danke.','He comprendido links, rechts y geradeaus.']
  }
 ]
 ,
 A2:[
  {
   vocabulary:[['gestern','ayer'],['letzte Woche','la semana pasada'],['die Reise','el viaje'],['besuchen','visitar'],['erleben','vivir / experimentar'],['gefahren','viajado / ido en vehículo'],['gesehen','visto'],['gekocht','cocinado']],
   dialogue:[['Nora','Was hast du am Wochenende gemacht?'],['David','Ich habe meine Großeltern besucht.'],['Nora','Wie bist du dorthin gefahren?'],['David','Ich bin mit dem Zug gefahren.'],['Nora','Habt ihr zusammen gekocht?'],['David','Ja, wir haben ein neues Rezept ausprobiert.']],
   task:'Cuenta una experiencia del fin de semana. Incluye cuándo ocurrió, adónde fuiste, cómo viajaste y qué hiciste.',
   selfCheck:['He formado el Perfekt con haben o sein.','He colocado el Partizip II al final.','He usado al menos tres expresiones temporales.']
  },
  {
   vocabulary:[['die Wohnung','el apartamento'],['das Zimmer','la habitación'],['die Küche','la cocina'],['das Badezimmer','el baño'],['der Schreibtisch','el escritorio'],['neben','al lado de'],['zwischen','entre'],['gegenüber','enfrente de']],
   dialogue:[['Mara','Wie gefällt dir die neue Wohnung?'],['Jonas','Sehr gut. Das Wohnzimmer ist hell und groß.'],['Mara','Wo steht dein Schreibtisch?'],['Jonas','Er steht neben dem Fenster.'],['Mara','Und wo hängt das Bild?'],['Jonas','Es hängt an der Wand über dem Sofa.']],
   task:'Describe una habitación de tu casa y explica dónde están tres objetos. Después, indica dónde colocarías otro objeto.',
   selfCheck:['He distinguido Wo? (dativo) y Wohin? (acusativo).','He usado stehen, liegen o hängen.','He descrito posiciones con dos preposiciones.']
  },
  {
   vocabulary:[['der Bahnhof','la estación'],['die Fahrkarte','el billete'],['der Anschluss','la conexión / enlace'],['umsteigen','hacer transbordo'],['einsteigen','subir al transporte'],['aussteigen','bajarse'],['die Verspätung','el retraso'],['die Unterkunft','el alojamiento']],
   dialogue:[['Reisende','Entschuldigung, fährt dieser Zug nach Köln?'],['Mitarbeiter','Ja, aber Sie müssen in Dortmund umsteigen.'],['Reisende','Wie viel Zeit habe ich dort?'],['Mitarbeiter','Sie haben zehn Minuten. Gleis vier.'],['Reisende','Hat der Zug Verspätung?'],['Mitarbeiter','Nein, er fährt pünktlich ab.']],
   task:'Representa una consulta en una estación: pregunta por el destino, el andén, un transbordo y un posible retraso.',
   selfCheck:['He usado können o müssen con infinitivo al final.','He formulado una pregunta con verbo en segunda posición.','He comprendido el vocabulario de transporte.']
  },
  {
   vocabulary:[['die Kopfschmerzen','el dolor de cabeza'],['sich ausruhen','descansar'],['solltest','deberías'],['besser als','mejor que'],['schlechter als','peor que'],['der Termin','la cita'],['vorhaben','tener pensado'],['die Bewegung','el movimiento / ejercicio']],
   dialogue:[['Emil','Wie fühlst du dich heute?'],['Sara','Ich habe Kopfschmerzen und bin müde.'],['Emil','Du solltest dich ausruhen und Wasser trinken.'],['Sara','Gute Idee. Hast du heute etwas vor?'],['Emil','Ich wollte joggen, aber heute bin ich zu müde.'],['Sara','Dann kannst du morgen gehen. Ein Spaziergang ist heute besser als Joggen.']],
   task:'Explica cómo te sientes en una situación cotidiana, pide o da un consejo y compara dos planes posibles.',
   selfCheck:['He usado solltest para aconsejar.','He formado correctamente un comparativo.','He expresado un plan con vorhaben.']
  }
 ]
};
