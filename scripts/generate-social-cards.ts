import sharp from "sharp"
import { profile, projects } from "../utils/portfolio"

const logo = await sharp("public/davalbra.svg", { density: 360 })
  .resize(52)
  .png()
  .toBuffer()
const escapeXml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")

const computer = await sharp("public/estudio.svg", { density: 250 })
  .resize(535)
  .png()
  .toBuffer()
const homeCard = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#f9f8f3" />
<g font-family="Lato,DejaVu Sans" fill="#1e1f1b">
<text x="125" y="86" font-size="40" font-weight="900" letter-spacing="-2">${escapeXml(profile.alias)}</text>
<text x="1130" y="80" font-size="25" font-weight="600" text-anchor="end">${escapeXml(profile.city)}, ${escapeXml(profile.country)}</text>
<path d="M65 123 H1135" fill="none" stroke="#cecfc8" stroke-width="2" />
<path d="M65 212 H110" fill="none" stroke="#fa5424" stroke-width="4" />
<text x="128" y="220" font-size="22" font-weight="800" letter-spacing="2.1">${escapeXml(profile.role.toUpperCase())}</text>
<text x="57" y="326" font-size="99" font-weight="900" letter-spacing="-5">${escapeXml(profile.name)}<tspan fill="#fa5424">.</tspan></text>
<g font-size="34" fill="#40433b" font-weight="500" letter-spacing="-.8">
<text x="65" y="399">Sistemas web, apps Android y</text>
<text x="65" y="442">automatizaciones para tu negocio.</text>
</g>
<rect x="64" y="497" width="280" height="68" rx="34" fill="#1e1f1b"/>
<text x="93" y="540" font-weight="700" fill="#f9f8f3" font-size="27">davalbra.cloud</text>
<path d="M286 539l18-18 M286 521h18v18" fill="none" stroke="#ff7444" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
</g></svg>`
await sharp(Buffer.from(homeCard))
  .composite([
    { input: logo, top: 47, left: 64 },
    { input: computer, top: 154, left: 618 },
  ])
  .png({ compressionLevel: 9 })
  .toFile("public/david-bravo.png")

for (const { name, slug, accent, category, gallery } of projects) {
  const lines = name.split(" ")
  const title = lines
    .map(
      (line, i) =>
        `<text x="46" y="${lines.length > 1 ? 310 + 72 * i : 345}">${escapeXml(line)}${i === lines.length - 1 ? '<tspan fill="#fa5424">.</tspan>' : ""}</text>`,
    )
    .join("")
  const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#f9f8f3"/>
    <rect x="480" y="40" width="680" height="550" rx="28" fill="${accent}"/>
    <g fill="#1e1f1b" font-family="Lato, DejaVu Sans, sans-serif">
      <text x="113" y="87" font-size="42" font-weight="900" letter-spacing="-2">davalbra</text>
      <path d="M50 214h33" stroke="#fa5424" stroke-width="4"/>
      <text x="98" y="221" font-size="19" letter-spacing="1" font-weight="700">${escapeXml(category.toUpperCase())}</text>
      <g font-weight="900" font-size="70" letter-spacing="-3">${title}</g>
      <text x="50" y="535" font-size="30" font-weight="800">David Bravo</text>
      <text x="50" y="573" font-size="26" fill="#565953">Programador independiente</text>
    </g>
  </svg>`

  const portrait = gallery[0].height > gallery[0].width
  const previews = await Promise.all(
    gallery.slice(0, portrait ? 2 : 1).map(async (image, index) => {
      const { data, info } = await sharp("public" + image.src)
        .resize({ width: portrait ? 226 : 620, height: 490, fit: "inside" })
        .png()
        .toBuffer({ resolveWithObject: true })
      return {
        input: data,
        left: Math.round(
          820 - info.width / 2 + (portrait ? (index ? 130 : -130) : 0),
        ),
        top: Math.round((630 - info.height) / 2),
      }
    }),
  )
  await sharp(Buffer.from(card))
    .composite([{ input: logo, top: 46, left: 50 }, ...previews])
    .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
    .toFile(`public/proyectos/${slug}-social.jpg`)
}
