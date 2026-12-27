'use strict'

const {C, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'The ion front',
  title_de: 'Die Ionisationsfront',
  alt: 'A line of ionised gas rolls up in a curl at the edge of a cold cloud.',
  alt_de: 'Am Rand einer kalten Wolke rollt sich ein Band aus ionisiertem Gas zu einer Welle auf.',
  ink: 'cobalt',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, m, n, r, v, w}) {
    return C(n, 365, 73, 1.5) +
      C(n, 400, 114, 1.1) +
      C(n, 551, 30, 1) +
      C(b, 428, 53, 2) +
      C(n, 350, 137, 1) +
      P(a, 'M175 220Q400 183 405 134T477 105C476 28 536 56 600 7V220Z') +
      P(m, 'M242 220Q422 184 419 134Q437 102 469 126C507 130 450 46 600 34V220Z') +
      P(h, 'M303 220C501 137 366 134 469 142C538 147 468 67 600 49V220Z') +
      P(d, 'M376 220C450 141 529 206 530 125Q532 71 600 61V220Z') +
      P(r, 'M353 187C443 155 375 91 473 101Q487 41 565 41Q489 61 478 110Q429 94 412 138Q407 167 353 187') +
      L(v, 1.2, 'M398 152Q411 90 458 98M469 106Q456 116 443 109M511 63Q503 72 508 87') +
      P(b, 'M386 212Q479 147 498 145Q498 166 457 170M536 157Q540 75 600 79Q548 111 536 157') +
      G('light',
        star(r, 432, 82, 12) +
        star(b, 399, 113, 5) +
        C(w, 496, 146, 3) +
        C(w, 545, 164, 1.5) +
        C(w, 514, 183, 2.4) +
        star(w, 555, 87, 5) +
        C(w, 527, 123, 1.4)
      )
  }
}
