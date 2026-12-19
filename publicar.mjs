// Publica el seminario: copia las notas desde tu bóveda de Obsidian a content/
// y sube los cambios a GitHub, que actualiza la página en uno o dos minutos.
//
// Uso:  npm run publicar
//
// Nada se publica hasta que corras este comando.
// Las notas con  draft: true  en sus propiedades no se publican.

import fs from "node:fs"
import path from "node:path"
import { execSync } from "node:child_process"

const config = JSON.parse(fs.readFileSync(new URL("./publicar.config.json", import.meta.url)))
const origen = config.carpetaDeLaBoveda
const destino = path.resolve("content")

if (!origen || !fs.existsSync(origen)) {
  console.error(`No encuentro la carpeta del seminario: "${origen}".`)
  console.error("Revisá la ruta en publicar.config.json.")
  process.exit(1)
}

// No se copian: la configuración de Obsidian, las plantillas ni archivos ocultos.
const excluir = new Set([".obsidian", ".trash", "Plantillas"])

fs.rmSync(destino, { recursive: true, force: true })
fs.cpSync(origen, destino, {
  recursive: true,
  filter: (src) => {
    const nombre = path.basename(src)
    if (src === origen) return true
    return !excluir.has(nombre) && !nombre.startsWith(".")
  },
})

// El MOC es la página de inicio. Se renombra a index.md y se le agrega un alias,
// así los enlaces [[00 MOC Seminario]] de las notas siguen funcionando.
const moc = path.join(destino, config.notaDeInicio)
if (!fs.existsSync(moc)) {
  console.error(`No encuentro la nota de inicio "${config.notaDeInicio}" en la carpeta del seminario.`)
  process.exit(1)
}
const nombreMoc = path.basename(config.notaDeInicio, ".md")
const extra = `title: "${config.tituloDeInicio}"\naliases: ["${nombreMoc}"]\n`
let texto = fs.readFileSync(moc, "utf8").replace(/^\uFEFF/, "")
texto = /^---\r?\n/.test(texto)
  ? texto.replace(/^---\r?\n/, `---\n${extra}`)
  : `---\n${extra}---\n${texto}`
fs.writeFileSync(path.join(destino, "index.md"), texto)
fs.rmSync(moc)

console.log("Notas copiadas. Subiendo a GitHub...")
execSync('npx quartz sync --no-pull -m "Actualizar el seminario"', { stdio: "inherit" })
console.log("Listo. La página se actualiza en uno o dos minutos.")
