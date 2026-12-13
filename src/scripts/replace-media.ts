/**
 * Swap re-exported images into existing media entries, keeping each entry's ID so galleries and
 * screens that point at it stay intact. Matches on filename (e.g. login-and-signup.webp).
 *
 *   npm run replace-media             dry run: lists matches, writes nothing
 *   APPLY=1 npm run replace-media     replaces the files and regenerates the sizes
 *   SKIP=a.webp,b.jpg npm run replace-media    leaves those filenames alone (combine with APPLY=1)
 *
 * Writes to the one shared database (the live data) and to public/media: run `npm run backup`
 * first, then commit public/media afterwards. Only same-filename matches are touched.
 */
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import config from '@payload-config'

const dir = path.resolve('portfolio/sooner-design-system/_exports')
const apply = process.env.APPLY === '1'
const skip = new Set(
  (process.env.SKIP ?? '').split(',').filter(Boolean),
)
const payload = await getPayload({ config })

for (const name of fs.readdirSync(dir).filter((f) => /\.(webp|png|jpg)$/.test(f)).sort()) {
  if (skip.has(name)) {
    console.log(`SKIP    ${name}: listed in --skip`)
    continue
  }
  const { docs } = await payload.find({
    collection: 'media',
    where: { filename: { equals: name } },
    depth: 0,
    limit: 2,
  })
  if (docs.length !== 1) {
    console.log(`SKIP    ${name}: ${docs.length ? 'more than one match' : 'no media entry with this filename'}`)
    continue
  }
  const doc = docs[0]!
  console.log(`${apply ? 'REPLACE' : 'would replace'} ${name} (id ${doc.id}, was ${doc.width}x${doc.height})`)
  if (!apply) continue
  // A fresh context per call: the storage plugin marks a shared one as "skip upload"
  await payload.update({
    collection: 'media',
    id: doc.id,
    data: {},
    filePath: path.join(dir, name),
    context: { disableRevalidate: true },
  })
}
process.exit(0)
