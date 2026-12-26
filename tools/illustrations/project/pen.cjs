'use strict'
const pen = require('../primitives.cjs')

// Signs use a local 120 × 120 square. Each orbit is drawn on the 320 × 200
// canvas, before the standard track is mirrored. Split it at the silhouette
// to leave the cutouts clear on both light and dark paper.
function sign(track, path, drawing, angle = 0, scale = 1, x = 160, y = 100) {
  if (!Number.isInteger(track) || track < 0 || track >= 24 || !drawing || !path.startsWith('M')) {
    throw Error('Incomplete celestial illustration')
  }
  return [track, drawing, angle, scale, {x, y, path}]
}
module.exports = {...pen, sign}
