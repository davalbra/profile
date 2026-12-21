import assert from "node:assert/strict"
import sharp from "sharp"

const port = Number(process.env.PORT || 3000)
assert.ok(Number.isInteger(port) && port > 0 && port <= 65535)
const origin = "https://www.davalbra.cloud"
const local = "http://127.0.0.1:" + port

// Se verifica el HTML inicial sin ejecutar Vue ni seguir redirecciones de localhost.
async function read(path, statuses = [200]) {
  const response = await fetch(local + path, {
    redirect: "manual",
    headers: { accept: "text/html,application/xhtml+xml,*/*" },
    signal: AbortSignal.timeout(15000),
  })
  assert.ok(
    statuses.includes(response.status),
    path + " devolvió " + response.status,
  )
  return response
}

function only(html, pattern) {
  const matches = [...html.matchAll(pattern)]
  assert.equal(matches.length, 1, String(pattern))
  return matches[0][1]
}

const sitemap = await (await read("/sitemap.xml")).text()
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => match[1],
)
const paths = urls.map((url) => {
  const { pathname } = new URL(url)
  assert.equal(url, origin + pathname)
  assert.match(pathname, /^\/(?:(?:servicios|proyectos)\/[a-z0-9-]+)?$/)
  return pathname
})
assert.equal(new Set(paths).size, paths.length)
assert.ok(paths.includes("/"))
for (const section of ["/servicios/", "/proyectos/"]) {
  assert.ok(paths.filter((path) => path.startsWith(section)).length >= 3)
}

const robots = await (await read("/robots.txt")).text()
assert.match(robots, /^User-agent: \*\s+Allow: \/$/m)
assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"))
const titles = new Set()
const descriptions = new Set()
const pages = new Map()

for (const path of paths) {
  const response = await read(path)
  assert.doesNotMatch(response.headers.get("x-robots-tag") || "", /noindex/i)
  const html = await response.text()
  pages.set(path, html)
  const url = origin + path
  for (const icon of [
    "/favicon.ico",
    "/davalbra-512.png",
    "/davalbra.svg",
    "/apple-touch-icon.png",
  ]) {
    assert.ok(
      html
        .match(/<link\b[^>]*rel="(?:apple-touch-)?icon"[^>]*>/g)
        ?.some((link) => link.includes('href="' + icon + '"')),
      path + " sin " + icon,
    )
  }
  assert.match(html, /<html\s+[^>]*lang="es-EC"/)
  assert.doesNotMatch(html, /<meta[^>]+name="robots"[^>]+noindex/i)
  assert.equal(only(html, /<link rel="canonical" href="([^"]+)"/g), url)
  assert.equal(only(html, /<meta property="og:url" content="([^"]+)"/g), url)
  assert.equal(
    only(html, /<meta property="og:image" content="([^"]+)"/g),
    origin + "/david-bravo.png",
  )
  assert.ok(only(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/g).trim())
  const title = only(html, /<title>([^<]+)<\/title>/g)
  const description = only(html, /<meta name="description" content="([^"]+)"/g)
  assert.ok(title.includes("David Bravo") && description.trim().length > 0)
  titles.add(title)
  descriptions.add(description)
  const data = JSON.parse(
    only(html, /<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs),
  )
  assert.equal(data["@context"], "https://schema.org")
  const find = (type) => data["@graph"].find((item) => item["@type"] === type)
  const person = find("Person")
  assert.equal(person.name, "David Bravo")
  assert.equal(person.homeLocation.name, "Guayaquil")
  assert.ok(html.includes('href="mailto:' + person.email + "?"))
  const page = find(path === "/" ? "ProfilePage" : "WebPage")
  assert.equal(page.url, url)
  assert.equal(page.isPartOf["@id"], find("WebSite")["@id"])
  if (path === "/") {
    assert.equal(page.mainEntity["@id"], person["@id"])
    assert.match(html, /negocios\s+y emprendedores de Ecuador y Latinoamérica/i)
    assert.ok(
      person.sameAs.every((link) => html.includes('href="' + link + '"')),
    )
  } else {
    const service = path.startsWith("/servicios/")
    const entity = find(service ? "Service" : "CreativeWork")
    assert.equal(page.mainEntity["@id"], entity["@id"])
    assert.equal(entity[service ? "provider" : "author"]["@id"], person["@id"])
    assert.equal(find("BreadcrumbList").itemListElement.at(-1).item, url)
  }
}
assert.equal(titles.size, paths.length)
assert.equal(descriptions.size, paths.length)
for (const [path, html] of pages) {
  if (path !== "/")
    assert.ok(pages.get("/").includes('href="' + path + '"'), path)
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([/#][^"]*)"/g)) {
    const target = new URL(href, origin + path)
    assert.ok(pages.has(target.pathname), "Enlace fuera del sitemap " + href)
    if (target.hash)
      assert.ok(
        pages
          .get(target.pathname)
          .includes('id="' + target.hash.slice(1) + '"'),
        href,
      )
  }
}

const image = await read("/david-bravo.png")
const metadata = await sharp(Buffer.from(await image.arrayBuffer())).metadata()
assert.deepEqual(
  [metadata.format, metadata.width, metadata.height],
  ["png", 1200, 630],
)
for (const path of ["/estudio.svg", "/davalbra.svg"]) {
  assert.match((await read(path)).headers.get("content-type"), /^image\//)
}
const favicon = await read("/favicon.ico")
assert.match(favicon.headers.get("content-type"), /^image\//)
const ico = Buffer.from(await favicon.arrayBuffer())
assert.equal(ico.readUInt16LE(2), 1)
assert.equal(ico.readUInt16LE(4), 4)
for (const [index, size] of [16, 32, 48, 96].entries()) {
  const entry = 6 + 16 * index
  const start = ico.readUInt32LE(entry + 12)
  const end = start + ico.readUInt32LE(entry + 8)
  const frame = await sharp(ico.subarray(start, end)).metadata()
  assert.deepEqual([frame.width, frame.height], [size, size])
}
for (const [path, size] of [
  ["/apple-touch-icon.png", 180],
  ["/davalbra-512.png", 512],
]) {
  const icon = await sharp(
    Buffer.from(await (await read(path)).arrayBuffer()),
  ).metadata()
  assert.deepEqual([icon.format, icon.width, icon.height], ["png", size, size])
}
for (const path of ["/proyectos/no-existe", "/servicios/no-existe"])
  await read(path, [404])
for (const path of [
  "/dashboard",
  "/dashboard/billing/firebase",
  "/storage-test",
]) {
  const response = await read(path, [200, 301, 302, 303, 307, 308, 401, 403])
  if (response.ok)
    assert.match(response.headers.get("x-robots-tag") || "", /noindex/)
}
console.log(
  "Portafolio verificado en localhost con " +
    paths.length +
    " páginas públicas.",
)
