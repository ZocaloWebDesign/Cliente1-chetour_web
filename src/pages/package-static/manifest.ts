// Generado por scripts/build-static-package-pages.mjs — no editar a mano.
// Datos que el runtime de las fichas ported (src/pages/package-static/runtime.ts)
// necesita para la calculadora de precio, el lightbox y "compartir viaje".
// Volver a generar con: node scripts/build-static-package-pages.mjs

import { bariloche, precioDe, rellenar } from '@/content/paquetes'

export type PackageStaticPhoto = { src: string; caption: string }

export type PackageStaticEntry = {
  slug: string
  title: string
  description: string
  price: number | null
  /** '$' (pesos, pegado al número) o 'USD ' (con espacio) — según formatCurrency() de la ficha original. */
  currencyPrefix: string
  initialQty: number
  waLabel: string
  shareText: string
  shareTitle: string
  photos: PackageStaticPhoto[]
}

export const packageStaticPages: Record<string, PackageStaticEntry> = {
  'africa-todo-incluido': {
    "slug": "africa-todo-incluido",
    "title": "África Todo Incluido — Safari en Tanzania y Zanzíbar | CheTour Viajes",
    "description": rellenar("África Todo Incluido: {{africa-todo-incluido.dias}} días, salida {{africa-todo-incluido.f1}}. Safari por Tarangire, Serengeti y el Cráter de Ngorongoro, Santuario Serval y cierre All Inclusive en Zanzíbar. Todo incluido — aéreos, traslados, alojamiento, excursiones y pensión completa. USD {{africa-todo-incluido.precio}} por persona en base doble."),
    "price": precioDe('africa-todo-incluido'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": rellenar("África Todo Incluido (Salida {{africa-todo-incluido.f1}})"),
    "shareText": "¡Mirá este viaje África Todo Incluido (safari + Zanzíbar) con CheTour Viajes!",
    "shareTitle": "África Todo Incluido — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/africa-1.webp",
        "caption": "Vehículo de safari recorriendo la sabana de Tanzania."
      },
      {
        "src": "/paquetes/img/africa-2.webp",
        "caption": "Elefantes al paso del vehículo en el Parque Nacional Tarangire."
      },
      {
        "src": "/paquetes/img/africa-3.webp",
        "caption": "Las playas de arena blanca de Zanzíbar, frente al océano Índico."
      }
    ]
  },
  'bariloche-bus': {
    "slug": "bariloche-bus",
    "title": rellenar("Bariloche en Bus — {{bariloche-bus.dias}} días, 4 fechas | CheTour Viajes"),
    "description": rellenar("Bariloche en Bus: viaje en bus mix de {{bariloche-bus.dias}} días, con alojamiento en hotel Cambria, desayuno y cena incluidos, y asistencia médica. 4 fechas fijas: 10 y 23 de marzo, 4 y 9 de abril. ${{bariloche-bus.precio}} por persona en base doble."),
    "price": precioDe('bariloche-bus'),
    "currencyPrefix": "$",
    "initialQty": 2,
    "waLabel": "Bariloche en Bus",
    "shareText": "¡Mirá este viaje a Bariloche en bus con CheTour Viajes!",
    "shareTitle": "Bariloche en Bus — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/bariloche-1.webp",
        "caption": "El lago Nahuel Huapi y los cerros nevados de Bariloche."
      },
      {
        "src": "/paquetes/img/bariloche-2.webp",
        "caption": "Una bahía de aguas turquesas entre el bosque andino patagónico."
      },
      {
        "src": "/paquetes/img/bariloche-3.webp",
        "caption": "Vista aérea de los lagos y bosques de la Patagonia andina."
      }
    ]
  },
  'bariloche-aereo': {
    "slug": "bariloche-aereo",
    "title": "Bariloche Aéreo — Escapada a la Patagonia desde Córdoba | CheTour Viajes",
    "description": `Bariloche Aéreo: escapada a San Carlos de Bariloche con vuelo desde Córdoba (Aerolíneas Argentinas), alojamiento con desayuno en hoteles Tierra Gaucha o Kenton, traslados in/out y asistencia médica. ${bariloche.cantidad} salidas entre ${bariloche.primerMes} y ${bariloche.ultimoMes}, ${bariloche.duracion}. Desde ${bariloche.desdeTexto} por persona en base doble.`,
    "price": bariloche.desde,
    "currencyPrefix": "$",
    "initialQty": 2,
    "waLabel": "Bariloche Aéreo",
    "shareText": "¡Mirá esta escapada aérea a Bariloche con CheTour Viajes!",
    "shareTitle": "Bariloche Aéreo — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/bariloche-1.webp",
        "caption": "El lago Nahuel Huapi y los cerros nevados de Bariloche."
      },
      {
        "src": "/paquetes/img/bariloche-2.webp",
        "caption": "Una bahía de aguas turquesas entre el bosque andino patagónico."
      },
      {
        "src": "/paquetes/img/bariloche-3.webp",
        "caption": "Vista aérea de los lagos y bosques de la Patagonia andina."
      }
    ]
  },
  'camboriu-bus': {
    "slug": "camboriu-bus",
    "title": rellenar("Camboriú en Bus — {{camboriu-bus.dias}} días / {{camboriu-bus.noches}} noches en el sur de Brasil | CheTour Viajes"),
    "description": rellenar("Camboriú en Bus: {{camboriu-bus.dias}} días y {{camboriu-bus.noches}} noches en Balneário Camboriú, con salidas de diciembre de 2026 a abril de 2027. Bus semicama o cama, alojamiento en Hotel Sagres o Ilha da Madeira, desayuno y cena, coordinador en viaje y Assist Card. Desde USD {{camboriu-bus.precio}} por persona en base doble."),
    "price": precioDe('camboriu-bus'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": "Camboriú en Bus",
    "shareText": "¡Mirá este viaje a Camboriú en bus con CheTour Viajes!",
    "shareTitle": "Camboriú en Bus — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/camboriu-1.webp",
        "caption": "La Playa Central de Balneário Camboriú y su fila de rascacielos sobre el mar."
      },
      {
        "src": "/paquetes/img/camboriu-2.webp",
        "caption": "La rueda gigante de Camboriú y el skyline iluminado al atardecer."
      },
      {
        "src": "/paquetes/img/camboriu-3.webp",
        "caption": "Vista desde el mar hacia el skyline de Balneário Camboriú."
      }
    ]
  },
  'canasvieiras-aereo': {
    "slug": "canasvieiras-aereo",
    "title": rellenar("Canasvieiras Aéreo — {{canasvieiras-aereo.dias}} días / {{canasvieiras-aereo.noches}} noches en Florianópolis | CheTour Viajes"),
    "description": rellenar("Canasvieiras Aéreo: {{canasvieiras-aereo.dias}} días y {{canasvieiras-aereo.noches}} noches en Canasvieiras, Florianópolis, con salidas de enero a marzo. Aéreo y traslados, alojamiento en el Hotel Canasvieiras Internacional, desayuno y cena, asistencia al viajero y coordinación. Precio a consultar según la fecha."),
    "price": precioDe('canasvieiras-aereo') || null,
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": "Canasvieiras Aéreo",
    "shareText": "¡Mirá este viaje aéreo a Canasvieiras con CheTour Viajes!",
    "shareTitle": "Canasvieiras Aéreo — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/canasvieiras-1.webp",
        "caption": "Vista aérea de la Praia de Canasvieiras y su costanera."
      },
      {
        "src": "/paquetes/img/canasvieiras-2.webp",
        "caption": "Atardecer de fuego sobre la playa de Canasvieiras."
      },
      {
        "src": "/paquetes/img/canasvieiras-3.webp",
        "caption": "Costa rocosa de Canasvieiras, con una isla frente a la playa."
      }
    ]
  },
  'cataratas-del-iguazu-aereo': {
    "slug": "cataratas-del-iguazu-aereo",
    "title": "Cataratas del Iguazú Aéreo — Escapada a Puerto Iguazú | CheTour Viajes",
    "description": rellenar("Cataratas del Iguazú Aéreo: escapada de {{cataratas-del-iguazu-aereo.duracion}} a Puerto Iguazú con vuelo de Aerolíneas Argentinas, alojamiento en Cadena Bagú o Complejo Americano, traslados in/out y excursiones a las Cataratas (sin entrada). 11 salidas entre enero y junio. ${{cataratas-del-iguazu-aereo.precio}} por persona en base doble."),
    "price": precioDe('cataratas-del-iguazu-aereo'),
    "currencyPrefix": "$",
    "initialQty": 2,
    "waLabel": "Cataratas del Iguazú Aéreo",
    "shareText": "¡Mirá esta escapada aérea a las Cataratas del Iguazú con CheTour Viajes!",
    "shareTitle": "Cataratas del Iguazú Aéreo — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/iguazu-1.webp",
        "caption": "Panorámica de las Cataratas del Iguazú desde las pasarelas."
      },
      {
        "src": "/paquetes/img/iguazu-2.webp",
        "caption": "Los saltos de agua entre la vegetación selvática de Iguazú."
      },
      {
        "src": "/paquetes/img/iguazu-3.webp",
        "caption": "Las pasarelas sobre el río, frente a la cortina de agua."
      }
    ]
  },
  'crucero-fiordos-glaciares-chilenos': {
    "slug": "crucero-fiordos-glaciares-chilenos",
    "title": "Crucero por Fiordos y Glaciares Chilenos — Salida Grupal Aérea | CheTour Viajes",
    "description": rellenar("Crucero por los fiordos y glaciares chilenos: salida grupal {{crucero-fiordos-glaciares-chilenos.f1}}, conectividad aérea. Travesía marítima de {{crucero-fiordos-glaciares-chilenos.noches}} noches entre glaciares (Amalia, El Brujo, Fiordo Calvo, Bernal y Herman) y navegación frente al Glaciar Perito Moreno en El Calafate. Todo incluido."),
    "price": precioDe('crucero-fiordos-glaciares-chilenos'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": rellenar("el Crucero por Fiordos y Glaciares Chilenos (Salida {{crucero-fiordos-glaciares-chilenos.f1}})"),
    "shareText": "¡Mirá este Crucero por Fiordos y Glaciares Chilenos con CheTour Viajes!",
    "shareTitle": "Crucero por Fiordos y Glaciares Chilenos — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/crucero-1.webp",
        "caption": "Navegación entre los fiordos y canales patagónicos a bordo de un crucero de expedición."
      },
      {
        "src": "/paquetes/img/crucero-2.webp",
        "caption": "Frente de glaciar y témpanos de hielo azul en los canales del sur."
      },
      {
        "src": "/paquetes/img/crucero-3.webp",
        "caption": "Glaciar descendiendo entre montañas hacia los canales de la Patagonia chilena."
      }
    ]
  },
  'esencias-centroeuropeas': {
    "slug": "esencias-centroeuropeas",
    "title": rellenar("Esencias Centroeuropeas — Circuito de {{esencias-centroeuropeas.noches}} noches | CheTour Viajes"),
    "description": rellenar("Esencias Centroeuropeas: circuito de {{esencias-centroeuropeas.noches}} noches por el corazón de Centroeuropa, salida {{esencias-centroeuropeas.f1}}. Vuelos por Air France / KLM vía Ámsterdam, hoteles turista / primera, guía acompañante de habla hispana, excursiones y entradas incluidas según programa y Assist Card 100K. USD {{esencias-centroeuropeas.precio}} por persona en base doble."),
    "price": precioDe('esencias-centroeuropeas'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": rellenar("Esencias Centroeuropeas (Salida {{esencias-centroeuropeas.f1}})"),
    "shareText": "¡Mirá este circuito Esencias Centroeuropeas con CheTour Viajes!",
    "shareTitle": "Esencias Centroeuropeas — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/centroeuropa-1.webp",
        "caption": "Ámsterdam: los canales y las casas históricas al atardecer."
      },
      {
        "src": "/paquetes/img/centroeuropa-2.webp",
        "caption": "Viena: la fachada curva de la Hofburg, el antiguo palacio imperial."
      },
      {
        "src": "/paquetes/img/centroeuropa-3.webp",
        "caption": "Múnich: el casco antiguo desde las alturas."
      }
    ]
  },
  'estados-unidos-costa-a-costa': {
    "slug": "estados-unidos-costa-a-costa",
    "title": rellenar("Estados Unidos de Costa a Costa — {{estados-unidos-costa-a-costa.dias}} días con el Gran Cañón | CheTour Viajes"),
    "description": rellenar("Estados Unidos de Costa a Costa: circuito todo incluido de {{estados-unidos-costa-a-costa.dias}} días, salida {{estados-unidos-costa-a-costa.f1}}. San Francisco, Los Ángeles, Las Vegas, el Gran Cañón del Colorado (helicóptero, navegación y Skywalk), Washington D.C., Nueva York y Miami. Aéreos, alojamiento y pensión completa. USD {{estados-unidos-costa-a-costa.precio}} por persona en base doble."),
    "price": precioDe('estados-unidos-costa-a-costa'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": rellenar("Estados Unidos de Costa a Costa (Salida {{estados-unidos-costa-a-costa.f1}})"),
    "shareText": "¡Mirá este circuito Estados Unidos de Costa a Costa con CheTour Viajes!",
    "shareTitle": "Estados Unidos de Costa a Costa — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/usa-1.webp",
        "caption": "Gran Cañón del Colorado: sobrevuelo en helicóptero sobre los cañones."
      },
      {
        "src": "/paquetes/img/usa-2.webp",
        "caption": "Nueva York: el Empire State y el skyline de Manhattan al atardecer."
      },
      {
        "src": "/paquetes/img/usa-3.webp",
        "caption": "Skylines y rascacielos de las grandes ciudades de Estados Unidos."
      }
    ]
  },
  'europa-al-maximo-londres-madrid': {
    "slug": "europa-al-maximo-londres-madrid",
    "title": rellenar("Europa al Máximo, de Londres a Madrid — {{europa-al-maximo-londres-madrid.dias}} días | CheTour Viajes"),
    "description": rellenar("Europa al Máximo, de Londres a Madrid: circuito de {{europa-al-maximo-londres-madrid.dias}} días y {{europa-al-maximo-londres-madrid.noches}} noches por 11 ciudades — Londres, París, los Alpes, Roma, Florencia, Barcelona y Madrid. Salidas {{europa-al-maximo-londres-madrid.f1}} y {{europa-al-maximo-londres-madrid.f2}}, aéreo desde Córdoba. Desde USD {{europa-al-maximo-londres-madrid.precio}} por persona en base doble."),
    "price": precioDe('europa-al-maximo-londres-madrid'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": rellenar("Europa al Máximo, de Londres a Madrid ({{europa-al-maximo-londres-madrid.dias}} días)"),
    "shareText": "¡Mirá este circuito Europa al Máximo, de Londres a Madrid, con CheTour Viajes!",
    "shareTitle": "Europa al Máximo, de Londres a Madrid — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/europa-1.webp",
        "caption": "Londres: el London Eye y el Támesis iluminados."
      },
      {
        "src": "/paquetes/img/europa-2.webp",
        "caption": "París: los tejados de la ciudad y la Torre Eiffel al atardecer."
      },
      {
        "src": "/paquetes/img/europa-3.webp",
        "caption": "Roma: el Coliseo iluminado."
      }
    ]
  },
  'europa-clasica-costa-amalfitana-toscana': {
    "slug": "europa-clasica-costa-amalfitana-toscana",
    "title": rellenar("Europa Clásica, con Costa Amalfitana y la Toscana — {{europa-clasica-costa-amalfitana-toscana.dias}} días | CheTour Viajes"),
    "description": rellenar("Europa Clásica, con Costa Amalfitana y la Toscana: circuito todo incluido de {{europa-clasica-costa-amalfitana-toscana.dias}} días, salida {{europa-clasica-costa-amalfitana-toscana.f1}}. Madrid, Toledo, Barcelona, Nápoles, Sorrento, Costa Amalfitana, Capri, Roma, la Toscana, Florencia, Venecia (góndola) y París (crucero por el Sena). Hoteles 4★, pensión completa. USD {{europa-clasica-costa-amalfitana-toscana.precio}} por persona en base doble."),
    "price": precioDe('europa-clasica-costa-amalfitana-toscana'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": rellenar("Europa Clásica, con Costa Amalfitana y la Toscana (Salida {{europa-clasica-costa-amalfitana-toscana.f1}})"),
    "shareText": "¡Mirá este circuito Europa Clásica, con Costa Amalfitana y la Toscana, de CheTour Viajes!",
    "shareTitle": "Europa Clásica, con Costa Amalfitana y la Toscana — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/europaclasica-1.webp",
        "caption": "La Costa Amalfitana: pueblos blancos sobre el mar turquesa."
      },
      {
        "src": "/paquetes/img/europaclasica-2.webp",
        "caption": "Positano, con sus casas de colores colgadas de la ladera sobre el mar."
      },
      {
        "src": "/paquetes/img/europaclasica-3.webp",
        "caption": "Florencia: el Ponte Vecchio sobre el río Arno."
      }
    ]
  },
  'gramado-y-canela-con-torres-bus': {
    "slug": "gramado-y-canela-con-torres-bus",
    "title": rellenar("Gramado y Canela con Torres — Bus cama, {{gramado-y-canela-con-torres-bus.dias}} días | CheTour Viajes"),
    "description": rellenar("Gramado y Canela con Torres: viaje en bus cama de última generación de {{gramado-y-canela-con-torres-bus.dias}} días, salida {{gramado-y-canela-con-torres-bus.f1}}. Alojamiento y media pensión en Gramado (Hotel Ski Gramado) y Torres (Hotel A Furninha), city tour de Gramado y Canela y visitas a la Fábrica de Chocolate, la Catedral de Pedra y el Parque Caracol. USD {{gramado-y-canela-con-torres-bus.precio}} por persona en base doble."),
    "price": precioDe('gramado-y-canela-con-torres-bus'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": rellenar("Gramado y Canela con Torres (Salida {{gramado-y-canela-con-torres-bus.f1}})"),
    "shareText": "¡Mirá este viaje a Gramado y Canela con Torres, de CheTour Viajes!",
    "shareTitle": "Gramado y Canela con Torres — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/gramado-1.webp",
        "caption": "La arquitectura alpina de Gramado, con su torre reloj al atardecer."
      },
      {
        "src": "/paquetes/img/gramado-2.webp",
        "caption": "La playa de Torres y sus formaciones rocosas sobre el mar."
      },
      {
        "src": "/paquetes/img/gramado-3.webp",
        "caption": "Vista aérea de Torres, con el litoral de Río Grande do Sul."
      }
    ]
  },
  'neuquen-y-caviahue': {
    "slug": "neuquen-y-caviahue",
    "title": "Neuquén y Caviahue — Escapada Aérea con Termas de Copahue | CheTour Viajes",
    "description": rellenar("Neuquén y Caviahue: escapada aérea de {{neuquen-y-caviahue.dias}} días / {{neuquen-y-caviahue.noches}} noches, salida {{neuquen-y-caviahue.f1}}. Vuelo desde Córdoba con Flybondi, alojamiento con desayuno en Caviahue, traslados in/out y excursión con guía a las Termas de Copahue. Asistencia médica incluida. ${{neuquen-y-caviahue.precio}} por persona en base doble."),
    "price": precioDe('neuquen-y-caviahue'),
    "currencyPrefix": "$",
    "initialQty": 2,
    "waLabel": rellenar("Neuquén y Caviahue (Salida {{neuquen-y-caviahue.f1}})"),
    "shareText": "¡Mirá esta escapada a Neuquén y Caviahue con CheTour Viajes!",
    "shareTitle": "Neuquén y Caviahue — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/caviahue-1.webp",
        "caption": "El lago Caviahue y el volcán Copahue nevado."
      },
      {
        "src": "/paquetes/img/caviahue-2.webp",
        "caption": "El Salto del Agrio, cascada entre rocas rojizas."
      },
      {
        "src": "/paquetes/img/caviahue-3.webp",
        "caption": "Bosque andino en los alrededores de Caviahue."
      }
    ]
  },
  'salta-humahuaca-cafayate': {
    "slug": "salta-humahuaca-cafayate",
    "title": "Salta, Humahuaca y Cafayate — Viaje Grupal Aéreo | CheTour Viajes",
    "description": rellenar("Salta, Humahuaca y Cafayate: {{salta-humahuaca-cafayate.dias}} días, salida {{salta-humahuaca-cafayate.f1}}, conectividad aérea. Todo incluido — traslados IN/OUT, alojamiento, excursiones, pensión completa, asistencia al viajero y coordinación permanente."),
    "price": precioDe('salta-humahuaca-cafayate'),
    "currencyPrefix": "$",
    "initialQty": 2,
    "waLabel": rellenar("el viaje a Salta, Humahuaca y Cafayate (Salida {{salta-humahuaca-cafayate.f1}})"),
    "shareText": "¡Mirá este viaje grupal a Salta, Humahuaca y Cafayate con CheTour Viajes!",
    "shareTitle": "Salta, Humahuaca y Cafayate — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/nqa-2.webp",
        "caption": "Serranía del Hornocal, cerro de los 14 colores en Humahuaca."
      },
      {
        "src": "/paquetes/img/nqa-3.webp",
        "caption": "Formaciones de arenisca rojiza en la Quebrada de las Conchas, Cafayate."
      },
      {
        "src": "/paquetes/img/nqa-5.webp",
        "caption": "Paisaje de cañones y viñedos camino a Cafayate."
      }
                      ]
  },
  'san-juan-bajo-las-estrellas-bus': {
    "slug": "san-juan-bajo-las-estrellas-bus",
    "title": rellenar("San Juan Bajo las Estrellas — Astroturismo en Bus, {{san-juan-bajo-las-estrellas-bus.dias}} días | CheTour Viajes"),
    "description": rellenar("San Juan Bajo las Estrellas: viaje en bus cama 5★ de {{san-juan-bajo-las-estrellas-bus.dias}} días, salida {{san-juan-bajo-las-estrellas-bus.f1}}. Astroturismo en Pampa del Leoncito, Parque Nacional El Leoncito, Circuito del Sol (Rodeo y Pismanta), Ruta del Vino y Parque Nacional Sierra de las Quijadas. Todo incluido con pensión completa. ${{san-juan-bajo-las-estrellas-bus.precio}} por persona en base doble."),
    "price": precioDe('san-juan-bajo-las-estrellas-bus'),
    "currencyPrefix": "$",
    "initialQty": 2,
    "waLabel": rellenar("San Juan Bajo las Estrellas (Salida {{san-juan-bajo-las-estrellas-bus.f1}})"),
    "shareText": "¡Mirá este viaje San Juan Bajo las Estrellas con CheTour Viajes!",
    "shareTitle": "San Juan Bajo las Estrellas — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/sanjuan-1.webp",
        "caption": "Formaciones rocosas del Parque Nacional Sierra de las Quijadas, en San Juan."
      },
      {
        "src": "/paquetes/img/sanjuan-2.webp",
        "caption": "La Pampa del Leoncito, bajo el cielo despejado de San Juan."
      }
    ]
  },
  'san-juan-bajo-las-estrellas-aereo': {
    "slug": "san-juan-bajo-las-estrellas-aereo",
    "title": rellenar("San Juan Bajo las Estrellas Aéreo — Astroturismo, {{san-juan-bajo-las-estrellas-aereo.dias}} días | CheTour Viajes"),
    "description": rellenar("San Juan Bajo las Estrellas Aéreo: viaje con conectividad aérea de {{san-juan-bajo-las-estrellas-aereo.dias}} días, salida {{san-juan-bajo-las-estrellas-aereo.f1}}. Astroturismo en Pampa del Leoncito, Parque Nacional El Leoncito, Circuito del Sol (Rodeo y Pismanta), Ruta del Vino y Parque Nacional Sierra de las Quijadas. Pensión completa incluida. ${{san-juan-bajo-las-estrellas-aereo.precio}} por persona en base doble + aéreos."),
    "price": precioDe('san-juan-bajo-las-estrellas-aereo'),
    "currencyPrefix": "$",
    "initialQty": 2,
    "waLabel": rellenar("San Juan Bajo las Estrellas Aéreo (Salida {{san-juan-bajo-las-estrellas-aereo.f1}})"),
    "shareText": "¡Mirá este viaje San Juan Bajo las Estrellas Aéreo con CheTour Viajes!",
    "shareTitle": "San Juan Bajo las Estrellas Aéreo — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/sanjuan-1.webp",
        "caption": "Formaciones rocosas del Parque Nacional Sierra de las Quijadas, en San Juan."
      },
      {
        "src": "/paquetes/img/sanjuan-2.webp",
        "caption": "La Pampa del Leoncito, bajo el cielo despejado de San Juan."
      }
    ]
  },
  'talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus': {
    "slug": "talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus",
    "title": rellenar("Talampaya con Luna Llena, Laguna Brava y Valle de la Luna — Bus, {{talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus.dias}} días | CheTour Viajes"),
    "description": rellenar("Talampaya con Luna Llena, Laguna Brava y Valle de la Luna: viaje grupal en bus cama 5★ de {{talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus.dias}} días, salida {{talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus.f1}}. Valle de la Luna, el Cañón de Talampaya bajo la luna llena y Laguna Brava en la cordillera de los Andes. Todo incluido con pensión completa. ${{talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus.precio}} por persona en base doble."),
    "price": precioDe('talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus'),
    "currencyPrefix": "$",
    "initialQty": 2,
    "waLabel": rellenar("Talampaya con Luna Llena, Laguna Brava y Valle de la Luna (Salida {{talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus.f1}})"),
    "shareText": "¡Mirá este viaje a Talampaya con Luna Llena, Laguna Brava y Valle de la Luna, con CheTour Viajes!",
    "shareTitle": "Talampaya con Luna Llena, Laguna Brava y Valle de la Luna — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/talampaya-1.webp",
        "caption": "Laguna Brava, con flamencos andinos y la cordillera nevada de fondo."
      },
      {
        "src": "/paquetes/img/talampaya-2.webp",
        "caption": "Los cerros de arcilla de colores del Valle de la Luna."
      },
      {
        "src": "/paquetes/img/talampaya-3.webp",
        "caption": "Flamencos volando sobre Laguna Brava, con el volcán nevado de fondo."
      }
    ]
  },
  'talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-aereo': {
    "slug": "talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-aereo",
    "title": rellenar("Talampaya con Luna Llena, Laguna Brava y Valle de la Luna Aéreo — {{talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-aereo.dias}} días | CheTour Viajes"),
    "description": rellenar("Talampaya con Luna Llena, Laguna Brava y Valle de la Luna Aéreo: viaje grupal con conectividad aérea de {{talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-aereo.dias}} días, salida {{talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-aereo.f1}}. Valle de la Luna, el Cañón de Talampaya bajo la luna llena y Laguna Brava en la cordillera de los Andes. Pensión completa incluida. ${{talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-aereo.precio}} por persona en base doble + aéreos."),
    "price": precioDe('talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-aereo'),
    "currencyPrefix": "$",
    "initialQty": 2,
    "waLabel": rellenar("Talampaya con Luna Llena, Laguna Brava y Valle de la Luna Aéreo (Salida {{talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-aereo.f1}})"),
    "shareText": "¡Mirá este viaje a Talampaya con Luna Llena, Laguna Brava y Valle de la Luna Aéreo, con CheTour Viajes!",
    "shareTitle": "Talampaya con Luna Llena, Laguna Brava y Valle de la Luna Aéreo — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/talampaya-1.webp",
        "caption": "Laguna Brava, con flamencos andinos y la cordillera nevada de fondo."
      },
      {
        "src": "/paquetes/img/talampaya-2.webp",
        "caption": "Los cerros de arcilla de colores del Valle de la Luna."
      },
      {
        "src": "/paquetes/img/talampaya-3.webp",
        "caption": "Flamencos volando sobre Laguna Brava, con el volcán nevado de fondo."
      }
    ]
  },
  'ushuaia-y-calafate': {
    "slug": "ushuaia-y-calafate",
    "title": rellenar("Ushuaia y Calafate — Aéreo desde Córdoba, {{ushuaia-y-calafate.duracion}} | CheTour Viajes"),
    "description": rellenar("Ushuaia y Calafate: salida aérea desde Córdoba de {{ushuaia-y-calafate.duracion}}, con fechas de enero a marzo. Vuelo con Aerolíneas Argentinas, alojamiento con desayuno, traslados in/out y excursiones al Parque Nacional Tierra del Fuego y al Parque Nacional Los Glaciares (sin entradas). Desde ${{ushuaia-y-calafate.precio}} por persona en base doble."),
    "price": precioDe('ushuaia-y-calafate'),
    "currencyPrefix": "$",
    "initialQty": 2,
    "waLabel": "Ushuaia y Calafate",
    "shareText": "¡Mirá este viaje a Ushuaia y Calafate con CheTour Viajes!",
    "shareTitle": "Ushuaia y Calafate — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/ushuaia-1.webp",
        "caption": "El Glaciar Perito Moreno, en el Parque Nacional Los Glaciares."
      },
      {
        "src": "/paquetes/img/ushuaia-2.webp",
        "caption": "El faro Les Éclaireurs en el Canal Beagle, cerca de Ushuaia."
      },
      {
        "src": "/paquetes/img/ushuaia-3.webp",
        "caption": "Glaciares y témpanos entre las montañas de la Patagonia austral."
      }
    ]
  },
  'peru-aereo': {
    "slug": "peru-aereo",
    "title": "Perú — Cusco, Valle Sagrado y Machu Picchu | CheTour Viajes",
    "description": rellenar("Perú: {{peru-aereo.dias}} días / {{peru-aereo.noches}} noches con conectividad aérea, salida {{peru-aereo.f1}}. Lima, Cusco, el Valle Sagrado de los Incas y Machu Picchu, con alojamiento, desayuno y media pensión según programa, traslados en destino, excursiones, asistencia médica y coordinación permanente. USD {{peru-aereo.precio}} por persona en base doble."),
    "price": precioDe('peru-aereo'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": rellenar("Perú (Salida {{peru-aereo.f1}})"),
    "shareText": "¡Mirá este viaje a Perú con CheTour Viajes!",
    "shareTitle": "Perú — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/peru-1.webp",
        "caption": "La ciudadela inca de Machu Picchu, entre las montañas de los Andes."
      },
      {
        "src": "/paquetes/img/peru-5.webp",
        "caption": "La Plaza de Armas y la Catedral de Cusco, vistas desde los techos del centro histórico."
      },
      {
        "src": "/paquetes/img/peru-6.webp",
        "caption": "Los andenes circulares de Moray, en el Valle Sagrado de los Incas."
      },
            {
        "src": "/paquetes/img/peru-3.webp",
        "caption": "El pueblo y las terrazas incas de Ollantaytambo, en el Valle Sagrado."
      },
      {
        "src": "/paquetes/img/peru-2.webp",
        "caption": "El Palacio de Gobierno, en la Plaza de Armas de Lima."
      }
    ]
  },
  'peru-y-bolivia-bus': {
    "slug": "peru-y-bolivia-bus",
    "title": rellenar("Perú y Bolivia — Bus cama, {{peru-y-bolivia-bus.dias}} días | CheTour Viajes"),
    "description": rellenar("Perú y Bolivia: circuito de {{peru-y-bolivia-bus.dias}} días en bus cama por el norte argentino, Bolivia y Perú, con 6 salidas entre abril y noviembre. Alojamiento, media pensión, excursiones (Purmamarca, Arequipa, el Lago Titicaca y Cusco con sus 4 Ruinas), asistencia al viajero y coordinación permanente. USD {{peru-y-bolivia-bus.precio}} por persona en base doble."),
    "price": precioDe('peru-y-bolivia-bus'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": "Perú y Bolivia",
    "shareText": "¡Mirá este viaje a Perú y Bolivia con CheTour Viajes!",
    "shareTitle": "Perú y Bolivia — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/peru-bolivia-3.webp",
        "caption": "El Lago Titicaca, el lago navegable más alto del mundo, entre Bolivia y Perú."
      },
      {
        "src": "/paquetes/img/peru-bolivia-6.webp",
        "caption": "La Plaza de Armas de Cusco, iluminada al atardecer."
      },
      {
        "src": "/paquetes/img/peru-bolivia-5.webp",
        "caption": "Arequipa, la Ciudad Blanca, con el volcán Misti de fondo."
      },
      {
        "src": "/paquetes/img/peru-bolivia-2.webp",
        "caption": "El Cerro de los Siete Colores, sobre el pueblo de Purmamarca."
      }
                ]
  },
  'quatro-ilhas': {
    "slug": "quatro-ilhas",
    "title": rellenar("Quatro Ilhas — Bombinhas en Bus, {{quatro-ilhas.dias}} días | CheTour Viajes"),
    "description": rellenar("Quatro Ilhas: {{quatro-ilhas.dias}} días y {{quatro-ilhas.noches}} noches en la zona de Quatro Ilhas, Bombinhas, con salidas todo el año. Bus mix última generación (semicama o cama), traslados in/out, desayuno, coordinador en viaje y asistencia al viajero. USD {{quatro-ilhas.precio}} por persona en base doble."),
    "price": precioDe('quatro-ilhas'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": "Quatro Ilhas",
    "shareText": "¡Mirá este viaje a Quatro Ilhas con CheTour Viajes!",
    "shareTitle": "Quatro Ilhas — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/quatro-ilhas-1.webp",
        "caption": "Vista aérea de la Praia de Quatro Ilhas, una bahía de arena blanca entre morros verdes."
      },
      {
        "src": "/paquetes/img/quatro-ilhas-2.webp",
        "caption": "Vista aérea de Quatro Ilhas a pleno verano, con la playa repleta de sombrillas de colores."
      },
      {
        "src": "/paquetes/img/quatro-ilhas-3.webp",
        "caption": "Las casas de colores sobre la playa de Quatro Ilhas, con el morro verde de fondo."
      }
                      ]
  },
  'disney-a-medida': {
    "slug": "disney-a-medida",
    "title": "Disney a Medida — Walt Disney World 100% personalizado | CheTour Viajes",
    "description": "Disney a Medida: tu viaje a Walt Disney World armado 100% a tu gusto — elegís fechas, duración, hotel (dentro o fuera del complejo Disney) y parques. Incluye traslados en destino, entradas a los parques, asistencia al viajero y coordinación con asesoramiento personalizado; los aéreos se suman de forma opcional. Cotización personalizada según fechas y servicios elegidos.",
    "price": precioDe('disney-a-medida') || null,
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": "Disney a Medida",
    "shareText": "¡Mirá este viaje a Walt Disney World armado a tu medida, con CheTour Viajes!",
    "shareTitle": "Disney a Medida — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/disney-1.webp",
        "caption": "El castillo de Cenicienta en Magic Kingdom, Walt Disney World."
      },
      {
        "src": "/paquetes/img/disney-2.webp",
        "caption": "Fuegos artificiales sobre el castillo de Magic Kingdom."
      },
      {
        "src": "/paquetes/img/disney-3.webp",
        "caption": "La esfera de Epcot en Walt Disney World."
      },
      {
        "src": "/paquetes/img/disney-4.webp",
        "caption": "Animal Kingdom, el parque temático dedicado a la naturaleza y los animales."
      }
                ]
  },
  'ingleses-aereo': {
    "slug": "ingleses-aereo",
    "title": rellenar("Ingleses Aéreo, {{ingleses-aereo.dias}} días | CheTour Viajes"),
    "description": rellenar("Ingleses Aéreo: {{ingleses-aereo.dias}} días y {{ingleses-aereo.noches}} noches en Ingleses, una de las playas más extensas del norte de Florianópolis. Aéreo desde Córdoba, traslados in/out, desayuno, carry 12Kg, coordinador en viaje y asistencia al viajero. Salidas todo el año: enero USD 1.575, febrero USD 1.470, marzo USD {{ingleses-aereo.precio}}, por persona en base doble."),
    "price": precioDe('ingleses-aereo'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": "Ingleses Aéreo",
    "shareText": "¡Mirá este viaje aéreo a Ingleses con CheTour Viajes!",
    "shareTitle": "Ingleses Aéreo — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/ingleses-1.webp",
        "caption": "La Praia dos Ingleses, con olas abiertas al Atlántico y los morros al fondo."
      },
      {
        "src": "/paquetes/img/ingleses-2.webp",
        "caption": "Puesto de guardavidas y sombrillas de colores en las playas del norte de Florianópolis."
      },
      {
        "src": "/paquetes/img/ingleses-3.webp",
        "caption": "Vista aérea de la Praia dos Ingleses, con sus dunas y el pueblo frente al mar."
      }
    ]
  },
  'bombinhas-aereo': {
    "slug": "bombinhas-aereo",
    "title": rellenar("Bombinhas Aéreo, {{bombinhas-aereo.dias}} días | CheTour Viajes"),
    "description": rellenar("Bombinhas Aéreo: {{bombinhas-aereo.dias}} días y {{bombinhas-aereo.noches}} noches en Bombinhas, Santa Catarina, con aguas cristalinas ideales para el buceo. Aéreo desde Córdoba, traslados in/out, desayuno, carry 12Kg, coordinador en viaje y asistencia al viajero. Salidas todo el año: enero USD 1.420, febrero USD 1.240, marzo USD {{bombinhas-aereo.precio}}, por persona en base doble."),
    "price": precioDe('bombinhas-aereo'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": "Bombinhas Aéreo",
    "shareText": "¡Mirá este viaje aéreo a Bombinhas con CheTour Viajes!",
    "shareTitle": "Bombinhas Aéreo — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/bombinhas-1.webp",
        "caption": "Vista aérea de una cala escondida de aguas turquesas en Bombinhas."
      },
      {
        "src": "/paquetes/img/bombinhas-2.webp",
        "caption": "Vista aérea de la península de Bombinhas, entre dos playas."
      },
      {
        "src": "/paquetes/img/bombinhas-3.webp",
        "caption": "Panorámica aérea de la bahía y el centro de Bombinhas."
      }
    ]
  },
  'bombinhas-bus': {
    "slug": "bombinhas-bus",
    "title": rellenar("Bombinhas en Bus, {{bombinhas-bus.dias}} días | CheTour Viajes"),
    "description": rellenar("Bombinhas: {{bombinhas-bus.dias}} días y {{bombinhas-bus.noches}} noches en Bombinhas, Santa Catarina, con aguas cristalinas ideales para el buceo. Bus mix última generación (semicama o cama), traslados in/out, desayuno, coordinador en viaje y asistencia al viajero. 4 fechas fijas en abril. USD {{bombinhas-bus.precio}} por persona en base doble."),
    "price": precioDe('bombinhas-bus'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": "Bombinhas",
    "shareText": "¡Mirá este viaje a Bombinhas con CheTour Viajes!",
    "shareTitle": "Bombinhas — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/bombinhas-1.webp",
        "caption": "Vista aérea de una cala escondida de aguas turquesas en Bombinhas."
      },
      {
        "src": "/paquetes/img/bombinhas-2.webp",
        "caption": "Vista aérea de la península de Bombinhas, entre dos playas."
      },
      {
        "src": "/paquetes/img/bombinhas-3.webp",
        "caption": "Panorámica aérea de la bahía y el centro de Bombinhas."
      }
    ]
  },
  'bombas-bus': {
    "slug": "bombas-bus",
    "title": rellenar("Bombas — Bombinhas en Bus, {{bombas-bus.dias}} días | CheTour Viajes"),
    "description": rellenar("Bombas: {{bombas-bus.dias}} días y {{bombas-bus.noches}} noches en la Praia de Bombas, junto a Bombinhas, con salidas todo el año. Bus mix última generación (semicama o cama), traslados in/out, desayuno, coordinador en viaje y asistencia al viajero. USD {{bombas-bus.precio}} por persona en base doble."),
    "price": precioDe('bombas-bus'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": "Bombas",
    "shareText": "¡Mirá este viaje a Bombas con CheTour Viajes!",
    "shareTitle": "Bombas — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/bombas-1.webp",
        "caption": "El mar tranquilo de la Praia de Bombas, en Santa Catarina."
      },
      {
        "src": "/paquetes/img/bombas-2.webp",
        "caption": "La Praia de Bombas, junto a Bombinhas."
      },
      {
        "src": "/paquetes/img/bombas-3.webp",
        "caption": "Atardecer en la Praia de Bombas."
      },
      {
        "src": "/paquetes/img/bombas-4.webp",
        "caption": "Vista aérea de la Praia de Bombas."
      }
                ]
  },
  'camboriu-aereo': {
    "slug": "camboriu-aereo",
    "title": rellenar("Camboriú Aéreo — Balneário Camboriú, {{camboriu-aereo.dias}} días | CheTour Viajes"),
    "description": rellenar("Camboriú Aéreo: {{camboriu-aereo.dias}} días y {{camboriu-aereo.noches}} noches en Balneário Camboriú, con salidas de enero a marzo. Aéreo y traslados, alojamiento en el Hotel Sagres, desayuno y cena, asistencia al viajero y coordinación. Precio a consultar según la fecha."),
    "price": precioDe('camboriu-aereo') || null,
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": "Camboriú Aéreo",
    "shareText": "¡Mirá este viaje aéreo a Camboriú con CheTour Viajes!",
    "shareTitle": "Camboriú Aéreo — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/camboriu-1.webp",
        "caption": "La Playa Central de Balneário Camboriú y su fila de rascacielos sobre el mar."
      },
      {
        "src": "/paquetes/img/camboriu-2.webp",
        "caption": "La rueda gigante de Camboriú y el skyline iluminado al atardecer."
      },
      {
        "src": "/paquetes/img/camboriu-3.webp",
        "caption": "Vista desde el mar hacia el skyline de Balneário Camboriú."
      }
    ]
  },
  'canasvieiras-bus': {
    "slug": "canasvieiras-bus",
    "title": rellenar("Canasvieiras en Bus — Florianópolis, {{canasvieiras-bus.dias}} días | CheTour Viajes"),
    "description": rellenar("Canasvieiras en Bus: {{canasvieiras-bus.dias}} días y {{canasvieiras-bus.noches}} noches en Canasvieiras, Florianópolis, con salidas de diciembre de 2026 a abril de 2027. Bus semicama o cama, alojamiento en el Hotel Canasvieiras Internacional, desayuno y cena, coordinador en viaje y Assist Card. Desde USD {{canasvieiras-bus.precio}} por persona en base doble."),
    "price": precioDe('canasvieiras-bus'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": "Canasvieiras en Bus",
    "shareText": "¡Mirá este viaje a Canasvieiras en bus con CheTour Viajes!",
    "shareTitle": "Canasvieiras en Bus — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/canasvieiras-1.webp",
        "caption": "Vista aérea de la Praia de Canasvieiras y su costanera."
      },
      {
        "src": "/paquetes/img/canasvieiras-2.webp",
        "caption": "Atardecer de fuego sobre la playa de Canasvieiras."
      },
      {
        "src": "/paquetes/img/canasvieiras-3.webp",
        "caption": "Costa rocosa de Canasvieiras, con una isla frente a la playa."
      }
    ]
  },
  'cataratas-del-iguazu-bus': {
    "slug": "cataratas-del-iguazu-bus",
    "title": rellenar("Cataratas del Iguazú en Bus — San Ignacio y Wanda, {{cataratas-del-iguazu-bus.dias}} días | CheTour Viajes"),
    "description": rellenar("Cataratas del Iguazú en Bus: {{cataratas-del-iguazu-bus.dias}} días y {{cataratas-del-iguazu-bus.noches}} noches por Misiones, con 17 fechas entre marzo y junio. Bus mix, alojamiento con media pensión, excursiones a las Ruinas de San Ignacio, las Minas de Wanda y ambos lados de las Cataratas, asistencia médica y coordinación permanente. ${{cataratas-del-iguazu-bus.precio}} por persona en base doble."),
    "price": precioDe('cataratas-del-iguazu-bus'),
    "currencyPrefix": "$",
    "initialQty": 2,
    "waLabel": "Cataratas del Iguazú en Bus",
    "shareText": "¡Mirá este viaje a las Cataratas del Iguazú en bus con CheTour Viajes!",
    "shareTitle": "Cataratas del Iguazú en Bus — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/iguazu-1.webp",
        "caption": "Panorámica de las Cataratas del Iguazú desde las pasarelas."
      },
      {
        "src": "/paquetes/img/iguazu-2.webp",
        "caption": "Los saltos de agua entre la vegetación selvática de Iguazú."
      },
      {
        "src": "/paquetes/img/iguazu-3.webp",
        "caption": "Las pasarelas sobre el río, frente a la cortina de agua."
      }
    ]
  },
  'nueva-york-y-miami': {
    "slug": "nueva-york-y-miami",
    "title": rellenar("Nueva York y Miami — {{nueva-york-y-miami.dias}} días de ciudad y playa | CheTour Viajes"),
    "description": rellenar("Nueva York y Miami: {{nueva-york-y-miami.dias}} días, salida {{nueva-york-y-miami.f1}}, con conectividad aérea. City tour por el Bajo y Alto Manhattan, Harlem, el Bronx, Queens y Brooklyn, y en Miami city tour, navegación por la Bahía de Biscayne y tiempo libre para playa y shopping. Aéreos, alojamiento y media pensión con una bebida. USD {{nueva-york-y-miami.precio}} por persona en base doble."),
    "price": precioDe('nueva-york-y-miami'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": rellenar("Nueva York y Miami (Salida {{nueva-york-y-miami.f1}})"),
    "shareText": "¡Mirá este viaje a Nueva York y Miami con CheTour Viajes!",
    "shareTitle": "Nueva York y Miami — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/nyc-miami-1.webp",
        "caption": "Times Square iluminada, en el corazón de Manhattan."
      },
      {
        "src": "/paquetes/img/nyc-miami-2.webp",
        "caption": "El puente de Brooklyn y el skyline del Bajo Manhattan al atardecer."
      },
      {
        "src": "/paquetes/img/nyc-miami-3.webp",
        "caption": "Una calle del Bajo Manhattan con vista a los rascacielos del Financial District."
      },
      {
        "src": "/paquetes/img/nyc-miami-4.webp",
        "caption": "Vista aérea de la costa de Miami."
      },
      {
        "src": "/paquetes/img/nyc-miami-5.webp",
        "caption": "Rascacielos y avenidas de Brickell, el distrito financiero de Miami."
      },
      {
        "src": "/paquetes/img/nyc-miami-6.webp",
        "caption": "Ocean Drive, la icónica avenida Art Déco de Miami Beach."
      }
    ]
  },
  'egipto-dubai-crucero-nilo': {
    "slug": "egipto-dubai-crucero-nilo",
    "title": "Egipto y Dubái con Crucero en el Nilo — Pirámides y desierto | CheTour Viajes",
    "description": "Egipto y Dubái con Crucero en el Nilo: El Cairo (pirámides de Guiza, la Esfinge, templos y el Bazar Khan El Khalili), un crucero por el río Nilo con parada en Abú Simbel, y un cierre en Dubái con safari por el desierto. Aéreos, traslados, alojamiento en hoteles 5 estrellas, excursiones, pensión completa, asistencia al viajero y coordinación permanente. Precio a consultar según la fecha de salida.",
    "price": precioDe('egipto-dubai-crucero-nilo') || null,
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": "Egipto y Dubái con Crucero en el Nilo",
    "shareText": "¡Mirá este viaje a Egipto y Dubái con Crucero en el Nilo, de CheTour Viajes!",
    "shareTitle": "Egipto y Dubái con Crucero en el Nilo — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/egipto-dubai-1.webp",
        "caption": "Las pirámides de Guiza en El Cairo, Egipto."
      },
      {
        "src": "/paquetes/img/egipto-dubai-2.webp",
        "caption": "La Ciudadela y la Mezquita de Muhammad Ali sobre la ciudad de El Cairo."
      },
      {
        "src": "/paquetes/img/egipto-dubai-3.webp",
        "caption": "Callejón del Bazar Khan El Khalili en El Cairo."
      },
      {
        "src": "/paquetes/img/egipto-dubai-4.webp",
        "caption": "Dunas del desierto de Dubái."
      },
      {
        "src": "/paquetes/img/egipto-dubai-5.webp",
        "caption": "El Burj Khalifa y el skyline de Dubái."
      },
      {
        "src": "/paquetes/img/egipto-dubai-6.webp",
        "caption": "Los templos de Abú Simbel, tallados en la roca junto al Nilo."
      }
    ]
  },
  'rio-de-janeiro': {
    "slug": "rio-de-janeiro",
    "title": "Río de Janeiro — Copacabana desde Córdoba | CheTour Viajes",
    "description": rellenar("Río de Janeiro: {{rio-de-janeiro.dias}} días / {{rio-de-janeiro.noches}} noches, salida {{rio-de-janeiro.f1}}, con vuelo desde Córdoba (Aerolíneas Argentinas). Alojamiento con desayuno en el Océano Copacabana Hotel, equipaje de mano, traslados in/out y asistencia médica Master Plus con cobertura hasta 40K. USD {{rio-de-janeiro.precio}} por persona en base doble."),
    "price": precioDe('rio-de-janeiro'),
    "currencyPrefix": "USD ",
    "initialQty": 2,
    "waLabel": rellenar("Río de Janeiro (Salida {{rio-de-janeiro.f1}})"),
    "shareText": "¡Mirá esta escapada a Río de Janeiro con CheTour Viajes!",
    "shareTitle": "Río de Janeiro — CheTour Viajes",
    "photos": [
      {
        "src": "/paquetes/img/rio-1.webp",
        "caption": "El Cristo Redentor, con la Bahía de Guanabara de fondo."
      },
      {
        "src": "/paquetes/img/rio-2.webp",
        "caption": "Vista aérea de la playa de Copacabana y su costanera."
      },
      {
        "src": "/paquetes/img/rio-3.webp",
        "caption": "La playa de Ipanema, con el cerro Dois Irmãos de fondo."
      }
                      ]
  },
}
