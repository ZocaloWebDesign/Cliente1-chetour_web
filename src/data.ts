import { bariloche, estaOculto, paquetesNuevos, precioTexto, rellenar, salidasDe } from '@/content/paquetes'
import canasvieirasAereo from '@/assets/packages/canasvieiras-aereo.webp'
import camboriuSkylineHero from '@/assets/destinations/camboriu-skyline.webp'
import barilocheLago from '@/assets/destinations/bariloche-lago.webp'
import disneyCastle from '@/assets/destinations/disney-castle.webp'
import cardSaltaHumahuacaCafayate from '@/assets/globe/cards/salta-humahuaca-cafayate.webp'
import cardSanJuanEstrellas from '@/assets/globe/cards/san-juan-estrellas.webp'
import cardTalampaya from '@/assets/globe/cards/talampaya-laguna-brava-valle-luna.webp'
import cardCataratasIguazu from '@/assets/globe/cards/cataratas-iguazu.webp'
import cardBariloche from '@/assets/globe/cards/bariloche.webp'
import cardNeuquenCaviahue from '@/assets/globe/cards/neuquen-caviahue.webp'
import cardUshuaiaCalafate from '@/assets/globe/cards/ushuaia-calafate.webp'
import cardCamboriu from '@/assets/globe/cards/camboriu.webp'
import cardCanasvieiras from '@/assets/globe/cards/canasvieiras.webp'
import cardBombinhas from '@/assets/globe/cards/bombinhas.webp'
import cardBombas from '@/assets/globe/cards/bombas.webp'
import cardIngleses from '@/assets/globe/cards/ingleses.webp'
import cardQuatroIlhas from '@/assets/globe/cards/quatro-ilhas.webp'
import cardGramadosCanelaTorres from '@/assets/globe/cards/gramados-canela-torres.webp'
import cardRioDeJaneiro from '@/assets/globe/cards/rio-de-janeiro.webp'
import cardUsaCostaACosta from '@/assets/globe/cards/estados-unidos-costa-a-costa.webp'
import cardDisneyMedida from '@/assets/globe/cards/disney-a-medida.webp'
import cardNuevaYorkMiami from '@/assets/globe/cards/nueva-york-miami.webp'
import cardPeruAereo from '@/assets/globe/cards/peru-aereo.webp'
import cardPeruBoliviaBus from '@/assets/globe/cards/peru-bolivia-bus.webp'
import cardChileFiordosGlaciares from '@/assets/globe/cards/chile-fiordos-glaciares.webp'
import cardAfricaTodoIncluido from '@/assets/globe/cards/africa-todo-incluido.webp'
import cardEuropaClasicaEspana from '@/assets/globe/cards/europa-clasica-espana.webp'
import cardEuropaClasicaItalia from '@/assets/globe/cards/europa-clasica-italia.webp'
import cardEuropaClasicaFrancia from '@/assets/globe/cards/europa-clasica-francia.webp'
import cardEuropaMaximoReinoUnido from '@/assets/globe/cards/europa-maximo-reino-unido.webp'
import cardEuropaMaximoFrancia from '@/assets/globe/cards/europa-maximo-francia.webp'
import cardEuropaMaximoAlemania from '@/assets/globe/cards/europa-maximo-alemania.webp'
import cardEuropaMaximoSuiza from '@/assets/globe/cards/europa-maximo-suiza.webp'
import cardEuropaMaximoItalia from '@/assets/globe/cards/europa-maximo-italia.webp'
import cardEuropaMaximoEspana from '@/assets/globe/cards/europa-maximo-espana.webp'
import cardEgiptoDubaiEgipto from '@/assets/globe/cards/egipto-dubai-egipto.webp'
import cardEgiptoDubaiDubai from '@/assets/globe/cards/egipto-dubai-dubai.webp'
import camboriuGrupo2 from '@/assets/experiences/camboriu-grupo-2.webp'
import camboriuGrupo3 from '@/assets/experiences/camboriu-grupo-3.webp'
import disneyGrupo from '@/assets/experiences/disney-grupo.webp'
import dubaiGrupo from '@/assets/experiences/dubai-grupo.webp'
import camboriuGrupo2480 from '@/assets/experiences/camboriu-grupo-2-480.webp'
import camboriuGrupo2800 from '@/assets/experiences/camboriu-grupo-2-800.webp'
import camboriuGrupo3480 from '@/assets/experiences/camboriu-grupo-3-480.webp'
import camboriuGrupo3800 from '@/assets/experiences/camboriu-grupo-3-800.webp'
import disneyGrupo480 from '@/assets/experiences/disney-grupo-480.webp'
import disneyGrupo800 from '@/assets/experiences/disney-grupo-800.webp'
import dubaiGrupo480 from '@/assets/experiences/dubai-grupo-480.webp'
import dubaiGrupo800 from '@/assets/experiences/dubai-grupo-800.webp'

// ---------------------------------------------------------------------------
// Paquetes
// ---------------------------------------------------------------------------

export type TravelPackage = {
  slug: string
  name: string
  destination: string
  category: 'Sur de Brasil' | 'Internacionales' | 'Nacionales'
  duration: string
  departure: string
  mode: string
  includes: string[]
  price: string
  priceNote?: string
  image: string
  link: string
  highlight?: boolean
  /** Galería de fotos reales del paquete para su página de detalle (opcional hasta que se cargue). */
  gallery?: string[]
  /** Párrafo "Destacado" de la página de detalle. */
  spotlight?: string
  /** Imagen grande para el hero de la página de detalle (alta resolución; si no hay, usa gallery[0]/image). */
  heroImage?: string
  /** Crédito de la foto del hero, si la licencia lo exige (ej. Wikimedia CC BY-SA). */
  heroCredit?: string
  /**
   * Franja destacada de la página de detalle: mismo formato en todos los
   * paquetes (fichas con ícono, sobre una banda de color), solo cambian el
   * tema de color, los textos y los íconos según el destino.
   */
  signature?: {
    eyebrow: string
    heading: string
    subheading: string
    theme: 'twilight' | 'cyan' | 'orange'
    chips: { icon: SignatureIconName; label: string; caption: string }[]
  }
}

export type SignatureIconName =
  | 'calendar'
  | 'clock'
  | 'hotel'
  | 'ticket'
  | 'sparkles'
  | 'waves'
  | 'umbrella'
  | 'users'
  | 'cablecar'
  | 'ferriswheel'

