'use strict'

const {stage} = require('./brush.cjs')
const studio = require('../identities/studio.cjs')

// A complete plate supplies its own motion. Full-size drawings use the breath layer.
module.exports = function register(library) {
  for (const {id, title, en, de, ink, action, draw} of studio) {
    const tracks = draw ? [{layer: 'breath', action}] : []
    const original = draw ? dark => stage(ink, {dark, draw}) : null
    library.add('project', id, 'Celestial names', 'Himmelsnamen', title, title, en, de, tracks, original)
  }
}
