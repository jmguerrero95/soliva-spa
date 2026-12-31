/* ==========================================================================
   SÓLIVA — Casa Termal & Spa
   Configuración principal (Bucaramanga / Ruitoque, Santander, Colombia)
   ========================================================================== */

window.Soliva = window.Soliva || {};

window.Soliva.DATA = {
  brand: {
    name: 'SÓLIVA',
    subtitle: 'Casa Termal & Spa',
    city: 'Floridablanca, Santander',
    address: 'Km 2 Vía Ruitoque, Floridablanca · Área Metropolitana de Bucaramanga, Santander, Colombia',
    shortAddress: 'Km 2 Vía Ruitoque, Floridablanca',
    regionLine: 'Bucaramanga, Santander, Colombia',
    phone: '+57 316 490 8820',
    whatsapp: '573164908820',
    email: 'hola@solivaspa.co',
    instagram: '@soliva.casatermal',
    hoursLabel: 'Mar – Dom · 09:00 a 21:00',
    closedNote: 'Lunes cerrado por mantenimiento termal',
    capacityNote: 'Máximo 14 huéspedes por franja',
    openHour: 9,
    closeHour: 21,
    closedDay: 1 // 1 = lunes
  },

  currencies: {
    COP: { code: 'COP', symbol: '$', rate: 1, decimals: 0, label: 'COP' },
    USD: { code: 'USD', symbol: 'US$', rate: 1 / 4150, decimals: 0, label: 'USD' }
  },

  categories: [
    { id: 'all', label: 'Todos' },
    { id: 'masajes', label: 'Masajes' },
    { id: 'faciales', label: 'Faciales' },
    { id: 'corporales', label: 'Corporales' },
    { id: 'termal', label: 'Rituales Termales' },
    { id: 'parejas', label: 'En Pareja' }
  ],

  thermalStations: [
    {
      id: 'tepidarium',
      num: '01',
      name: 'Tepidarium',
      temp: '36 °C',
      duration: '20 – 25 min',
      atmosphere: 'Pizarra oscura y luz indirecta',
      description:
        'Una inmersión serena a temperatura corporal. El agua mineral baja en cloro y el silencio arquitectónico de la sala abren la respiración y preparan la musculatura para el resto del recorrido.',
      benefits: [
        'Desacelera el ritmo cardíaco',
        'Suaviza la rigidez cervical y lumbar',
        'Acústica serena con luz cálida indirecta'
      ],
      image: 'assets/images/circuit-tepidarium.jpg',
      alt: 'Tepidarium interior de piedra pizarra oscura y bordes en travertino cálido con agua serena'
    },
    {
      id: 'caldarium',
      num: '02',
      name: 'Caldarium',
      temp: '40 °C',
      duration: '12 – 15 min',
      atmosphere: 'Bóveda de piedra y calor envolvente',
      description:
        'Nuestra sala de mayor calor húmedo en agua. La vasodilatación profunda libera tensiones acumuladas en hombros y espalda baja antes de pasar al contraste frío.',
      benefits: [
        'Relajación miofascial sostenida',
        'Estimula la circulación periférica',
        'Prepara la piel para envolturas minerales'
      ],
      image: 'assets/images/pool-classic.jpg',
      alt: 'Caldarium abovedado con columnas de piedra y agua termal serena'
    },
    {
      id: 'vapor',
      num: '03',
      name: 'Vapor de Eucalipto',
      temp: '45 °C',
      duration: '10 – 12 min',
      atmosphere: 'Niebla botánica con hoja fresca',
      description:
        'Vapor saturado al 98 % perfumado con ramas frescas de eucalipto y romero de la región andina. Despeja las vías respiratorias y facilita la renovación natural de la piel.',
      benefits: [
        'Oxigenación y apertura respiratoria',
        'Hidratación profunda de la epidermis',
        'Aroma natural de aceites esenciales puros'
      ],
      image: 'assets/images/circuit-steam.jpg',
      alt: 'Sala de vapor en piedra basalto oscura con neblina suave, eucalipto fresco y grifo de bronce'
    },
    {
      id: 'sauna',
      num: '04',
      name: 'Sauna de Cedro',
      temp: '82 °C',
      duration: '10 – 15 min',
      atmosphere: 'Madera de cedro rojo y piedra volcánica',
      description:
        'Calor seco de inspiración nórdica. Las paredes de cedro sin barniz liberan un aroma resinoso limpio que invita a pausar entre rondas de agua templada e infusión de manzanilla.',
      benefits: [
        'Favorece el descanso nocturno profundo',
        'Ayuda a la recuperación muscular tras entrenar',
        'Rociado suave con agua aromática de pino'
      ],
      image: 'assets/images/circuit-sauna.jpg',
      alt: 'Interior de sauna de madera de cedro con estufa de piedras y cubo tradicional'
    },
    {
      id: 'frigidarium',
      num: '05',
      name: 'Frigidarium',
      temp: '12 °C',
      duration: '1 – 3 min',
      atmosphere: 'Ventanal de luz fría y agua cristalina',
      description:
        'El cierre vigorizante del circuito. Un baño breve de contraste que tonifica el sistema vascular, reduce la inflamación tras el entrenamiento y deja una sensación nítida de lucidez.',
      benefits: [
        'Recuperación muscular acelerada',
        'Tonicidad y frescura inmediata de la piel',
        'Activación suave del sistema nervioso'
      ],
      image: 'assets/images/pool-mtn.jpg',
      alt: 'Piscina de contraste fría rodeada de ventanales con vista a vegetación de montaña'
    }
  ],

  treatments: [
    {
      id: 'masaje-soliva',
      category: 'masajes',
      title: 'Masaje Sóliva de la Casa',
      tag: 'Firma de la casa',
      pressure: 'Adaptable',
      summary:
        'Maniobras largas, cadenciosas y envolventes con aceite tibio de ciprés y almendra dulce para devolver soltura al cuerpo completo.',
      botanicals: 'Ciprés andino, almendra prensada en frío y petitgrain',
      idealFor: 'Fatiga acumulada, estrés mental y descanso profundo',
      includes: 'Infusión de cierre y toallas calientes en pies y nuca',
      image: 'assets/images/treatment-massage.jpg',
      alt: 'Terapeuta realizando masaje relajante de espalda con aceite tibio',
      variants: [
        { duration: 60, price: 240000 },
        { duration: 90, price: 330000 }
      ]
    },
    {
      id: 'descontracturante',
      category: 'masajes',
      title: 'Tejido Profundo & Espalda Alta',
      tag: 'Presión firme',
      pressure: 'Profunda',
      summary:
        'Trabajo miofascial lento enfocado en trapecios, escápulas, antebrazos y zona lumbar. Pensado para aliviar nudos crónicos o sobrecarga deportiva.',
      botanicals: 'Árnica natural, romero alcanforado y eucalipto',
      idealFor: 'Deportistas, jornadas largas frente a pantalla y contracturas',
      includes: 'Compresa herbal tibia en columna cervical',
      image: 'assets/images/treatment-deep-tissue.jpg',
      alt: 'Manos aplicando masaje miofascial profundo en espalda alta y hombro sobre lino natural',
      variants: [
        { duration: 60, price: 260000 },
        { duration: 90, price: 350000 }
      ]
    },
    {
      id: 'piedras-basalto',
      category: 'masajes',
      title: 'Piedras de Basalto Calientes',
      tag: 'Calor terapéutico',
      pressure: 'Media',
      summary:
        'Rocas volcánicas lisas sumergidas en agua a 52 °C que se deslizan a lo largo de la musculatura para disolver la rigidez sin dolor.',
      botanicals: 'Sándalo, lavanda de altura y jojoba tibia',
      idealFor: 'Tensión persistente, extremidades frías e insomnio',
      includes: 'Alineación dorsal con piedras templadas de cierre',
      image: 'assets/images/treatment-stones-back.jpg',
      alt: 'Piedras volcánicas negras alineadas sobre espalda en sesión de termoterapia',
      variants: [
        { duration: 60, price: 270000 },
        { duration: 90, price: 365000 }
      ]
    },
    {
      id: 'drenaje-linfatico',
      category: 'masajes',
      title: 'Drenaje Linfático Manual',
      tag: 'Suave',
      pressure: 'Suave',
      summary:
        'Técnica de bombeo rítmico y ligero que favorece el retorno circulatorio, disminuye la pesadez en piernas y aporta sensación inmediata de ligereza.',
      botanicals: 'Abedul blanco, enebro y neroli',
      idealFor: 'Retención de líquidos, posviaje y recuperación suave',
      includes: 'Descanso final con piernas elevadas e infusión depurativa',
      image: 'assets/images/treatment-body.jpg',
      alt: 'Manos sirviendo aceite botánico tibio en cuenco de cerámica oscura',
      variants: [
        { duration: 60, price: 245000 },
        { duration: 90, price: 335000 }
      ]
    },
    {
      id: 'facial-arquitectonico',
      category: 'faciales',
      title: 'Facial Escultórico & Gua Sha',
      tag: 'Firma de la casa',
      pressure: 'Media',
      summary:
        'Limpieza suave, exfoliación enzimática y masaje miofascial con cuarzo rosa para liberar la mandíbula, desinflamar y devolver tonicidad al rostro.',
      botanicals: 'Camelia blanca, ácido hialurónico botánico y caléndula',
      idealFor: 'Bruxismo, rostro fatigado y pérdida de luminosidad',
      includes: 'Masaje de cráneo, cuello y escote durante mascarilla',
      image: 'assets/images/ritual-guasha-face.jpg',
      alt: 'Aplicación suave de piedra gua sha de cuarzo rosa sobre el rostro',
      variants: [
        { duration: 60, price: 265000 },
        { duration: 90, price: 360000 }
      ]
    },
    {
      id: 'facial-arcilla',
      category: 'faciales',
      title: 'Purificación de Arcilla Blanca',
      tag: 'Equilibrante',
      pressure: 'Suave',
      summary:
        'Protocolo calmante con vapor tibio, extracción delicada y mascarilla de caolín mineral para refinar la textura sin resecar la piel.',
      botanicals: 'Caolín mineral, manzanilla azul y escualano de olivo',
      idealFor: 'Pieles sensibles, mixtas o congestionadas por la ciudad',
      includes: 'Bruma fría de rosas y sérum reparador final',
      image: 'assets/images/treatment-facial-alt.jpg',
      alt: 'Esteticista aplicando mascarilla de arcilla blanca con brocha de madera',
      variants: [
        { duration: 60, price: 225000 },
        { duration: 90, price: 310000 }
      ]
    },
    {
      id: 'facial-calma-botanica',
      category: 'faciales',
      title: 'Calma Profunda & Luminosidad',
      tag: 'Hidratación',
      pressure: 'Suave',
      summary:
        'Recuperación intensiva con drenaje facial lento, compresas de lino aromáticas y elixir de rosa mosqueta para devolver suavidad y frescura.',
      botanicals: 'Rosa mosqueta orgánica, avena coloidal y niacinamida',
      idealFor: 'Pieles deshidratadas, jet-lag o exposición solar reciente',
      includes: 'Velo hidratante de contorno de ojos y masaje de manos',
      image: 'assets/images/treatment-facial.jpg',
      alt: 'Masaje facial y de hombros en luz cálida dentro de cabina minimalista',
      variants: [
        { duration: 60, price: 245000 },
        { duration: 90, price: 330000 }
      ]
    },
    {
      id: 'envoltura-sales',
      category: 'corporales',
      title: 'Exfoliación Mineral & Sales de Rosa',
      tag: 'Renovación',
      pressure: 'Media',
      summary:
        'Pulido corporal completo con sal mineral gruesa, pétalos molidos y aceite tibio de almendra seguido de ducha de lluvia y manteca de karité.',
      botanicals: 'Sal rosada mineral, pétalos de rosa y karité crudo',
      idealFor: 'Piel opaca o áspera y preparación antes de un masaje',
      includes: 'Ducha botánica privada y nutrición corporal completa',
      image: 'assets/images/product-salts-dried.jpg',
      alt: 'Sales minerales rosadas con capullos de rosa secos y cuchara de madera',
      variants: [
        { duration: 60, price: 220000 },
        { duration: 90, price: 305000 }
      ]
    },
    {
      id: 'envoltura-lodo',
      category: 'corporales',
      title: 'Envoltura de Arcilla & Café de Santander',
      tag: 'Detox mineral',
      pressure: 'Suave',
      summary:
        'Mezcla mineral de arcilla volcánica y café tostado de origen santandereano sobre todo el cuerpo, reposo en lino térmico y masaje craneal.',
      botanicals: 'Arcilla mineral, café orgánico de Santander y aceite de ciprés',
      idealFor: 'Sensación de pesadez corporal y piel cansada',
      includes: 'Masaje craneal de 15 min y ducha templada',
      image: 'assets/images/treatment-mud-wrap.jpg',
      alt: 'Cuenco cerámico con café molido orgánico, jabones artesanales y frascos ámbar sobre lino',
      variants: [
        { duration: 60, price: 255000 },
        { duration: 90, price: 345000 }
      ]
    },
    {
      id: 'ritual-circuito-libre',
      category: 'termal',
      title: 'Acceso al Circuito Hidrotermal',
      tag: 'Aforo máx. 14',
      pressure: 'Adaptable',
      summary:
        'Recorrido pausado por nuestras cinco salas de agua y vapor: Tepidarium, Caldarium, Vapor de Eucalipto, Sauna de Cedro y Frigidarium.',
      botanicals: 'Infusión de eucalipto, agua mineralizada y té de manzanilla',
      idealFor: 'Desconexión de media mañana o tarde sin pantallas',
      includes: 'Bata de algodón peinado, sandalias, toallas y casillero privado',
      image: 'assets/images/pool-stone-warm.jpg',
      alt: 'Piscina interior termal en piedra travertino y pizarra en ambiente silencioso',
      variants: [
        { duration: 60, price: 220000 },
        { duration: 90, price: 265000 }
      ]
    },
    {
      id: 'ritual-respiracion',
      category: 'termal',
      title: 'Termal + Masaje Sóliva',
      tag: 'Más solicitado',
      pressure: 'Adaptable',
      summary:
        'Nuestra combinación esencial: circuito hidrotermal para soltar la temperatura del cuerpo seguido de un masaje de la casa en cabina.',
      botanicals: 'Ciprés, bergamota verde y almendra dulce',
      idealFor: 'Primera visita a Sóliva o regalo especial',
      includes: 'Circuito termal + infusión de hierbas frescas en patio interior',
      image: 'assets/images/treatment-thermal-ritual.jpg',
      alt: 'Bata de algodón waffle doblada, cepillo de madera y taza de infusión junto al agua termal',
      variants: [
        { duration: 60, price: 340000 },
        { duration: 90, price: 390000 }
      ]
    },
    {
      id: 'ritual-cuarzo-calma',
      category: 'termal',
      title: 'Ritual Silencio & Cuarzo',
      tag: 'Holístico',
      pressure: 'Suave',
      summary:
        'Un ritual lento que integra circuito termal breve, masaje craneofacial con piedras frías de cuarzo rosa y aromaterapia a medida.',
      botanicals: 'Incienso natural, lavanda fina y cuarzo rosa',
      idealFor: 'Sobrecarga mental, estrés y recuperación del sueño',
      includes: 'Infusión de limoncillo y azahar en sala de reposo silenciosa',
      image: 'assets/images/ritual-guasha-hands.jpg',
      alt: 'Manos sosteniendo piedra de cuarzo rosa gua sha bajo luz cálida sobre lino',
      variants: [
        { duration: 60, price: 295000 },
        { duration: 90, price: 375000 }
      ]
    },
    {
      id: 'suite-pareja',
      category: 'parejas',
      title: 'Suite Privada en Pareja',
      tag: 'Incluye tina privada',
      pressure: 'Adaptable',
      summary:
        'Acceso exclusivo a nuestra suite abovedada en piedra con tina de inmersión mineral, masaje simultáneo para dos e infusión con fruta fresca.',
      botanicals: 'Sales de rosas, sándalo cálido y vela de eucalipto',
      idealFor: 'Aniversarios, celebraciones íntimas o pausa de fin de semana',
      includes: 'Tina privada 30 min, masaje 60 o 90 min y sala de descanso',
      image: 'assets/images/treatment-couples-massage.jpg',
      alt: 'Cabina doble de spa con dos camillas de madera, lino cálido y nichos iluminados',
      variants: [
        { duration: 60, price: 590000 },
        { duration: 90, price: 680000 }
      ]
    },
    {
      id: 'pareja-termal',
      category: 'parejas',
      title: 'Circuito & Baño para Dos',
      tag: 'Para 2 huéspedes',
      pressure: 'Adaptable',
      summary:
        'Compartan el recorrido hidrotermal de cinco temperaturas seguido de una inmersión privada en tina de basalto con velas y aceite tibio.',
      botanicals: 'Ciprés, neroli y sales minerales',
      idealFor: 'Regalo en pareja o tarde de calma compartida',
      includes: 'Dos accesos termales + tina privada + infusión fría de estación',
      image: 'assets/images/treatment-couples-thermal.jpg',
      alt: 'Tina privada de piedra basalto para dos personas iluminada con velas de cera de abeja',
      variants: [
        { duration: 60, price: 490000 },
        { duration: 90, price: 580000 }
      ]
    }
  ],

  addons: [
    { id: 'add-circuit', label: 'Circuito hidrotermal previo', extra: '+45 min', price: 85000 },
    { id: 'add-scalp', label: 'Masaje craneal & cuello tibio', extra: '+20 min', price: 65000 },
    { id: 'add-tea', label: 'Degustación de infusión & fruta', extra: 'Terraza', price: 45000 },
    { id: 'add-aroma', label: 'Aceite esencial a medida (10 ml)', extra: 'Llévalo a casa', price: 55000 }
  ],

  suites: [
    {
      id: 'suite-pareja',
      kicker: 'Experiencia Privada · 2 Huéspedes',
      title: 'Suite Privada en Pareja',
      duration: '150 min',
      description:
        'Durante dos horas y media, nuestra suite abovedada en piedra queda reservada exclusivamente para ustedes. Comienza con un baño mineral aromático a la luz de velas, sigue con un masaje simultáneo en camilla térmica y cierra sin prisas en la sala de reposo.',
      highlights: [
        'Tina exenta de piedra con sales termales de rosa y eucalipto',
        'Masaje simultáneo de 90 min con aceite a elección',
        'Servicio privado de infusión herbal, frutos secos y fruta local',
        'Acceso al patio silencioso y batas de algodón orgánico'
      ],
      price: 680000,
      image: 'assets/images/suite-couples.jpg',
      alt: 'Suite privada abovedada de piedra natural con tina oscura humeante, velas y batas de lino'
    },
    {
      id: 'ritual-respiracion',
      kicker: 'Inmersión Individual · Día de Pausa',
      title: 'Jornada Termal Completa',
      duration: '180 min',
      description:
        'Un itinerario pensado para olvidarse del reloj en las lomas de Ruitoque. Incluye recorrido completo por las cinco salas de agua y vapor, masaje Sóliva de la casa, facial de arcilla o gua sha y un intermedio tranquilo con infusión herbal y lectura en los camastros.',
      highlights: [
        'Recorrido libre por el circuito hidrotermal de 5 salas',
        'Masaje Sóliva de 60 min + Facial Calma Profunda',
        'Intermedio con infusión de manzanilla y panadería artesanal',
        'Prioridad de horario y detalle de cortesía de nuestra apoteca'
      ],
      price: 490000,
      image: 'assets/images/suite-lounge.jpg',
      alt: 'Área de descanso silenciosa con tumbona beige y toalla de algodón enrollada'
    }
  ],

  quizSteps: [
    {
      id: 'state',
      question: '¿Cómo llega hoy tu cuerpo?',
      options: [
        { value: 'tension', title: 'Cargado o con nudos', desc: 'Hombros tensos, espalda rígida o tras entrenar.' },
        { value: 'tired', title: 'Agotado mentalmente', desc: 'Muchas pantallas, poco sueño o estrés sostenido.' },
        { value: 'skin', title: 'Buscando renovar piel y rostro', desc: 'Sensación de rostro fatigado o piel deshidratada.' },
        { value: 'couple', title: 'Queremos compartir un momento', desc: 'Una pausa tranquila diseñada para dos personas.' }
      ]
    },
    {
      id: 'temp',
      question: '¿Qué sensación térmica te atrae más?',
      options: [
        { value: 'warm', title: 'Calor envolvente y piedra', desc: 'Aceite tibio, vapor suave y relajación lenta.' },
        { value: 'contrast', title: 'Contraste agua caliente y fría', desc: 'Activar circulación y salir con mente despejada.' },
        { value: 'gentle', title: 'Frescura y ligereza', desc: 'Presión delicada, cuarzo frío y aromas botánicos.' },
        { value: 'private', title: 'Intimidad absoluta', desc: 'Sin compartir sala, con tiempo para conversar.' }
      ]
    },
    {
      id: 'time',
      question: '¿De cuánto tiempo dispones?',
      options: [
        { value: 'short', title: 'Alrededor de 60 min', desc: 'Un respiro preciso dentro de la semana.' },
        { value: 'medium', title: '90 min', desc: 'Tiempo ideal para desconectar sin prisas.' },
        { value: 'long', title: 'Más de 2 horas', desc: 'Una experiencia completa de inmersión.' },
        { value: 'flex', title: 'Soy flexible', desc: 'Muéstrame la recomendación ideal.' }
      ]
    }
  ],

  memberships: [
    {
      id: 'pausa',
      kicker: 'Plan Esencial',
      name: 'Pausa Mensual',
      monthlyPrice: 320000,
      annualMonthlyPrice: 272000,
      featured: false,
      features: [
        '1 Masaje Sóliva de 60 min o Facial al mes',
        '1 Acceso al circuito hidrotermal al mes',
        '10 % de beneficio en Apoteca Botánica',
        'Prioridad de reserva en fin de semana'
      ]
    },
    {
      id: 'constante',
      kicker: 'Recomendado',
      name: 'Ritual Constante',
      monthlyPrice: 540000,
      annualMonthlyPrice: 459000,
      featured: true,
      features: [
        '2 Tratamientos de 60 min (acumulables 60 días)',
        'Acceso al circuito de martes a viernes',
        '1 Pase de invitado por trimestre',
        '15 % de beneficio en experiencias privadas y apoteca'
      ]
    },
    {
      id: 'circulo',
      kicker: 'Cupo Limitado · 25 Miembros',
      name: 'Círculo Privado',
      monthlyPrice: 890000,
      annualMonthlyPrice: 756500,
      featured: false,
      features: [
        '2 Rituales de 90 min o 1 Suite Privada al mes',
        'Acceso al circuito todos los días de apertura',
        'Casillero personalizado con bata y sandalias propias',
        'Atención directa por WhatsApp y cancelación flexible'
      ]
    }
  ],

  apothecary: [
    {
      id: 'aceite-cipres',
      title: 'Aceite Corporal Ciprés & Almendra',
      volume: '100 ml · Frasco ámbar',
      notes: 'Prensado en frío. Notas de ciprés, cáscara de bergamota y madera tibia.',
      price: 145000,
      image: 'assets/images/product-oil.jpg',
      alt: 'Frasco gotero ámbar de aceite corporal sobre bandeja de latón con eucalipto'
    },
    {
      id: 'elixir-olivo',
      title: 'Elixir Facial de Olivo & Resina',
      volume: '30 ml · Gotero botánico',
      notes: 'Sérum nocturno ligero para calmar, nutrir y devolver suavidad.',
      price: 175000,
      image: 'assets/images/product-oil-plate.jpg',
      alt: 'Frasco minimalista de elixir facial sobre plato de cerámica artesanal'
    },
    {
      id: 'bruma-lavanda',
      title: 'Bruma de Almohada Salvia & Lavanda',
      volume: '100 ml · Atomizador ámbar',
      notes: 'Destilado suave para rociar sobre sábanas y almohadas antes de descansar.',
      price: 95000,
      image: 'assets/images/product-mist.jpg',
      alt: 'Frasco atomizador spray de vidrio ámbar con tapa negra mate sobre piedra travertino con lavanda y salvia'
    },
    {
      id: 'vela-eucalipto',
      title: 'Vela Botánica Eucalipto & Cedro',
      volume: '240 g · Vaso de vidrio ámbar',
      notes: 'Cera de soya y mecha de algodón sin blanquear. Aprox. 55 horas de uso.',
      price: 120000,
      image: 'assets/images/product-candle.jpg',
      alt: 'Vela artesanal encendida dentro de vaso de vidrio ámbar reciclable sobre travertino con eucalipto y lino verde'
    }
  ],

  therapists: [
    {
      id: 'valeria',
      name: 'Valeria Castellanos',
      role: 'Directora de Ritual & Facialista',
      years: '11 años de práctica',
      bio: 'Especialista en masaje escultórico facial y recuperación de la barrera cutánea. Formada en Bogotá y Medellín.',
      image: 'assets/images/therapist-1.jpg',
      alt: 'Retrato editorial de Valeria Castellanos, directora de rituales en Sóliva'
    },
    {
      id: 'andres',
      name: 'Andrés Felipe Mejía',
      role: 'Masoterapia & Tejido Profundo',
      years: '9 años de práctica',
      bio: 'Fisioterapeuta graduado en Bucaramanga. Combina liberación miofascial lenta con termoterapia de basalto.',
      image: 'assets/images/therapist-2.jpg',
      alt: 'Retrato editorial de Andrés Felipe Mejía, especialista en tejido profundo'
    },
    {
      id: 'juliana',
      name: 'Juliana Quintero',
      role: 'Aromaterapia & Corporales',
      years: '8 años de práctica',
      bio: 'Formula las mezclas de aceites y arcillas colombianas de temporada y guía los rituales de exfoliación mineral.',
      image: 'assets/images/therapist-3.jpg',
      alt: 'Retrato editorial de Juliana Quintero, especialista en aromaterapia y corporales'
    },
    {
      id: 'mateo',
      name: 'Mateo Villamizar',
      role: 'Guía Hidrotermal & Respiración',
      years: '10 años de práctica',
      bio: 'Acompaña el recorrido de cinco temperaturas, sesiones de contraste frío y pausas guiadas de respiración.',
      image: 'assets/images/therapist-4.jpg',
      alt: 'Retrato editorial de Mateo Villamizar, guía hidrotermal en Sóliva'
    }
  ],

  testimonials: [
    {
      quote:
        'Encontrar un espacio cerca de Bucaramanga donde el silencio se respete de verdad no es fácil. En Sóliva entras al tepidarium y el reloj simplemente se detiene.',
      author: 'Carolina Suárez',
      context: 'Termal + Masaje Sóliva · Floridablanca'
    },
    {
      quote:
        'El trabajo de tejido profundo con Andrés Felipe me quitó una molestia de espalda que llevaba meses, sin el ambiente frío de un consultorio clínico.',
      author: 'Santiago Prada',
      context: 'Miembro Ritual Constante · Bucaramanga'
    },
    {
      quote:
        'Regalamos la Suite Privada en nuestro aniversario. La piedra oscura, las velas y la atención sin apuro hicieron la tarde inolvidable.',
      author: 'Daniela & Nicolás Rueda',
      context: 'Suite Privada en Pareja · Ruitoque'
    }
  ],

  pillars: [
    'Aguas termales filtradas',
    'Botánica orgánica colombiana',
    'Aforo limitado por franja',
    'Terapeutas certificados'
  ],

  faqs: [
    {
      q: '¿Con cuánta anticipación debo llegar?',
      a: 'Te sugerimos llegar 20 minutos antes de tu cita para cambiarte con calma, elegir tu mezcla aromática y tomar una primera infusión en el patio interior antes de entrar a cabina o al agua.'
    },
    {
      q: '¿Qué necesito llevar para el circuito hidrotermal?',
      a: 'Únicamente tu vestido de baño. Nosotros preparamos tu bata de algodón peinado, sandalias antideslizantes, toallas, gorro opcional y productos botánicos de ducha. Los casilleros son individuales.'
    },
    {
      q: '¿Cuál es la política de silencio y celulares?',
      a: 'Para cuidar el descanso de las 14 personas por franja, todo el recorrido termal y las áreas de reposo son espacios libres de celulares y cámaras. Agradecemos mantener la voz baja.'
    },
    {
      q: '¿Puedo acudir si estoy en embarazo o tengo alguna condición médica?',
      a: 'Sí, ofrecemos masajes prenatales adaptados a partir del segundo trimestre. Recomendamos evitar el Caldarium (40 °C) y la Sauna de Cedro durante el embarazo o en caso de hipertensión no controlada; indícalo en el paso de personalización sensorial.'
    },
    {
      q: '¿Puedo cambiar o cancelar mi cita?',
      a: 'Puedes reprogramar o cancelar sin cargo hasta con 24 horas de anticipación. En cancelaciones el mismo día o inasistencias se retiene el 50 % del servicio para respetar el tiempo de nuestro equipo.'
    },
    {
      q: '¿Organizan experiencias privadas para grupos pequeños?',
      a: 'Sí. Reservamos la casa termal a puerta cerrada para grupos de entre 6 y 14 personas en Ruitoque (retiros de equipo, celebraciones íntimas o mañanas privadas). Escríbenos por WhatsApp o correo para coordinar la fecha.'
    }
  ],

  legal: {
    datos: {
      title: 'Política de Tratamiento de Datos Personales',
      subtitle: 'Ley 1581 de 2012 · Decreto 1377 de 2013 (Colombia)',
      sections: [
        {
          heading: '1. Responsable del tratamiento',
          body: 'SÓLIVA Casa Termal & Spa, ubicada en Km 2 Vía Ruitoque, Floridablanca, Santander, Colombia (correo: hola@solivaspa.co · teléfono: +57 316 490 8820), actúa como responsable del tratamiento de los datos personales suministrados voluntariamente al solicitar reservas, membresías, certificados de regalo o compras en nuestra apoteca.'
        },
        {
          heading: '2. Finalidad de la recolección',
          body: 'Tus datos (nombre, teléfono, correo electrónico y notas sensoriales o de bienestar compartidas de forma voluntaria) se utilizan exclusivamente para gestionar y confirmar tu cita, adaptar la cabina a tus preferencias, emitir comprobantes, atender solicitudes por WhatsApp y, únicamente si te suscribes, enviarte nuestra carta estacional mensual.'
        },
        {
          heading: '3. Derechos del titular (Habeas Data)',
          body: 'De acuerdo con la Ley 1581 de 2012, puedes conocer, actualizar, rectificar y solicitar la supresión de tus datos personales, así como revocar la autorización otorgada, en cualquier momento y sin costo alguno.'
        },
        {
          heading: '4. Canal de atención y vigencia',
          body: 'Para ejercer tus derechos escríbenos a hola@solivaspa.co con el asunto «Habeas Data». Responderemos las consultas en un máximo de diez (10) días hábiles y los reclamos en quince (15) días hábiles conforme a la normativa colombiana vigente.'
        }
      ]
    },
    terminos: {
      title: 'Términos de Reserva y Cancelaciones',
      subtitle: 'Condiciones de servicio · SÓLIVA Casa Termal & Spa',
      sections: [
        {
          heading: '1. Reservas y puntualidad',
          body: 'Las citas y accesos al circuito hidrotermal están sujetos a nuestro aforo máximo de 14 huéspedes por franja. Recomendamos llegar 20 minutos antes. En caso de retraso, la sesión finalizará a la hora programada para no afectar al siguiente turno.'
        },
        {
          heading: '2. Reprogramación y cancelaciones',
          body: 'Puedes reprogramar o cancelar sin ningún cargo hasta con 24 horas de anticipación escribiendo a +57 316 490 8820 o hola@solivaspa.co. Las cancelaciones con menos de 24 horas o inasistencias generan un cargo del 50 % del valor del servicio.'
        },
        {
          heading: '3. Tarjetas de regalo y membresías',
          body: 'Los certificados de regalo tienen vigencia de doce (12) meses desde su emisión, son transferibles y no reembolsables en efectivo. Las membresías se renuevan de forma mensual o anual según la modalidad elegida y pueden pausarse avisando con 10 días de anticipación.'
        },
        {
          heading: '4. Convivencia y salud',
          body: 'El espacio es libre de celulares, humo y alcohol. El huésped debe informar previamente embarazo, alergias o condiciones cardiovasculares. Todos los valores están expresados en pesos colombianos (COP) e incluyen impuestos aplicables; la opción USD es únicamente referencial.'
        }
      ]
    }
  }
};