// Los 16 paquetes "ported" desde las fichas HTML sueltas de /paquetes (ver
// src/pages/package-static/ y scripts/build-static-package-pages.mjs): estos
// datos solo alimentan la tarjeta de la grilla de #paquetes (imagen, precio,
// duración, "qué incluye") — el contenido real de cada página de detalle sale
// del fragmento HTML ported, no de acá. `image` apunta a public/paquetes/img/,
// donde todavía faltan cargar las fotos reales de cada paquete.
const catalogoCompleto: TravelPackage[] = [
  {
    slug: 'africa-todo-incluido',
    name: 'África Todo Incluido',
    destination: 'Safari en Tanzania y Zanzíbar',
    category: 'Internacionales',
    duration: rellenar('{{africa-todo-incluido.dias}} días'),
    departure: salidasDe('africa-todo-incluido'),
    mode: 'Conectividad aérea',
    includes: ['Conectividad aérea', 'Safari + Zanzíbar', 'Todo incluido'],
    price: precioTexto('africa-todo-incluido'),
    image: '/paquetes/img/africa-1.webp',
    link: '/paquetes/africa-todo-incluido',
  },
  {
    slug: 'bariloche-bus',
    name: 'Bariloche en Bus',
    destination: 'El clásico de la Patagonia, en bus mix',
    category: 'Nacionales',
    duration: rellenar('{{bariloche-bus.dias}} días / {{bariloche-bus.noches}} noches'),
    departure: salidasDe('bariloche-bus'),
    mode: 'Bus mix',
    includes: ['Bus mix', 'Media pensión', 'Asistencia médica'],
    price: precioTexto('bariloche-bus'),
    image: '/paquetes/img/bariloche-1.webp',
    link: '/paquetes/bariloche-bus',
  },
  {
    slug: 'bariloche-aereo',
    name: 'Bariloche Aéreo',
    destination: 'Escapada a la Patagonia desde Córdoba',
    category: 'Nacionales',
    duration: bariloche.duracion,
    departure: bariloche.fechasCorto,
    mode: 'Aéreo desde Córdoba',
    includes: ['Aéreo desde Córdoba', 'Desayuno incluido', 'Asistencia médica'],
    price: bariloche.desdeTexto,
    image: '/paquetes/img/bariloche-1.webp',
    link: '/paquetes/bariloche-aereo',
  },
  {
    slug: 'camboriu-bus',
    name: 'Camboriú en Bus',
    destination: '10 días / 7 noches en el sur de Brasil',
    category: 'Sur de Brasil',
    duration: rellenar('{{camboriu-bus.dias}} días / {{camboriu-bus.noches}} noches'),
    departure: salidasDe('camboriu-bus'),
    mode: 'Bus semicama o cama',
    includes: ['Bus semicama o cama', 'Desayuno y cena', 'Assist Card'],
    price: precioTexto('camboriu-bus'),
    image: '/paquetes/img/camboriu-1.webp',
    link: '/paquetes/camboriu-bus',
  },
  {
    slug: 'canasvieiras-aereo',
    name: 'Canasvieiras Aéreo',
    destination: '8 días / 7 noches en Florianópolis',
    category: 'Sur de Brasil',
    duration: rellenar('{{canasvieiras-aereo.dias}} días / {{canasvieiras-aereo.noches}} noches'),
    departure: salidasDe('canasvieiras-aereo'),
    mode: 'Aéreo y traslados',
    includes: ['Aéreo y traslados', 'Desayuno y cena', 'Coordinación'],
    price: precioTexto('canasvieiras-aereo'),
    image: '/paquetes/img/canasvieiras-1.webp',
    link: '/paquetes/canasvieiras-aereo',
  },
  {
    slug: 'cataratas-del-iguazu-aereo',
    name: 'Cataratas del Iguazú Aéreo',
    destination: 'Escapada a Puerto Iguazú',
    category: 'Nacionales',
    duration: rellenar('{{cataratas-del-iguazu-aereo.duracion}}'),
    departure: salidasDe('cataratas-del-iguazu-aereo'),
    mode: 'Aéreo (Aerolíneas Argentinas)',
    includes: ['Aéreo (Aerolíneas Argentinas)', 'Excursiones a las Cataratas', 'Asistencia médica'],
    price: precioTexto('cataratas-del-iguazu-aereo'),
    image: '/paquetes/img/iguazu-1.webp',
    link: '/paquetes/cataratas-del-iguazu-aereo',
  },
  {
    slug: 'crucero-fiordos-glaciares-chilenos',
    name: 'Crucero por Fiordos y Glaciares Chilenos',
    destination: 'Navegación por los fiordos patagónicos entre glaciares y témpanos, con extensión a El Calafate.',
    category: 'Internacionales',
    duration: rellenar('Travesía de {{crucero-fiordos-glaciares-chilenos.noches}} noches'),
    departure: salidasDe('crucero-fiordos-glaciares-chilenos'),
    mode: 'Conectividad aérea',
    includes: ['Conectividad aérea', 'Pensión completa', 'Coordinación permanente'],
    price: precioTexto('crucero-fiordos-glaciares-chilenos'),
    image: '/paquetes/img/crucero-1.webp',
    link: '/paquetes/crucero-fiordos-glaciares-chilenos',
  },
  {
    slug: 'esencias-centroeuropeas',
    name: 'Esencias Centroeuropeas',
    destination: 'Circuito por el corazón de Centroeuropa vía Ámsterdam, con guía de habla hispana.',
    category: 'Internacionales',
    duration: rellenar('{{esencias-centroeuropeas.noches}} noches'),
    departure: salidasDe('esencias-centroeuropeas'),
    mode: 'Aéreo vía Ámsterdam (Air France / KLM)',
    includes: ['Aéreo vía Ámsterdam (Air France / KLM)', 'Guía de habla hispana', 'Assist Card 100K'],
    price: precioTexto('esencias-centroeuropeas'),
    image: '/paquetes/img/centroeuropa-1.webp',
    link: '/paquetes/esencias-centroeuropeas',
  },
  {
    slug: 'estados-unidos-costa-a-costa',
    name: 'Estados Unidos de Costa a Costa',
    destination: '19 días con el Gran Cañón',
    category: 'Internacionales',
    duration: rellenar('{{estados-unidos-costa-a-costa.dias}} días'),
    departure: salidasDe('estados-unidos-costa-a-costa'),
    mode: 'Conectividad aérea',
    includes: ['Conectividad aérea', 'Costa a costa', 'Pensión completa'],
    price: precioTexto('estados-unidos-costa-a-costa'),
    image: '/paquetes/img/usa-1.webp',
    link: '/paquetes/estados-unidos-costa-a-costa',
  },
  {
    slug: 'europa-al-maximo-londres-madrid',
    name: 'Europa al Máximo, de Londres a Madrid',
    destination: 'Circuito por 11 ciudades: Londres, París, los Alpes, Italia, Barcelona y Madrid.',
    category: 'Internacionales',
    duration: rellenar('{{europa-al-maximo-londres-madrid.dias}} días / {{europa-al-maximo-londres-madrid.noches}} noches'),
    departure: salidasDe('europa-al-maximo-londres-madrid'),
    mode: 'Aéreo desde Córdoba (COR)',
    includes: ['Aéreo desde Córdoba (COR)', '11 ciudades', 'Desayuno diario'],
    price: precioTexto('europa-al-maximo-londres-madrid'),
    image: '/paquetes/img/europa-1.webp',
    link: '/paquetes/europa-al-maximo-londres-madrid',
  },
  {
    slug: 'europa-clasica-costa-amalfitana-toscana',
    name: 'Europa Clásica, con Costa Amalfitana y la Toscana',
    destination: 'España e Italia con la Costa Amalfitana, Capri, la Toscana y cierre en París.',
    category: 'Internacionales',
    duration: rellenar('{{europa-clasica-costa-amalfitana-toscana.dias}} días'),
    departure: salidasDe('europa-clasica-costa-amalfitana-toscana'),
    mode: 'Conectividad aérea',
    includes: ['Conectividad aérea', 'Hoteles 4★', 'Pensión completa'],
    price: precioTexto('europa-clasica-costa-amalfitana-toscana'),
    image: '/paquetes/img/europaclasica-1.webp',
    link: '/paquetes/europa-clasica-costa-amalfitana-toscana',
  },
  {
    slug: 'gramado-y-canela-con-torres-bus',
    name: 'Gramado y Canela con Torres',
    destination: 'Salida Internacional en Bus',
    category: 'Internacionales',
    duration: rellenar('{{gramado-y-canela-con-torres-bus.dias}} días / {{gramado-y-canela-con-torres-bus.noches}} noches'),
    departure: salidasDe('gramado-y-canela-con-torres-bus'),
    mode: 'Bus cama última generación',
    includes: ['Bus cama última generación', 'Media pensión', 'Gramado + Torres'],
    price: precioTexto('gramado-y-canela-con-torres-bus'),
    image: '/paquetes/img/gramado-1.webp',
    link: '/paquetes/gramado-y-canela-con-torres-bus',
  },
  {
    slug: 'neuquen-y-caviahue',
    name: 'Neuquén y Caviahue',
    destination: 'Escapada Aérea con Termas de Copahue',
    category: 'Nacionales',
    duration: rellenar('{{neuquen-y-caviahue.dias}} días / {{neuquen-y-caviahue.noches}} noches'),
    departure: salidasDe('neuquen-y-caviahue'),
    mode: 'Aéreo desde Córdoba (Flybondi)',
    includes: ['Aéreo desde Córdoba (Flybondi)', 'Desayuno incluido', 'Excursión a Termas de Copahue'],
    price: precioTexto('neuquen-y-caviahue'),
    image: '/paquetes/img/caviahue-1.webp',
    link: '/paquetes/neuquen-y-caviahue',
  },
  {
    slug: 'salta-humahuaca-cafayate',
    name: 'Salta, Humahuaca y Cafayate',
    destination: 'Cerro de colores, castillos de arena roja y peña salteña, con todo incluido.',
    category: 'Nacionales',
    duration: rellenar('{{salta-humahuaca-cafayate.dias}} días'),
    departure: salidasDe('salta-humahuaca-cafayate'),
    mode: 'Conectividad aérea',
    includes: ['Conectividad aérea', 'Pensión completa', 'Coordinación permanente'],
    price: precioTexto('salta-humahuaca-cafayate'),
    image: '/paquetes/img/nqa-2.webp',
    link: '/paquetes/salta-humahuaca-cafayate',
  },
  {
    slug: 'san-juan-bajo-las-estrellas-bus',
    name: 'San Juan Bajo las Estrellas',
    destination: 'Astroturismo en Bus, 7 días',
    category: 'Nacionales',
    duration: rellenar('{{san-juan-bajo-las-estrellas-bus.dias}} días'),
    departure: salidasDe('san-juan-bajo-las-estrellas-bus'),
    mode: 'Bus cama 5★',
    includes: ['Bus cama 5★', 'Pensión completa', 'Astroturismo'],
    price: precioTexto('san-juan-bajo-las-estrellas-bus'),
    image: '/paquetes/img/sanjuan-1.webp',
    link: '/paquetes/san-juan-bajo-las-estrellas-bus',
  },
  {
    slug: 'san-juan-bajo-las-estrellas-aereo',
    name: 'San Juan Bajo las Estrellas Aéreo',
    destination: 'Astroturismo con conectividad aérea, 6 días',
    category: 'Nacionales',
    duration: rellenar('{{san-juan-bajo-las-estrellas-aereo.dias}} días'),
    departure: salidasDe('san-juan-bajo-las-estrellas-aereo'),
    mode: 'Conectividad aérea',
    includes: ['Conectividad aérea', 'Pensión completa', 'Astroturismo'],
    price: precioTexto('san-juan-bajo-las-estrellas-aereo'),
    image: '/paquetes/img/sanjuan-1.webp',
    link: '/paquetes/san-juan-bajo-las-estrellas-aereo',
  },
  {
    slug: 'talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus',
    name: 'Talampaya con Luna Llena, Laguna Brava y Valle de la Luna',
    destination: 'Salida Nacional en Bus',
    category: 'Nacionales',
    duration: rellenar('{{talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus.dias}} días'),
    departure: salidasDe('talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus'),
    mode: 'Bus cama 5★',
    includes: ['Bus cama 5★', 'Pensión completa', 'Con luna llena'],
    price: precioTexto('talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus'),
    image: '/paquetes/img/talampaya-1.webp',
    link: '/paquetes/talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus',
  },
  {
    slug: 'talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-aereo',
    name: 'Talampaya con Luna Llena, Laguna Brava y Valle de la Luna Aéreo',
    destination: 'Salida Nacional Aérea',
    category: 'Nacionales',
    duration: rellenar('{{talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-aereo.dias}} días'),
    departure: salidasDe('talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-aereo'),
    mode: 'Conectividad aérea',
    includes: ['Conectividad aérea', 'Pensión completa', 'Con luna llena'],
    price: precioTexto('talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-aereo'),
    image: '/paquetes/img/talampaya-1.webp',
    link: '/paquetes/talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-aereo',
  },
  {
    slug: 'ushuaia-y-calafate',
    name: 'Ushuaia y Calafate',
    destination: 'Aéreo desde Córdoba, 7 u 8 días',
    category: 'Nacionales',
    duration: rellenar('{{ushuaia-y-calafate.duracion}}'),
    departure: salidasDe('ushuaia-y-calafate'),
    mode: 'Aéreo desde Córdoba',
    includes: ['Aéreo desde Córdoba', 'Desayuno incluido', '2 Parques Nacionales'],
    price: precioTexto('ushuaia-y-calafate'),
    image: '/paquetes/img/ushuaia-1.webp',
    link: '/paquetes/ushuaia-y-calafate',
  },
  {
    slug: 'nueva-york-y-miami',
    name: 'Nueva York y Miami',
    destination: '12 días de ciudad y playa',
    category: 'Internacionales',
    duration: rellenar('{{nueva-york-y-miami.dias}} días'),
    departure: salidasDe('nueva-york-y-miami'),
    mode: 'Conectividad aérea',
    includes: ['Conectividad aérea', 'Nueva York + Miami', 'Media pensión'],
    price: precioTexto('nueva-york-y-miami'),
    image: '/paquetes/img/nyc-miami-1.webp',
    link: '/paquetes/nueva-york-y-miami',
  },
  {
    slug: 'egipto-dubai-crucero-nilo',
    name: 'Egipto y Dubái con Crucero en el Nilo',
    destination: 'Pirámides y desierto',
    category: 'Internacionales',
    duration: rellenar('{{egipto-dubai-crucero-nilo.duracion}}'),
    departure: salidasDe('egipto-dubai-crucero-nilo'),
    mode: 'Conectividad aérea',
    includes: ['Conectividad aérea', 'Egipto + Dubái', 'Pensión completa'],
    price: precioTexto('egipto-dubai-crucero-nilo'),
    image: '/paquetes/img/egipto-dubai-1.webp',
    link: '/paquetes/egipto-dubai-crucero-nilo',
  },
  {
    slug: 'rio-de-janeiro',
    name: 'Río de Janeiro',
    destination: 'Copacabana desde Córdoba',
    category: 'Internacionales',
    duration: rellenar('{{rio-de-janeiro.dias}} días / {{rio-de-janeiro.noches}} noches'),
    departure: salidasDe('rio-de-janeiro'),
    mode: 'Aéreo desde Córdoba',
    includes: ['Aéreo desde Córdoba', 'Desayuno incluido', 'Asistencia médica'],
    price: precioTexto('rio-de-janeiro'),
    image: '/paquetes/img/rio-1.webp',
    link: '/paquetes/rio-de-janeiro',
  },
  {
    slug: 'peru-aereo',
    name: 'Perú',
    destination: 'Cusco, Valle Sagrado y Machu Picchu',
    category: 'Internacionales',
    duration: rellenar('{{peru-aereo.dias}} días / {{peru-aereo.noches}} noches'),
    departure: salidasDe('peru-aereo'),
    mode: 'Conectividad aérea',
    includes: ['Conectividad aérea', 'Desayuno y media pensión', 'Asistencia médica'],
    price: precioTexto('peru-aereo'),
    image: '/paquetes/img/peru-1.webp',
    link: '/paquetes/peru-aereo',
  },
  {
    slug: 'peru-y-bolivia-bus',
    name: 'Perú y Bolivia',
    destination: 'Circuito en bus por el norte argentino, Bolivia y Perú',
    category: 'Internacionales',
    duration: rellenar('{{peru-y-bolivia-bus.dias}} días'),
    departure: salidasDe('peru-y-bolivia-bus'),
    mode: 'Bus cama',
    includes: ['Bus cama', 'Media pensión', 'Excursiones incluidas'],
    price: precioTexto('peru-y-bolivia-bus'),
    image: '/paquetes/img/peru-bolivia-3.webp',
    link: '/paquetes/peru-y-bolivia-bus',
  },
  {
    slug: 'quatro-ilhas',
    name: 'Quatro Ilhas',
    destination: 'Playas en Bombinhas, Santa Catarina',
    category: 'Sur de Brasil',
    duration: rellenar('{{quatro-ilhas.dias}} días / {{quatro-ilhas.noches}} noches'),
    departure: salidasDe('quatro-ilhas'),
    mode: 'Bus mix última generación',
    includes: ['Bus mix última generación', 'Traslados in/out', 'Desayuno incluido'],
    price: precioTexto('quatro-ilhas'),
    image: '/paquetes/img/quatro-ilhas-1.webp',
    link: '/paquetes/quatro-ilhas',
  },
  {
    slug: 'disney-a-medida',
    name: 'Disney a Medida',
    destination: 'Walt Disney World, Orlando — 100% personalizado',
    category: 'Internacionales',
    duration: rellenar('{{disney-a-medida.duracion}}'),
    departure: salidasDe('disney-a-medida'),
    mode: 'Conectividad aérea',
    includes: ['Hotelería a elección', 'Entradas a los parques', 'Asesoramiento personalizado'],
    price: precioTexto('disney-a-medida'),
    priceNote: 'Cotización a medida',
    image: '/paquetes/img/disney-1.webp',
    link: '/paquetes/disney-a-medida',
    highlight: true,
  },
  {
    slug: 'ingleses-aereo',
    name: 'Ingleses Aéreo',
    destination: 'Una de las playas más extensas del norte de Florianópolis',
    category: 'Sur de Brasil',
    duration: rellenar('{{ingleses-aereo.dias}} días / {{ingleses-aereo.noches}} noches'),
    departure: salidasDe('ingleses-aereo'),
    mode: 'Aéreo desde Córdoba',
    includes: ['Aéreo desde Córdoba', 'Traslados in/out', 'Desayuno incluido'],
    price: precioTexto('ingleses-aereo'),
    image: '/paquetes/img/ingleses-1.webp',
    link: '/paquetes/ingleses-aereo',
  },
  {
    slug: 'bombinhas-aereo',
    name: 'Bombinhas Aéreo',
    destination: 'Aguas cristalinas en Santa Catarina, con vuelo desde Córdoba',
    category: 'Sur de Brasil',
    duration: rellenar('{{bombinhas-aereo.dias}} días / {{bombinhas-aereo.noches}} noches'),
    departure: salidasDe('bombinhas-aereo'),
    mode: 'Aéreo desde Córdoba',
    includes: ['Aéreo desde Córdoba', 'Traslados in/out', 'Desayuno incluido'],
    price: precioTexto('bombinhas-aereo'),
    image: '/paquetes/img/bombinhas-1.webp',
    link: '/paquetes/bombinhas-aereo',
  },
  {
    slug: 'bombinhas-bus',
    name: 'Bombinhas',
    destination: 'Aguas cristalinas en Santa Catarina',
    category: 'Sur de Brasil',
    duration: rellenar('{{bombinhas-bus.dias}} días / {{bombinhas-bus.noches}} noches'),
    departure: salidasDe('bombinhas-bus'),
    mode: 'Bus mix última generación',
    includes: ['Bus mix última generación', 'Traslados in/out', 'Desayuno incluido'],
    price: precioTexto('bombinhas-bus'),
    image: '/paquetes/img/bombinhas-1.webp',
    link: '/paquetes/bombinhas-bus',
  },
  {
    slug: 'bombas-bus',
    name: 'Bombas',
    destination: 'Praia de Bombas, junto a Bombinhas',
    category: 'Sur de Brasil',
    duration: rellenar('{{bombas-bus.dias}} días / {{bombas-bus.noches}} noches'),
    departure: salidasDe('bombas-bus'),
    mode: 'Bus mix última generación',
    includes: ['Bus mix última generación', 'Traslados in/out', 'Desayuno incluido'],
    price: precioTexto('bombas-bus'),
    image: '/paquetes/img/bombas-1.webp',
    link: '/paquetes/bombas-bus',
  },
  {
    slug: 'camboriu-aereo',
    name: 'Camboriú Aéreo',
    destination: 'Balneário Camboriú, con vuelo incluido',
    category: 'Sur de Brasil',
    duration: rellenar('{{camboriu-aereo.dias}} días / {{camboriu-aereo.noches}} noches'),
    departure: salidasDe('camboriu-aereo'),
    mode: 'Aéreo y traslados',
    includes: ['Aéreo y traslados', 'Desayuno y cena', 'Coordinación'],
    price: precioTexto('camboriu-aereo'),
    image: '/paquetes/img/camboriu-1.webp',
    link: '/paquetes/camboriu-aereo',
  },
  {
    slug: 'canasvieiras-bus',
    name: 'Canasvieiras en Bus',
    destination: 'Florianópolis, con bus semicama o cama',
    category: 'Sur de Brasil',
    duration: rellenar('{{canasvieiras-bus.dias}} días / {{canasvieiras-bus.noches}} noches'),
    departure: salidasDe('canasvieiras-bus'),
    mode: 'Bus semicama o cama',
    includes: ['Bus semicama o cama', 'Desayuno y cena', 'Assist Card'],
    price: precioTexto('canasvieiras-bus'),
    image: '/paquetes/img/canasvieiras-1.webp',
    link: '/paquetes/canasvieiras-bus',
  },
  {
    slug: 'cataratas-del-iguazu-bus',
    name: 'Cataratas del Iguazú en Bus',
    destination: 'San Ignacio, Wanda y las Cataratas, por Misiones',
    category: 'Nacionales',
    duration: rellenar('{{cataratas-del-iguazu-bus.dias}} días / {{cataratas-del-iguazu-bus.noches}} noches'),
    departure: salidasDe('cataratas-del-iguazu-bus'),
    mode: 'Bus mix',
    includes: ['Bus mix', 'Media pensión', 'Asistencia médica'],
    price: precioTexto('cataratas-del-iguazu-bus'),
    image: '/paquetes/img/iguazu-1.webp',
    link: '/paquetes/cataratas-del-iguazu-bus',
  },
]

