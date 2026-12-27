'use strict'

const fs = require('node:fs')
const {G, R, transform} = require('../brush.cjs')
const {inkSet, paint} = require('../plates/ink.cjs')

// Numbered filenames control the order in the catalogue. The number is not part of the public ID.
function register(library) {
  const files = fs.readdirSync(__dirname).filter(name => /^\d{2}-[\w-]+\.cjs$/.test(name)).sort()
  for (const file of files) {
    const scene = require('./' + file)
    const slug = file.slice(3, -4)
    const tracks = Object.entries(scene.motion).map(([layer, action]) =>
      typeof action === 'string' ? {layer, action} : {layer, ...action})
    library.add('anomalies', slug, 'Anomalies', 'Anomalien',
      scene.title, scene.title_de, scene.alt, scene.alt_de, tracks, dark => {
        const c = inkSet(scene.ink, dark)
        const marks = lines => lines.split(/[|\n]/).map(mark => mark.trim()).filter(Boolean).map(mark => {
          const prefix = mark[0]
          if (prefix !== '?' && prefix !== '!') return paint(mark,c)
          return (prefix === '!') === dark ? paint(mark.slice(1),c) : ''
        }).join('')
        const picture = scene.draw(c,marks)
        return G('himmel', R(c.p,0,0,1200,440)) + transform('scale(2)', picture)
      })
  }
}
module.exports = register
