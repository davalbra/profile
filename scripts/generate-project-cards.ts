import sharp from "sharp"
import { projects } from "../utils/portfolio"

const logo = await sharp("public/davalbra.svg").resize(52).png().toBuffer()
const escapeXml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")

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