/* los ocultos desde el editor no aparecen en ningún listado */
export const packages: TravelPackage[] = [...catalogoCompleto.filter((p) => !estaOculto(p.slug)), ...paquetesNuevos]

export const siteInfo = {
  name: 'CheTour Viajes',
  tagline: 'El puente hacia tu próxima aventura',
  whatsapp: '543564651568',
  whatsappDisplay: '+54 3564 65-1568',
  email: 'chetour8@gmail.com',
  instagram: 'https://instagram.com/chetourviajes',
  tiktok: 'https://tiktok.com/@chetour_viajes',
  founders: 'Bruno Boetto y Máximo Levrino',
  // Datos del titular que exige la ley (agencia de viajes y defensa del consumidor).
  // Se completan con datos REALES del cliente; el pie solo muestra los que no están vacíos.
  titular: { razonSocial: 'Bruno Boetto y Máximo Levrino', cuit: '', condicionIva: '', domicilio: '', agenciaResponsable: 'Vedelago Viajes', legajo: '', horario: 'Lunes a sábados de 9 a 19 h' },
}

export const values = [
  { title: 'Mejora continua', desc: 'Nos especializamos constantemente para ofrecerte lo mejor.' },
  { title: 'Transparencia', desc: 'Sin letra chica: sabés exactamente qué incluye tu viaje.' },
  { title: 'Cercanía', desc: 'Te acompañamos desde la consulta hasta el regreso a casa.' },
  { title: 'Pasión por viajar', desc: 'Armamos cada propuesta pensando en experiencias reales.' },
]

