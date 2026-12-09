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
      ['El grupo', '10 a 20 personas'],
      ['Nos encontramos', 'Manaos, Brasil'],
    ],
    proposalTitle: 'El Amazonas que se convirtió en mi casa.',
    proposal: [
      'Llegué al Amazonas sin imaginar que terminaría viviendo allá más de trece años. Fue el lugar donde crecí muchísimo profesionalmente, hice amigos hermosos que ya hasta considero familia y descubrí una forma de vivir muy distinta a la que conocía. Y ahora tengo muchas ganas de compartir un poquito de todo eso con vos.',
      'Cuando pensamos en el Amazonas, seguramente se nos viene a la cabeza la inmensidad de la selva, los animales y esos ríos que parecen no tener fin. Pero hay mucho más por descubrir: su gente, sus comidas, sus costumbres y las historias de quienes hacen de este lugar su casa.',
      'Vamos a navegar por ríos e igarapés, caminar por la selva, visitar comunidades locales, probar nuevos sabores y aprender de las personas que viven allá. Y, por supuesto, también vamos a tener tiempo para disfrutar del río, de la naturaleza y de estar ahí, sin apuros.',
      'Armé este viaje a partir de mis propias experiencias, eligiendo lugares y personas que conocí durante todos esos años.',
      'Esta vez vuelvo al Amazonas de una manera diferente: acompañando a un grupo de andarizes con ganas de conocer ese rincón del mundo que durante tanto tiempo fue mi casa.',
    ],
    quote: 'Por más que creamos conocer un lugar, siempre tiene algo nuevo para mostrarnos.',
    experiences: [
      ['El río como camino', 'En el Amazonas, los ríos son nuestros caminos. Vamos a navegar, conocer el Encuentro de las Aguas y meternos en canoa por los famosos igarapés.'],
      ['Vivir unos días en la selva', 'Nos quedamos cuatro noches en una comunidad de ribereños, en plena selva amazónica. Una oportunidad para conocer su forma de vida y, al mismo tiempo, contribuir al turismo de base comunitaria.'],
      ['Aprender de quienes viven ahí', 'Caminatas por la selva con guías caboclos, conocer cómo se elabora la harina de mandioca y participar de un taller de artesanías. ¿Quién mejor que ellos para enseñarnos sobre el Amazonas?'],
    ],
    photos: {
      hero: { src: '/assets/photos/amazonas-portada.webp', width: 1200, height: 676, position: '34% 50%', alt: 'Canoa navegando al atardecer dorado en el río Amazonas', caption: 'Tu foto del Amazonas' },
      story: { src: '/assets/photos/amazonas-emi.webp', width: 1000, height: 750, position: '66% 40%', alt: 'Emi sonriendo al atardecer frente al río Amazonas', caption: 'Emi en el Amazonas' },
      detail: { src: '/assets/photos/amazonas-comunidad.webp', width: 1000, height: 563, position: '46% 52%', alt: 'Emi junto a las familias y vecinos de la comunidad amazónica', caption: 'Las personas del camino' },
      gallery1: { src: '/assets/photos/amazonas-rio.webp', width: 1080, height: 719, position: '28% 58%', alt: 'Vista aérea de un barco navegando entre islas de selva en Anavilhanas', caption: 'El río como camino' },
      gallery2: { src: '/assets/photos/amazonas-tumbira.webp', width: 1000, height: 750, position: '50% 50%', alt: 'Alojamiento en la comunidad de Tumbira con camino hacia el río Amazonas', caption: 'Nuestra casa en Tumbira' },
      gallery3: { src: '/assets/photos/amazonas-compartir.webp', width: 1080, height: 720, position: '34% 48%', alt: 'Pescado asado a la parrilla compartido a bordo durante la navegación por el Amazonas', caption: 'Tiempo para compartir' },
    },
    itineraryIntro: 'Del 5 al 12 de junio de 2027 · 8 días, 7 noches',
    itinerary: [
      {
        label: 'Día 1 · 5 de junio',
        title: '¡Bienvenidos a Manaos!',
        paragraphs: [
          'Nos encontramos en Manaos, la capital del estado de Amazonas. Una vez instalados en el hotel, a quienes lleguen temprano les propongo salir a recorrer el centro histórico: el Teatro Amazonas, el Mercado Municipal y la zona del puerto.',
          'Podemos aprovechar para probar los primeros sabores de la región. El resto del día queda libre para descansar o seguir recorriendo la ciudad.',
        ],
      },
      {
        label: 'Día 2 · 6 de junio',
        title: 'Descubriendo el Amazonas desde el río',
        paragraphs: [
          'Hoy salimos a navegar con un guía local con quien trabajé durante mis años en el Amazonas.',
          'Vamos a conocer una comunidad flotante, las famosas victorias regias y aprender un poco más sobre los delfines rosados del Amazonas.',
          'Almorzamos en un restaurante flotante y visitamos el famoso Encuentro de las Aguas, donde los ríos Negro y Solimões corren uno al lado del otro sin mezclarse de inmediato.',
          'Por la tarde volvemos a Manaos.',
        ],
      },
      {
        label: 'Día 3 · 7 de junio',
        title: '¡Nos vamos a la selva!',
        paragraphs: [
          'Dejamos Manaos y, después de unas dos horas y media de navegación, llegamos a Tumbira, una comunidad de ribereños donde vamos a pasar las próximas cuatro noches.',
          'Elegí este lugar porque nos permite conocer de cerca cómo se vive en el Amazonas y contribuir al turismo de base comunitaria.',
          'Vamos a tener tiempo para instalarnos, conocer el lugar y disfrutar del río.',
        ],
      },
      {
        label: 'Días 4, 5 y 6 · 8, 9 y 10 de junio',
        title: 'Vivir el Amazonas',
        paragraphs: [
          'Durante estos tres días tenemos programadas dos salidas diarias acompañados por guías locales.',
          'Vamos a caminar por la selva primaria, navegar en canoas por los igarapés y hacer una salida nocturna para descubrir qué pasa en la selva cuando baja el sol.',
          'También vamos a recorrer las islas del Parque Nacional de Anavilhanas y visitar su base.',
          'Conoceremos una casa de farinha, donde nos van a enseñar cómo se elabora la harina de mandioca, y participaremos de un taller de artesanías con gente de la comunidad.',
          'Entre las actividades tendremos tiempo libre para descansar y disfrutar del río.',
          'El orden de las salidas dependerá del clima, del nivel de los ríos y de las recomendaciones de nuestros guías.',
        ],
      },
      {
        label: 'Día 7 · 11 de junio',
        title: 'Volvemos a Manaos',
        paragraphs: [
          'Después del desayuno, nos despedimos de la comunidad y emprendemos el regreso a Manaos.',
          'Tenemos la tarde libre para hacer algunas compras, descansar o conocer algún rincón de la ciudad que nos haya quedado pendiente. Voy a estar con ustedes para recomendarles mis lugares preferidos.',
          'A la noche les tengo preparada una cena de despedida.',
        ],
      },
      {
        label: 'Día 8 · 12 de junio',
        title: 'Es hora de volver a casa',
        paragraphs: [
          'Desayunamos, preparamos las valijas y, a la hora indicada, nos trasladamos al aeropuerto.',
          'Espero que, después de estos días juntos, entiendan un poquito mejor por qué elegí vivir tantos años acá y por qué siempre tengo ganas de volver.',
        ],
      },
    ],
    itineraryClosing: '¡Hasta la próxima aventura, andarizes!',
    mapIntro: 'Acá podés chusmear los lugares que vamos a recorrer a lo largo de nuestro viaje.',
    places: [
      { label: 'Manaos', query: 'Manaus Amazonas Brazil', zoom: 11, detail: 'Punto de encuentro y tres noches de alojamiento.' },
      { label: 'Teatro Amazonas', query: 'Teatro Amazonas Manaus Brazil', zoom: 16, detail: 'Alrededores del teatro, durante el paseo opcional del primer día.' },
      { label: 'Mercado Municipal', query: 'Mercado Municipal Manaus Brazil', zoom: 16, detail: 'Parte del paseo opcional por el centro histórico.' },
      { label: 'Encuentro de las Aguas', query: 'Encontro das Aguas Manaus Brazil', zoom: 12, detail: 'Excursión fluvial del segundo día.' },
      { label: 'Tumbira', query: 'Comunidade Tumbira Amazonas Brasil', zoom: 12, detail: 'Comunidad de ribereños en plena selva amazónica, donde pasamos cuatro noches.' },
      { label: 'Anavilhanas', query: 'Parque Nacional de Anavilhanas Brasil', zoom: 9, detail: 'Referencia del parque. Recorrido por las islas y visita a su base.' },
    ],
    myMapsEmbedUrl: null,
    includedTitle: '¿Qué incluye nuestro viaje?',
    included: [
      '3 noches de alojamiento en Manaos, en el hotel Ibis Styles Manaus Centro o similar, en base doble.',
      '4 noches de alojamiento en la comunidad de Tumbira, en base doble.',
      'Todos los desayunos.',
      'Almuerzo durante la excursión fluvial del segundo día.',
      'Pensión completa durante nuestra estadía en la selva, con jugos durante las comidas.',
      'Cena de despedida en Manaos.',
      'Recepción en el aeropuerto y traslados de llegada y salida.',
      'Traslados terrestres y fluviales entre Manaos y Tumbira, ida y vuelta.',
      'Excursión fluvial con guía local en Manaos.',
      'Dos salidas diarias con guías locales durante los días 4, 5 y 6, con las actividades descriptas en nuestro recorrido.',
      'Mi acompañamiento durante todo el viaje.',
    ],
    excludedTitle: '¿Qué no incluye?',
    excluded: [
      'Vuelos hasta y desde Manaos.',
      'Asistencia al viajero (obligatoria). ¡Nosotros te podemos ayudar con eso!',
      'Almuerzos y cenas no especificados.',
      'Bebidas alcohólicas y bebidas no incluidas.',
      'Propinas.',
      'Actividades y excursiones opcionales.',
      'Gastos personales.',
      'Suplemento por habitación individual.',
      'Cualquier otro servicio no especificado en el programa.',
    ],
    practical: [
      {
        title: 'Punto de encuentro',
        paragraphs: [
          'Nos encontramos en el Aeropuerto Internacional de Manaos. Podés sumarte desde Argentina o desde cualquier parte del mundo. Te ayudamos a organizar tu llegada y, una vez allá, nos encargamos de los traslados.',
        ],
      },
      {
        title: 'Vuelos, seguro, vacunas',
        paragraphs: [
          'Los vuelos no están incluidos en el viaje, pero les voy a recomendar las mejores opciones y conexiones para llegar a Manaos.',
          'Si tienen ganas de aprovechar el viaje para extender unos días en la playa o conocer algún otro destino de Brasil, también puedo darles algunas recomendaciones.',
          'Para participar de esta experiencia es obligatorio contar con un seguro de viaje que cubra todo el período del recorrido y las actividades y excursiones previstas. También es importante vacunarse contra la fiebre amarilla antes de viajar.',
        ],
      },
      {
        title: 'Ritmo del viaje',
        paragraphs: [
          'Es un viaje activo, pero sin andar a las corridas. Vamos a navegar, caminar por la selva y realizar dos salidas diarias durante nuestra estadía en Tumbira. También vamos a tener tiempo para descansar y disfrutar del río.',
          'No hace falta ser deportista, pero sí tener buena movilidad y estar acostumbrado a caminar.',
        ],
      },
    ],
    price: null,
    priceEyebrow: 'Valor del viaje y formas de pago',
    priceHeadline: 'Consultame el valor',
    priceParagraphs: [
      'La tarifa es por persona, en dólares estadounidenses y en base doble. Si preferís tener una habitación para vos, consultame por el suplemento individual (single).',
      'Para reservar tu lugar, hacés una seña y podés ir abonando el saldo antes de la salida del viaje.',
      'Los pagos pueden realizarse en dólares en efectivo o mediante transferencia bancaria en dólares.',
    ],
    booking: 'Si tenés ganas de sumarte a este viaje, escribime. Te cuento un poco más sobre la propuesta, te comparto el valor y charlamos sobre las opciones de pago.',
    groupConfirmation: {
      title: 'Confirmación del grupo',
      paragraphs: [
        'Viajamos en un grupo reducido, con un mínimo de 10 y un máximo de 20 participantes.',
        'Si no alcanzamos el mínimo de participantes y el viaje debe cancelarse por este motivo, Andariz te devuelve la totalidad del dinero abonado.',
      ],
    },
    faq: [
      {
        q: '¿Puedo sumarme si viajo sola o solo?',
        a: '¡Por supuesto! Podés venir solo, en pareja o con amigos. Si viajás solo y querés compartir habitación en base doble, te ayudamos a encontrar un compañero o compañera de viaje buscando perfiles afines. Si preferís tener tu propia habitación, consultame por la tarifa en base individual.',
      },
      {
        q: '¿Cuántas personas viajan y quién nos acompaña?',
        a: 'Viajamos en grupos reducidos, de un mínimo de 10 y un máximo de 20 personas, para disfrutar de una experiencia cercana y personalizada, compartir el camino y tener espacio para que cada uno lo viva a su manera. Voy yo, Emi, acompañando personalmente al grupo durante todo el recorrido, junto a guías locales en las excursiones por el río, la selva y las comunidades.',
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
        a: 'El viaje se confirma con un mínimo de 10 participantes y un máximo de 20. En caso de no alcanzar ese mínimo y que el viaje deba cancelarse por este motivo, Andariz te devuelve la totalidad del dinero abonado.',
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
