/* ==========================================================================
   SÓLIVA — Casa Termal & Spa
   White-label Data Configuration
   Edita este archivo para adaptar marca, contacto, precios, carta y equipo.
   ========================================================================== */

window.Soliva = window.Soliva || {};

window.Soliva.DATA = {
  brand: {
    name: 'SÓLIVA',
    subtitle: 'Casa Termal & Spa',
    city: 'Jardines del Pedregal',
    address: 'Calle de los Olivos 214, Jardines del Pedregal',
    phone: '+52 55 4162 8890',
    whatsapp: '525541628890',
    email: 'hola@solivacasatermal.com',
    instagram: '@soliva.casatermal',
    hoursLabel: 'Mar – Dom · 09:00 a 21:00',
    closedNote: 'Lunes cerrado por mantenimiento termal',
    capacityNote: 'Máximo 14 huéspedes por turno',
    openHour: 9,
    closeHour: 21,
    closedDay: 1 // 1 = lunes
  },

  currencies: {
    MXN: { code: 'MXN', symbol: '$', rate: 1, decimals: 0, label: 'MXN' },
    USD: { code: 'USD', symbol: 'US$', rate: 0.056, decimals: 0, label: 'USD' },
    EUR: { code: 'EUR', symbol: '€', rate: 0.051, decimals: 0, label: 'EUR' }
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
        'Acompañado de sonido subacuático suave'
      ],
      image: 'assets/images/pool-concrete.jpg',
      alt: 'Piscina interior termal de piedra pizarra y travertino con luz indirecta'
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
        'Prepara la piel para envolturas de arcilla'
      ],
      image: 'assets/images/pool-classic.jpg',
      alt: 'Sala termal clásica abovedada con columnas de piedra y agua serena'
    },
    {
      id: 'vapor',
      num: '03',
      name: 'Vapor de Eucalipto',
      temp: '45 °C',
      duration: '10 – 12 min',
      atmosphere: 'Niebla botánica con hoja fresca',
      description:
        'Vapor saturado al 98 % perfumado con ramas de eucalipto y romero cosechados cada semana. Despeja las vías respiratorias y facilita la renovación natural de la piel.',
      benefits: [
        'Oxigenación y apertura respiratoria',
        'Hidratación profunda de la epidermis',
        'Infusión de aceites esenciales puros'
      ],
      image: 'assets/images/product-candle.jpg',
      alt: 'Rama de eucalipto fresco, vela y lino verde oliva en luz natural'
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
        'Libera endorfinas de recuperación muscular',
        'Rociado ocasional con agua de abeto'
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
        'Tonicidad y firmeza inmediata de la piel',
        'Activación suave del sistema nervioso'
      ],
      image: 'assets/images/pool-mtn.jpg',
      alt: 'Piscina de contraste fría rodeada de ventanales frente a pinos y montaña'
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
      botanicals: 'Ciprés mediterráneo, almendra prensada en frío y petitgrain',
      idealFor: 'Fatiga acumulada, estrés mental y descanso profundo',
      includes: 'Infusión de cierre y toallas calientes en pies y nuca',
      image: 'assets/images/treatment-massage.jpg',
      alt: 'Terapeuta realizando masaje relajante de espalda con aceite tibio',
      variants: [
        { duration: 60, price: 1650 },
        { duration: 90, price: 2250 },
        { duration: 120, price: 2850 }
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
      botanicals: 'Árnica de montaña, romero alcanforado y eucalipto',
      idealFor: 'Deportistas, jornadas largas frente a pantalla y contracturas',
      includes: 'Compresa herbal tibia en columna cervical',
      image: 'assets/images/philosophy-botanical.jpg',
      alt: 'Masaje profundo en cuello y hombros con aceite esencial en cabina',
      variants: [
        { duration: 60, price: 1750 },
        { duration: 90, price: 2350 }
      ]
    },
    {
      id: 'piedras-basalto',
      category: 'masajes',
      title: 'Piedras de Basalto Calientes',
      tag: 'Calor terapéutico',
      pressure: 'Media',
      summary:
        'Rocas volcánicas lisas sumergidas en agua a 52 °C que se deslizan a lo largo de los meridianos musculares para disolver la rigidez sin dolor.',
      botanicals: 'Sándalo australiano, lavanda silvestre y jojoba tibia',
      idealFor: 'Tensión persistente, extremidades frías e insomnio',
      includes: 'Alineación dorsal con piedras templadas de cierre',
      image: 'assets/images/treatment-stones-back.jpg',
      alt: 'Piedras volcánicas negras alineadas sobre espalda en sesión de termoterapia',
      variants: [
        { duration: 75, price: 2100 },
        { duration: 90, price: 2450 }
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
      idealFor: 'Retención de líquidos, post-vuelo y recuperación suave',
      includes: 'Descanso final con piernas elevadas e infusión depurativa',
      image: 'assets/images/treatment-body.jpg',
      alt: 'Manos sirviendo aceite botánico tibio en cuenco de cerámica oscura',
      variants: [
        { duration: 60, price: 1700 },
        { duration: 90, price: 2300 }
      ]
    },
    {
      id: 'facial-arquitectonico',
      category: 'faciales',
      title: 'Facial Escultórico & Gua Sha',
      tag: 'Firma de la casa',
      pressure: 'Media',
      summary:
        'Limpieza suave, exfoliación enzimática y masaje miofascial intra-oral y con cuarzo rosa para liberar la mandíbula, desinflamar y redefinir el óvalo.',
      botanicals: 'Camelia blanca, ácido hialurónico botánico y caléndula',
      idealFor: 'Bruxismo, rostro fatigado y pérdida de luminosidad',
      includes: 'Masaje de cráneo, cuello y escote durante mascarilla',
      image: 'assets/images/ritual-guasha-face.jpg',
      alt: 'Aplicación suave de piedra gua sha de cuarzo rosa sobre el rostro',
      variants: [
        { duration: 60, price: 1850 },
        { duration: 90, price: 2450 }
      ]
    },
    {
      id: 'facial-arcilla',
      category: 'faciales',
      title: 'Purificación de Arcilla Blanca',
      tag: 'Equilibrante',
      pressure: 'Suave',
      summary:
        'Protocolo calmante con vapor tibio, extracción delicada y mascarilla de caolín mineral para refinar la textura sin resecar la barrera cutánea.',
      botanicals: 'Caolín francés, manzanilla azul y escualano de olivo',
      idealFor: 'Pieles sensibles, mixtas o congestionadas por la ciudad',
      includes: 'Bruma fría de rosas y sérum reparador final',
      image: 'assets/images/treatment-facial-alt.jpg',
      alt: 'Esteticista aplicando mascarilla de arcilla blanca con brocha de madera',
      variants: [
        { duration: 60, price: 1650 },
        { duration: 75, price: 1980 }
      ]
    },
    {
      id: 'facial-calma-botanica',
      category: 'faciales',
      title: 'Calma Profunda & Luminosidad',
      tag: 'Hidratación',
      pressure: 'Suave',
      summary:
        'Enfoque de recuperación intensiva con drenaje facial lento, compresas de lino aromáticas y elixir de rosa mosqueta para devolver elasticidad.',
      botanicals: 'Rosa mosqueta orgánica, avena coloidal y niacinamida',
      idealFor: 'Pieles deshidratadas, jet-lag o exposición solar reciente',
      includes: 'Velo hidratante de contorno de ojos y masaje de manos',
      image: 'assets/images/treatment-facial.jpg',
      alt: 'Masaje facial y de hombros en luz cálida dentro de cabina minimalista',
      variants: [
        { duration: 60, price: 1780 },
        { duration: 90, price: 2380 }
      ]
    },
    {
      id: 'envoltura-sales',
      category: 'corporales',
      title: 'Exfoliación Mineral & Sales de Rosa',
      tag: 'Renovación',
      pressure: 'Media',
      summary:
        'Pulido corporal completo con sal marina gruesa, pétalos molidos y aceite tibio de almendra seguido de ducha de lluvia y manteca de karité.',
      botanicals: 'Sal rosada mineral, pétalos de rosa damascena y karité crudo',
      idealFor: 'Piel opaca o áspera y preparación antes de un masaje',
      includes: 'Ducha botánica privada y nutrición corporal completa',
      image: 'assets/images/product-salts-dried.jpg',
      alt: 'Sales minerales rosadas con capullos de rosa secos y cuchara de madera',
      variants: [
        { duration: 60, price: 1550 },
        { duration: 90, price: 2150 }
      ]
    },
    {
      id: 'envoltura-lodo',
      category: 'corporales',
      title: 'Envoltura de Arcilla & Aceite Tibio',
      tag: 'Detox mineral',
      pressure: 'Suave',
      summary:
        'Aplicación generosa de lodo termal rico en magnesio sobre todo el cuerpo, reposo envuelto en lino térmico y masaje craneal durante la espera.',
      botanicals: 'Arcilla volcánica, algas pardas y aceite de ciprés',
      idealFor: 'Sensación de pesadez corporal y piel cansada',
      includes: 'Masaje craneal de 15 min y ducha templada',
      image: 'assets/images/treatment-body.jpg',
      alt: 'Vertido de aceite tibio artesanal durante ritual corporal en camilla',
      variants: [
        { duration: 75, price: 1950 },
        { duration: 105, price: 2550 }
      ]
    },
    {
      id: 'ritual-circuito-libre',
      category: 'termal',
      title: 'Acceso al Circuito Hidrotermal',
      tag: 'Aforo máx. 14',
      pressure: 'Adaptable',
      summary:
        'Recorrido guiado de 90 minutos por nuestras cinco salas de agua y vapor: Tepidarium, Caldarium, Vapor de Eucalipto, Sauna de Cedro y Frigidarium.',
      botanicals: 'Infusión de eucalipto, agua mineralizada y té de manzanilla',
      idealFor: 'Desconexión de media mañana o tarde sin pantallas',
      includes: 'Bata de algodón peinado, sandalias, toallas y taquilla privada',
      image: 'assets/images/pool-stone-warm.jpg',
      alt: 'Piscina interior termal en piedra travertino y pizarra en ambiente silencioso',
      variants: [
        { duration: 90, price: 980 },
        { duration: 120, price: 1250 }
      ]
    },
    {
      id: 'ritual-respiracion',
      category: 'termal',
      title: 'Termal + Masaje Sóliva',
      tag: 'Más solicitado',
      pressure: 'Adaptable',
      summary:
        'Nuestra combinación esencial: una hora en el circuito hidrotermal para soltar la temperatura del cuerpo seguida de un masaje de autor en cabina.',
      botanicals: 'Ciprés, bergamota verde y almendra dulce',
      idealFor: 'Primera visita a Sóliva o regalo inolvidable',
      includes: 'Circuito 60 min + infusión de estación en patio interior',
      image: 'assets/images/pool-glass.jpg',
      alt: 'Alberca termal bajo arcos de piedra y techo de cristal rodeada de olivos',
      variants: [
        { duration: 120, price: 2450 },
        { duration: 150, price: 2950 }
      ]
    },
    {
      id: 'ritual-cuarzo-calma',
      category: 'termal',
      title: 'Ritual Silencio & Cuarzo',
      tag: 'Holístico',
      pressure: 'Suave',
      summary:
        'Un ritual pausado que integra circuito termal breve, masaje craneofacial con piedras frías de cuarzo rosa y aromaterapia a medida.',
      botanicals: 'Incienso boswellia, lavanda fina y cuarzo rosa natural',
      idealFor: 'Sobrecarga mental, ansiedad y recuperación del sueño',
      includes: 'Té de tila y azahar en sala de reposo silenciosa',
      image: 'assets/images/ritual-guasha-hands.jpg',
      alt: 'Manos sosteniendo piedra de cuarzo rosa gua sha bajo luz cálida sobre lino',
      variants: [
        { duration: 105, price: 2350 }
      ]
    },
    {
      id: 'suite-pareja',
      category: 'parejas',
      title: 'Suite Privada en Pareja',
      tag: 'Incluye tina privada',
      pressure: 'Adaptable',
      summary:
        'Acceso exclusivo a nuestra suite abovedada con tina de inmersión mineral, masaje sincronizado para dos y servicio privado de infusión y fruta de temporada.',
      botanicals: 'Sales de rosas, sándalo cálido y vela de eucalipto',
      idealFor: 'Aniversarios, celebraciones íntimas o escapada de fin de semana',
      includes: 'Tina privada 30 min, masaje 60 o 90 min y sala de descanso',
      image: 'assets/images/suite-couples.jpg',
      alt: 'Suite privada con tina exenta frente a gran ventanal en arco y planta natural',
      variants: [
        { duration: 120, price: 4850 },
        { duration: 150, price: 5900 }
      ]
    },
    {
      id: 'pareja-termal',
      category: 'parejas',
      title: 'Circuito & Masaje para Dos',
      tag: 'Para 2 huéspedes',
      pressure: 'Adaptable',
      summary:
        'Compartan el recorrido hidrotermal de cinco temperaturas y continúen en cabina doble con masaje personalizado de aceite tibio.',
      botanicals: 'Ciprés, neroli y almendra tibia',
      idealFor: 'Regalo en pareja o tarde de pausa compartida',
      includes: 'Dos accesos termales + cabina doble + brindis de infusión fría',
      image: 'assets/images/suite-lounge.jpg',
      alt: 'Camastro de descanso en spa con toalla enrollada en tono arena cálido',
      variants: [
        { duration: 150, price: 4450 }
      ]
    }
  ],

  addons: [
    { id: 'add-circuit', label: 'Circuito hidrotermal previo', extra: '+45 min', price: 480 },
    { id: 'add-scalp', label: 'Masaje craneal & cuello tibio', extra: '+20 min', price: 390 },
    { id: 'add-tea', label: 'Degustación de infusión & fruta', extra: 'Terraza', price: 240 },
    { id: 'add-aroma', label: 'Aceite esencial a medida (10 ml)', extra: 'Llévalo a casa', price: 320 }
  ],

  suites: [
    {
      id: 'suite-pareja',
      kicker: 'Experiencia Privada · 2 Huéspedes',
      title: 'Suite Privada en Pareja',
      duration: '150 min',
      description:
        'Durante dos horas y media, la suite superior queda reservada exclusivamente para ustedes. Comienza con un baño mineral aromático junto al ventanal, sigue con un masaje simultáneo en camilla térmica y termina sin prisas en la sala de reposo.',
      highlights: [
        'Tina exenta con sales termales de rosa y eucalipto',
        'Masaje simultáneo de 90 min con aceite a elección',
        'Servicio privado de té de estación, nueces y fruta fresca',
        'Acceso al patio silencioso y batas de algodón orgánico'
      ],
      price: 5900,
      image: 'assets/images/suite-couples.jpg',
      alt: 'Suite privada con tina minimalista frente a ventanal en arco'
    },
    {
      id: 'ritual-respiracion',
      kicker: 'Inmersión Individual · Día de Pausa',
      title: 'Jornada Termal Completa',
      duration: '210 min',
      description:
        'Un itinerario pensado para borrar el reloj. Incluye recorrido completo por las cinco salas de agua y vapor, masaje Sóliva de la casa, facial de arcilla o gua sha y un intermedio tranquilo con infusión herbal y lectura en los camastros.',
      highlights: [
        'Recorrido libre de 90 min por el circuito hidrotermal',
        'Masaje Sóliva de 60 min + Facial Calma Profunda',
        'Intermedio con infusión de manzanilla y repostería ligera',
        'Prioridad de horario y kit de cortesía de nuestra apoteca'
      ],
      price: 3950,
      image: 'assets/images/suite-lounge.jpg',
      alt: 'Área de descanso silenciosa con tumbona beige y toalla de algodón'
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
        { value: 'short', title: 'Alrededor de 60 – 75 min', desc: 'Un respiro preciso dentro de la semana.' },
        { value: 'medium', title: '90 – 120 min', desc: 'Tiempo ideal para desconectar sin prisas.' },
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
      monthlyPrice: 2250,
      annualMonthlyPrice: 1910,
      featured: false,
      features: [
        '1 Masaje Sóliva de 60 min o Facial al mes',
        '1 Acceso al circuito hidrotermal (90 min)',
        '10 % de beneficio en Apoteca Botánica',
        'Prioridad de reserva en fin de semana'
      ]
    },
    {
      id: 'constante',
      kicker: 'Recomendado',
      name: 'Ritual Constante',
      monthlyPrice: 3850,
      annualMonthlyPrice: 3270,
      featured: true,
      features: [
        '2 Tratamientos de 60 min (acumulables 60 días)',
        'Acceso ilimitado al circuito de martes a viernes',
        '1 Pase de invitado por trimestre',
        '15 % de beneficio en experiencias privadas y apoteca'
      ]
    },
    {
      id: 'circulo',
      kicker: 'Cupo Limitado · 25 Miembros',
      name: 'Círculo Privado',
      monthlyPrice: 6400,
      annualMonthlyPrice: 5440,
      featured: false,
      features: [
        '2 Rituales de 90 min o 1 Suite Privada al mes',
        'Acceso ilimitado al circuito todos los días abiertos',
        'Taquilla personalizada con bata y sandalias propias',
        'Concierge directo por WhatsApp y cancelación flexible'
      ]
    }
  ],

  apothecary: [
    {
      id: 'aceite-cipres',
      title: 'Aceite Corporal Ciprés & Almendra',
      volume: '100 ml · Frasco ámbar',
      notes: 'Prensado en frío. Notas de ciprés, cáscara de bergamota y madera tibia.',
      price: 780,
      image: 'assets/images/product-oil.jpg',
      alt: 'Frasco gotero ámbar de aceite corporal sobre bandeja de latón con eucalipto'
    },
    {
      id: 'elixir-olivo',
      title: 'Elixir Facial de Olivo & Resina',
      volume: '30 ml · Gotero botánico',
      notes: 'Sérum nocturno ligero para calmar, nutrir y devolver suavidad.',
      price: 920,
      image: 'assets/images/product-oil-plate.jpg',
      alt: 'Frasco minimalista de elixir facial sobre plato de cerámica artesanal'
    },
    {
      id: 'bruma-lavanda',
      title: 'Bruma de Almohada Salvia & Lavanda',
      volume: '50 ml · Vidrio reciclado',
      notes: 'Destilado hidroalcohólico suave para perfumar sábanas antes de dormir.',
      price: 540,
      image: 'assets/images/product-mist.jpg',
      alt: 'Gotero de vidrio y frasco ámbar sobre piedra travertino blanca con sombra cálida'
    },
    {
      id: 'vela-eucalipto',
      title: 'Vela Botánica Eucalipto & Cedro',
      volume: '240 g · Cera de soya',
      notes: 'Aprox. 55 horas de combustión limpia. Mecha de algodón sin blanquear.',
      price: 680,
      image: 'assets/images/product-candle.jpg',
      alt: 'Vela blanca artesanal junto a ramas frescas de eucalipto y lino verde'
    }
  ],

  therapists: [
    {
      id: 'lucia',
      name: 'Lucía Mendoza',
      role: 'Directora de Ritual & Facialista',
      years: '12 años de práctica',
      bio: 'Especialista en masaje escultórico facial y protocolos de calma cutánea. Formada entre Ciudad de México y Barcelona.',
      image: 'assets/images/therapist-1.jpg',
      alt: 'Retrato de Lucía Mendoza, directora de rituales'
    },
    {
      id: 'sebastian',
      name: 'Sebastián Roldán',
      role: 'Masoterapia & Tejido Profundo',
      years: '9 años de práctica',
      bio: 'Fisioterapeuta de formación. Combina liberación miofascial lenta con termoterapia de basalto para recuperación real.',
      image: 'assets/images/therapist-2.jpg',
      alt: 'Retrato de Sebastián Roldán, especialista en tejido profundo'
    },
    {
      id: 'camila',
      name: 'Camila Navarro',
      role: 'Aromaterapia & Corporales',
      years: '8 años de práctica',
      bio: 'Diseña nuestras mezclas de aceites esenciales de temporada y guía los rituales de exfoliación mineral y drenaje.',
      image: 'assets/images/therapist-3.jpg',
      alt: 'Retrato de Camila Navarro, especialista en aromaterapia'
    },
    {
      id: 'martin',
      name: 'Martín Esquivel',
      role: 'Guía Hidrotermal & Respiración',
      years: '10 años de práctica',
      bio: 'Acompaña el recorrido de cinco temperaturas, sesiones de contraste frío y técnicas de respiración para el descanso.',
      image: 'assets/images/therapist-4.jpg',
      alt: 'Retrato de Martín Esquivel, guía hidrotermal'
    }
  ],

  testimonials: [
    {
      quote:
        'Llevo años buscando un spa donde el silencio sea verdadero y no una promesa en la pared. En Sóliva entras a la pizarra tibia y el reloj desaparece.',
      author: 'Mariana Orozco',
      context: 'Ritual Termal + Masaje Sóliva'
    },
    {
      quote:
        'El masaje de tejido profundo con Sebastián resolvió una contractura que arrastraba meses, y sin el ambiente frío de un consultorio médico.',
      author: 'Alejandro Ibáñez',
      context: 'Miembro Ritual Constante'
    },
    {
      quote:
        'Regalamos la Suite Privada por nuestro aniversario. El detalle del sobre en papel algodón y la luz del ventanal hicieron la tarde inolvidable.',
      author: 'Sofía & Diego Castañeda',
      context: 'Suite Privada en Pareja'
    }
  ],

  press: [
    'AD México',
    'Monocle Travel',
    'Gatopardo',
    'Architectural Digest'
  ],

  faqs: [
    {
      q: '¿Con cuánta anticipación debo llegar?',
      a: 'Te sugerimos llegar 20 minutos antes de tu cita para cambiarte con calma, elegir tu mezcla aromática y tomar una primera infusión en el patio interior antes de entrar a cabina o al agua.'
    },
    {
      q: '¿Qué necesito llevar para el circuito hidrotermal?',
      a: 'Únicamente tu traje de baño. Nosotros preparamos tu bata de algodón peinado, sandalias antideslizantes, toallas, gorro opcional y productos botánicos de ducha. Las taquillas son individuales.'
    },
    {
      q: '¿Cuál es la política de silencio y teléfonos?',
      a: 'Para cuidar la experiencia de los 14 huéspedes por turno, todo el recorrido termal y las áreas de reposo son espacios libres de teléfonos y cámaras. Agradecemos mantener la voz baja.'
    },
    {
      q: '¿Puedo acudir si estoy embarazada o tengo una condición médica?',
      a: 'Sí, contamos con masajes prenatales adaptados a partir del segundo trimestre. Recomendamos evitar el Caldarium (40 °C) y la Sauna de Cedro durante el embarazo o en caso de hipertensión no controlada; indícalo en el paso de personalización sensorial.'
    },
    {
      q: '¿Puedo cambiar o cancelar mi cita?',
      a: 'Puedes reprogramar o cancelar sin cargo hasta con 24 horas de anticipación. En cancelaciones el mismo día se retiene el 50 % del servicio para respetar el tiempo de nuestro equipo.'
    },
    {
      q: '¿Organizan experiencias privadas para grupos pequeños?',
      a: 'Sí. Reservamos la casa termal a puerta cerrada para grupos de entre 6 y 14 personas (retiros de equipo, celebraciones íntimas o mañanas editoriales). Escríbenos por WhatsApp o correo para preparar una propuesta.'
    }
  ]
};