// ---------------------------------------------------------------------------
// Globo 3D — países disponibles
// ---------------------------------------------------------------------------

export type AvailableCountry = {
  /** Nombre para mostrar (español). */
  name: string
  /**
   * Código ADM0_A3 de Natural Earth: se usa para casar este país con su
   * polígono en `src/assets/globe/countries.geo.json`. Es más confiable que
   * ISO_A3, que en ese dataset viene en -99 para varios países (Francia…).
   */
  code: string
  /**
   * Punto de referencia (centroide aproximado del país) al que el globo se
   * gira cuando se hace hover sobre el país o su chip. No hace falta que sea
   * exacto: solo define hacia dónde encara la cámara.
   */
  lat: number
  lng: number
}

// Territorios que el globo marca con un leve relieve. Para agregar un país:
// 1. sumá acá su nombre + código ADM0_A3 + lat/lng aproximados,
// 2. agregá el mismo código a COUNTRY_CODES en scripts/build-countries-geojson.mjs
// 3. corré `node scripts/build-countries-geojson.mjs` para regenerar el geojson.
export const availableCountries: AvailableCountry[] = [
  { name: 'Argentina', code: 'ARG', lat: -38, lng: -63 },
  { name: 'Brasil', code: 'BRA', lat: -10, lng: -52 },
  { name: 'Estados Unidos', code: 'USA', lat: 39, lng: -98 },
  { name: 'Perú', code: 'PER', lat: -9.5, lng: -75 },
  { name: 'Chile', code: 'CHL', lat: -35, lng: -71 },
  { name: 'Egipto', code: 'EGY', lat: 26.5, lng: 30 },
  { name: 'Emiratos Árabes Unidos', code: 'ARE', lat: 24, lng: 54 }, // Dubái
  { name: 'Reino Unido', code: 'GBR', lat: 54, lng: -2.5 },
  { name: 'Francia', code: 'FRA', lat: 46.5, lng: 2.5 },
  { name: 'Alemania', code: 'DEU', lat: 51, lng: 10.5 },
  { name: 'Suiza', code: 'CHE', lat: 46.8, lng: 8.2 },
  { name: 'Italia', code: 'ITA', lat: 42.8, lng: 12.5 },
  { name: 'España', code: 'ESP', lat: 40, lng: -3.7 },
  { name: 'Países Bajos', code: 'NLD', lat: 52.2, lng: 5.3 },
  { name: 'Tanzania', code: 'TZA', lat: -6.4, lng: 35 }, // incluye Zanzíbar
]

