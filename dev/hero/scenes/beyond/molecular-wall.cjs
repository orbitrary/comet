'use strict'

const {C, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Edge of the molecular cloud',
  title_de: 'Rand der Molekülwolke',
  alt: 'A young star eats into the walls of a cold cloud, leaving two narrow columns of gas.',
  alt_de: 'Ein junger Stern höhlt eine kalte Wolke aus. Zwei schmale Gassäulen ragen aus ihrem Rand.',
  ink: 'lagoon',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, m, n, r, v, w}) {
    return C(n, 386, 79, 1.6) +
      C(n, 553, 39, 2) +
      C(n, 368, 150, 1) +
      C(n, 453, 110, 1.4) +
      C(n, 504, 14, 1.2) +
      P(a, 'M0 220Q347 216 401 173C458 133 421 52 483 73Q432 177 515 127Q520 70 566 75Q554 115 600 84V220Z') +
      P(m, 'M192 220Q442 196 438 111Q437 81 475 77C448 137 452 162 521 135Q523 89 560 82Q553 121 600 102V220Z') +
      P(h, 'M289 220C397 205 458 185 452 104L462 100Q437 197 530 141Q528 120 549 99Q535 154 600 113V220Z') +
      P(d, 'M379 220Q459 205 469 158Q526 178 539 138Q562 164 600 138V220Z') +
      P(r, 'M427 133Q430 51 485 72Q467 74 467 101Q462 91 467 78Q437 76 427 133M510 130Q516 70 568 75Q529 79 510 130') +
      L(v, 1.5, 'M433 109Q446 72 476 75M542 82l20-4') +
      G('light',
        star(r, 503, 56, 19) +
        star(b, 535, 51, 5) +
        star(b, 484, 121, 5) +
        C(w, 534, 157, 2) +
        C(w, 461, 183, 1) +
        C(w, 570, 130, 3) +
        C(w, 488, 189, 2) +
        C(w, 517, 199, 1)
      )
  }
}
