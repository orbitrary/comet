'use strict'
const studio = require('../identities/studio.cjs')
const outer = require('../identities/outer.cjs')
const artwork = new Map()
const series = ['project/bearing', 'project/spectra', 'project/seeds', 'project/voyage', 'project/apogee', 'outer']

// Keep the names and order of the identity catalogue.
// Asterism retains the project mark and orbit from its original plate.
for (const name of series) {
  for (const [id, drawing] of Object.entries(require('./' + name + '.cjs'))) {
    if (artwork.has(id)) throw Error('Duplicate celestial illustration: ' + id)
    artwork.set(id, drawing)
  }
}
const items = [...studio, ...outer].map(({id, title, track, glyph}) => {
  if (id === 'asterism') return [id, title, title, track, glyph]
  const drawing = artwork.get(id)
  if (!drawing) throw Error('Missing celestial illustration: ' + id)
  artwork.delete(id)
  return [id, title, title, ...drawing]
})
if (artwork.size) throw Error('Unknown celestial illustration: ' + [...artwork.keys()].join(', '))
module.exports = ['Celestial names', 'Himmelsnamen', items]