// ---------------------------------------------------------------------------
// Globo (marcadores del mapa 3D) — se usarán para las tarjetas de localidad
// que se van a mostrar al costado del globo, una por vez.
// ---------------------------------------------------------------------------

export type GlobeMarker = {
  name: string
  country: string
  lat: number
  lng: number
  image: string
  category: string
  /** Slug del paquete al que apunta la tarjeta (ver `packages` más arriba). Si no hay uno todavía, cae en la sección de paquetes. */
  packageSlug?: string
}

// Ordenados de este a oeste para que el globo gire siempre en el mismo sentido.
export const globeMarkers: GlobeMarker[] = [
  {
    name: 'Balneário Camboriú',
    country: 'Brasil',
    lat: -26.99,
    lng: -48.63,
    image: camboriuSkylineHero,
    category: 'Sur de Brasil',
    packageSlug: 'camboriu-bus',
  },
  {
    name: 'Canasvieiras',
    country: 'Florianópolis, Brasil',
    lat: -27.43,
    lng: -48.45,
    image: canasvieirasAereo,
    category: 'Sur de Brasil',
    packageSlug: 'canasvieiras-aereo',
  },
  {
    name: 'Bariloche',
    country: 'Patagonia, Argentina',
    lat: -41.13,
    lng: -71.31,
    image: barilocheLago,
    category: 'Nacionales',
    // todavía no tiene paquete propio cargado
  },
  {
    name: 'Walt Disney World',
    country: 'Orlando, Estados Unidos',
    lat: 28.39,
    lng: -81.56,
    image: disneyCastle,
    category: 'Internacionales',
    packageSlug: 'disney-a-medida',
  },
]

