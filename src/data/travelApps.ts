export interface TravelApp {
  id: string;
  order: number;
  name: string;
  description: string;
  appStoreId: string;
  appStoreUrl: string;
  iconSrc: string;
}

export interface TravelAppCategory {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  apps: TravelApp[];
}

export const TRAVEL_ESSENTIALS_CATEGORIES: TravelAppCategory[] = [
  {
    id: 'flights-planning',
    number: '01',
    title: 'FLIGHTS & PLANNING',
    shortLabel: 'Flights & Planning',
    apps: [
      {
        id: 'skyscanner',
        order: 1,
        name: 'Skyscanner',
        description:
          'Compara vuelos, aerolíneas y fechas para encontrar las mejores tarifas y descubrir destinos económicos.',
        appStoreId: '415458524',
        appStoreUrl: 'https://apps.apple.com/app/id415458524',
        iconSrc: '/assets/app-icons/skyscanner.jpg',
      },
      {
        id: 'wanderlog',
        order: 2,
        name: 'Wanderlog',
        description:
          'Organiza tus viajes en un solo lugar: crea itinerarios, guarda lugares, distribuye actividades y planifica recorridos.',
        appStoreId: '1476732439',
        appStoreUrl: 'https://apps.apple.com/app/id1476732439',
        iconSrc: '/assets/app-icons/wanderlog.jpg',
      },
      {
        id: 'rome2rio',
        order: 3,
        name: 'Rome2Rio',
        description:
          'Descubre cómo llegar de un destino a otro comparando vuelos, trenes, colectivos, ferries y diferentes medios de transporte.',
        appStoreId: '569793256',
        appStoreUrl: 'https://apps.apple.com/app/id569793256',
        iconSrc: '/assets/app-icons/rome2rio.jpg',
      },
      {
        id: 'omio',
        order: 4,
        name: 'Omio',
        description:
          'Compara y reserva trenes, colectivos y vuelos. Especialmente útil para recorrer Europa.',
        appStoreId: '885372509',
        appStoreUrl: 'https://apps.apple.com/app/id885372509',
        iconSrc: '/assets/app-icons/omio.jpg',
      },
    ],
  },
  {
    id: 'stays-experiences',
    number: '02',
    title: 'STAYS & ALTERNATIVE EXPERIENCES',
    shortLabel: 'Stays',
    apps: [
      {
        id: 'booking',
        order: 5,
        name: 'Booking.com',
        description:
          'Encuentra hoteles, departamentos y alojamientos en todo el mundo, comparando precios, ubicaciones y condiciones de reserva.',
        appStoreId: '367003839',
        appStoreUrl: 'https://apps.apple.com/app/id367003839',
        iconSrc: '/assets/app-icons/booking.jpg',
      },
      {
        id: 'hostelworld',
        order: 6,
        name: 'Hostelworld',
        description:
          'Encuentra hostels económicos y conecta con otros viajeros para compartir experiencias y actividades.',
        appStoreId: '348890820',
        appStoreUrl: 'https://apps.apple.com/app/id348890820',
        iconSrc: '/assets/app-icons/hostelworld.jpg',
      },
      {
        id: 'airbnb',
        order: 7,
        name: 'Airbnb',
        description:
          'Reserva departamentos, habitaciones y alojamientos particulares para vivir los destinos de una manera diferente.',
        appStoreId: '401626263',
        appStoreUrl: 'https://apps.apple.com/app/id401626263',
        iconSrc: '/assets/app-icons/airbnb.jpg',
      },
      {
        id: 'agoda',
        order: 8,
        name: 'Agoda',
        description:
          'Reserva hoteles, resorts y alojamientos con excelentes tarifas y ofertas, especialmente muy práctica en Asia.',
        appStoreId: '440676901',
        appStoreUrl: 'https://apps.apple.com/app/id440676901',
        iconSrc: '/assets/app-icons/agoda.jpg',
      },
      {
        id: 'worldpackers',
        order: 9,
        name: 'Worldpackers',
        description:
          'Conecta con anfitriones de todo el mundo para intercambiar habilidades y colaboración por alojamiento y otros beneficios acordados.',
        appStoreId: '1133172689',
        appStoreUrl: 'https://apps.apple.com/app/id1133172689',
        iconSrc: '/assets/app-icons/worldpackers.jpg',
      },
      {
        id: 'trustedhousesitters',
        order: 10,
        name: 'TrustedHousesitters',
        description:
          'Encuentra oportunidades para cuidar casas y mascotas mientras viajás, a cambio de alojamiento.',
        appStoreId: '1292606611',
        appStoreUrl: 'https://apps.apple.com/app/id1292606611',
        iconSrc: '/assets/app-icons/trustedhousesitters.jpg',
      },
    ],
  },
  {
    id: 'transport-mobility',
    number: '03',
    title: 'TRANSPORT & MOBILITY',
    shortLabel: 'Transport',
    apps: [
      {
        id: 'google-maps',
        order: 11,
        name: 'Google Maps',
        description:
          'Guarda lugares favoritos, encuentra restaurantes, descubre atracciones y crea rutas para explorar cada destino.',
        appStoreId: '585027354',
        appStoreUrl: 'https://apps.apple.com/app/id585027354',
        iconSrc: '/assets/app-icons/google-maps.jpg',
      },
      {
        id: 'grab',
        order: 12,
        name: 'Grab',
        description:
          'Solicita transporte, pide comida y accede a otros servicios desde una misma aplicación. Muy útil en el sudeste asiático.',
        appStoreId: '647268330',
        appStoreUrl: 'https://apps.apple.com/app/id647268330',
        iconSrc: '/assets/app-icons/grab.jpg',
      },
      {
        id: '12go-asia',
        order: 13,
        name: '12Go Asia',
        description:
          'Compara y reserva trenes, colectivos, ferries, traslados y vuelos en Asia. Ideal para moverte entre ciudades e islas.',
        appStoreId: '1492054704',
        appStoreUrl: 'https://apps.apple.com/app/id1492054704',
        iconSrc: '/assets/app-icons/12go.jpg',
      },
    ],
  },
  {
    id: 'activities-experiences',
    number: '04',
    title: 'ACTIVITIES & EXPERIENCES',
    shortLabel: 'Activities',
    apps: [
      {
        id: 'getyourguide',
        order: 14,
        name: 'GetYourGuide',
        description:
          'Descubre y reserva excursiones, visitas guiadas, entradas a atracciones y experiencias locales.',
        appStoreId: '705079381',
        appStoreUrl: 'https://apps.apple.com/app/id705079381',
        iconSrc: '/assets/app-icons/getyourguide.jpg',
      },
      {
        id: 'guruwalk',
        order: 15,
        name: 'GuruWalk',
        description:
          'Encuentra free walking tours para recorrer ciudades y conocer su historia de la mano de guías locales.',
        appStoreId: '1505278935',
        appStoreUrl: 'https://apps.apple.com/app/id1505278935',
        iconSrc: '/assets/app-icons/guruwalk.jpg',
      },
    ],
  },
  {
    id: 'finance-connectivity',
    number: '05',
    title: 'FINANCE & CONNECTIVITY',
    shortLabel: 'Finance & Data',
    apps: [
      {
        id: 'airalo',
        order: 16,
        name: 'Airalo',
        description:
          'Compra eSIM para tener conexión a internet en el extranjero sin necesidad de cambiar tu tarjeta SIM física.',
        appStoreId: '1475911720',
        appStoreUrl: 'https://apps.apple.com/app/id1475911720',
        iconSrc: '/assets/app-icons/airalo.jpg',
      },
      {
        id: 'google-translate',
        order: 17,
        name: 'Google Translate',
        description:
          'Traduce conversaciones, carteles y menús utilizando texto, voz o la cámara del celular.',
        appStoreId: '414706506',
        appStoreUrl: 'https://apps.apple.com/app/id414706506',
        iconSrc: '/assets/app-icons/google-translate.jpg',
      },
      {
        id: 'splitwise',
        order: 18,
        name: 'Splitwise',
        description:
          'Organiza los gastos compartidos, registra quién pagó cada cosa y calcula cuánto debe cada integrante del viaje.',
        appStoreId: '458023433',
        appStoreUrl: 'https://apps.apple.com/app/id458023433',
        iconSrc: '/assets/app-icons/splitwise.jpg',
      },
      {
        id: 'global66',
        order: 19,
        name: 'Global66',
        description:
          'Gestiona transferencias internacionales y operaciones en distintas monedas. Una herramienta útil para viajeros frecuentes.',
        appStoreId: '1494957339',
        appStoreUrl: 'https://apps.apple.com/app/id1494957339',
        iconSrc: '/assets/app-icons/global66.jpg',
      },
    ],
  },
  {
    id: 'travel-journal',
    number: '06',
    title: 'TRAVEL JOURNAL',
    shortLabel: 'Journal',
    apps: [
      {
        id: 'polarsteps',
        order: 20,
        name: 'Polarsteps',
        description:
          'Registra tus recorridos y crea un mapa visual de todos los lugares que visitaste. Tu diario digital de aventuras.',
        appStoreId: '947925763',
        appStoreUrl: 'https://apps.apple.com/app/id947925763',
        iconSrc: '/assets/app-icons/polarsteps.jpg',
      },
    ],
  },
  {
    id: 'events-nightlife',
    number: '07',
    title: 'EVENTS & NIGHTLIFE',
    shortLabel: 'Nightlife',
    apps: [
      {
        id: 'resident-advisor',
        order: 21,
        name: 'Resident Advisor',
        description:
          'Descubre fiestas, clubes, DJs y eventos de música electrónica en ciudades de todo el mundo.',
        appStoreId: '981952703',
        appStoreUrl: 'https://apps.apple.com/app/id981952703',
        iconSrc: '/assets/app-icons/resident-advisor.jpg',
      },
      {
        id: 'dice',
        order: 22,
        name: 'DICE',
        description:
          'Encuentra y reserva entradas para conciertos, música en vivo y eventos culturales.',
        appStoreId: '898358948',
        appStoreUrl: 'https://apps.apple.com/app/id898358948',
        iconSrc: '/assets/app-icons/dice.jpg',
      },
    ],
  },
];

export const TOTAL_TRAVEL_APPS = TRAVEL_ESSENTIALS_CATEGORIES.reduce(
  (sum, category) => sum + category.apps.length,
  0
);
