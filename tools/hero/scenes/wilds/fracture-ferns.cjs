'use strict'

const {E, G, L, P, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Ferns in the fracture',
  title_de: 'Farne im Felsspalt',
  alt: 'A curling red fern unfurls from a green seam in the rock.',
  alt_de: 'Ein roter Farnwedel entrollt sich aus einer grünen Felsspalte.',
  ink: 'lagoon',
  tracks: [{layer: 'spores', effect: 'transform:translate(1px,-4px)', seconds: 13}],
  draw({a, b, d, foam, h, kelp, m, r, v}) {
    const leaves =
      P(r, 'M0 0Q-26 -2 -39 -25Q-16 -23 0 0ZM0 -3Q23 -30 47 -18Q29 -3 0 -3Z') +
      P(v, 'M1 -4L35 -17Q21 -8 1 -4ZM-2 -2L-32 -19Q-20 -17 -2 -2Z')
    return E(m, 442, 103, 65, 65) +
      P(a, 'M0 189L264 179 351 145 401 157 452 146 600 94V220H0Z') +
      P(h, 'M62 220L358 164 400 155 426 176 459 141 551 165 600 121V220Z') +
      P(d, 'M241 220L370 165 400 155 435 182 419 220ZM430 220L459 141 498 164 600 147V220Z') +
      P(kelp, 'M389 220L418 186 410 162 429 185 465 157 446 201 463 220Z') +
      P(b, 'M445 186L478 159 452 184 478 177 448 193Z') +
      L(r, 4, 'M429 197C414 146 420 55 491 50C538 46 536 101 504 100Q478 98 488 80Q496 68 506 82') +
      E(r, 503, 84, 7, 7) +
      transform('translate(426 181) scale(1.2)', leaves) +
      transform('translate(423 164) rotate(3) scale(1.11)', leaves) +
      transform('translate(422 147) rotate(7) scale(1.01)', leaves) +
      transform('translate(423 131) rotate(12) scale(0.91)', leaves) +
      transform('translate(428 115) rotate(16) scale(0.82)', leaves) +
      transform('translate(434 98) rotate(23) scale(0.73)', leaves) +
      transform('translate(443 84) rotate(36) scale(0.63)', leaves) +
      G('spores',
        E(foam, 489, 115, 2.4, 2.4) +
        E(foam, 505, 121, 1.8, 1.8) +
        E(foam, 520, 115, 1.4, 1.4) +
        E(foam, 537, 104, 1.1, 1.1)
      )
  }
}