// ---------------------------------------------------------------------------
// Globo 3D — tarjetas de destinos por país
// ---------------------------------------------------------------------------
// Al hacer hover sobre un país (o su chip) el globo frena su giro y aparecen
// estas tarjetas a los costados. Solo los países listados acá muestran
// tarjetas; el resto sólo frena el giro mientras dura el hover.
// Se cargan país por país: para sumar uno, agregá una entrada con su código
// ADM0_A3 (el mismo de `availableCountries`) y sus columnas `left` / `right`.

export type GlobeCardEntry = {
  /** Nombre del destino tal cual se muestra en la tarjeta. */
  name: string
  /** Miniatura del destino (foto real, va debajo del nombre). */
  image: string
  /** Modalidad, cuando el destino se ofrece de varias formas. Se muestra como etiqueta. */
  mode?: string
  /** Categoría corta para el chip de la card destacada (ej. "Naturaleza", "Aventura"). */
  category?: string
  /** Frase evocadora breve para la card destacada del destino. */
  shortDescription?: string
  /** Slug del paquete al que apunta el CTA de la card destacada (ver `packages`). Si todavía no tiene uno cargado, el CTA cae en la sección de paquetes. */
  packageSlug?: string
  /** Crédito de la foto, si la licencia lo exige (ej. Wikimedia CC BY-SA) — mismo criterio que `TravelPackage.heroCredit`. */
  credit?: string
}

export type GlobeCard = {
  entries: GlobeCardEntry[]
}

export type GlobeCountryCards = {
  /** Tarjetas ancladas a la izquierda del globo, de arriba hacia abajo. */
  left?: GlobeCard[]
  /** Tarjetas ancladas a la derecha del globo, de arriba hacia abajo. */
  right?: GlobeCard[]
}

