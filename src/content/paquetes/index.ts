// Precios y fechas de los paquetes: se editan en el .json de cada uno y de acá
// salen todos los textos (tarjetas, ficha, calculadora y SEO).
import barilocheAereo from './bariloche-aereo.json'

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

const DATOS: Record<string, Record<string, string | number>> = { bariloche }

/** Reemplaza las marcas {{paquete.campo}} de las fichas HTML. */
export function rellenar(html: string) {
  return html.replace(/\{\{(\w+)\.(\w+)\}\}/g, (marca, paquete, campo) => {
    const valor = DATOS[paquete]?.[campo]
    if (valor === undefined) throw new Error(`Marca desconocida en una ficha: ${marca}`)
    return String(valor)
  })
}
