/* ============================================================
   QUIZ DEL MUSEO AERONÁUTICO · MARACAY
   Contenido del juego. Edita aquí las preguntas, sin tocar la app.
   Cada pregunta:  cat, zona (0-3), pregunta, opciones[4], correcta,
                   hecho (explicación), img {src, alt, cap}
   ============================================================ */
window.QUIZ_DATA = {
  meta: {
    titulo: 'Quiz del Museo Aeronáutico',
    lugar: 'Maracay · Aragua · Venezuela',
    desde: 1963,
    email: 'info@museoaero.com',
    zonas: [
      'Hangar 1920',
      'Salas de exhibición',
      'Patio de aeronaves',
      'Salón de la Fama'
    ]
  },

  preguntas: [
    {
      cat: 'Historia · 1963',
      zona: 0,
      pregunta: '¿En qué fecha quedó instalado oficialmente el Museo Aeronáutico de Maracay?',
      opciones: [
        '17 de abril de 1920',
        '10 de diciembre de 1963',
        '9 de diciembre de 1976',
        '15 de abril de 1994'
      ],
      correcta: 1,
      hecho: 'Por resolución N.º A-183 del Ministerio de la Defensa, y durante la presidencia de Rómulo Betancourt, el museo abrió en el primer hangar de la aviación venezolana.',
      img: {
        src: 'assets/img/entrada.jpg',
        alt: 'Entrada del Museo Aeronáutico de Maracay, con el cartel sobre el portón',
        cap: 'Entrada principal · Av. 19 de Abril, Maracay'
      }
    },
    {
      cat: 'El museo',
      zona: 0,
      pregunta: '¿Cuál es el nombre oficial del museo, más allá de su nombre popular?',
      opciones: [
        'Museo Aeronáutico Coronel (Av) Luis Hernán Paredes',
        'Museo del Aeropuerto Florencio Gómez',
        'Museo de la Aviación Luis Guillermo Salas',
        'Museo Histórico de la Fuerza Aérea'
      ],
      correcta: 0,
      hecho: 'Lleva el nombre del coronel (Av) Luis Hernán Paredes, quien en 1963 propuso convertir los hangares del antiguo aeropuerto en un museo aeronáutico.',
      img: {
        src: 'assets/img/salon-27n.jpg',
        alt: 'Edificio Salón 27N dentro del conjunto del museo',
        cap: 'Edificio Salón 27N, parte del conjunto museístico'
      }
    },
    {
      cat: 'Los orígenes · 1920',
      zona: 0,
      pregunta: 'Los hangares de 1920 se construyeron para albergar los primeros aviones de la aviación militar venezolana. ¿De qué aparatos franceses se trataba?',
      opciones: [
        'Latécoère 28',
        'Caudron G.3',
        'Morane-Saulnier MS.147',
        'Breguet 14'
      ],
      correcta: 1,
      hecho: 'Venezuela compró tres Caudron G.3 a Francia: fueron los primeros aviones del país. El ejemplar que hoy se exhibe fue restaurado en 1987 y se considera prácticamente operativo.',
      img: {
        src: 'assets/img/caudron.jpg',
        alt: 'Caudron G.3 restaurado, visto de frente con su hélice de madera',
        cap: 'Caudron G.3 restaurado, en exhibición'
      }
    },
    {
      cat: 'Técnica de vuelo',
      zona: 1,
      pregunta: '¿Qué caza de la Segunda Guerra Mundial se hizo famoso por sus alas de «gaviota invertida», que le permitían un tren de aterrizaje corto y una hélice de gran diámetro?',
      opciones: [
        'P-51 Mustang',
        'F4U Corsair',
        'Supermarine Spitfire',
        'Messerschmitt Bf 109'
      ],
      correcta: 1,
      hecho: 'El Vought F4U Corsair adoptó el ala en «W» para alejar del suelo una hélice enorme y acortar las patas del tren de aterrizaje, a cambio de una visibilidad limitada al aterrizar.',
      img: {
        src: 'assets/img/ala-gaviota.svg',
        alt: 'Esquema técnico de un ala en gaviota invertida',
        cap: 'Esquema del ala en gaviota invertida'
      }
    },
    {
      cat: 'Aviación comercial',
      zona: 2,
      pregunta: '¿Qué avión de Aeropostal, pilotado por Paul Vachet en los años treinta, es uno de los pioneros de la aviación comercial venezolana y se conserva en el museo?',
      opciones: [
        'Junkers Ju 52',
        'Douglas DC-3',
        'Lockheed Lodestar',
        'Douglas C-54 Skymaster'
      ],
      correcta: 1,
      hecho: 'El Douglas DC-3 que se exhibe en Maracay luce la librea de Línea Aeropostal Venezolana, la aerolínea nacionalizada durante el gobierno de Juan Vicente Gómez en 1933.',
      img: {
        src: 'assets/img/dc3.jpg',
        alt: 'Douglas DC-3 con librea de Línea Aeropostal Venezolana',
        cap: 'Douglas DC-3 · Línea Aeropostal Venezolana'
      }
    },
    {
      cat: 'Historia · 1958',
      zona: 2,
      pregunta: '¿Qué apodo recibió el Douglas C-54 Skymaster con el que Marcos Pérez Jiménez salió del país el 23 de enero de 1958?',
      opciones: [
        'El Guarito',
        'La Vaca Sagrada',
        'El Río Caroní',
        'El Libertador'
      ],
      correcta: 1,
      hecho: 'El cuatrimotor presidencial —registro 7-AT1 y dos escudos de Venezuela en el fuselaje— despegó de La Carlota a las dos de la madrugada rumbo a Santo Domingo. Hoy se exhibe en el museo.',
      img: {
        src: 'assets/img/hangar-aviones.jpg',
        alt: 'Aeronaves del museo bajo la cubierta del patio de exposición',
        cap: 'Aeronaves en el patio de exposición'
      }
    },
    {
      cat: 'La colección',
      zona: 2,
      pregunta: 'Además de aviones, la colección incluye un autogiro y cuatro helicópteros. ¿Entre qué años fueron volados esos helicópteros por pilotos venezolanos?',
      opciones: [
        'Entre 1920 y 1950',
        'Entre 1945 y 1965',
        'Entre 1950 y 1970',
        'Entre 1960 y 1980'
      ],
      correcta: 0,
      hecho: 'El museo conserva un autogiro y cuatro helicópteros volados por pilotos venezolanos entre 1920 y 1950, junto a más de cuarenta aviones de distintas épocas.',
      img: {
        src: 'assets/img/autogiro.jpg',
        alt: 'Autogiro de la Fuerza Aérea Venezolana con matrícula 1XDT',
        cap: 'Autogiro · Fuerza Aérea Venezolana'
      }
    },
    {
      cat: 'Pioneros',
      zona: 3,
      pregunta: '¿De qué aviador se exhibe en el museo una réplica del avión con el que dio a conocer el Salto Ángel en 1937?',
      opciones: [
        'Paul Vachet',
        'Jimmy Angel',
        'Florencio Gómez',
        'Luis Guillermo Salas'
      ],
      correcta: 1,
      hecho: 'James «Jimmy» Angel mostró al mundo el Salto Ángel —la caída de agua más alta del planeta— tras posarse en el Auyán-tepui en 1937. El museo guarda una réplica de su avión.',
      img: {
        src: 'assets/img/hangar-fachada.jpg',
        alt: 'Fachada del hangar principal del museo, de techo rojo',
        cap: 'Hangar principal, construido en 1920'
      }
    },
    {
      cat: 'La colección',
      zona: 2,
      pregunta: '¿Cuántas aeronaves reúne aproximadamente la colección del museo?',
      opciones: [
        'Alrededor de 15',
        'Alrededor de 25',
        'Más de 40',
        'Más de 200'
      ],
      correcta: 2,
      hecho: 'Son más de 40 aviones de todas las épocas de la aviación venezolana —llegados de las bases aéreas de todo el país— además de helicópteros y autogiros.',
      img: {
        src: 'assets/img/c47.jpg',
        alt: 'Varias aeronaves expuestas juntas en el museo',
        cap: 'Varias aeronaves reunidas en el museo'
      }
    },
    {
      cat: 'Los orígenes · 1920',
      zona: 0,
      pregunta: '¿Qué ingeniero diseñó y construyó los hangares originales del museo, con vigas Howell de madera y láminas de zinc alemán?',
      opciones: [
        'Luis Guillermo Salas, «Mimito»',
        'Luis Hernán Paredes',
        'Florencio Gómez',
        'Paul Vachet'
      ],
      correcta: 0,
      hecho: 'El ingeniero Luis Guillermo Salas, conocido como «Mimito» Salas, levantó los hangares en 1920 en apenas seis meses. El hangar principal es la única edificación original que sigue en pie.',
      img: {
        src: 'assets/img/hangar-1920.jpg',
        alt: 'Vista lateral del hangar histórico de 1920',
        cap: 'Hangar histórico de 1920'
      }
    },
    {
      cat: 'Patrimonio',
      zona: 3,
      pregunta: '¿En qué año el Ejecutivo nacional declaró a estos terrenos «Cuna de la Aviación Venezolana»?',
      opciones: [
        '1920',
        '1963',
        '1969',
        '1994'
      ],
      correcta: 2,
      hecho: 'El decreto N.º 213 del 9 de diciembre de 1969 lo declaró Cuna de la Aviación Venezolana. En 1994 fue Monumento Histórico Nacional y en 1997, patrimonio cultural del estado Aragua.',
      img: {
        src: 'assets/img/entrada.jpg',
        alt: 'Acceso al museo, declarado Cuna de la Aviación Venezolana',
        cap: 'Acceso al museo, Cuna de la Aviación Venezolana'
      }
    },
    {
      cat: 'La colección',
      zona: 1,
      pregunta: 'En la matrícula pintada en varios aviones del museo aparece la sigla FAV. ¿Qué significa?',
      opciones: [
        'Fábrica de Aviones de Venezuela',
        'Fuerza Aérea Venezolana',
        'Flota Aérea de Vuelo',
        'Federación Aeronáutica Venezolana'
      ],
      correcta: 1,
      hecho: 'FAV identifica a la Fuerza Aérea Venezolana, hoy Aviación Militar Bolivariana, institución que gestiona el museo. Las matrículas permiten rastrear la historia operativa de cada aparato.',
      img: {
        src: 'assets/img/sabre.jpg',
        alt: 'Caza North American F-86 Sabre con matrícula de la FAV',
        cap: 'North American F-86K Sabre · FAV'
      }
    },
    {
      cat: 'Sala de jets',
      zona: 2,
      pregunta: 'En la sala de jets, ¿qué bombardero a reacción británico conserva la matrícula 2-A-39?',
      opciones: [
        'English Electric Canberra B.82',
        'Hunting Jet Provost T.52',
        'Aeritalia G.222',
        'Vultee BT-15 Valiant'
      ],
      correcta: 0,
      hecho: 'El Canberra es un bombardero a reacción de origen británico. El ejemplar que se exhibe en Maracay luce la matrícula 2-A-39 de la Fuerza Aérea Venezolana.',
      img: {
        src: 'assets/img/canberra.jpg',
        alt: 'Bombardero English Electric Canberra B.82 con matrícula 2-A-39',
        cap: 'English Electric Canberra B.82 · 2-A-39'
      }
    },
    {
      cat: 'Sala de jets',
      zona: 2,
      pregunta: '¿Qué caza estadounidense de ala en flecha y morro de radar, con matrícula 0984, se exhibe en el museo?',
      opciones: [
        'North American F-86 Sabre',
        'De Havilland Vampire FB.5',
        'De Havilland Venom FB.54',
        'Rockwell OV-10 Bronco'
      ],
      correcta: 0,
      hecho: 'El F-86 Sabre fue uno de los cazas más difundidos de la Guerra Fría. La versión con radar en el morro, como la del museo, permitía operar de noche y con mal tiempo.',
      img: {
        src: 'assets/img/sabre.jpg',
        alt: 'Caza North American F-86 Sabre con matrícula 0984',
        cap: 'North American F-86 Sabre · 0984'
      }
    },
    {
      cat: 'Sala de jets',
      zona: 2,
      pregunta: '¿Qué caza a reacción británico de alas rectas y doble deriva, con matrícula 3C35, forma parte de la colección?',
      opciones: [
        'De Havilland Vampire FB.5',
        'De Havilland Venom FB.54',
        'English Electric Canberra B.82',
        'Hunting Jet Provost T.52'
      ],
      correcta: 0,
      hecho: 'El Vampire fue el primer caza a reacción de De Havilland: bimotor, de alas rectas y con doble deriva. El ejemplar expuesto lleva la matrícula 3C35.',
      img: {
        src: 'assets/img/vampire.jpg',
        alt: 'Caza a reacción De Havilland Vampire FB.5 con matrícula 3C35',
        cap: 'De Havilland Vampire FB.5 · 3C35'
      }
    },
    {
      cat: 'Entrenadores',
      zona: 1,
      pregunta: '¿Qué biplano de entrenamiento básico, de cabina abierta y dos pares de alas, se conserva en el museo?',
      opciones: [
        'Boeing Stearman PT-17 Kaydet',
        'Fairchild PT-19',
        'North American AT-6 Texan',
        'Vultee BT-15 Valiant'
      ],
      correcta: 0,
      hecho: 'El PT-17 Kaydet fue el entrenador básico estándar de la aviación militar estadounidense en los años treinta y cuarenta. En el museo comparte espacio con el Fairchild PT-19, el Vultee BT-15 y el AT-6 Texan.',
      img: {
        src: 'assets/img/stearman.jpg',
        alt: 'Biplano de entrenamiento Boeing Stearman PT-17 Kaydet',
        cap: 'Boeing Stearman PT-17 Kaydet'
      }
    },
    {
      cat: 'Entrenadores',
      zona: 1,
      pregunta: 'Entre los aviones escuela del museo hay un Beechcraft apodado «Kansan». ¿De qué modelo se trata?',
      opciones: [
        'Beechcraft AT-11 Kansan',
        'Beechcraft D18S',
        'Beechcraft 65-B80 Queen Air',
        'North American AT-6 Texan'
      ],
      correcta: 0,
      hecho: 'El AT-11 Kansan fue la versión de entrenamiento de bombardeo del Beechcraft 18. La colección reúne además un D18S y un Queen Air de la misma familia.',
      img: {
        src: 'assets/img/kansan.jpg',
        alt: 'Beechcraft AT-11 Kansan de la Fuerza Aérea Venezolana',
        cap: 'Beechcraft AT-11 Kansan'
      }
    },
    {
      cat: 'La colección',
      zona: 2,
      pregunta: '¿Qué avión de observación y ataque ligero, con dos turbohélices y doble cola, con matrícula 2641, aparece en la colección?',
      opciones: [
        'Rockwell OV-10E Bronco',
        'Aeritalia G.222',
        'Embraer EMB-312 Tucano',
        'Beechcraft Queen Air'
      ],
      correcta: 0,
      hecho: 'El OV-10 Bronco nació para observación y ataque ligero; su doble cola y sus dos turbohélices lo hacen inconfundible en el patio de aeronaves.',
      img: {
        src: 'assets/img/bronco.jpg',
        alt: 'Rockwell OV-10E Bronco con matrícula 2641',
        cap: 'Rockwell OV-10E Bronco · 2641'
      }
    },
    {
      cat: 'La colección',
      zona: 2,
      pregunta: '¿Qué entrenador avanzado turbohélice de fabricación brasileña, con designación AT-27, se exhibe en el museo?',
      opciones: [
        'Embraer EMB-312 Tucano',
        'Hunting Jet Provost T.52',
        'Cessna 182 Skylane',
        'Beechcraft AT-11 Kansan'
      ],
      correcta: 0,
      hecho: 'El EMB-312 Tucano es un entrenador turbohélice brasileño que la Fuerza Aérea Venezolana adoptó como AT-27 para la enseñanza avanzada.',
      img: {
        src: 'assets/img/tucano.jpg',
        alt: 'Entrenador Embraer EMB-312 Tucano de la Aviación Militar Bolivariana',
        cap: 'Embraer EMB-312 Tucano · AT-27'
      }
    },
    {
      cat: 'La colección',
      zona: 1,
      pregunta: '¿Qué avión utilitario bimotor de De Havilland, con matrícula 2531, forma parte de la colección?',
      opciones: [
        'De Havilland DH-104 Dove',
        'De Havilland DH-100 Vampire',
        'De Havilland DH-112 Venom',
        'De Havilland DH-115 Vampire T.55'
      ],
      correcta: 0,
      hecho: 'El DH-104 Dove fue un bimotor utilitario británico de posguerra, muy usado en enlaces y transporte ejecutivo. El del museo lleva la matrícula 2531.',
      img: {
        src: 'assets/img/dove.jpg',
        alt: 'Bimotor De Havilland DH-104 Dove con matrícula 2531',
        cap: 'De Havilland DH-104 Dove · 2531'
      }
    }
  ],

  galeria: [
    {
      src: 'assets/img/vampire.jpg',
      alt: 'De Havilland DH-100 Vampire FB.5 de la FAV, matrícula 3C35',
      titulo: 'De Havilland Vampire',
      sub: 'Caza a reacción · 3C35'
    },
    {
      src: 'assets/img/canberra.jpg',
      alt: 'English Electric Canberra B.82 de la FAV, matrícula 2-A-39',
      titulo: 'Canberra B.82',
      sub: 'Bombardero a reacción · 2-A-39'
    },
    {
      src: 'assets/img/stearman.jpg',
      alt: 'Boeing Stearman PT-17 Kaydet biplano de entrenamiento',
      titulo: 'Stearman PT-17',
      sub: 'Entrenador biplano'
    },
    {
      src: 'assets/img/morane.jpg',
      alt: 'Morane-Saulnier MS.147 de entrenamiento, matrícula 2',
      titulo: 'Morane-Saulnier',
      sub: 'Entrenador francés · 2'
    }
  ],

  creditos: [
    {
      n: 'Entrada del museo · Salón 27N',
      autor: 'Muago',
      lic: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:Entrada_del_Museo_Aeron%C3%A1utico_de_Maracay.jpg'
    },
    {
      n: 'Hangar principal · Hangar histórico · Patio',
      autor: 'Carlos E. Pérez S.L',
      lic: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Museo_Aeron%C3%A1utico_Coronel_Luis_Hern%C3%A1n_Paredes.jpg'
    },
    {
      n: 'Caudron G.3 en el museo',
      autor: 'Muago',
      lic: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:Caudron_G.3_en_el_Museo_Aeron%C3%A1utico_de_Maracay.jpg'
    },
    {
      n: 'Douglas DC-3 de Aeropostal, autogiro, Canberra B.82',
      autor: 'Aeroprints.com',
      lic: 'CC BY-SA 3.0',
      url: 'https://commons.wikimedia.org/wiki/File:YV-C-AKE_Douglas_DC-3_Linea_Aeropostal_Venezolana_(7453175010).jpg'
    },
    {
      n: 'Vampire FB.5, Stearman PT-17, C-47, F-86 Sabre',
      autor: 'Carlos E. Pérez S.L / Aeroprints.com',
      lic: 'CC BY-SA 4.0 / 3.0',
      url: 'https://commons.wikimedia.org/wiki/Category:Aircraft_at_Museo_Aeron%C3%A1utico_de_Maracay'
    },
    {
      n: 'Datos históricos',
      autor: 'Wikipedia en español',
      lic: 'CC BY-SA 4.0',
      url: 'https://es.wikipedia.org/wiki/Museo_Aeron%C3%A1utico_de_Maracay'
    }
  ]
};