// Clave = código ADM0_A3 del país (ver `availableCountries`).
export const globeCountryCards: Record<string, GlobeCountryCards> = {
  // Argentina: una tarjeta a la izquierda (concentra más destinos) y dos a la
  // derecha (arriba Iguazú, abajo la Patagonia).
  ARG: {
    left: [
      {
        entries: [
          {
            name: 'Salta, Humahuaca y Cafayate',
            image: cardSaltaHumahuacaCafayate,
            category: 'Cultura y paisajes',
            shortDescription: 'Paisajes andinos, quebradas de colores y pueblos con historia.',
            packageSlug: 'salta-humahuaca-cafayate',
          },
          {
            name: 'San Juan bajo las estrellas',
            image: cardSanJuanEstrellas,
            mode: 'Aéreo · Bus',
            category: 'Aventura',
            shortDescription: 'Cielos despejados, dunas y noches enteras de observación de estrellas.',
            packageSlug: 'san-juan-bajo-las-estrellas-bus',
          },
          {
            name: 'Talampaya con luna llena, Laguna Brava y Valle de la Luna',
            image: cardTalampaya,
            mode: 'Aéreo · Bus',
            category: 'Naturaleza',
            shortDescription: 'Cañones milenarios y paisajes lunares iluminados por la luna llena.',
            packageSlug: 'talampaya-con-luna-llena-laguna-brava-y-valle-de-la-luna-bus',
          },
        ],
      },
    ],
    right: [
      {
        entries: [
          {
            name: 'Cataratas del Iguazú',
            image: cardCataratasIguazu,
            mode: 'Aéreo · Bus',
            category: 'Naturaleza',
            shortDescription: 'Una de las maravillas naturales más impresionantes de Sudamérica.',
            packageSlug: 'cataratas-del-iguazu-aereo',
          },
        ],
      },
      {
        entries: [
          {
            name: 'Bariloche',
            image: cardBariloche,
            mode: 'Aéreo · Bus',
            category: 'Lagos y montañas',
            shortDescription: 'Bosques andinos, lagos turquesa y chocolate patagónico.',
            packageSlug: 'bariloche-aereo',
          },
          {
            name: 'Neuquén y Caviahue',
            image: cardNeuquenCaviahue,
            category: 'Montañas',
            shortDescription: 'Volcanes, termas y paisajes de montaña en la Patagonia norte.',
            packageSlug: 'neuquen-y-caviahue',
          },
          {
            name: 'Ushuaia y Calafate',
            image: cardUshuaiaCalafate,
            category: 'El fin del mundo',
            shortDescription: 'Glaciares imponentes y el confín austral de América.',
            packageSlug: 'ushuaia-y-calafate',
          },
        ],
      },
    ],
  },
  // Brasil: una tarjeta a la izquierda (playas del sur) y una a la derecha.
  BRA: {
    left: [
      {
        entries: [
          {
            name: 'Camboriú',
            image: cardCamboriu,
            mode: 'Aéreo · Bus',
            category: 'Playas y vida nocturna',
            shortDescription: 'Rascacielos frente al mar y playas urbanas en el sur de Brasil.',
            packageSlug: 'camboriu-bus',
          },
          {
            name: 'Canasvieiras',
            image: cardCanasvieiras,
            mode: 'Aéreo · Bus',
            category: 'Playas familiares',
            shortDescription: 'Playas tranquilas en la isla de Florianópolis.',
            packageSlug: 'canasvieiras-aereo',
          },
          {
            name: 'Bombinhas',
            image: cardBombinhas,
            mode: 'Aéreo · Bus',
            category: 'Playas y buceo',
            shortDescription: 'Aguas cristalinas ideales para el buceo en Santa Catarina.',
            packageSlug: 'bombinhas-bus',
          },
          {
            name: 'Bombas',
            image: cardBombas,
            mode: 'Bus',
            category: 'Playas',
            shortDescription: 'Una playa tranquila junto a Bombinhas, ideal para relajarse.',
            packageSlug: 'bombas-bus',
          },
        ],
      },
    ],
    right: [
      {
        entries: [
          {
            name: 'Ingleses',
            image: cardIngleses,
            mode: 'Aéreo',
            category: 'Playas',
            shortDescription: 'Una de las playas más extensas del norte de Florianópolis.',
            packageSlug: 'ingleses-aereo',
          },
          {
            name: 'Quatro Ilhas',
            image: cardQuatroIlhas,
            category: 'Naturaleza y playas',
            shortDescription: 'Arena blanca y mar cristalino entre morros verdes.',
            packageSlug: 'quatro-ilhas',
          },
          {
            name: 'Gramados y Canela con Torres',
            image: cardGramadosCanelaTorres,
            mode: 'Bus',
            category: 'Montañas y cultura',
            shortDescription: 'Clima de montaña, arquitectura europea y cañones en Torres.',
            packageSlug: 'gramado-y-canela-con-torres-bus',
          },
          {
            name: 'Río de Janeiro',
            image: cardRioDeJaneiro,
            category: 'Cultura y playas',
            shortDescription: 'Playas icónicas, el Cristo Redentor y el espíritu carioca.',
            packageSlug: 'rio-de-janeiro',
          },
        ],
      },
    ],
  },
  // Estados Unidos: a la derecha los viajes puntuales (Disney, Nueva York y
  // Miami); a la izquierda el circuito largo, con las ciudades del recorrido
  // como subtítulo (se muestra atenuado, igual que la modalidad).
  USA: {
    left: [
      {
        entries: [
          {
            name: 'Estados Unidos de costa a costa',
            image: cardUsaCostaACosta,
            mode: 'San Francisco · Los Ángeles · Las Vegas · Washington D.C. · Nueva York · Miami',
            category: 'Gran circuito',
            shortDescription: 'Un recorrido por las ciudades más icónicas de Estados Unidos.',
            packageSlug: 'estados-unidos-costa-a-costa',
          },
        ],
      },
    ],
    right: [
      {
        entries: [
          {
            name: 'Disney a Medida',
            image: cardDisneyMedida,
            category: 'Magia y diversión',
            shortDescription: 'Los parques de Orlando, armados a tu manera.',
            packageSlug: 'disney-a-medida',
          },
          {
            name: 'Nueva York y Miami',
            image: cardNuevaYorkMiami,
            category: 'Ciudad y playa',
            shortDescription: 'Rascacielos, compras y playas en un mismo viaje.',
            packageSlug: 'nueva-york-y-miami',
          },
        ],
      },
    ],
  },
  // Perú: viaje aéreo a la izquierda, circuito Perú + Bolivia en bus a la derecha.
  PER: {
    left: [
      {
        entries: [
          {
            name: 'Perú',
            image: cardPeruAereo,
            mode: 'Aéreo',
            category: 'Cultura e historia',
            shortDescription: 'Machu Picchu, Cusco y los Andes peruanos.',
            packageSlug: 'peru-aereo',
          },
        ],
      },
    ],
    right: [
      {
        entries: [
          {
            name: 'Perú y Bolivia',
            image: cardPeruBoliviaBus,
            mode: 'Bus',
            category: 'Aventura y altura',
            shortDescription: 'La Paz, el Lago Titicaca y Cusco, en un circuito en bus por Bolivia y Perú.',
            packageSlug: 'peru-y-bolivia-bus',
          },
        ],
      },
    ],
  },
  // Chile: solo una tarjeta a la izquierda (un único viaje por ahora).
  CHL: {
    left: [
      {
        entries: [
          {
            name: 'Chile',
            image: cardChileFiordosGlaciares,
            mode: 'Crucero por fiordos y glaciares',
            category: 'Naturaleza extrema',
            shortDescription: 'Fiordos y glaciares patagónicos navegando por Chile.',
            packageSlug: 'crucero-fiordos-glaciares-chilenos',
          },
        ],
      },
    ],
  },
  // Tanzania: solo una tarjeta a la izquierda (un único viaje por ahora),
  // igual que Chile. Datos sacados de "África Todo Incluido"
  // (chetour.empretienda.com.ar/salidas/internacionales/africa-todo-incluido):
  // safari por Tarangire, Serengeti y Ngorongoro + cierre de playa en Zanzíbar.
  TZA: {
    left: [
      {
        entries: [
          {
            name: 'Tanzania',
            image: cardAfricaTodoIncluido,
            mode: 'Safari y playas de Zanzíbar',
            category: 'Safari y playas',
            shortDescription: 'Elefantes, leones y sabana en el Serengeti, con un final de playa en Zanzíbar.',
            packageSlug: 'africa-todo-incluido',
          },
        ],
      },
    ],
  },
  // "Europa Clásica, con Costa Amalfitana y La Toscana" pasa por tres países
  // (España, Italia, Francia): el mismo paquete aparece en los tres, cada uno
  // con la foto y la bajada de SU tramo del circuito. Datos sacados de
  // chetour.empretienda.com.ar/salidas/internacionales/europa-clasica-con-costa-amalfitana-y-la-toscana
  // "Europa al Máximo, de Londres a Madrid" pasa por SEIS países (Reino
  // Unido, Francia, Alemania, Suiza, Italia, España) — un circuito distinto
  // al de arriba, así que en España/Italia/Francia se suma como un segundo
  // destino en la misma lista, y Reino Unido/Alemania/Suiza son países
  // nuevos. Datos sacados de
  // chetour.empretienda.com.ar/salidas/internacionales/europa-al-maximo-de-londres-a-madrid
  ESP: {
    left: [
      {
        entries: [
          {
            name: 'Europa Clásica, Costa Amalfitana y Toscana',
            image: cardEuropaClasicaEspana,
            mode: 'Aéreo',
            category: 'Ciudades imperiales',
            shortDescription: 'Madrid, Toledo y Barcelona, la puerta de entrada a lo mejor de Europa.',
            credit: 'Foto: Carlos Delgado / Wikimedia Commons (CC BY-SA)',
            packageSlug: 'europa-clasica-costa-amalfitana-toscana',
          },
          {
            name: 'Europa al Máximo, de Londres a Madrid',
            image: cardEuropaMaximoEspana,
            mode: 'Aéreo · Bus',
            category: 'Barcelona y Madrid',
            shortDescription: 'Barcelona y Madrid, el cierre de un recorrido de punta a punta por Europa.',
            packageSlug: 'europa-al-maximo-londres-madrid',
          },
        ],
      },
    ],
  },
  ITA: {
    left: [
      {
        entries: [
          {
            name: 'Europa Clásica, Costa Amalfitana y Toscana',
            image: cardEuropaClasicaItalia,
            mode: 'Aéreo',
            category: 'Amalfi y Toscana',
            shortDescription: 'Nápoles, la Costa Amalfitana, Capri, Roma, la Toscana y Venecia en un mismo circuito.',
            packageSlug: 'europa-clasica-costa-amalfitana-toscana',
          },
          {
            name: 'Europa al Máximo, de Londres a Madrid',
            image: cardEuropaMaximoItalia,
            mode: 'Aéreo · Bus',
            category: 'Roma, Florencia y Venecia',
            shortDescription: 'Venecia, Roma y Florencia, el corazón italiano de un gran circuito europeo.',
            packageSlug: 'europa-al-maximo-londres-madrid',
          },
        ],
      },
    ],
  },
  FRA: {
    left: [
      {
        entries: [
          {
            name: 'Europa Clásica, Costa Amalfitana y Toscana',
            image: cardEuropaClasicaFrancia,
            mode: 'Aéreo',
            category: 'París y el Sena',
            shortDescription: 'París y un crucero por el Sena, el cierre de un recorrido por lo mejor de Europa.',
            packageSlug: 'europa-clasica-costa-amalfitana-toscana',
          },
          {
            name: 'Europa al Máximo, de Londres a Madrid',
            image: cardEuropaMaximoFrancia,
            mode: 'Aéreo · Bus',
            category: 'Costa Azul y Riviera',
            shortDescription: 'París y la Costa Azul, dos caras bien distintas de Francia en un mismo viaje.',
            credit: 'Foto: Rafael Puerto / Wikimedia Commons (CC BY-SA)',
            packageSlug: 'europa-al-maximo-londres-madrid',
          },
        ],
      },
    ],
  },
  GBR: {
    left: [
      {
        entries: [
          {
            name: 'Europa al Máximo, de Londres a Madrid',
            image: cardEuropaMaximoReinoUnido,
            mode: 'Aéreo · Bus',
            category: 'Londres icónico',
            shortDescription: 'Londres, punto de partida de un gran circuito de 21 días por Europa.',
            packageSlug: 'europa-al-maximo-londres-madrid',
          },
        ],
      },
    ],
  },
  DEU: {
    left: [
      {
        entries: [
          {
            name: 'Europa al Máximo, de Londres a Madrid',
            image: cardEuropaMaximoAlemania,
            mode: 'Aéreo · Bus',
            category: 'Frankfurt y Múnich',
            shortDescription: 'Frankfurt y Múnich, la escala centroeuropea de un gran circuito por el continente.',
            credit: 'Foto: Saptarshi Pal / Wikimedia Commons (CC BY-SA)',
            packageSlug: 'europa-al-maximo-londres-madrid',
          },
        ],
      },
    ],
  },
  CHE: {
    left: [
      {
        entries: [
          {
            name: 'Europa al Máximo, de Londres a Madrid',
            image: cardEuropaMaximoSuiza,
            mode: 'Aéreo · Bus',
            category: 'Lagos y Alpes suizos',
            shortDescription: 'Zúrich, entre Múnich y Venecia, en un recorrido a fondo por Europa.',
            credit: 'Foto: Chensiyuan / Wikimedia Commons (CC BY-SA)',
            packageSlug: 'europa-al-maximo-londres-madrid',
          },
        ],
      },
    ],
  },
  // "Egipto y Dubái con crucero en el Río Nilo" pasa por dos países: cada uno
  // suma su primer destino (ninguno tenía tarjetas todavía). Datos sacados de
  // chetour.empretienda.com.ar/salidas/internacionales/egipto-y-dubai-con-crucero-en-el-rio-nilo
  EGY: {
    left: [
      {
        entries: [
          {
            name: 'Egipto y Dubái con crucero en el Nilo',
            image: cardEgiptoDubaiEgipto,
            mode: 'Aéreo',
            category: 'Pirámides y crucero por el Nilo',
            shortDescription: 'El Cairo, Abú Simbel y un crucero por el Nilo, entre pirámides y templos milenarios.',
            packageSlug: 'egipto-dubai-crucero-nilo',
          },
        ],
      },
    ],
  },
  ARE: {
    left: [
      {
        entries: [
          {
            name: 'Egipto y Dubái con crucero en el Nilo',
            image: cardEgiptoDubaiDubai,
            mode: 'Aéreo',
            category: 'Rascacielos y desierto',
            shortDescription: 'Dubái y su safari en el desierto, el cierre moderno de un viaje entre faraones.',
            packageSlug: 'egipto-dubai-crucero-nilo',
          },
        ],
      },
    ],
  },
}

