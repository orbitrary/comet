'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Threading the rings',
  title_de: 'Flug durch die Ringe',
  alt: 'A narrow red spacecraft threads between blue planetary rings.',
  alt_de: 'Ein schmales rotes Raumschiff fliegt zwischen den blauen Ringen eines Planeten hindurch.',
  ink: 'cobalt',
  tracks: [{layer: 'jet', effect: 'opacity:.61', seconds: 10}],
  draw({a, b, coral, h, ivory, m, n, oxide, r, u, w}) {
    return C(r, 448, 94, 60) +
      P(coral, 'M390 81q64 30 105-23l10 15q-59 46-116 14Z') +
      P(oxide, 'M401 128q67 5 108-34l-3 15q-46 35-89 34Z') +
      star(n, 354, 65, 4) +
      C(n, 389, 34, 1) +
      C(b, 550, 27, 1) +
      P(a, 'M219 220Q391 150 600 37v20Q427 138 268 220ZM464 220Q519 194 600 152v18l-88 50Z') +
      P(m, 'M246 220Q461 109 600 49v9Q443 135 257 220ZM387 220Q489 156 600 121v17Q519 172 433 220Z') +
      P(h, 'M343 220Q481 153 600 102v14Q464 175 360 220Z') +
      L(w, 1.35, 'M260 220Q461 119 600 56m-263 164q134-73 263-120m-172 120q104-55 172-81') +
      L(u, 1.3, 'M398 210l56-32m67-83 79-38m-334 161 55-32') +
      transform('translate(487 133) rotate(-56)',
        G('jet',
          P(r, 'M-122 0l84-6 1 9Z') +
          P(coral, 'M-91 11l50-5-2 6Z')
        ) +
        P(n, 'M-61-6l24-7 22-17 31 14 53 7 26 9-31 12-65 4-28 11-20-17Z') +
        P(r, 'M-50-3l44-10 52 3 35 10-58 9-35 2Z') +
        P(u, 'M-28-7l15-17 23 10Zm9 23 9-4-16 11Z') +
        P(b, 'M15-8h24l21 8-46 2Z') +
        L(ivory, 1.4, 'M17-5h20m-67 4 32-5M71 0h8')
      ) +
      P(a, 'M227 220Q451 173 600 92V105Q437 195 284 220Z') +
      L(w, 1.4, 'M275 220Q442 188 600 103')
  }
}
