'use strict'

const {C, E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Caught in a tidal train',
  title_de: 'In der Gezeitenkette',
  alt: 'Three little moons rise in succession above a broken ice shelf. A larger red moon leads the way.',
  alt_de: 'Drei kleine Monde folgen einem großen roten Mond über zerbrochenem Schelfeis.',
  ink: 'fjord',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, l, m, n, r, u, v, w}) {
    return C(n, 345, 66, 2) +
      C(n, 451, 47, 1.3) +
      C(n, 573, 129, 1.4) +
      C(b, 490, 144, 2) +
      C(n, 378, 140, 1) +
      L(l, 0.9, 'M318 123Q457 228 580 20', '2 5') +
      C(r, 512, 97, 51) +
      P(v, 'M468 123A51 51 0 0 1 556 71C519 35 459 74 468 123') +
      P(h, 'M485 140Q541 150 561 83A51 51 0 0 1 485 140') +
      transform('translate(492 95) rotate(-21) scale(1.3)',
        E('#AE2935', 0, 0, 9, 5) +
        P(v, 'M-8 2Q-4 9 8 2Q-1 6-8 2')
      ) +
      transform('translate(510 114) rotate(-21) scale(0.7)',
        E('#C12830', 0, 0, 9, 5) +
        P(v, 'M-8 2Q-4 9 8 2Q-1 6-8 2')
      ) +
      C(v, 529, 75, 4) +
      transform('translate(432 132) rotate(0) scale(1)',
        C(b, 0, 0, 18) +
        P(d, 'M-10 15Q12 11 17-6A18 18 0 0 1-10 15')
      ) +
      C(u, 383, 145, 11) +
      C(l, 347, 140, 6) +
      G('light',
        star(n, 541, 40, 5) +
        star(b, 413, 91, 4) +
        C(n, 403, 161, 1.6)
      ) +
      P(a, 'M0 220L295 192 357 182 401 188 510 173 600 140V220Z') +
      P(m, 'M0 220L331 187 408 201 531 176 600 168V220Z') +
      P(h, 'M159 220L344 199 380 205 411 220ZM441 220L514 189 600 158V220Z') +
      P(d, 'M490 220L516 198 575 191 568 181 600 168V220Z') +
      P(w, 'M355 218L485 203 451 201 535 183 490 201 510 202Z')
  }
}
