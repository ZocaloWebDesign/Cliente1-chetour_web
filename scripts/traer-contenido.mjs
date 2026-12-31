// Antes de compilar: si hay un release publicado desde el editor de Zócalo
// (ZVB_RELEASE_URL), reemplaza los precios y fechas del repo por esos.
// Sin la variable no hace nada. Si el contenido no es válido, el build FALLA a
// propósito: Vercel conserva el deploy anterior.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const url = process.env.ZVB_RELEASE_URL
if (!url) process.exit(0)

function exigir(condicion, mensaje) {
  if (!condicion) throw new Error(`Release inválido: ${mensaje}`)
}
const entero = (n, min, max) => Number.isInteger(n) && n >= min && n <= max
const monto = (n) => entero(n, 1, 100_000_000)
const texto = (t) => typeof t === 'string' && /^[^<>{}]{1,60}$/.test(t)
// Los textos van dentro de HTML: solo se aceptan fechas como "6 de julio" o "10 y 23 de marzo".
const FECHA = /^\d{1,2}(, \d{1,2})*( y \d{1,2})? de (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)$/

const respuesta = await fetch(url, { headers: { accept: 'application/json' } })
exigir(respuesta.ok, `no se pudo bajar (${respuesta.status})`)
const release = await respuesta.json()
const doc = release.contenido ?? release
const secciones = doc.paginas?.flatMap((p) => p.secciones) ?? []

const ruta = (nombre) => fileURLToPath(new URL(`../src/content/paquetes/${nombre}`, import.meta.url))
const guardar = (nombre, datos) => writeFileSync(ruta(nombre), JSON.stringify(datos, null, 2) + '\n')

// ---- Bariloche Aéreo: tiene tabla de salidas propia
const bariloche = secciones.find((s) => s.id === 'bariloche-aereo')
exigir(bariloche, 'falta el paquete bariloche-aereo')
const { duracion, salidas, salidasAnunciadas = 0 } = bariloche.props
exigir(typeof duracion === 'string' && /^[^<>{}]{1,30}$/.test(duracion), 'duración')
exigir(Array.isArray(salidas) && salidas.length > 0, 'no hay salidas')
exigir(entero(salidasAnunciadas, 0, 30), 'cantidad anunciada')

const paquete = {
  duracion,
  ...(salidasAnunciadas ? { salidasAnunciadas } : {}),
  ...(bariloche.oculta ? { oculto: true } : {}),
  salidas: salidas.map((s, i) => {
    const salida = { dia: s.dia, mes: Number(s.mes), precio: s.precio }
    exigir(entero(salida.dia, 1, 31) && entero(salida.mes, 1, 12), `fecha de la salida ${i + 1}`)
    exigir(entero(salida.precio, 1000, 100_000_000), `precio de la salida ${i + 1}`)
    return salida
  }),
}

// ---- El resto: se actualiza solo lo que el catálogo ya tiene (nada nuevo)
const catalogo = JSON.parse(readFileSync(ruta('catalogo.json'), 'utf8'))
let actualizados = 0
for (const { id, oculta, props } of secciones) {
  if (!Object.hasOwn(catalogo, id)) continue
  const p = catalogo[id]
  const tomar = (clave, valido) => {
    exigir(valido(props[clave]), `${id}: ${clave}`)
    return props[clave]
  }
  // precio 0 = "Consultar", solo en los paquetes que se publicaron así
  if (p.precio !== null && p.tarifas.length === 0) p.precio = tomar('precio', p.precio === 0 ? (n) => n === 0 || monto(n) : monto)
  p.tarifas.forEach((t, i) => (t.monto = tomar(`t${i + 1}`, monto)))
  p.tarifas.forEach((t, i) => t.editable !== undefined && (t.editable = tomar(`r${i + 1}`, texto)))
  p.cargos.forEach((c, i) => (c.monto = tomar(`c${i + 1}`, monto)))
  p.fechas = p.fechas.map((_, i) => tomar(`f${i + 1}`, (f) => typeof f === 'string' && FECHA.test(f)))
  if (p.dias !== null) p.dias = tomar('dias', (n) => entero(n, 1, 60))
  if (p.noches !== null) p.noches = tomar('noches', (n) => entero(n, 1, 60))
  if (p.duracion !== null) p.duracion = tomar('duracion', texto)
  if (p.fechas.length === 0) p.salidas = tomar('salidas', texto)
  p.oculto = oculta === true || undefined
  actualizados++
}

// ---- Paquetes creados en el editor
const linea = (t, max) => typeof t === 'string' && t.trim() !== '' && t.length <= max && !/[<>{}]/.test(t)
// las fotos solo se aceptan del mismo proyecto que publica el contenido
const MEDIOS = new URL('/storage/v1/object/public/medios/', url).href
const carpeta = fileURLToPath(new URL('../public/paquetes/img/nuevos/', import.meta.url))
rmSync(carpeta, { recursive: true, force: true })
const usados = new Set(['bariloche-aereo', ...Object.keys(catalogo)])
const nuevos = []
for (const { tipo, oculta, props: p } of secciones) {
  if (tipo !== 'nuevo' || oculta) continue
  const donde = `paquete nuevo "${p.nombre}"`
  for (const clave of ['nombre', 'destino', 'modalidad', 'duracion', 'salida']) exigir(linea(p[clave], 60), `${donde}: ${clave}`)
  exigir(['Nacionales', 'Internacionales', 'Sur de Brasil'].includes(p.categoria), `${donde}: categoría`)
  exigir(['$', 'USD'].includes(p.moneda) && entero(p.precio, 0, 100_000_000), `${donde}: precio`)
  exigir(Array.isArray(p.incluye) && p.incluye.length >= 1 && p.incluye.length <= 12 && p.incluye.every((t) => linea(t, 80)), `${donde}: qué incluye`)
  exigir(!p.descripcion || linea(p.descripcion, 400), `${donde}: destacado`)

  const base = p.nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'paquete'
  let slug = base
  for (let n = 2; usados.has(slug); n++) slug = `${base}-${n}`
  usados.add(slug)

  const origen = new URL(String(p.foto?.src ?? ''), url).href
  exigir(origen.startsWith(MEDIOS), `${donde}: la foto tiene que ser una subida desde el editor`)
  const imagen = await fetch(origen)
  const tipoImagen = imagen.headers.get('content-type')
  exigir(imagen.ok && ['image/webp', 'image/jpeg'].includes(tipoImagen), `${donde}: no se pudo bajar la foto (${imagen.status})`)
  const bytes = Buffer.from(await imagen.arrayBuffer())
  exigir(bytes.length <= 5_242_880, `${donde}: la foto es demasiado pesada`)
  const archivo = `${slug}.${tipoImagen === 'image/webp' ? 'webp' : 'jpg'}`
  mkdirSync(carpeta, { recursive: true })
  writeFileSync(carpeta + archivo, bytes)

  nuevos.push({
    slug, nombre: p.nombre, destino: p.destino, categoria: p.categoria, modalidad: p.modalidad,
    duracion: p.duracion, salida: p.salida, moneda: p.moneda, precio: p.precio,
    foto: `/paquetes/img/nuevos/${archivo}`, incluye: p.incluye, descripcion: p.descripcion || '',
  })
}

guardar('nuevos.json', nuevos)
guardar('bariloche-aereo.json', paquete)
guardar('catalogo.json', catalogo)
console.log(`[contenido] ${actualizados + 1} paquetes actualizados y ${nuevos.length} nuevos, desde el release ${release.version ?? '?'}`)
