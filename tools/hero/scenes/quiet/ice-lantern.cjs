'use strict'

const {E, G, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'An ice lantern',
  title_de: 'Eislaterne',
  alt: 'A red light shines through the narrow cleft of an ice lantern.',
  alt_de: 'Ein rotes Licht scheint durch den schmalen Spalt einer Laterne aus Eis.',
  ink: 'fjord',
  tracks: [{layer: 'fire', effect: 'opacity:.62', seconds: 11}],
  draw({a, b, d, foam, h, m, n, r, u, v, w}) {
    return E(n, 351, 82, 1.5, 1.5) +
      E(n, 517, 44, 1.6, 1.6) +
      star(b, 407, 49, 4) +
      P(a, 'M0 189L308 151 397 165 467 138 600 112V220H0Z') +
      P(m, 'M35 220L400 170 600 125V220Z') +
      P(w, 'M164 220L401 174 600 155V220Z') +
      P(h, 'M302 220L410 167 490 170 387 220Z') +
      P(u, 'M403 172L421 78 477 51 501 126 486 187Z') +
      P(h, 'M479 185L463 81 480 53 509 81 535 169Z') +
      P(d, 'M428 178L462 82 483 139 474 184Z') +
      G('fire',
        P(r, 'M430 172Q451 161 449 132L462 141 468 110 477 174Z') +
        P('#FFCE91', 'M452 171L465 139 468 171Z') +
        ripple(v, 457, 190, 0.44) +
        ripple(v, 446, 199, 0.55)
      ) +
      P(foam, 'M411 167L421 78 477 51 444 103ZM481 51L509 81 535 169 518 140 498 135Z') +
      P(b, 'M480 65L493 128 500 115Z')
  }
}
