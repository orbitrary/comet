'use strict'

const {E, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Glacier steps',
  title_de: 'Gletscherstufen',
  alt: 'A line of tracks climbs successive steps of ice to a red marker.',
  alt_de: 'Eine Spur führt über mehrere Eisstufen hinauf zu einer roten Fahne.',
  ink: 'fjord',
  tracks: [{layer: 'glints', effect: 'opacity:.62', seconds: 13}],
  draw({a, b, d, h, m, n, r, u, w}) {
    return star(b, 369, 56, 5) +
      E(n, 469, 37, 1.5, 1.5) +
      E(n, 403, 89, 1.1, 1.1) +
      P(a, 'M0 187L268 164 322 124 367 145 433 102 463 121 566 65 600 100V220H0Z') +
      P(h, 'M0 220L319 166 385 135 456 151 547 87 600 105V220Z') +
      P(m, 'M167 220L415 154 470 151 495 105 574 83 600 98V220Z') +
      P(w, 'M204 220L317 178 395 175 462 147 526 132 499 105 564 88 600 103 553 120 549 152 454 167 428 198 365 204 336 220Z') +
      P(u, 'M354 220L420 183 437 153 461 163 436 191 468 177 437 213ZM496 107L552 121 543 145 510 140Z') +
      P(d, 'M553 220L600 177V220ZM301 220L337 205 335 220Z') +
      L(n, 2, 'M521 109V44') +
      P(r, 'M522 44Q547 29 576 49Q545 42 522 63Z') +
      E(b, 369, 186, 4.4, 1.9) +
      E(h, 377, 180, 4.21, 1.83) +
      E(h, 391, 184, 4.02, 1.76) +
      E(h, 402, 176, 3.83, 1.69) +
      E(b, 415, 175, 3.64, 1.62) +
      E(h, 427, 169, 3.45, 1.55) +
      E(h, 450, 156, 3.26, 1.48) +
      E(h, 470, 153, 3.07, 1.41) +
      E(b, 481, 146, 2.88, 1.34) +
      E(h, 497, 145, 2.69, 1.27) +
      E(h, 525, 134, 2.5, 1.2) +
      E(h, 538, 128, 2.31, 1.13) +
      E(b, 530, 114, 2.12, 1.06) +
      E(h, 517, 109, 1.93, 0.99) +
      G('glints',
        star('#FFF7E6', 451, 163, 5) +
        star('#FFF7E6', 545, 139, 4) +
        star('#FFF7E6', 401, 199, 4)
      )
  }
}
