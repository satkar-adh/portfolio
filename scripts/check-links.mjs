// Fails if the built page points at a local file or section that doesn't exist.
import { existsSync, readFileSync } from "node:fs"
const base = (process.env.BASE_PATH || "").replace(/\/$/, "")
const html = readFileSync("dist/index.html", "utf8")
const refs = [...html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)].map((m) => m[1])
const missing = refs.filter((ref) => {
  if (/^(https?:|mailto:|data:)/.test(ref)) return false
  let [path, id] = ref.split("#")
  if (path && !path.startsWith(`${base}/`)) return true
  path = path.slice(base.length)
  if (path && !existsSync(`dist${path === "/" ? "/index.html" : path}`)) return true
  const text = path.endsWith(".svg") ? readFileSync(`dist${path}`, "utf8") : html
  return Boolean(id) && !text.includes(`id="${id}"`)
})
if (missing.length) {
  console.error("Broken local links:", [...new Set(missing)])
  process.exit(1)
}
console.log(`${refs.length} links checked, all local ones resolve`)
