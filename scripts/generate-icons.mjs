import { writeFile } from "node:fs/promises"
import sharp from "sharp"

const icon = (size) =>
  sharp("public/davalbra.svg", { density: 576 })
    .resize(size)
    .png({ compressionLevel: 9 })
    .toBuffer()

await writeFile("public/apple-touch-icon.png", await icon(180))
await writeFile("public/davalbra-512.png", await icon(512))

// Un directorio ICO de 6 bytes seguido de una entrada de 16 bytes por PNG.
const sizes = [16, 32, 48, 96]
const images = await Promise.all(sizes.map(icon))
const header = Buffer.alloc(6 + sizes.length * 16)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(sizes.length, 4)
let offset = header.length
for (const [index, image] of images.entries()) {
  const start = 6 + index * 16
  header[start] = sizes[index]
  header[start + 1] = sizes[index]
  header.writeUInt16LE(1, start + 4)
  header.writeUInt16LE(32, start + 6)
  header.writeUInt32LE(image.length, start + 8)
  header.writeUInt32LE(offset, start + 12)
  offset += image.length
}
await writeFile("public/favicon.ico", Buffer.concat([header, ...images]))
