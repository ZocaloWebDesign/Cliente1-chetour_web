// Precios y fechas de los paquetes: Bariloche Aéreo en su .json y el resto en
// catalogo.json. De acá salen tarjetas, fichas, calculadora y SEO.
import barilocheAereo from './bariloche-aereo.json'
import catalogo from './catalogo.json'
import nuevos from './nuevos.json'

type Salida = { dia: number; mes: number; precio: number }

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const CANTIDADES = ['Cero', 'Una', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez']

const pesos = (n: number) => '$' + n.toLocaleString('es-AR')

type Paquete = {
  duracion: string
  salidas: Salida[]
  // PENDIENTE de confirmar con CheTour: anuncian 6 salidas pero cargaron 7
  // fechas. Si las 7 son correctas, borrar este campo y se cuenta solo.
  salidasAnunciadas?: number
}

function resumir({ duracion, salidas, salidasAnunciadas }: Paquete) {
  if (salidas.length === 0) throw new Error('El paquete no tiene salidas cargadas')

  // Salidas seguidas con el mismo precio se anuncian juntas ("13 y 18 de junio").
  const grupos: Salida[][] = []
  for (const s of salidas) {
    const ultimo = grupos.at(-1)
    if (ultimo && ultimo[0].precio === s.precio) ultimo.push(s)
    else grupos.push([s])
  }
  const fechas = (g: Salida[]) =>
    g.every((s) => s.mes === g[0].mes)
      ? `${g.map((s) => s.dia).join(' y ')} de ${MESES[g[0].mes - 1]}`
      : g.map((s) => `${s.dia} de ${MESES[s.mes - 1]}`).join(' y ')

  // Una línea por mes en el detalle de tarifas.
  const lineas: { mes: number; textos: string[] }[] = []
  for (const g of grupos) {
    const texto = `${fechas(g)}: <b>${pesos(g[0].precio)}</b>`
    const ultima = lineas.at(-1)
    if (ultima && ultima.mes === g[0].mes) ultima.textos.push(texto)
    else lineas.push({ mes: g[0].mes, textos: [texto] })
  }

  const meses = [...new Set(salidas.map((s) => MESES[s.mes - 1]))]
  const primerMes = meses[0]
  const ultimoMes = meses.at(-1)!
  const rangoCorto = `${primerMes.slice(0, 3)} a ${ultimoMes.slice(0, 3)}`
  // El precio "desde" se calcula: nunca puede quedar distinto de la lista.
  const desde = Math.min(...salidas.map((s) => s.precio))

  const cantidad = salidasAnunciadas ?? salidas.length

  return {
    duracion,
    desde,
    desdeTexto: pesos(desde),
    cantidad,
    cantidadTexto: CANTIDADES[cantidad] ?? String(cantidad),
    primerMes,
    ultimoMes,
    meses: meses.map((m) => m.slice(0, 3)).join(' · '),
    fechasCorto: `${cantidad} fechas: ${rangoCorto}`,
    salidasCorto: `${cantidad} salidas: ${rangoCorto}`,
    listaCorta: grupos.map((g) => `${fechas(g)} ${pesos(g[0].precio)}`).join(' · '),
    listaDetalle: lineas
      .map((l, i) => `• ${l.textos.join(' · ')}${i === 0 ? ' por persona (base doble)' : ''}.`)
      .join('<br>\n            '),
  }
}

export const bariloche = resumir(barilocheAereo)

type Fila = { texto: string; monto: number; editable?: string; prefijo?: string }
type Entrada = {
  moneda: string
  desde: boolean
  precio: number | null
  tarifas: Fila[]
  cargos: Fila[]
  fechas: string[]
  dias: number | null
  noches: number | null
  duracion: string | null
  salidas: string
  oculto?: boolean
}

const CATALOGO = catalogo as Record<string, Entrada>
const numero = (n: number) => n.toLocaleString('es-AR')

function entrada(slug: string) {
  const p = CATALOGO[slug]
  if (!p) throw new Error(`Paquete desconocido: ${slug}`)
  return p
}

/**
 * Resumen de salidas de la tarjeta. Con fechas cargadas se calcula ("4 fechas:
 * marzo y abril"); sin ellas, es el texto que se editó.
 */
export function salidasDe(slug: string): string {
  const p = entrada(slug)
  if (p.salidas || !p.fechas.length) return p.salidas
  const fechas = p.fechas.flatMap((f) => {
    const [dias, mes] = f.split(' de ')
    return dias.match(/\d+/g)!.map((dia) => ({ dia, mes }))
  })
  const orden = (mes: string) => MESES.indexOf(mes)
  const meses = [...new Set(fechas.map((f) => f.mes))].sort((a, b) => orden(a) - orden(b))
  if (fechas.length === 1) return `Salida: ${p.fechas[0]}`
  if (fechas.length === 2) return `Salidas: ${fechas.map((f) => `${f.dia} ${f.mes.slice(0, 3)}`).join(' y ')}`
  if (meses.length === 1) return `${fechas.length} fechas en ${meses[0]}`
  const rango = meses.length === 2 ? meses.join(' y ') : `${meses[0]} a ${meses.at(-1)}`
  return `${fechas.length} fechas: ${rango}`
}

/** Con tabla de tarifas, el precio publicado es la menor: nunca se contradicen. */
export function precioDe(slug: string): number {
  const p = entrada(slug)
  const precio = p.tarifas.length ? Math.min(...p.tarifas.map((t) => t.monto)) : p.precio
  if (precio === null) throw new Error(`El paquete ${slug} no tiene precio`)
  return precio
}

export function precioTexto(slug: string) {
  const p = entrada(slug)
  const precio = precioDe(slug)
  if (!precio) return 'Consultar'
  return `${p.desde ? 'Desde ' : ''}${p.moneda === '$' ? '$' : 'USD '}${numero(precio)}`
}

export function estaOculto(slug: string): boolean {
  if (slug === 'bariloche-aereo') return (barilocheAereo as { oculto?: boolean }).oculto === true
  return CATALOGO[slug]?.oculto === true
}

function valor(slug: string, campo: string): string | undefined {
  if (slug === 'bariloche') return (bariloche as Record<string, string | number>)[campo]?.toString()
  const p = CATALOGO[slug]
  if (!p) return undefined
  if (campo === 'precio') return numero(precioDe(slug))
  if (campo === 'precioCorto') return precioTexto(slug)
  if (campo === 'dias') return p.dias?.toString()
  if (campo === 'noches') return p.noches?.toString()
  if (campo === 'duracion') return p.duracion ?? undefined
  if (campo === 'salidasRec') return salidasDe(slug).replace('fechas:', 'fechas,').replace('Salidas:', entrada(slug).fechas.length ? 'Salidas' : 'Salidas de')
  if (campo === 'x2') return numero(precioDe(slug) * 2)
  if (campo === 'maximo') return p.tarifas.length ? numero(Math.max(...p.tarifas.map((t) => t.monto))) : undefined
  const [, tipo, n] = campo.match(/^([tcfFr])(\d+)$/) ?? []
  const i = Number(n) - 1
  if (tipo === 't') return p.tarifas[i] && numero(p.tarifas[i].monto)
  if (tipo === 'c') return p.cargos[i] && numero(p.cargos[i].monto)
  // r1 = texto editable de la primera fila de la tabla
  if (tipo === 'r') return p.tarifas[i]?.editable
  // f1 = "6 de julio"; F1 = "6 de Julio"
  if (tipo === 'f') return p.fechas[i]
  if (tipo === 'F') return p.fechas[i]?.replace(/de (\p{L})/u, (_, l: string) => `de ${l.toUpperCase()}`)
  return undefined
}

/** Saca las recomendaciones de paquetes ocultos y reemplaza las marcas {{paquete.campo}}. */
export function rellenar(html: string) {
  return html
    .replace(/<article class="rec-card[\s\S]*?<\/article>/g, (tarjeta) => {
      const slug = tarjeta.match(/href="\/paquetes\/([a-z0-9-]+)/)?.[1]
      return slug && estaOculto(slug) ? '' : tarjeta
    })
    .replace(/\{\{([\w-]+)\.(\w+)\}\}/g, (marca, slug, campo) => {
      const v = valor(slug, campo)
      if (v === undefined) throw new Error(`Marca desconocida en una ficha: ${marca}`)
      return v
    })
}

/** Paquetes creados desde el editor. No tienen ficha propia: usan la genérica. */
export type PaqueteNuevo = {
  slug: string
  nombre: string
  destino: string
  categoria: 'Sur de Brasil' | 'Internacionales' | 'Nacionales'
  modalidad: string
  duracion: string
  salida: string
  moneda: string
  precio: number
  foto: string
  incluye: string[]
  descripcion: string
}

export const paquetesNuevos = (nuevos as PaqueteNuevo[]).map((p) => ({
  slug: p.slug,
  name: p.nombre,
  destination: p.destino,
  category: p.categoria,
  duration: p.duracion,
  departure: p.salida,
  mode: p.modalidad,
  includes: p.incluye,
  price: p.precio ? `${p.moneda === '$' ? '$' : 'USD '}${numero(p.precio)}` : 'Consultar',
  image: p.foto,
  link: `/paquetes/${p.slug}`,
  spotlight: p.descripcion || undefined,
}))
