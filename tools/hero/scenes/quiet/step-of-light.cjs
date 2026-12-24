'use strict'

const {E, G, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'One step of light',
  title_de: 'Eine Stufe aus Licht',
  alt: 'A path of warm light climbs a single step on a ridge.',
  alt_de: 'Eine Spur aus warmem Licht führt über eine einzelne Stufe auf einem Bergrücken.',
  ink: 'clay',
  tracks: [{layer: 'light', effect: 'opacity:.62', seconds: 11}],
  draw({a, b, d, h, m, n, r, u, v, w}) {
    return E(r, 490, 105, 63, 63) +
      star(b, 392, 78, 4) +
      E(n, 356, 104, 1.7, 1.7) +
      P(a, 'M0 194L282 182 391 143 477 162 600 110V220H0Z') +
      P(m, 'M0 217L289 186 417 131 528 139 600 104V220Z') +
      P(h, 'M170 220L419 144 501 135 600 156V220Z') +
      P(d, 'M231 220L378 176 431 169 431 151 507 145 522 168 600 157V220Z') +
      P(v, 'M392 170L451 135 482 133 454 164Z') +
      P(u, 'M392 170L454 164V177L392 182Z') +
      P(w, 'M287 220L392 182 454 177 411 220Z') +
      P(b, 'M353 211L378 199 407 201 369 207Z') +
      G('light',
        P('#FFCE91', 'M400 174L422 170 428 180 423 180Z') +
        star('#FFF7E6', 446, 146, 5)
      )
  }
}
