/* Resumen práctico Clase B.
   Fuente: "Libro para la Conducción en Chile", CONASET, edición febrero 2026 (pag = página del libro).
   Cada bloque tiene un id; cada pregunta de preguntas.js apunta a un bloque y a la línea exacta. */
(function () {
  const caps = [];
  const cap = (id, t, doble, intro, bloques) => caps.push({ id, t, doble, intro, bloques });
  const b = (id, t, pag, items, o = {}) => ({ id, t, pag, items, ...o });

  cap('alcohol', 'Alcohol y drogas', true, 'Aquí salen preguntas que valen 2 puntos. Apréndete los dos números y las sanciones.', [
    b('alc-tasas', 'Los límites', 50, [
      'La <b>única tasa segura</b> para conducir es 0. Si bebes, no conduces.',
      'Con 0,3 a 0,5 g/l el riesgo de siniestro es <b>el doble</b>.',
      'Con 0,5 a 0,8 g/l el riesgo es <b>cinco veces mayor</b>.',
      'La <b>Ley Tolerancia Cero</b> (2012) bajó los límites y subió las sanciones.'
    ], {
      tabla: [['Estado', 'Alcohol en la sangre', 'Sanción'],
        ['Bajo la influencia', '0,31 a 0,79 gramos por mil', 'Multa y suspensión de licencia'],
        ['Estado de ebriedad', '0,8 gramos por mil o más', 'Multa, suspensión o cancelación y cárcel']],
      widget: 'alcohol', truco: 'Influencia empieza en <b>0,3</b>. Ebriedad empieza en <b>0,8</b>.'
    }),
    b('alc-sanciones', 'Cuánto tiempo pierdes la licencia', 50, [
      'La <b>Ley Emilia</b> (2014) castiga con al menos un año de cárcel efectiva a quien, en estado de ebriedad, causa lesiones gravísimas o muerte.',
      'Negarse sin justificación al alcotest después de un siniestro también se sanciona con multa, suspensión y cárcel.'
    ], {
      tabla: [['Situación', 'Suspensión'],
        ['Bajo la influencia, sin daños, primera vez', '3 meses'],
        ['Bajo la influencia, con lesiones gravísimas o muerte', '3 a 5 años'],
        ['Ebriedad, primera vez', '2 años'],
        ['Ebriedad, segunda vez', '5 años'],
        ['Ebriedad, tercera vez', 'Cancelación de la licencia'],
        ['Ebriedad con lesiones gravísimas o muerte', 'Inhabilidad de por vida']],
      truco: 'Ebriedad: <b>2 años, 5 años, chao licencia</b>.'
    }),
    b('alc-efectos', 'Qué te hace el alcohol', 51, [
      'Lo primero que falla es la atención, la percepción y el juicio. La parte motriz falla después, cuando ya vas mal.',
      'Desde 0,1 gramo por mil ya cambia la conducta: baja la inhibición y <b>sobreestimas tu capacidad</b>.',
      'Disminuye la <b>visión periférica</b> sin que te des cuenta. Con más alcohol aparece visión doble.',
      'Aumenta el <b>tiempo de reacción</b>, así que necesitas más metros para detenerte.'
    ]),
    b('alc-factores', 'Por qué sube más o menos', 52, [
      'Se detecta en la sangre a los <b>5 minutos</b> de beber.',
      'Llega a su máximo <b>1 hora</b> después de beber, en promedio.',
      'El cuerpo elimina solo <b>0,10 a 0,15 g/l por hora</b>.',
      'Nada acelera la eliminación: ni café, ni ducha fría, ni ejercicio, ni dulces.',
      'Dormir pocas horas no garantiza haber eliminado todo el alcohol.',
      'A menor peso corporal, mayor alcoholemia con la misma cantidad.',
      'Con igual peso y cantidad, es más probable que una mujer tenga una tasa más alta que un hombre.',
      'Comer reduce el paso del alcohol a la sangre. Las bebidas con gas aumentan la absorción.',
      'Lo sienten más los menores de 18 y los mayores de 65 años.'
    ]),
    b('alc-drogas', 'Otras drogas', 53, [
      '<b>Marihuana:</b> altera el cálculo de distancias y velocidad, alarga el tiempo de reacción y da sueño.',
      '<b>Cocaína:</b> vuelve más competitivo, agresivo e impulsivo, y hace sobreestimar las capacidades.',
      '<b>Éxtasis:</b> aumenta la sensibilidad a la luz y los deslumbramientos.',
      'Conducir bajo la influencia de drogas suspende la licencia por 2 años la primera vez.'
    ])
  ]);

  cap('velocidad', 'Velocidad y distancias', true, 'También vale doble. Si entiendes la regla del cuadrado, respondes varias preguntas seguidas.', [
    b('vel-limites', 'Límites de velocidad', 96, [
      'La velocidad siempre debe ser <b>razonable y prudente</b>: poder detenerte dentro de la distancia que alcanzas a ver.',
      'Una señal en la vía puede cambiar estos límites.'
    ], {
      tabla: [['Dónde o quién', 'Máximo'],
        ['Zona urbana', '50 km/h'],
        ['Zona rural, una pista por sentido', '100 km/h'],
        ['Zona rural, dos o más pistas por sentido', '120 km/h'],
        ['Buses, camiones y transporte escolar', '90 km/h'],
        ['Buses interurbanos', '100 km/h'],
        ['Fuera de un colegio, a la entrada o salida de clases', '30 km/h'],
        ['Zona de Tránsito Calmado', '40, 30 o 20 km/h, según la señal']],
      truco: 'Ciudad <b>50</b>, una pista <b>100</b>, dos pistas <b>120</b>, colegio <b>30</b>.'
    }),
    b('vel-reducir', 'Cuándo bajar la velocidad sí o sí', 96, [
      'Con mala visibilidad, por mal tiempo o poca luz.',
      'Al acercarte a una curva o a la cima de una cuesta.',
      'En caminos angostos o sinuosos y con pavimento resbaladizo.',
      'Al acercarte a un bus o transporte escolar detenido con pasajeros. Si es escolar, detente si es necesario.',
      'Cerca de niños, plazas y juegos infantiles, y cuando hay animales en el camino.',
      'Al pasar por trabajos en la vía o por un siniestro.'
    ]),
    b('vel-detencion', 'Distancia de detención', 23, [
      'Distancia de <b>detención = reacción + frenado</b>.',
      '<b>Distancia de reacción:</b> lo que avanzas desde que ves el peligro hasta que pisas el freno. Ahí el auto mantiene su velocidad.',
      'Un tiempo de reacción normal es <b>1 segundo</b>.',
      'Truco: para la reacción, <b>primera cifra de la velocidad × 3</b>. A 90 km/h son 9 × 3 = 27 metros. Sobre 100 usa las dos primeras cifras.',
      '<b>Distancia de frenado:</b> desde que pisas el freno hasta detenerte. Depende de velocidad, calzada, pendiente, frenos, neumáticos y forma de frenar.',
      'A 50 km/h necesitas unos <b>25 metros</b> para detenerte con pavimento seco. A 100 km/h, unos <b>80 metros</b>.'
    ], { widget: 'frenado' }),
    b('vel-cuadrado', 'La regla del cuadrado', 24, [
      'La distancia de frenado crece <b>al cuadrado</b> con la velocidad.',
      'Velocidad × 2: el frenado aumenta <b>4 veces</b>.',
      'Velocidad × 3: el frenado aumenta <b>9 veces</b>.',
      'La energía del movimiento también aumenta 4 veces si duplicas la velocidad.',
      'En curva, la <b>fuerza centrífuga</b> te saca hacia afuera. Crece con la velocidad y con lo cerrada que sea la curva.',
      'Curvas: frena <b>antes</b> de entrar y acelera suavemente al salir.'
    ], { truco: 'De 40 a 120 km/h es × 3, entonces 3 × 3 = <b>9 veces</b> más frenado.' }),
    b('vel-seguimiento', 'Distancia con el auto de adelante', 87, [
      'En carretera, los metros de distancia equivalen a tu velocidad: a 80 km/h, unos <b>80 metros</b>. En ciudad puede ser la mitad.',
      '<b>Regla de los tres segundos:</b> elige un punto fijo. Si pasas por él antes de contar tres segundos, vas muy cerca.',
      'Con lluvia o mal camino, agrega más tiempo.',
      'Los choques en serie ocurren por guardar una distancia demasiado corta.',
      'Detenido en un semáforo, deja espacio para ver los neumáticos traseros del auto de adelante.'
    ]),
    b('vel-vision', 'La velocidad engaña a tus ojos', 44, [
      '<b>Visión de túnel:</b> a mayor velocidad, menor campo visual. A 35 km/h ves unos 100°. A 130 km/h, solo unos 30°.',
      'Después de un rato en autopista sientes que vas más lento de lo que vas. Mira el <b>velocímetro</b>.',
      'Con dos autos de frente, el punto real de cruce suele estar <b>más cerca de ti</b> si el otro va más rápido.',
      'Dos vehículos que van uno hacia el otro se acercan a la <b>suma</b> de sus velocidades.'
    ]),
    b('vel-impacto', 'Atropellos y velocidad', 8, [
      'A 30 km/h o menos, un peatón tiene <b>90%</b> de posibilidades de sobrevivir.',
      'A 45 km/h o más, tiene menos del 50%. A 65 km/h, lo más probable es que muera.',
      'De 30 a 50 km/h, la probabilidad de muerte del peatón se multiplica por <b>ocho</b>.',
      'La falla humana está en más del <b>90%</b> de los siniestros.'
    ])
  ]);

  cap('proteccion', 'Cinturón, casco y niños', true, 'El tercer tema de doble puntaje: cinturón, airbag, casco y sillas para niños.', [
    b('pro-cinturon', 'Cinturón de seguridad', 26, [
      'Lo usan <b>todas</b> las personas del auto, adelante y atrás, incluso en viajes cortos.',
      'En asientos traseros es obligatorio si el vehículo es del año <b>2002 o posterior</b>.',
      'Banda del pecho: sobre la <b>clavícula</b>, entre hombro y cuello, y por el centro del pecho.',
      'Banda de abajo: sobre los <b>huesos de la cadera</b>, nunca sobre el abdomen.',
      'En el embarazo <b>también se usa</b>, con la banda inferior por debajo del abdomen.',
      'Nunca dos personas con un mismo cinturón.',
      'Después de un siniestro puede quedar dañado: revísalo y <b>reemplázalo</b>.',
      'Si alguien no lo usa, tiene el doble de probabilidad de morir en un siniestro.',
      'Quien viaja atrás sin cinturón puede salir impulsado y herir a los de adelante.'
    ], { tabla: [['Chocar sin cinturón a…', 'Es como caer desde…'], ['50 km/h', 'un 4° piso'], ['70 km/h', 'un 7° piso'], ['90 km/h', 'un 11° piso']] }),
    b('pro-submarino', 'Efecto submarino', 28, [
      '<b>Efecto submarino:</b> en una frenada brusca, el cuerpo se desliza por debajo de la banda abdominal.',
      'Se evita sin reclinar mucho el asiento, con el cinturón bien tenso, sin ropa voluminosa y sin cojines ni toallas.'
    ]),
    b('pro-airbag', 'Airbag y apoyacabezas', 30, [
      'El airbag <b>no reemplaza</b> al cinturón. Sin cinturón puede causarte graves lesiones, porque se infla a hasta 300 km/h.',
      'Airbag y cinturón son <b>seguridad pasiva</b>: reducen las consecuencias del siniestro.',
      'Frenos, neumáticos y luces son <b>seguridad activa</b>: ayudan a evitar el siniestro.',
      'El apoyacabezas evita el <b>efecto latigazo</b> en un choque por atrás.',
      'Su borde superior va entre la altura de los ojos y la parte alta de la cabeza, a no más de <b>4 cm</b>.'
    ], { truco: '<b>A</b>ctiva = <b>a</b>ntes del choque. <b>P</b>asiva = <b>p</b>rotege en el choque.' }),
    b('pro-ninos', 'Niñas y niños en el auto', 73, [
      'Menores de <b>12 años</b> van siempre en el asiento trasero. Excepción: vehículos de cabina simple.',
      'La silla (SRI) es obligatoria hasta los <b>8 años inclusive</b>, o hasta 135 cm de estatura y 33 kg.',
      'No cumplir es falta <b>gravísima</b>: multa de 1,5 a 3 UTM y suspensión de 5 a 45 días.',
      'La responsabilidad es de la <b>persona que conduce</b>.',
      'Se usa desde el primer viaje, al salir del centro de salud donde nace.',
      'Conviene instalarla <b>a contramarcha</b> (mirando hacia atrás) el mayor tiempo posible, mínimo hasta los 2 años.',
      'Se fija con ISOFIX, LATCH o cinturón. Bien instalada, basta con un sistema.',
      'En cabina simple, la silla adelante exige <b>desactivar el airbag</b>.',
      'Activa el seguro para niños de las puertas, así no se abren desde adentro.'
    ], { truco: '<b>12</b> años para ir adelante. <b>8</b> años inclusive con silla.' }),
    b('pro-casco', 'Casco', 71, [
      'El casco es el principal elemento de seguridad de ciclistas. Reduce hasta <b>tres veces</b> la probabilidad de lesiones en la cabeza.',
      'En un siniestro, <b>nunca le quites el casco</b> a una persona lesionada: podrías dañar su columna cervical.'
    ])
  ]);

  cap('senales', 'Señales y semáforos', false, 'Reconoce la señal por su forma y color antes de leerla.', [
    b('sen-colores', 'Forma y color', 80, [
      '<b>Reglamentarias:</b> círculo con borde rojo. Prohíben, restringen u obligan. No cumplirlas es infracción.',
      '<b>Advertencia de peligro:</b> rombo amarillo con símbolo negro.',
      '<b>Transitorias:</b> color naranja, por trabajos en la vía. La primera que avisa es amarilla.',
      '<b>Informativas:</b> verdes en caminos, azules en autopistas y café para atractivos turísticos.',
      'Pasada una señal de advertencia de peligro, evita adelantar.'
    ]),
    b('sen-jerarquia', 'Quién manda', 77, [
      'Si hay indicaciones distintas, <b>Carabineros manda</b> por sobre el semáforo y las señales.'
    ], {
      figs: [['car:frente', 'De frente o de espalda', 'Detenerse.'], ['car:brazo', 'Brazo en alto', 'Advertencia: quien está detenido se prepara y quien tiene vía libre se detiene.'], ['car:costado', 'De costado', 'Puedes avanzar.']],
      truco: 'Si le ves el <b>pecho o la espalda</b>, paras. Si le ves el <b>costado</b>, pasas.'
    }),
    b('sen-semaforo', 'Semáforo', 78, [
      'Con luz verde, no avances si al otro lado del cruce no tienes al menos <b>10 metros</b> libres.',
      'Si viras con verde, los peatones y ciclistas que cruzan tienen preferencia.',
      'Pasar con luz roja es infracción <b>gravísima</b>.'
    ], {
      figs: [['sem:verde', 'Verde', 'Puedes pasar si el cruce está despejado.'], ['sem:amarilla', 'Amarilla', 'Detente antes del cruce. Si ya no puedes parar con seguridad, sigue con precaución.'], ['sem:roja', 'Roja', 'Detente antes de la línea.'],
        ['sem:roja-int', 'Roja intermitente', 'Ceda el paso: cruza cuando verifiques que no viene nadie que lo haga riesgoso.'], ['sem:amarilla-int', 'Amarilla intermitente', 'Peligro: acércate a velocidad reducida y sigue con precaución.'], ['sem:flecha', 'Roja con flecha verde', 'Avanza solo hacia donde indica la flecha, con cuidado.']]
    }),
    b('sen-prioridad', 'Señales de prioridad', 84, [
      '<b>PARE:</b> detente siempre, por completo, y sigue solo cuando no haya riesgo.',
      '<b>CEDA EL PASO:</b> reduce la velocidad y detente solo si es necesario.',
      'No respetar un PARE es <b>gravísima</b>, igual que la luz roja.'
    ], { senales: ['pare', 'ceda', 'pare_ninos', 'pref_contrario'] }),
    b('sen-prohibicion', 'Señales de prohibición', 150, [
      'La barra roja en diagonal significa <b>prohibido</b>.'
    ], { senales: ['no_entrar', 'no_izq', 'no_der', 'no_u', 'no_adelantar', 'no_cambiar', 'no_bloquear', 'silencio', 'no_carga', 'no_bici', 'no_moto', 'no_peatones'] }),
    b('sen-obligacion', 'Restricción y obligación', 151, [
      'Círculo rojo <b>sin</b> barra: es un límite o una obligación.',
      'Círculo azul: obligación de paso o vía segregada.'
    ], { senales: ['vel_max', 'vel_min', 'zona30', 'peso_max', 'altura_max', 'ancho_max', 'fin_restriccion', 'mantenga_derecha', 'direccion', 'ambos_sentidos', 'transito_peatones', 'luces', 'cadenas', 'paso_der', 'paso_izq', 'minirrotonda', 'segregada', 'solo_buses', 'virar_roja', 'un_sentido'] }),
    b('sen-advertencia', 'Advertencia de peligro', 153, [
      'Todas avisan de un riesgo más adelante: baja la velocidad y prepárate.'
    ], { senales: ['curva_der', 'curva_cerrada', 'curva_muy', 'zona_curvas', 'bajada', 'subida', 'tunel', 'angosta', 'angosta_der', 'ensancha', 'puente_angosto', 'resalto', 'baden', 'gravilla', 'derrumbes', 'resbaladizo', 'viento', 'peligro', 'rotonda', 'cruce', 'cruce_t', 'dos_sentidos', 'ciclistas', 'animales', 'zona_peatones', 'prox_cebra', 'escuela', 'ninos', 'prox_semaforo', 'prox_pare', 'prox_ceda'] }),
    b('sen-informativas', 'Informativas', 81, [
      'Orientan: destinos, distancias, servicios y turismo.'
    ], { senales: ['info_verde', 'info_azul', 'turistica'] }),
    b('sen-transitorias', 'Transitorias', 160, [
      'Naranjas mientras duran los trabajos. Modera la velocidad.'
    ], { senales: ['trabajos', 'banderero', 'desvio'] })
  ]);

  cap('demarcaciones', 'Líneas en el suelo', false, 'La regla base: segmentada se puede, continua no.', [
    b('dem-lineas', 'Líneas centrales', 82, [
      'En la línea mixta solo puede cruzar quien tiene la <b>segmentada de su lado</b>.',
      'No circules por la berma. Solo en zona rural y por emergencia puedes detenerte en ella.',
      'En caminos de montaña con nieve, las líneas pueden ser <b>amarillas</b>.'
    ], { figs: [['dia:segmentada', 'Segmentada', 'Puedes cruzarla si es seguro y avisas.'], ['dia:continua', 'Continua', 'No se cruza: falta visibilidad o seguridad.'], ['dia:mixta', 'Mixta', 'Cruza solo quien tiene la segmentada de su lado.']] }),
    b('dem-cruces', 'Marcas en los cruces', 83, [
      'En el paso de cebra <b>siempre</b> tiene prioridad el peatón.',
      'La línea de detención existe aunque no esté pintada: a no menos de <b>1 metro</b> antes del paso de peatones.',
      'Cuadrícula amarilla: entra solo si hay espacio para salir del cruce.',
      'Franja <b>amarilla continua</b> en la solera: prohibido estacionar.',
      'No circules ni estaciones sobre las zonas achuradas.',
      'La zona entre la línea de detención y el paso de peatones puede ser de espera para bicicletas y motos.'
    ], { figs: [['dia:cebra', 'Paso de cebra', 'Peatón por cruzar: te detienes.'], ['dia:nobloquear', 'No bloquear', 'Entras solo si puedes salir.'], ['dia:amarilla', 'Solera amarilla', 'No estacionar.']] })
  ]);

  cap('prioridad', 'Quién pasa primero', false, 'Orden mental: Carabineros, semáforo, señal y, si no hay nada, la derecha.', [
    b('pri-cruce', 'Cruces', 84, [
      'Cruce sin semáforo, señal ni Carabinero: pasa quien viene por tu <b>derecha</b>.',
      'Al virar <b>pierdes toda preferencia</b> frente a vehículos y peatones.',
      'Si viras a la izquierda, cede a quien viene de frente.',
      'En <b>rotonda</b>, la preferencia es de quien ya circula dentro.',
      'En zona rural, quien viene por la vía secundaria cede a la <b>vía principal</b>.',
      'Ceder el paso es que el otro no tenga que cambiar su velocidad ni su trayectoria.'
    ], { figs: [['dia:derecha', 'Sin señales', 'A viene por tu derecha: pasa primero.'], ['dia:izquierda', 'Viras a la izquierda', 'A sigue derecho: pasa primero.']] }),
    b('pri-otros', 'Otros casos en que cedes', 85, [
      'Al salir de una casa, inmueble o estacionamiento, cedes a vehículos, ciclistas y peatones.',
      'Al ponerte en marcha tras una detención, también cedes.',
      'Si tu pista se bloquea y debes cambiarte, no tienes prioridad.',
      'Si el obstáculo está en tu lado, dejas pasar a quien viene de frente.',
      'Ante peatón que se dispone a cruzar en un paso de cebra, te detienes.'
    ]),
    b('pri-emergencia', 'Vehículos de emergencia', 85, [
      'Con luces o sirena, <b>les cedes el paso</b>: muévete hacia un lado y detente si es necesario.',
      'Son vehículos de emergencia los de Carabineros, PDI, Bomberos y ambulancias.',
      'Si vas por una pista demarcada para ellos, abandónala apenas sea seguro.'
    ])
  ]);

  cap('maniobras', 'Adelantar, virar y cambiar de pista', false, 'La secuencia de siempre: espejo, señalización, maniobra.', [
    b('man-senalizar', 'Señalizar', 86, [
      'Secuencia: <b>espejo, señalización, maniobra</b>.',
      'Para virar, señaliza al menos <b>30 metros</b> antes. En carretera a 100 km/h, unos 300 a 400 metros.',
      'Señalizar no te da preferencia ni te libera de tener precaución.',
      'Sin intermitente, avisa virajes y cambios de pista con el <b>brazo izquierdo</b>: horizontal es viraje a la izquierda, en ángulo hacia arriba es a la derecha y hacia abajo es detención.',
      'La bocina solo sirve para <b>prevenir un siniestro</b>. Nunca en túneles ni cerca de ciclistas o animales.',
      'Antes de cambiar de pista, mira los espejos y <b>por sobre el hombro</b>: existen puntos ciegos.',
      'No puedes cruzar dos pistas de una vez: pasas a la vecina, no directo a una tercera.'
    ], {
      figs: [['bra:izquierda', 'Hacia la izquierda', 'Brazo horizontal: viras o te cambias a la izquierda.'], ['bra:derecha', 'Hacia la derecha', 'Brazo en ángulo recto hacia arriba: viras o te cambias a la derecha.'], ['bra:abajo', 'Freno', 'Brazo hacia abajo: bajas la velocidad o te detienes.']],
      truco: 'El brazo sale por la ventana izquierda. Si apunta a la izquierda, vas a la <b>izquierda</b>. Para la <b>derecha</b> no alcanza a apuntar, así que sube.'
    }),
    b('man-adelantar', 'Adelantar', 103, [
      'Siempre por la <b>izquierda</b>.',
      '<b>Adelantar</b> es cruzar el eje de la calzada. <b>Sobrepasar</b> es pasar sin cruzarlo.',
      'Prohibido en puentes, túneles, viaductos y cruces ferroviarios, y desde <b>200 metros</b> antes.',
      'Prohibido cerca de una curva, de la cima de una cuesta, y en cruces o pasos peatonales sin semáforo.',
      'No adelantes si quien va adelante ya señalizó que va a adelantar, o si te están adelantando.',
      'Por la derecha solo en dos casos: el de adelante vira a la izquierda, o hay <b>tres o más pistas</b> urbanas en tu sentido.',
      'No sobrepases el límite de velocidad ni uses la berma para pasar.',
      'Vuelve a tu pista cuando veas al vehículo adelantado en el <b>espejo interior</b>.',
      'Si te adelantan: mantente a la derecha y <b>no aceleres</b>.'
    ], { truco: '<b>200 metros</b> sirve para tres cosas: no adelantar, no virar en U y cruce ferroviario.' }),
    b('man-virar', 'Virar', 91, [
      'A la derecha: pégate al borde derecho. A la izquierda: acércate al eje de la calzada.',
      'Mientras esperas para virar a la izquierda, deja las ruedas <b>rectas, hacia adelante</b>. Si te chocan por atrás, no te lanzan contra el tránsito.',
      'Antes de virar a la derecha, revisa que no vengan ciclistas.',
      'No adelantes a un ciclista justo antes de un cruce si vas a virar a la derecha.'
    ]),
    b('man-u', 'Viraje en U y retroceso', 94, [
      'Prohibido virar en U en intersecciones, en pasos de peatones y a menos de <b>200 metros</b> de curvas, cimas, cruces ferroviarios, puentes o túneles.',
      'Tampoco con línea central continua.',
      'Marcha atrás solo para mantener la circulación, incorporarte o estacionar.',
      'No retrocedas en un cruce, aunque hayas pasado la línea, salvo que Carabineros lo indique.'
    ]),
    b('man-pistas', 'Pistas y rotondas', 90, [
      'Circula por la mitad <b>derecha</b> de la calzada.',
      'No uses pistas solo bus ni ciclovías. Con línea discontinua puedes entrar a la pista de buses solo para virar.',
      'En rotonda, señaliza a la derecha apenas pases la salida <b>anterior</b> a la tuya.',
      'Las <b>pistas de emergencia</b> en bajadas fuertes son para vehículos sin frenos.',
      'Una X roja sobre la pista indica que está cerrada.'
    ]),
    b('man-encuentro', 'Alguien viene de frente', 99, [
      'Si un auto viene por tu lado: frena, avisa con luces y bocina, y muévete a la <b>derecha</b>. Nunca a la izquierda.',
      'En cruces difíciles, mira hacia el borde derecho y no al vehículo que viene.'
    ])
  ]);

  cap('estacionar', 'Estacionar y detenerse', false, 'Casi todo son metros. Memoriza la tabla.', [
    b('est-distancias', 'Metros que debes respetar', 105, [
      'Queda <b>prohibido estacionar</b> a menos de estas distancias.'
    ], {
      tabla: [['A menos de', 'De qué'],
        ['3 metros', 'Puertas de iglesias, colegios, hoteles y salas de espectáculos, en horas de público'],
        ['5 metros', 'Un grifo de incendios'],
        ['10 metros', 'Una esquina'],
        ['10 metros', 'Señales PARE, Ceda el Paso y de advertencia de peligro'],
        ['10 metros', 'Entrada de bomberos, postas y hospitales'],
        ['15 metros', 'Entrada de recintos militares, policiales o de Gendarmería'],
        ['20 metros', 'Paradas de locomoción colectiva'],
        ['20 metros', 'Un cruce ferroviario a nivel']],
      truco: 'Grifo <b>5</b>, esquina <b>10</b>, militares <b>15</b>, micro y tren <b>20</b>.'
    }),
    b('est-como', 'Cómo estacionar bien', 104, [
      'A la <b>derecha</b>, paralelo a la cuneta y a no más de <b>30 cm</b> de ella.',
      'Deja al menos <b>60 cm</b> con los otros vehículos.',
      'En <b>subida</b>: ruedas hacia la calzada. En <b>bajada</b>: ruedas hacia la cuneta.',
      'Motor detenido, vehículo enganchado, freno de mano y sin la llave puesta.',
      'Mira hacia atrás antes de abrir la puerta: puede venir un ciclista.',
      'Nunca dejes niños pequeños ni animales dentro.',
      'En caminos rurales, todo el vehículo queda sobre la berma.',
      'De noche en vía sin alumbrado, deja encendidas las <b>luces de estacionamiento</b>.'
    ], { truco: '<b>B</b>ajada, <b>b</b>orde: ruedas a la cuneta.' }),
    b('est-prohibido', 'Donde nunca', 104, [
      'No te detengas ni estaciones en aceras, pasos de peatones, cruces, ciclovías, puentes, túneles ni en doble fila.',
      'Tampoco en calzadas o bermas de caminos con dos o más pistas por sentido.',
      'No estaciones frente a la puerta de un garaje.'
    ]),
    b('est-senales', 'Señales de estacionamiento', 105, [
      'Una sola barra: no estacionar, pero puedes detenerte lo mínimo para tomar o dejar pasajeros.',
      'Dos barras (X): no estacionar <b>ni detenerse</b>.',
      'En un lugar reservado puedes detenerte si te quedas en el auto y lo retiras cuando llegue el titular.'
    ], { senales: ['no_estacionar', 'no_detener', 'estac_ok', 'estac_reservado'] }),
    b('est-panne', 'Si quedas en panne', 106, [
      'Pon los <b>dispositivos reflectantes</b> y enciende las luces de advertencia de peligro.',
      'Si bajas, usa siempre <b>chaleco de alta visibilidad</b> amarillo.'
    ]),
    b('fer-cruce', 'Cruce ferroviario', 107, [
      '<b>Detente siempre</b>, mira a ambos lados y escucha. Apaga la radio.',
      'El tren tiene siempre la preferencia: a 100 km/h necesita 800 a 1.000 metros para frenar.',
      'Luz blanca no garantiza que sea seguro: el sistema puede fallar.',
      'Cruza solo si hay espacio al otro lado. Si ya empezaste y suena la alarma, <b>no te detengas</b>.',
      'Si el auto se descompone en la vía, <b>primero saca a las personas</b>.',
      'No adelantes en el cruce ni a menos de 200 metros.'
    ], { senales: ['ffcc_sin', 'ffcc_con', 'san_andres'] })
  ]);

  cap('luces', 'Luces, noche y clima', false, 'Ver y que te vean.', [
    b('luz-cuando', 'Cuándo encender', 110, [
      'Obligatorio desde <b>media hora después</b> de la puesta de sol hasta <b>media hora antes</b> de la salida.',
      'En ciudad: luces <b>bajas</b>. En caminos rurales: luces <b>altas</b>.',
      'En vías interurbanas, siempre encendidas, incluso de día.',
      'Nunca circules solo con luces de estacionamiento.',
      'La luz baja alumbra al menos 50 metros y la alta al menos 150 metros.'
    ]),
    b('luz-encuentro', 'Cambiar altas por bajas', 111, [
      'Cambia a bajas cuando <b>viene alguien de frente</b>, incluido un ciclista.',
      'También a bajas cuando alcanzas a otro vehículo por detrás, para no encandilarlo por el espejo.',
      'Si te encandilan, mira hacia el <b>borde derecho</b> y reduce la velocidad.',
      'Con peatones no es necesario bajar las luces.'
    ]),
    b('luz-ropa', 'Qué tan lejos ves a un peatón', 110, [
      'De noche la ropa cambia todo: lo reflectante se ve mucho antes.'
    ], { tabla: [['Ropa del peatón', 'Con luces bajas', 'Con luces altas'], ['Oscura', '25 m', '150 m'], ['Clara', '60 m', '300 m'], ['Con reflectante', '125 m', '450 m']] }),
    b('luz-tipos', 'Para qué sirve cada luz', 20, [
      'Luces de emergencia: solo si estás detenido por una falla o para avisar de un peligro. No sirven para estacionar mal.',
      '<b>Neblineros:</b> solo con niebla o lluvia torrencial. Apágalos cuando mejore.',
      'Las luces traseras <b>blancas</b> son de retroceso.'
    ]),
    b('cli-lluvia', 'Lluvia y aquaplaning', 120, [
      'Lo más resbaladizo son las <b>primeras gotas</b>, por la mezcla con polvo y aceite.',
      'La distancia de frenado es al menos <b>el doble</b>. Aumenta la separación.',
      '<b>Aquaplaning:</b> una capa de agua separa el neumático del suelo y pierdes dirección y frenos.',
      'Se previene bajando la velocidad y con buenos surcos. Si ocurre, evita frenar o acelerar.',
      'Después de pasar por agua, seca los frenos pisando suave el pedal.',
      'En zona inundada: lento, en primera y a velocidad constante.'
    ]),
    b('cli-nieve', 'Nieve, hielo y viento', 123, [
      'Con nieve <b>baja la adherencia</b>, el auto puede deslizarse y además <b>se ve menos</b>.',
      'Conduce lento y suave, sin movimientos bruscos, con más distancia y sin adelantar.',
      'Si está nevando, no uses luces altas: rebotan en los copos y te encandilan.',
      'Cadenas al menos en las <b>ruedas motrices</b> (las de tracción).',
      'Con hielo, la distancia de frenado puede aumentar hasta <b>10 veces</b>.',
      'Se congelan primero los puentes y las zonas con sombra.',
      'Subiendo con nieve: marcha alta y velocidad constante. Bajando: marcha baja y freno motor.',
      'Viento lateral: baja la velocidad, sujeta firme el volante y corrige contra el viento.'
    ]),
    b('cli-niebla', 'Niebla', 125, [
      'Usa luces <b>bajas</b> y neblineros. Las altas rebotan en la niebla y te encandilan.',
      'Baja la velocidad hasta poder detenerte en lo que alcanzas a ver, y no adelantes.',
      'Guíate por las líneas del pavimento y evita detenerte en la calzada.'
    ])
  ]);

  cap('autopista', 'Autopista, túnel y carga', false, 'Todo pasa más rápido, así que se decide antes.', [
    b('aut-entrar', 'Entrar y circular', 116, [
      'En la <b>pista de aceleración</b> igualas tu velocidad al flujo. La prioridad es de quienes ya van en la autopista.',
      'Si no hay un espacio seguro, espera hasta que aparezca.',
      'Circula por la <b>derecha</b> y usa la izquierda para sobrepasar.',
      'Sin TAG, necesitas otra forma de pago, como el pase diario. Usarla sin pago se sanciona.'
    ]),
    b('aut-salir', 'Salir', 118, [
      'Ubícate a la derecha con anticipación, señaliza y usa la <b>pista de desaceleración</b>.',
      'Mira el velocímetro: 80 km/h pueden parecerte 50.'
    ], { senales: ['balizas'] }),
    b('aut-panne', 'Falla en autopista', 117, [
      'Prohibido detenerse, salvo emergencia u orden de Carabineros. Tampoco se estaciona en la berma.',
      'Llega a la berma, enciende las luces de emergencia y salgan todos por la puerta <b>derecha</b>.',
      'Esperen cerca del vehículo, pero lejos de la calzada y de la berma.',
      'En la calzada de una autopista <b>no pongas triángulos</b> ni intentes reparar.'
    ]),
    b('aut-tunel', 'Túneles', 119, [
      'Luces encendidas antes de entrar, aunque esté iluminado, y sin lentes de sol.',
      'En un atochamiento: luces de emergencia, distancia y motor apagado si estás detenido.',
      'Pide ayuda desde el <b>teléfono SOS</b>: indica dónde estás. El celular no.',
      'Incendio: sal del túnel si puedes. Si no, a la derecha, apaga el motor y <b>abandona el vehículo</b>.'
    ]),
    b('aut-carga', 'Carga y remolque', 113, [
      'Con carga aceleras más lento y necesitas <b>más distancia</b> para frenar y adelantar.',
      'Carga pesada atrás: el volante se siente liviano y el auto gira más de lo esperado.',
      'Clase B permite un remolque que no pese más que el auto y un total de hasta <b>3.500 kg</b>.',
      'Un remolque con capacidad mayor a 750 kg debe tener frenos.',
      'Si el remolque zigzaguea, <b>suelta el acelerador</b> lentamente.'
    ])
  ]);

  cap('vulnerables', 'Peatones, ciclistas y motos', false, 'Quien no tiene carrocería siempre pierde. Tú te adelantas al riesgo.', [
    b('vul-peatones', 'Peatones', 68, [
      'Si un auto está detenido antes de un paso de cebra, <b>baja la velocidad y prepárate para parar</b>: puede haber alguien cruzando.',
      'Al pasar junto a un bus detenido, puede aparecer un peatón por delante o por detrás.',
      'Las personas mayores pueden necesitar unos 4 segundos más para cruzar una calle de 16 metros. No las apures.',
      'Al pasar junto a autos estacionados, deja el espacio de una puerta abierta.'
    ]),
    b('vul-ninos', 'Niñas y niños', 70, [
      'Son impulsivos, no calculan distancia ni velocidad, y su vista se desarrolla por completo recién a los <b>15 años</b>.',
      'Comienzan a actuar con seguridad en el tránsito entre los <b>9 y 12 años</b>.',
      'Extrema el cuidado cerca de colegios, carros de helados y transporte escolar detenido.'
    ]),
    b('vul-ciclistas', 'Ciclistas', 71, [
      'Al pasarlos, deja al menos <b>1,5 metros</b> de distancia lateral.',
      'Las bicicletas, scooters y patines son <b>vehículos</b> y siguen las normas de tránsito.',
      'Brazo izquierdo horizontal: vira a la izquierda. Hacia abajo: se detiene. En ángulo hacia arriba: vira a la derecha.',
      'No circules, te detengas ni estaciones en ciclovías.'
    ]),
    b('vul-motos', 'Motos y animales', 71, [
      'Las motos son difíciles de ver: cuidado especial en las <b>intersecciones</b>.',
      'Al sobrepasar una moto, deja la misma distancia que dejarías a un auto.',
      'Cerca de caballos o ganado, no toques la bocina ni aceleres: se asustan.'
    ])
  ]);

  cap('persona', 'Tú al volante', false, 'Sueño, celular, remedios y emociones.', [
    b('per-sueno', 'Sueño y cansancio', 62, [
      'Descansa 20 a 30 minutos cada <b>2 horas</b> o <b>200 kilómetros</b>.',
      'Si tienes sueño: detente y duerme 20 a 30 minutos. Es lo único que sirve.',
      'Horas críticas: de <b>3 a 5</b> de la madrugada y de <b>14 a 16</b>.',
      '<b>Primeros síntomas:</b> falta de interés, pereza mental y los primeros bostezos.',
      '<b>Síntomas avanzados:</b> boca seca, frío, párpados que se cierran y velocidad irregular.',
      'El <b>insomnio</b> da mucho sueño durante el día, aunque no hayas manejado de noche.',
      '<b>Microsueños:</b> te duermes unos segundos sin darte cuenta.',
      'Café y energéticas ayudan un rato y luego tienen efecto rebote.',
      'El cansancio aumenta el tiempo de reacción, las distracciones y la irritabilidad.',
      'Una comida abundante también da sueño.'
    ], { truco: '<b>2 horas o 200 km</b>, lo que llegue primero.' }),
    b('per-celular', 'Celular: Ley No Chat', 141, [
      'Prohibido manipular el celular <b>incluso detenido</b> en luz roja, taco o PARE.',
      'Solo con <b>manos libres</b>: ambas manos quedan en el volante.',
      'Sujetarlo con el hombro o dejarlo sobre las piernas no es manos libres.',
      'El GPS se programa <b>antes</b> de partir, con el auto estacionado.',
      'Es infracción <b>gravísima</b>.'
    ]),
    b('per-remedios', 'Medicamentos y enfermedades', 60, [
      'Algunos <b>antihistamínicos</b> (para la alergia) equivalen a conducir con 0,5 a 0,8 g/l de alcohol.',
      'Pregunta siempre al médico y no mezcles remedios con alcohol.',
      'Un estornudo de un segundo a 90 km/h son <b>25 metros</b> a ciegas.',
      'Después de un infarto se aconseja esperar 3 meses para conducir.'
    ]),
    b('per-emociones', 'Emociones y presión', 46, [
      'Rabia, estrés y pena reducen la atención. Si no estás bien, no conduzcas.',
      'La <b>presión del grupo</b> puede llevarte a correr riesgos: decide tú.',
      'Los jóvenes tienen más siniestros por poca experiencia y <b>baja percepción del riesgo</b>.',
      'Conducir <b>a la defensiva</b>: anticipar errores ajenos, planificar y frenar a tiempo.'
    ]),
    b('per-vista', 'Vista y percepción', 41, [
      '<b>Percepción selectiva:</b> ves lo que esperas ver. Por eso se te puede pasar una moto o un animal.',
      'Las cosas se descubren con la visión periférica y se reconocen con la directa.',
      'Un objeto con poca luz o focos sucios parece <b>más lejos</b> de lo que está.',
      'Los espejos laterales convexos muestran las cosas más lejos y más pequeñas.'
    ])
  ]);

  cap('mecanica', 'Mecánica básica', false, 'Testigos del tablero, frenos y neumáticos.', [
    b('mec-tablero', 'Tablero', 11, [
      'Luz <b>roja</b>: atención inmediata, avería grave. <b>Amarilla</b>: posible problema, revisar. <b>Verde</b>: algo está funcionando.',
      'Luz de <b>presión de aceite</b>: detén el motor de inmediato.',
      'Tacómetro: revoluciones del motor. Odómetro: distancia recorrida. Velocímetro: velocidad.',
      'Temperatura: C es frío y H es caliente. Combustible: E es vacío y F es lleno.',
      'Si sube la temperatura del motor, detén la marcha.'
    ]),
    b('mec-sistemas', 'Sistemas', 12, [
      'El <b>alternador</b> genera electricidad y la <b>batería</b> la guarda.',
      'Si un accesorio eléctrico deja de funcionar, revisa primero el <b>fusible</b>.',
      'Intermitente que destella más rápido: ampolleta quemada.',
      'El <b>monóxido de carbono</b> no se ve ni se huele. Dolor de cabeza y vómitos: sal a tomar aire.',
      'Embrague pisado de más: menos control del auto.',
      'Amortiguador malo: el auto rebota, se inclina mucho y <b>frena en más metros</b>.',
      'Dirección pesada o auto que se va hacia un lado: revisa dirección y presión de los neumáticos.'
    ]),
    b('mec-frenos', 'Frenos', 16, [
      'Si <b>al frenar</b> el auto se va hacia un lado, los frenos están <b>mal ajustados</b>. Llévalo al mecánico.',
      'El líquido de frenos no se consume: si baja, <b>hay una falla</b>.',
      'Pedal esponjoso o elástico: aire en el sistema.',
      '<b>ABS:</b> evita que las ruedas se bloqueen y te deja controlar la dirección.',
      'Frenada de emergencia <b>con ABS</b>: pisa a fondo y mantén. El pedal vibra y es normal.',
      '<b>Sin ABS</b>: pisa fuerte y, si se bloquean las ruedas, afloja un poco.',
      'El servofreno funciona solo con el motor en marcha.',
      'En bajadas largas usa marcha baja, para no calentar los frenos. Nunca bajes en neutro.'
    ], { truco: 'Se va hacia un lado <b>al frenar</b>: son los frenos. Se va hacia un lado <b>solo al andar</b>: es la dirección o la presión de los neumáticos.' }),
    b('mec-sinfrenos', 'Si te quedas sin frenos', 146, [
      '1) Bombea el pedal. 2) Baja las marchas y frena con el motor. 3) Freno de mano <b>suave y progresivo</b>. 4) Busca una pista de emergencia.',
      'No apagues el motor: puedes perder la dirección asistida.'
    ]),
    b('mec-neumaticos', 'Neumáticos', 18, [
      'Profundidad mínima del surco: <b>1,6 mm</b>. Aconsejable: 3 mm.',
      'La presión se mide <b>en frío</b>, al menos cada dos semanas.',
      'Antes de un <b>viaje largo</b>, revisa siempre la presión.',
      'Con carga muy pesada, sube <b>levemente</b> la presión.',
      'Desgaste al centro: exceso de aire. Desgaste en los bordes: falta de aire.',
      'Se cambian al menos cada <b>5 años</b>, aunque tengan poco uso.',
      'Revienta el <b>trasero</b>: gira el volante hacia donde se va la cola.',
      'Revienta el <b>delantero</b>: sujeta firme el volante y frena suave.'
    ])
  ]);

  cap('emergencia', 'Siniestros y primeros auxilios', false, 'Proteger, avisar y ayudar, sin mover a nadie.', [
    b('eme-obligacion', 'Tu obligación', 136, [
      'En un siniestro con lesionados, con culpa o sin ella: <b>detente, ayuda y avisa</b> a la autoridad.',
      'Darse a la fuga es <b>delito</b>: cárcel efectiva e inhabilidad de por vida.',
      'Llama: <b>131</b> ambulancia, <b>132</b> Bomberos, <b>133</b> Carabineros.',
      'Señaliza el lugar, apaga los motores y que nadie fume.'
    ], { truco: '<b>1</b> salva la vida, <b>2</b> apaga el fuego, <b>3</b> pone orden: 131, 132, 133.' }),
    b('eme-auxilios', 'Primeros auxilios', 137, [
      '<b>No muevas</b> a la persona lesionada, salvo peligro inminente como incendio o atropello.',
      'No le des <b>nada de comer ni beber</b>. Abrígala y no la dejes sola.',
      'Orden <b>XABCDE</b>: hemorragias graves, vía aérea, ventilación, circulación, conciencia y exposición.',
      'Hemorragia: presión directa y firme con un paño limpio.',
      'Vía aérea: maniobra frente-mentón si no responde.'
    ]),
    b('eme-especial', 'Autos eléctricos y cargas peligrosas', 138, [
      'En eléctricos o híbridos nunca toques el cable <b>naranjo</b>: es alto voltaje.',
      'Con carga peligrosa: aléjate, ponte donde el viento no te traiga los gases y no fumes.'
    ])
  ]);

  cap('documentos', 'Documentos e infracciones', false, 'Qué llevar y qué te quita la licencia.', [
    b('doc-papeles', 'Documentos', 139, [
      'Siempre: licencia, <b>permiso de circulación</b>, <b>SOAP</b> y <b>revisión técnica</b> u homologación, todo vigente.',
      'El <b>SOAP</b> cubre muerte y lesiones de personas, sin importar quién tuvo la culpa. No cubre daños a los autos.',
      'El permiso de circulación es anual y se paga en una municipalidad: autos particulares en <b>marzo</b>.',
      'Lleva triángulo, extintor, chaleco reflectante, rueda de repuesto y herramientas.'
    ]),
    b('doc-licencia', 'Tu licencia', 142, [
      'Clase B desde los <b>18 años</b>. Con 17, con autorización y curso en una escuela de conductores.',
      'Con 17 años debes ir con un acompañante adelante que tenga licencia de al menos <b>5 años</b> de antigüedad.',
      'Si tu licencia exige lentes, no puedes conducir sin ellos.',
      'Si repruebas, repites una vez dentro de <b>25 días hábiles</b>.'
    ]),
    b('doc-gravisimas', 'Infracciones gravísimas', 143, [
      'Pasar en rojo o no detenerse en un <b>PARE</b>.',
      'Manipular el <b>celular</b> mientras conduces.',
      'Llevar menores de 12 años adelante, o niños sin su silla.',
      'Conducir <b>sin haber obtenido licencia</b>.',
      'Circular sin patente, o con la patente tapada.',
      'Exceder el límite de velocidad entre <b>20 y 60 km/h</b>.'
    ]),
    b('doc-graves', 'Graves y menos graves', 143, [
      'Grave: no usar <b>cinturón</b>.',
      'Grave: exceder el límite en 11 a 20 km/h.',
      'Grave: adelantar en curva, cuesta, puente, túnel o cruce no regulado.',
      'Grave: conducir contra el sentido del tránsito.',
      'Grave: circular sin SOAP, permiso o revisión técnica vigentes.',
      'Menos grave: exceder el límite hasta en 10 km/h.',
      'Menos grave: no señalizar antes de virar.'
    ]),
    b('doc-suspension', 'Suspensión de licencia', 142, [
      'Dos infracciones graves o gravísimas en <b>12 meses</b> también suspenden la licencia.'
    ], { tabla: [['Falta', 'Suspensión'], ['Exceder el límite en más de 60 km/h', '6 meses'], ['Exceder el límite en más de 20 km/h', '5 a 45 días'], ['Luz roja, PARE, celular o niños sin silla', '5 a 45 días']] })
  ]);

  cap('eficiente', 'Conducción eficiente', false, 'Gastar menos y contaminar menos.', [
    b('efi-tecnicas', 'Cómo gastar menos', 130, [
      'Usa la marcha <b>más alta</b> posible y pocas revoluciones. Acelera suave.',
      'Si te detendrás más de <b>1 minuto</b>, apaga el motor.',
      'Anticipa las frenadas: suelta el acelerador con la marcha puesta.',
      'Neumáticos con poca presión, exceso de peso y bultos en el techo aumentan el consumo.',
      'Un portaequipajes en el techo puede subir el consumo más de <b>20%</b> en carretera.',
      'Enciende el motor sin pisar el acelerador.'
    ]),
    b('efi-humo', 'Qué dice el humo', 147, [
      'Humo <b>negro</b>: mala combustión.',
      'Humo <b>azul</b>: el motor quema aceite.',
      'Humo <b>blanco</b> con motor caliente: entra líquido refrigerante al motor.',
      'El dióxido de carbono contribuye al <b>efecto invernadero</b>.'
    ])
  ]);

  window.RESUMEN = caps;
  window.BLOQUES = {};
  caps.forEach(c => c.bloques.forEach(x => { x.cap = c.id; window.BLOQUES[x.id] = x; }));
  window.LIBRO = 'https://mejoresconductores.conaset.cl/assets/data/pdf/B-ESP/Libro_para_la_conduccion_en_Chile_Clase_B_27-02-2026.pdf';
})();
