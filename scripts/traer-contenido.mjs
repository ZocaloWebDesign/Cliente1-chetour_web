// Antes de compilar: si hay un release publicado desde el editor de Zócalo
// (ZVB_RELEASE_URL), reemplaza los precios y fechas del repo por esos.
// Sin la variable no hace nada. Si el contenido no es válido, el build FALLA a
// propósito: Vercel conserva el deploy anterior.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const url = process.env.ZVB_RELEASE_URL
if (!url) process.exit(0)

function exigir(condicion, mensaje) {
  if (!condicion) throw new Error(`Release inválido: ${mensaje}`)
}
const entero = (n, min, max) => Number.isInteger(n) && n >= min && n <= max

const respuesta = await fetch(url, { headers: { accept: 'application/json' } })
exigir(respuesta.ok, `no se pudo bajar (${respuesta.status})`)
const release = await respuesta.json()
const doc = release.contenido ?? release

const seccion = doc.paginas?.flatMap((p) => p.secciones).find((s) => s.id === 'bariloche-aereo')
exigir(seccion, 'falta el paquete bariloche-aereo')
const { duracion, salidas, salidasAnunciadas = 0 } = seccion.props

// Los textos van dentro de HTML: no se aceptan < ni >.
exigir(typeof duracion === 'string' && /^[^<>]{1,30}$/.test(duracion), 'duración')
exigir(Array.isArray(salidas) && salidas.length > 0, 'no hay salidas')
exigir(entero(salidasAnunciadas, 0, 30), 'cantidad anunciada')

const paquete = {
  duracion,
  ...(salidasAnunciadas ? { salidasAnunciadas } : {}),
  salidas: salidas.map((s, i) => {
    const salida = { dia: s.dia, mes: Number(s.mes), precio: s.precio }
    exigir(entero(salida.dia, 1, 31) && entero(salida.mes, 1, 12), `fecha de la salida ${i + 1}`)
    exigir(entero(salida.precio, 1000, 100_000_000), `precio de la salida ${i + 1}`)
    return salida
  }),
}

const destino = new URL('../src/content/paquetes/bariloche-aereo.json', import.meta.url)
writeFileSync(fileURLToPath(destino), JSON.stringify(paquete, null, 2) + '\n')
console.log(`[contenido] Bariloche Aéreo actualizado desde el release ${release.version ?? '?'}`)
