'use strict'

const fs = require('node:fs')
const path = require('node:path')
const {stage} = require('./brush.cjs')
const identities = new Map(require('../identities/outer.cjs').map(item => [item.id, item]))

// Scene files use a 600 × 220 drawing grid inside the full-size sky.
module.exports = function addScenes(library) {
  const root = path.join(__dirname, 'scenes')
  for (const dir of fs.readdirSync(root, {withFileTypes: true}).filter(d => d.isDirectory()).map(d => d.name).sort()) {
    const category = library.families.get(dir)
    if (!category) throw Error('Unknown panorama category: ' + dir)
    const folder = path.join(root, dir)
    for (const file of fs.readdirSync(folder).filter(name => name.endsWith('.cjs')).sort()) {
      const slug = path.basename(file, '.cjs')
      const scene = require(path.join(folder, file))
      const {ink, tracks, draw} = scene
      const pair = dir === 'project' ? identities.get(slug) : null
      if (dir === 'project' && !pair) throw Error('Missing celestial name: ' + slug)
      const labels = pair ? [pair.title, pair.title, pair.en, pair.de]
        : [scene.title, scene.title_de, scene.alt, scene.alt_de]
      // A caption-only entry has its complete drawing and motion in the family plate.
      if (!draw) {
        library.add(dir, slug, ...category, ...labels, [], null)
        continue
      }
      library.add(dir, slug, ...category, ...labels, tracks, dark => stage(ink, {
        dark,
        draw: colors => '<g transform="scale(2)">\n' + draw(colors) + '\n</g>'
      }))
    }
  }
}
