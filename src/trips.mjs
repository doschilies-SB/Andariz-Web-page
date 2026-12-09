import { siteConfig } from './config.js';

// Contenido específico de cada viaje. null conserva un espacio visible por completar.
// Fotografías: agregar un archivo en assets/photos/ y su ruta absoluta desde la raíz en photos (ej. '/assets/photos/egipto-portada.webp').
// Las fechas, servicios y condiciones se basan en los documentos provistos por Emi.
export const contact = Object.freeze({
  siteUrl: siteConfig.url,
  whatsapp: siteConfig.whatsapp,
  email: siteConfig.email,
  instagram: siteConfig.instagram,
  facebook: siteConfig.facebook,
});

export const trips = [
  {
    id: 'egipto',
    slug: 'egipto-en-grupo',
    name: 'Egipto y Jordania',
    country: 'Egipto y Jordania',
    seoTitle: 'Viaje a Egipto y Jordania en grupo 2027 · Andariz Expediciones',
    seoDescription: 'Viaje en grupo a Egipto y Jordania desde Argentina con Emi (10 al 25 de abril de 2027): El Cairo, pirámides, crucero por el Nilo, Abu Simbel, Petra y Wadi Rum.',
    startDate: '2027-04-10',
    endDate: '2027-04-25',
    subtitle: 'Un viaje que tenía ganas de compartir con vos.',
    intro: 'Pirámides, templos, días de Nilo, Petra y una noche en el desierto de Wadi Rum. Te invito a descubrir dos países fascinantes.',
    note: 'Me dejé tiempo\npara la sorpresa.',
    facts: [
      ['Fechas previstas', '10 al 25 de abril de 2027'],
      ['Duración', '16 días y 13 noches'],
      ['El grupo', '10 a 20 personas'],
      ['Te acompaña', 'Emi'],
    ],
    proposalTitle: 'Yo volví con ganas de compartirlo.',
    proposal: [
      'Egipto es un destinazo. De esos que muchos soñamos conocer alguna vez y que, cuando finalmente los tenemos adelante, nos cuesta creer que estamos ahí. Fui con las expectativas altas y aun así me sorprendió.',
      'Además de las pirámides y los templos, hay todo un mundo por descubrir. Sabores nuevos, otras costumbres y una vida cotidiana a la que también quiero que nos acerquemos, con buenos guías locales y tiempo para preguntar.',
      'Pensé este recorrido para un grupo chiquito, al que voy a acompañar personalmente durante todo el camino. Vamos a navegar por el Nilo, pasar una noche en Abu Simbel y continuar hacia Jordania para descubrir Petra, dormir en el desierto de Wadi Rum y conocer el Mar Muerto. ¡Un planazo!',
    ],
    quote: 'Quiero que conozcamos la historia de Egipto y Jordania, pero también cómo se vive hoy en estos dos países.',
    experiences: [
      ['Historia que sorprende', 'Acercarnos a las pirámides, los templos y la antigua ciudad de Petra con guías que nos ayuden a entender lo que estamos mirando.'],
      ['Tiempo para estar', 'Navegar por el Nilo y pasar una noche en Abu Simbel para vivir esa parte del viaje con más calma.'],
      ['Una noche en el desierto', 'Recorrer los paisajes de Wadi Rum y vivir la experiencia de dormir en domos bajo las estrellas, en pleno desierto.'],
    ],
    photos: {
      hero: { src: '/assets/photos/egipto-portada.webp', width: 900, height: 1200, position: '50% 34%', alt: 'La Gran Esfinge frente a la pirámide de Kefrén en Guiza, Egipto', caption: 'Egipto y Jordania' },
      story: { src: '/assets/photos/egipto-emi.webp', width: 563, height: 1000, position: '50% 24%', alt: 'Emi sonriendo en Egipto con una pirámide de fondo', caption: 'Emi en Egipto' },
      detail: { src: '/assets/photos/egipto-jordania.webp', width: 800, height: 800, position: '50% 48%', alt: 'Aguas turquesas, orillas de sal y montañas del Mar Muerto en Jordania', caption: 'Descubriendo Jordania' },
      gallery1: { src: '/assets/photos/egipto-nilo.webp', width: 750, height: 1000, position: '50% 52%', alt: 'Templo junto a las aguas del río Nilo en Egipto', caption: 'Días de Nilo' },
      gallery2: { src: '/assets/photos/egipto-petra.webp', width: 714, height: 1000, position: '50% 38%', alt: 'El Tesoro de Petra visto desde el desfiladero del Siq en Jordania', caption: 'Petra, el “chiche” del viaje' },
      gallery3: { src: '/assets/photos/egipto-wadi-rum.webp', width: 1024, height: 681, position: '50% 55%', alt: 'Camellos descansando en la arena roja del desierto de Wadi Rum en Jordania', caption: 'Una noche en Wadi Rum' },
    },
    itineraryIntro: 'Dieciséis días entre Egipto y Jordania, pensados para recorrer cada lugar con tiempo, disfrutar del camino y compartir una aventura única.',
    itineraryClosing: '¡Hasta la próxima aventura, andarizes!',
    itinerary: [
      {
        label: 'Días 1 y 2 · 10 y 11 de abril',
        title: '¡Nos vamos!',
        days: [
          {
            day: 'Día 1 | 10 de abril',
            title: 'Empieza nuestra aventura.',
            text: 'Nos encontramos en Ezeiza para comenzar nuestro viaje rumbo a Egipto. ¡Por fin llegó el día!',
          },
          {
            day: 'Día 2 | 11 de abril',
            title: 'Rumbo a Egipto.',
            text: 'Día de viaje, con conexión en Addis Abeba hacia El Cairo.',
          },
        ],
      },
      {
        label: 'Días 3 al 5 · 12 al 14 de abril',
        title: 'El Cairo: entre pirámides y templos',
        days: [
          {
            day: 'Día 3 | 12 de abril',
            title: 'Nuestro primer encuentro con Egipto.',
            text: 'Llegamos de madrugada, descansamos y por la tarde conocemos el Barrio Copto, la Iglesia Colgante, la Ciudadela, la Mezquita de Alabastro y el bazar Khan el-Khalili.',
          },
          {
            day: 'Día 4 | 13 de abril',
            title: '¡Las pirámides!',
            text: 'Visitamos las pirámides de Guiza, la Esfinge, el Templo del Valle y el Gran Museo Egipcio.',
          },
          {
            day: 'Día 5 | 14 de abril',
            title: 'En busca de los orígenes.',
            text: 'Conocemos Menfis y Saqqara, con su pirámide escalonada de Zoser. Regresamos a El Cairo.',
          },
        ],
      },
      {
        label: 'Día 6 · 15 de abril',
        title: 'Abu Simbel, con más calma',
        days: [
          {
            day: 'Día 6 | 15 de abril',
            title: 'Una noche en Abu Simbel.',
            text: 'Volamos a Asuán y seguimos por tierra hasta Abu Simbel. Visitamos los templos de Ramsés II y Nefertari, disfrutamos del espectáculo de luz y sonido y nos quedamos a dormir allá.',
          },
        ],
      },
      {
        label: 'Días 7 al 10 · 16 al 19 de abril',
        title: 'Navegar por el Nilo',
        days: [
          {
            day: 'Día 7 | 16 de abril',
            title: '¡Nos embarcamos!',
            text: 'Regresamos a Asuán, visitamos la Gran Presa y el Obelisco Inacabado, damos un paseo en faluca y nos instalamos en el crucero.',
          },
          {
            day: 'Día 8 | 17 de abril',
            title: 'Templos a orillas del Nilo.',
            text: 'Visitamos Kom Ombo y Edfú. Entre visitas, disfrutamos de la navegación y del paisaje.',
          },
          {
            day: 'Día 9 | 18 de abril',
            title: 'Luxor, la antigua Tebas.',
            text: 'Conocemos los templos de Karnak y Luxor. Última noche a bordo.',
          },
          {
            day: 'Día 10 | 19 de abril',
            title: 'Los secretos de los faraones.',
            text: 'Visitamos el Valle de los Reyes, el templo de Hatshepsut y los Colosos de Memnón. Volamos a El Cairo.',
          },
        ],
      },
      {
        label: 'Día 11 · 20 de abril',
        title: 'Ammán, una capital que sorprende',
        days: [
          {
            day: 'Día 11 | 20 de abril',
            title: '¡Hola, Jordania!',
            text: 'Volamos desde El Cairo a Ammán y nos instalamos en el hotel.',
          },
        ],
      },
      {
        label: 'Días 12 y 13 · 21 y 22 de abril',
        title: 'Petra, el “chiche” del viaje',
        days: [
          {
            day: 'Día 12 | 21 de abril',
            title: 'Por la Ruta de los Reyes.',
            text: 'Conocemos Madaba, el Monte Nebo y una antigua fortaleza de las Cruzadas. Llegamos a Petra, donde nos quedamos dos noches.',
          },
          {
            day: 'Día 13 | 22 de abril',
            title: 'Un día entero en Petra.',
            text: 'Caminamos por el Siq hasta el Tesoro y recorremos la antigua ciudad excavada en la roca.',
          },
        ],
      },
      {
        label: 'Día 14 · 23 de abril',
        title: 'Wadi Rum, una noche bajo las estrellas',
        days: [
          {
            day: 'Día 14 | 23 de abril',
            title: 'Dormir en el desierto.',
            text: 'Recorremos Wadi Rum en 4x4 con beduinos locales y vivimos la experiencia de dormir en domos en pleno desierto.',
          },
        ],
      },
      {
        label: 'Día 15 · 24 de abril',
        title: 'Flotar en el Mar Muerto',
        days: [
          {
            day: 'Día 15 | 24 de abril',
            title: 'Una experiencia diferente.',
            text: 'Disfrutamos de flotar en el Mar Muerto y regresamos a Ammán para conocer la Ciudadela, el Teatro Romano y otros rincones de la ciudad.',
          },
        ],
      },
      {
        label: 'Día 16 · 25 de abril',
        title: 'Es hora de volver a casa',
        days: [
          {
            day: 'Día 16 | 25 de abril',
            title: 'Regreso a Argentina.',
            text: 'Nos trasladamos al aeropuerto para regresar a Argentina vía Addis Abeba.',
          },
        ],
      },
    ],
    mapIntro: 'Acá podés chusmear los lugares que vamos a recorrer a lo largo de nuestro viaje.',
    places: [
      { group: 'Egipto', label: 'El Cairo y Guiza', query: 'Giza Pyramids Cairo Egypt', zoom: 11, detail: 'Egipto · El Barrio Copto, la Ciudadela, Khan el-Khalili, las pirámides de Guiza, la Esfinge y el Gran Museo Egipcio.' },
      { group: 'Egipto', label: 'Menfis y Saqqara', query: 'Step Pyramid of Djoser Saqqara Egypt', zoom: 12, detail: 'Egipto · Menfis y la necrópolis de Saqqara, con su pirámide escalonada de Zoser.' },
      { group: 'Egipto', label: 'Abu Simbel', query: 'Abu Simbel Temples Egypt', zoom: 14, detail: 'Egipto · Templos de Ramsés II y Nefertari, espectáculo de luz y sonido y una noche allá para vivirlo con calma.' },
      { group: 'Egipto', label: 'Asuán', query: 'Aswan Egypt', zoom: 12, detail: 'Egipto · La Gran Presa, el Obelisco Inacabado, paseo en faluca y embarque en nuestro crucero.' },
      { group: 'Egipto', label: 'Río Nilo, Kom Ombo y Edfú', query: 'Temple of Kom Ombo Egypt', zoom: 9, detail: 'Egipto · Navegación por el Nilo y visita a los templos ribereños de Kom Ombo y Edfú.' },
      { group: 'Egipto', label: 'Luxor', query: 'Karnak Temple Luxor Egypt', zoom: 12, detail: 'Egipto · La antigua Tebas: templos de Karnak y Luxor, Valle de los Reyes, templo de Hatshepsut y Colosos de Memnón.' },
      { group: 'Jordania', label: 'Ammán', query: 'Amman Citadel Jordan', zoom: 13, detail: 'Jordania · La capital jordana: la Ciudadela, el Teatro Romano y otros rincones de la ciudad.' },
      { group: 'Jordania', label: 'Madaba y Monte Nebo', query: 'Mount Nebo Madaba Jordan', zoom: 12, detail: 'Jordania · Recorrido por la Ruta de los Reyes rumbo al sur del país.' },
      { group: 'Jordania', label: 'Petra', query: 'Al-Khazneh Petra Jordan', zoom: 14, detail: 'Jordania · Dos noches en Petra para caminar por el Siq hasta el Tesoro y recorrer la ciudad excavada en la roca.' },
      { group: 'Jordania', label: 'Wadi Rum', query: 'Wadi Rum Protected Area Jordan', zoom: 11, detail: 'Jordania · Travesía en 4x4 con beduinos locales y una noche en domos bajo las estrellas.' },
      { group: 'Jordania', label: 'Mar Muerto', query: 'Dead Sea Jordan', zoom: 10, detail: 'Jordania · Una parada inolvidable para flotar en las aguas del Mar Muerto antes de regresar a Ammán.' },
    ],
    // Opcional: URL de inserción de un Google My Maps propio, una vez creado.
    myMapsEmbedUrl: null,
    includedTitle: '¿Qué incluye nuestro viaje?',
    included: [
      'Vuelos internacionales con Ethiopian Airlines.',
      'Vuelos internos en Egipto y vuelo de El Cairo a Ammán.',
      '13 noches de alojamiento en base doble, con early check-in en El Cairo.',
      'Tres noches de crucero por el Nilo y una noche en domos en el desierto de Wadi Rum, contempladas dentro de las 13 noches de alojamiento.',
      'Traslados privados y transporte durante todo el recorrido, según itinerario.',
      'Visitas, excursiones y entradas a los lugares especificados en el programa.',
      'Guías locales de habla hispana durante las visitas y excursiones en ambos países.',
      'Visados de ingreso a Egipto y Jordania.',
      'Asistencia al viajero con Universal Assistance.',
      'Mi acompañamiento personal durante todo el viaje.',
    ],
    includedMeals: {
      title: '¿Y las comidas?',
      items: [
        { place: 'El Cairo:', text: 'desayunos y tres almuerzos, durante las visitas al Barrio Copto, Guiza y Menfis y Saqqara.' },
        { place: 'Abu Simbel y crucero por el Nilo:', text: 'pensión completa (desayuno, almuerzo y cena).' },
        { place: 'Jordania:', text: 'desayunos y cenas. Una botella pequeña de agua por persona durante los recorridos de los días de visitas.' },
      ],
    },
    excludedTitle: '¿Qué no incluye?',
    excluded: [
      'Almuerzos y cenas no especificados en el programa.',
      'Bebidas durante las comidas y fuera de ellas.',
      'Propinas.',
      'Actividades y excursiones opcionales.',
      'Gastos personales y consumos extras.',
      'Suplemento por habitación individual.',
      'Cualquier otro servicio no especificado en el programa.',
    ],
    practical: [
      [
        'Punto de encuentro',
        'Si viajás conmigo desde Argentina, nos encontramos en el Aeropuerto Internacional de Ezeiza. Si vivís en otro país o preferís viajar por tu cuenta, también podés sumarte directamente en El Cairo. Desde Andariz te ayudamos a organizar tu llegada para encontrarnos y comenzar juntos esta aventura.',
      ],
      {
        title: 'Alojamientos',
        hotels: [
          { place: 'El Cairo', name: 'Sonesta Cairo', href: 'https://www.sonesta.com/sonesta-hotels-resorts/cairo-governorate/nasr-city-cairo/sonesta-hotel-tower-casino-cairo' },
          { place: 'Abu Simbel', name: 'Seti Abu Simbel', href: 'https://seti-abusimbel.com/' },
          { place: 'Crucero por el Nilo', name: 'Sonesta Nile Goddess', href: 'https://www.sonesta.com/nile-river-cruises/sonesta-nile-goddess-cruise-ship' },
          { place: 'Ammán', name: 'Centro Mada by Rotana', href: 'https://www.rotana.com/centrohotels/jordan/amman/centromadaamman' },
          { place: 'Petra', name: 'Petra Elite Hotel', href: 'https://www.petraelitehotel.com/' },
          { place: 'Wadi Rum', name: 'Sun City Camp – Martian Dome', href: 'https://www.suncitycamp.com/' },
        ],
        note: 'Alojamientos previstos o de categoría similar.',
      },
      [
        'Ritmo del viaje',
        'Es un viaje activo, pero sin andar a las corridas. Vamos a caminar, recorrer templos, ciudades y desiertos, combinando días de mucha actividad con momentos para descansar y disfrutar. Es importante tener buena movilidad y estar acostumbrado a caminar.',
      ],
    ],
    price: null,
    priceEyebrow: 'Valor del viaje y formas de pago',
    priceHeadline: 'Consultame el valor',
    priceParagraphs: [
      'Las tarifas son por persona, en dólares estadounidenses y en base doble. Si preferís tener una habitación para vos, consultame por la tarifa en base individual (single).',
      'Para reservar tu lugar, hacés una seña y tenés la posibilidad de ir abonando el saldo antes de la salida del viaje. Los pagos pueden ser en dólares en efectivo o mediante transferencia bancaria en dólares.',
      'Escribime para conocer el valor del viaje, las condiciones de reserva y charlar sobre las opciones de pago.',
    ],
    booking: 'Si te entusiasma sumarte al grupo, escribime así charlamos directamente, te comparto el valor del paquete y vemos juntos la forma más cómoda de organizarlo.',
    groupConfirmation: {
      title: 'Confirmación del grupo',
      text: 'El viaje se confirma con un mínimo de 10 participantes y un máximo de 20. En caso de no alcanzar ese mínimo y que el viaje deba cancelarse por este motivo, Andariz te devuelve la totalidad del dinero abonado.',
    },
    faq: [
      {
        q: '¿Puedo sumarme si viajo sola o solo?',
        a: '¡Por supuesto! Podés venir solo, en pareja o con amigos. Si viajás solo y querés compartir habitación, te ayudamos a encontrar un compañero o compañera de viaje. Si preferís tener tu propia habitación, consultame por la tarifa individual.',
      },
      {
        q: '¿Quién nos acompaña durante el viaje?',
        a: 'Voy yo, Emi, acompañando personalmente al grupo durante todo el recorrido. Además, tanto en Egipto como en Jordania vamos a contar con muy buenos guías locales de habla hispana para conocer y entender en profundidad cada lugar que visitamos.',
      },
      {
        q: '¿Cuándo viajamos y cuántos días dura?',
        a: 'Viajamos del 10 al 25 de abril de 2027. Son 16 días y 13 noches en total.',
      },
      {
        q: '¿Cuántas personas viajan?',
        a: 'Viajamos en grupos reducidos, de un mínimo de 10 y un máximo de 20 personas. La idea es disfrutar de una experiencia más cercana y personalizada, compartir el viaje y tener espacio para que cada uno lo viva a su manera.',
      },
      {
        q: '¿Puedo sumarme si vivo en otro país o viajo por mi cuenta?',
        a: '¡Sí, claro! Si viajás conmigo desde Argentina, nos encontramos en el Aeropuerto Internacional de Ezeiza para salir juntos. Y si vivís en otro país o preferís volar por tu cuenta, podés sumarte directamente en El Cairo: desde Andariz te ayudamos a coordinar tu llegada para encontrarnos allá y arrancar juntos esta aventura.',
      },
      {
        q: '¿Los vuelos, traslados y comidas están incluidos?',
        paragraphs: [
          '¡Sí! El viaje incluye los vuelos internacionales desde Argentina con Ethiopian Airlines, los vuelos internos en Egipto y el vuelo de El Cairo a Ammán, además de todos los traslados privados y transportes previstos en el itinerario.',
          'En cuanto a las comidas, están incluidos todos los desayunos, tres almuerzos durante nuestra estadía en El Cairo (en las visitas al Barrio Copto, Guiza y Menfis y Saqqara), pensión completa en Abu Simbel y durante el crucero por el Nilo, y todas las cenas en Jordania (además de una botella pequeña de agua por persona en los días de visitas allá).',
          'El resto de las comidas quedan libres, para que también tengas la oportunidad de elegir dónde comer y descubrir la gastronomía local. Las bebidas no están incluidas.',
        ],
      },
      {
        q: '¿Cómo son los alojamientos, el crucero y la noche en el desierto?',
        paragraphs: [
          'Son 13 noches de alojamiento en base doble (o individual si preferís sumar el suplemento), con early check-in incluido en El Cairo para descansar apenas llegamos de madrugada.',
          'Combinamos hoteles seleccionados como Sonesta Cairo, Seti Abu Simbel, Centro Mada by Rotana en Ammán y Petra Elite Hotel en Petra (o de categoría similar) con dos experiencias inolvidables: tres noches a bordo del crucero Sonesta Nile Goddess navegando por el Nilo y una noche durmiendo en domos bajo las estrellas en pleno desierto de Wadi Rum (Sun City Camp – Martian Dome).',
        ],
      },
      {
        q: '¿Qué documentación y requisitos necesito?',
        paragraphs: [
          'Necesitás contar con un pasaporte con un mínimo de 6 meses de vigencia al momento del viaje, y también es obligatorio el certificado internacional de vacunación contra la fiebre amarilla.',
          'Nuestro programa ya contempla tanto los visados de ingreso a Egipto y Jordania como la asistencia al viajero con Universal Assistance. Desde Andariz te vamos a orientar paso a paso sobre la documentación, las vacunas y todos los requisitos necesarios para viajar tranquilo.',
        ],
      },
      {
        q: '¿Qué me conviene llevar y cómo es el ritmo del viaje?',
        paragraphs: [
          'Es un viaje activo, pero sin andar a las corridas. Vamos a caminar bastante y recorrer ciudades, templos y desiertos, combinando días de mucha actividad con momentos para descansar. Es importante tener buena movilidad y estar acostumbrado a caminar.',
          'A la hora de armar tu valija, no te olvides de:',
        ],
        items: [
          'Ropa cómoda y liviana, más prendas que cubran hombros y rodillas y un pañuelo.',
          'Calzado cómodo y cerrado con buena suela.',
          'Abrigo para el desierto.',
          'Gorra o sombrero, anteojos de sol y protector solar.',
          'Traje de baño y sandalias.',
          'Mochila chica para las excursiones del día.',
          'Cargadores, adaptador universal y batería portátil.',
          'Medicación habitual y sus recetas, si corresponde.',
        ],
        afterItems: 'Equipaje regional confirmado: valija despachada de hasta 15 kg y carry-on de hasta 7 kg por persona. Priorizá la comodidad y tratá de viajar liviano. Antes de salir te voy a compartir más recomendaciones.',
      },
      {
        q: '¿Cómo funciona la reserva y qué pasa después?',
        paragraphs: [
          'El primer paso es escribirme y contarme que querés formar parte del grupo. Te voy a acompañar personalmente en el proceso de reserva y te facilito el valor, las condiciones y los medios de pago (hacés una seña para confirmar tu lugar y podés ir abonando el saldo antes de la salida, en dólares en efectivo o mediante transferencia bancaria en dólares).',
          'Un mes antes de la salida, armamos un grupo de WhatsApp donde vamos compartiendo información importante para el viaje y podés empezar a conocer a tus compañeros. ¡Acá empieza el viaje antes del viaje!',
          'Dos semanas antes, hacemos una reunión virtual previaje en la que repasamos el itinerario, compartimos recomendaciones, sugerencias y cuestiones prácticas, y resolvemos todas las dudas que puedan surgir. La idea es que llegues al día de la partida con todo organizado, con tranquilidad y muchas ganas de disfrutar del viaje.',
        ],
      },
      {
        q: '¿Qué pasa si no se alcanza el mínimo de personas para salir?',
        a: 'El viaje se confirma con un mínimo de 10 participantes y un máximo de 20. En caso de no alcanzar ese mínimo y que el viaje deba cancelarse por este motivo, Andariz te devuelve la totalidad del dinero abonado.',
      },
      {
        q: '¿Qué gastos extra tengo que contemplar durante el viaje?',
        a: 'Tenés que contemplar las propinas (muy habituales en Egipto y Jordania), las bebidas durante y fuera de las comidas, los almuerzos o cenas que quedan libres según el programa, las excursiones opcionales y tus gastos personales. En nuestra reunión previaje te comparto una referencia estimada para que sepas cuánto llevar y te manejes allá sin sorpresas.',
      },
    ],
    closing: '¿Te venís a conocer Egipto y Jordania conmigo?',
    closingText: 'Contame qué te entusiasma de este viaje y conversamos sobre todos los detalles para guardar tu lugar.',
    sourceUrl: 'https://docs.google.com/document/d/1qdrk1t8Flme0sODlu1H7f0f1O-sBVB_N/edit',
  },
  {
    id: 'amazonas',
    slug: 'amazonas-en-grupo',
    name: 'Amazonas',
    country: 'Brasil',
    seoTitle: 'Viaje al Amazonas brasileño en grupo 2027 · Andariz Expediciones',
    seoDescription: 'Viaje en grupo al Amazonas brasileño con Emi (5 al 12 de junio de 2027): Manaos, río Negro, cuatro noches en comunidad Tumbira y selva amazónica en grupo chico.',
    startDate: '2027-06-05',
    endDate: '2027-06-12',
    subtitle: 'Una invitación a conocer el Amazonas desde adentro.',
    intro: 'Ríos, selva y encuentros con su gente. Ocho días para compartir el lugar que fue mi casa durante más de trece años.',
    note: 'Hay lugares que se\nconocen compartiendo.',
    facts: [
      ['Salida prevista', '5 al 12 de junio de 2027'],
      ['Duración', '8 días · 7 noches'],
      ['El grupo', '10 a 15 personas'],
      ['Nos encontramos', 'Manaos, Brasil'],
    ],
    proposalTitle: 'El Amazonas que se convirtió en mi casa.',
    proposal: [
      'Después de vivir más de trece años en esta región, aprendí que la Amazonía también es su gente, sus historias, sus costumbres y una forma de vivir profundamente conectada con la naturaleza. Eso es lo que quiero compartir con vos.',
      'Vamos a navegar por ríos e igarapés, caminar por la selva y conocer comunidades locales. A observar, escuchar y conversar. Y también a sentarnos frente al río y disfrutar de esos momentos en los que alcanza con estar ahí.',
      'Elegí alojamientos y experiencias a partir de los lugares que conocí y de las personas con las que compartí tantos años. Viajamos en un grupo chico y voy a acompañarlos durante todo el recorrido, con ganas de seguir descubriendo cosas juntos.',
    ],
    quote: 'Por más que creamos conocer un lugar, siempre tiene algo nuevo para mostrarnos.',
    experiences: [
      ['El río como camino', 'Navegar desde Manaos, conocer el Encuentro de las Aguas y explorar los igarapés en canoa.'],
      ['Quedarnos unos días', 'Cuatro noches en Tumbira, con Pousada Garrido como base para conocer la selva y a quienes viven ahí.'],
      ['Compartir saberes', 'Caminar con guías locales, visitar una casa de farinha y participar de un taller de artesanías.'],
    ],
    photos: {
      hero: { src: '/assets/photos/amazonas-portada.webp', width: 1200, height: 676, position: '34% 50%', alt: 'Canoa navegando al atardecer dorado en el río Amazonas', caption: 'Tu foto del Amazonas' },
      story: { src: '/assets/photos/amazonas-emi.webp', width: 1000, height: 750, position: '66% 40%', alt: 'Emi sonriendo al atardecer frente al río Amazonas', caption: 'Emi en el Amazonas' },
      detail: { src: '/assets/photos/amazonas-comunidad.webp', width: 1000, height: 563, position: '46% 52%', alt: 'Emi junto a las familias y vecinos de la comunidad amazónica', caption: 'Las personas del camino' },
      gallery1: { src: '/assets/photos/amazonas-rio.webp', width: 1080, height: 719, position: '28% 58%', alt: 'Vista aérea de un barco navegando entre islas de selva en Anavilhanas', caption: 'El río como camino' },
      gallery2: { src: '/assets/photos/amazonas-tumbira.webp', width: 1000, height: 750, position: '50% 50%', alt: 'Pousada Garrido en Tumbira con camino hacia el río Amazonas', caption: 'Nuestra casa en Tumbira' },
      gallery3: { src: '/assets/photos/amazonas-compartir.webp', width: 1080, height: 720, position: '34% 48%', alt: 'Pescado asado a la parrilla compartido a bordo durante la navegación por el Amazonas', caption: 'Tiempo para compartir' },
    },
    itineraryIntro: 'Ocho días entre Manaos y Tumbira. Con tiempo para conocer, disfrutar y dejar lugar a lo que el Amazonas nos vaya mostrando.',
    itineraryNote: 'El orden de las actividades en la selva puede variar según el clima, el nivel de los ríos y las recomendaciones de los guías locales.',
    itinerary: [
      {
        label: 'Día 1 · 5 de junio', title: 'Bienvenidos a Manaos',
        paragraphs: [
          'En el aeropuerto nos estarán esperando para llevarnos al hotel. Este primer día es para instalarnos con tranquilidad y empezar a conocernos.',
          'Para quienes lleguen temprano, les propongo una caminata de unas dos horas o dos horas y media por el centro histórico, los alrededores del Teatro Amazonas, el Mercado Municipal y el puerto. La tarde queda libre y, a la noche, quienes tengan ganas pueden sumarse a cenar en la ciudad.',
        ],
        stay: 'Hotel previsto en Manaos',
        included: 'Recepción en el aeropuerto, traslado al hotel y alojamiento.',
        excluded: 'Almuerzo y cena.',
        note: 'El paseo acompañado es opcional y está sujeto a los horarios de llegada.',
      },
      {
        label: 'Día 2 · 6 de junio', title: 'Ríos que se encuentran',
        paragraphs: [
          'Después del desayuno salimos a navegar con un guía local. Visitaremos una comunidad flotante, conoceremos las victorias regias y aprenderemos sobre los delfines rosados desde una propuesta de observación respetuosa.',
          'Almorzaremos en un restaurante flotante y conoceremos el Encuentro de las Aguas, donde el río Negro y el Solimões avanzan uno junto al otro. Regresamos a Manaos por la tarde y la noche queda libre.',
        ],
        stay: 'Manaos',
        included: 'Desayuno, excursión fluvial con guía local y almuerzo. Alojamiento en Manaos según el programa.',
        excluded: 'Cena.',
      },
      {
        label: 'Día 3 · 7 de junio', title: 'Rumbo a Tumbira',
        paragraphs: [
          'Después del desayuno vamos al puerto y nos embarcamos rumbo a Tumbira. Nos esperan unas dos horas y media de navegación, entre nuevas orillas, pequeñas comunidades y largos tramos de vegetación.',
          'Nuestra casa durante las próximas cuatro noches será Pousada Garrido, gestionada por gente de la comunidad. Tendremos tiempo para acomodarnos y conocer a quienes nos reciben. Desde la llegada, las comidas y actividades programadas en la posada están incluidas.',
        ],
        stay: 'Pousada Garrido · Tumbira',
        included: 'Desayuno, traslado al puerto, navegación hasta Tumbira, alojamiento y comidas de la estadía en la posada.',
      },
      {
        label: 'Días 4, 5 y 6 · 8 al 10 de junio', title: 'Vivir la Amazonía',
        paragraphs: [
          'Tendremos dos salidas por día con guías locales y tiempo entre los paseos para descansar, conversar o disfrutar del río.',
          'Caminaremos por la selva primaria, navegaremos en canoas por los igarapés y haremos una salida nocturna. También recorreremos las islas de Anavilhanas y visitaremos la base del parque para conocer más sobre su conservación.',
          'Los encuentros con la comunidad forman parte del viaje. En una casa de farinha aprenderemos cómo se transforma la mandioca en harina, y en un taller de artesanías conoceremos materiales y técnicas locales. Habrá tiempo para preguntar, escuchar y compartir.',
        ],
        stay: 'Pousada Garrido · Tumbira',
        included: 'Alojamiento, todas las comidas, jugos durante las comidas, guías locales y actividades programadas.',
        excluded: 'Bebidas alcohólicas y consumos personales.',
        note: 'Las actividades se distribuyen entre estos tres días según las condiciones del río y el clima.',
      },
      {
        label: 'Día 7 · 11 de junio', title: 'De regreso a Manaos',
        paragraphs: [
          'Después del desayuno nos despedimos de la posada. Alrededor de las nueve de la mañana emprendemos el regreso en embarcación hacia Manaos y luego vamos al hotel.',
          'La tarde queda libre para descansar, hacer compras o visitar algún lugar pendiente. Voy a estar cerca para recomendarles opciones. Por la noche nos reunimos para una cena de despedida, para compartir anécdotas y brindar por estos días juntos.',
        ],
        stay: 'Hotel previsto en Manaos',
        included: 'Desayuno, traslado fluvial a Manaos, transporte al hotel, alojamiento y cena de despedida.',
        excluded: 'Almuerzo.',
      },
      {
        label: 'Día 8 · 12 de junio', title: 'Hasta la próxima, Amazonas',
        paragraphs: [
          'Después del desayuno preparamos las valijas para volver a casa. Nos llevamos días de río y selva, sabores nuevos y conversaciones compartidas.',
          'Este es el Amazonas que quiero compartir con ustedes. Gracias por acompañarme y por ser parte de este viaje con Andariz.',
        ],
        included: 'Desayuno.',
        note: 'Coordinamos juntos los horarios de regreso según tu vuelo.',
      },
    ],
    itineraryClosing: '¡Hasta la próxima aventura, andarizes!',
    mapIntro: 'Acá podés chusmear los lugares que vamos a recorrer a lo largo de nuestro viaje.',
    places: [
      { label: 'Manaos', query: 'Manaus Amazonas Brazil', zoom: 11, detail: 'Punto de encuentro y tres noches de alojamiento.' },
      { label: 'Teatro Amazonas', query: 'Teatro Amazonas Manaus Brazil', zoom: 16, detail: 'Alrededores del teatro, durante el paseo opcional del primer día.' },
      { label: 'Mercado Municipal', query: 'Mercado Municipal Manaus Brazil', zoom: 16, detail: 'Parte del paseo opcional por el centro histórico.' },
      { label: 'Encuentro de las Aguas', query: 'Encontro das Aguas Manaus Brazil', zoom: 12, detail: 'Excursión fluvial del segundo día.' },
      { label: 'Tumbira', query: 'Comunidade Tumbira Amazonas Brasil', zoom: 12, detail: 'Comunidad donde está Pousada Garrido, nuestra base durante cuatro noches.' },
      { label: 'Anavilhanas', query: 'Parque Nacional de Anavilhanas Brasil', zoom: 9, detail: 'Referencia del parque. Recorrido por las islas y visita a su base.' },
    ],
    myMapsEmbedUrl: null,
    includedTitle: '¿Qué incluye nuestro viaje?',
    included: [
      '3 noches de alojamiento en Manaos y 4 noches en Pousada Garrido, en Tumbira (en base doble).',
      'Todos los desayunos y las comidas mencionadas en el itinerario, incluida la cena de despedida.',
      'Pensión completa en Pousada Garrido, con jugos durante las comidas.',
      'Recepción en el aeropuerto y traslado al hotel el día de llegada.',
      'Traslados entre el hotel y el puerto, y navegación Manaos–Tumbira–Manaos.',
      'Excursión fluvial del día 2 con guía local y almuerzo.',
      'Dos salidas diarias con guías locales durante los días 4, 5 y 6, con las actividades descritas en el recorrido.',
      'Mi acompañamiento personal durante todo el viaje.',
    ],
    excludedTitle: '¿Qué no incluye?',
    excluded: [
      'Vuelos hasta y desde Manaos.',
      'Seguro o asistencia al viajero.',
      'Almuerzos y cenas no especificados en el programa.',
      'Bebidas alcohólicas y bebidas fuera de las incluidas en la posada.',
      'Propinas.',
      'Actividades y excursiones opcionales.',
      'Gastos personales y consumos extras.',
      'Suplemento por habitación individual.',
      'Cualquier otro servicio no especificado en el programa.',
    ],
    practical: [
      [
        'Punto de encuentro',
        'Nos encontramos en el Aeropuerto Internacional de Manaos. Podés sumarte desde Argentina o desde cualquier parte del mundo; te ayudamos a organizar tu llegada para encontrarnos allá y arrancar juntos esta aventura.',
      ],
      [
        'Vuelos y seguro',
        'Los vuelos se cotizan por separado: podés comprarlos por tu cuenta o pedirnos ayuda, coordinando antes los horarios conmigo. También te pedimos contar con asistencia al viajero para toda la estadía y vacuna contra la fiebre amarilla (salvo contraindicación médica).',
      ],
      [
        'Ritmo del viaje',
        'Es un viaje activo, pero sin andar a las corridas. Vamos a navegar y caminar por la selva primaria, combinando las salidas diarias con momentos para descansar frente al río y disfrutar. Es importante tener buena movilidad y estar acostumbrado a caminar.',
      ],
    ],
    price: null,
    priceEyebrow: 'Valor del viaje y formas de pago',
    priceHeadline: 'Consultame el valor',
    priceParagraphs: [
      'Las tarifas son por persona, en dólares estadounidenses y en base doble. Si preferís tener una habitación para vos, consultame por la tarifa en base individual (single).',
      'Para reservar tu lugar, hacés una seña y tenés la posibilidad de ir abonando el saldo antes de la salida del viaje. Los pagos pueden ser en dólares en efectivo o mediante transferencia bancaria en dólares.',
      'Escribime para conocer el valor del viaje, las condiciones de reserva y charlar sobre las opciones de pago.',
    ],
    booking: 'Si te entusiasma sumarte al grupo, escribime así charlamos directamente, te comparto el valor del viaje y vemos juntos la forma más cómoda de organizarlo.',
    groupConfirmation: {
      title: 'Confirmación del grupo',
      text: 'El viaje se confirma con un mínimo de 10 participantes y un máximo de 15. En caso de no alcanzar ese mínimo y que el viaje deba cancelarse por este motivo, Andariz te devuelve la totalidad del dinero abonado.',
    },
    faq: [
      {
        q: '¿Puedo sumarme si viajo sola o solo?',
        a: '¡Por supuesto! Podés venir solo, en pareja o con amigos. Si viajás solo y querés compartir habitación en base doble, te ayudamos a encontrar un compañero o compañera de viaje buscando perfiles afines. Si preferís tener tu propia habitación, consultame por la tarifa en base individual.',
      },
      {
        q: '¿Cuántas personas viajan y quién nos acompaña?',
        a: 'Viajamos en grupos reducidos, de un mínimo de 10 y un máximo de 15 personas, para disfrutar de una experiencia cercana y personalizada, compartir el camino y tener espacio para que cada uno lo viva a su manera. Voy yo, Emi, acompañando personalmente al grupo durante todo el recorrido, junto a guías locales en las excursiones por el río, la selva y las comunidades.',
      },
      {
        q: '¿Cómo organizo mis vuelos?',
        a: 'Nos encontramos directamente en el aeropuerto de Manaos y podés sumarte desde cualquier parte del mundo. Los vuelos se cotizan por separado: podés comprarlos por tu cuenta o escribirme para que te ayudemos a gestionarlos. Antes de emitirlos, coordiná los horarios conmigo así organizamos tu recepción y tu regreso.',
      },
      {
        q: '¿Qué documentación y requisitos necesito?',
        a: 'Si sos argentino o argentina, podés viajar a Brasil con DNI tarjeta vigente, en buen estado y último ejemplar emitido, o con pasaporte vigente (el DNI digital del celular no sirve para viajar). Si tenés otra nacionalidad o hacés escalas en otros países, escribime para revisar los requisitos de tu ruta.',
        extra: 'Para esta expedición solicitamos contar con seguro o asistencia al viajero durante toda la estadía y certificado de vacunación contra la fiebre amarilla, salvo contraindicación médica. Desde Andariz te orientamos con todo lo necesario antes de viajar.',
        links: [
          { label: 'Documentación de viaje · Migraciones', href: 'https://www.argentina.gob.ar/interior/migraciones/preguntas-frecuentes-ingreso-y-egreso-al-pais' },
          { label: 'Información sanitaria · Ministerio de Salud', href: 'https://www.argentina.gob.ar/salud/fiebreamarilla' },
        ],
      },
      {
        q: '¿Qué me conviene llevar y cómo es el ritmo del viaje?',
        paragraphs: [
          'Es un viaje activo, pero sin andar a las corridas. Vamos a caminar por la selva primaria, navegar en canoa por igarapés y recorrer comunidades, combinando dos salidas diarias con tiempo entre paseos para descansar y disfrutar. Es importante tener buena movilidad y estar acostumbrado a caminar.',
          'A la hora de armar tu valija, no te olvides de:',
        ],
        items: [
          'Ropa cómoda, liviana y de secado rápido (incluyendo pantalones largos y mangas largas livianas para la selva).',
          'Calzado cerrado cómodo con buena suela, más sandalias para la posada.',
          'Piloto o capa impermeable liviana.',
          'Gorra o sombrero, anteojos de sol, protector solar y repelente.',
          'Traje de baño.',
          'Mochila chica, botella reutilizable, linterna (preferentemente frontal) y bolsa estanca o impermeable para el celular y documentos.',
          'Cargadores y batería portátil.',
          'Medicación habitual suficiente para todo el viaje y sus recetas, si corresponde.',
        ],
        afterItems: 'Priorizá la comodidad y tratá de viajar liviano. Antes de salir te voy a compartir más recomendaciones.',
      },
      {
        q: '¿Cómo funciona la reserva y qué pasa después?',
        paragraphs: [
          'El primer paso es escribirme y contarme que querés formar parte del grupo. Te voy a acompañar personalmente en el proceso de reserva y te facilito el valor, las condiciones y los medios de pago (hacés una seña para confirmar tu lugar y tenés la posibilidad de ir abonando el saldo antes de la salida, en dólares en efectivo o mediante transferencia bancaria en dólares).',
          'Un mes antes de la salida, armamos un grupo de WhatsApp donde vamos compartiendo información importante para el viaje y podés empezar a conocer a tus compañeros. ¡Acá empieza el viaje antes del viaje!',
          'Dos semanas antes, hacemos una reunión virtual previaje en la que repasamos el itinerario, compartimos recomendaciones, sugerencias y cuestiones prácticas, y resolvemos todas las dudas que puedan surgir. La idea es que llegues al día de la partida con todo organizado, con tranquilidad y muchas ganas de disfrutar del viaje.',
        ],
      },
      {
        q: '¿Qué pasa si la salida o mi participación se cancelan?',
        a: 'El viaje se confirma con un mínimo de 10 participantes y un máximo de 15. En caso de no alcanzar ese mínimo y que el viaje deba cancelarse por este motivo, Andariz te devuelve la totalidad del dinero abonado.',
        extra: 'Antes de señar charlamos en detalle sobre todas las condiciones de reserva y cancelación.',
      },
      {
        q: '¿Puede cambiar el orden de las actividades?',
        a: 'Sí. Durante los días en la selva, el orden de los paseos puede adaptarse según el clima, el nivel de los ríos y las recomendaciones de los guías locales, manteniendo siempre el espíritu del recorrido y el tiempo para disfrutar.',
      },
      {
        q: '¿Qué gastos extra tengo que contemplar durante el viaje?',
        a: 'Además de tus vuelos y tu asistencia al viajero, allá tenés que contemplar las comidas que quedan libres en Manaos, las bebidas no incluidas, las propinas, eventuales paseos opcionales y tus compras o gastos personales. En nuestra reunión previaje te doy una referencia práctica para que sepas cuánto calcular.',
      },
    ],
    closing: '¿Compartimos unos días en el Amazonas?',
    closingText: 'Contame cómo te gustaría vivir este viaje. Te comparto los detalles y conversamos sobre lo que necesites saber antes de sumarte.',
    sourceUrl: 'https://docs.google.com/document/d/1mbhJemVqtwrZiMtjeYcY-aFV3HQWWlzs/edit',
  },
];

export function getTripBySlug(slug) {
  return trips.find((trip) => trip.slug === slug) ?? null;
}