// ---------------------------------------------------------------------------
// Experiencias (fotos que comparten los viajeros)
// ---------------------------------------------------------------------------

export type Experience = {
  image: string
  /** Versiones livianas para celular: srcset ya armado (480w, 800w y la original). */
  srcSet?: string
  travelerName: string
  destination: string
  quote?: string
}

/**
 * Fotos reales que los viajeros le compartieron a CheTour. Vacío por ahora.
 *
 * Para agregar una:
 * 1. Poné el archivo en src/assets/experiences/ (ej: maria-camboriu.jpg)
 * 2. Importalo arriba y agregá un objeto al array:
 *    { image: mariaCamboriu, travelerName: 'María', destination: 'Camboriú', quote: 'Un viaje increíble!' }
 */
export const experiences: Experience[] = [
  { image: disneyGrupo, srcSet: `${disneyGrupo480} 480w, ${disneyGrupo800} 800w, ${disneyGrupo} 1179w`, travelerName: 'Grupo de amigos', destination: 'Disney' },
  { image: camboriuGrupo2, srcSet: `${camboriuGrupo2480} 480w, ${camboriuGrupo2800} 800w, ${camboriuGrupo2} 960w`, travelerName: 'Grupo de amigos', destination: 'Camboriú' },
  { image: camboriuGrupo3, srcSet: `${camboriuGrupo3480} 480w, ${camboriuGrupo3800} 800w, ${camboriuGrupo3} 960w`, travelerName: 'Grupo de amigos', destination: 'Camboriú' },
  { image: dubaiGrupo, srcSet: `${dubaiGrupo480} 480w, ${dubaiGrupo800} 800w, ${dubaiGrupo} 1179w`, travelerName: 'Grupo de amigos', destination: 'Dubái' },
]

/** Preguntas frecuentes de la página de contacto (también alimentan el JSON-LD FAQPage de src/seo.ts). */
export const FAQS = [
  {
    q: '¿Atienden de forma presencial?',
    a: 'No. La atención es 100% virtual: por WhatsApp, email e Instagram. Coordinamos todo el viaje a distancia, con la misma cercanía que en una oficina.',
  },
  {
    q: '¿Con qué agencias trabajan?',
    a: 'Operamos junto a Vedelago Viajes y otras agencias consolidadas del sector. Actuamos como tu intermediario de confianza para que viajes seguro y bien organizado.',
  },
  {
    q: '¿Qué medios de pago y financiación aceptan?',
    a: 'Depende de cada salida. Trabajamos con distintas opciones de financiación en pesos y en dólares; te las detallamos en la propuesta junto con el precio final.',
  },
  {
    q: '¿Puedo pedir un viaje que no está en la web?',
    a: 'Sí. Además de nuestras salidas grupales armamos viajes a medida —Camboriú, Disney, Caribe, Europa y más—. Escribinos con tu idea y lo diseñamos.',
  },
  {
    q: '¿Cómo reservo una salida grupal?',
    a: 'Escribinos por WhatsApp indicando la salida y la fecha elegida. Te confirmamos disponibilidad, el valor de la seña y los pasos para dejarla registrada.',
  },
]
