'use strict'

const {C, E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Bridge of dust',
  title_de: 'Staubbrücke',
  alt: 'Two tilted galaxies draw a bright tidal bridge out of each other’s spiral arms.',
  alt_de: 'Die Spiralarme zweier geneigter Galaxien bilden eine leuchtende Brücke aus Staub.',
  ink: 'iris',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, l, m, n, r, u, v}) {
    return C(n, 347, 62, 2) +
      C(n, 503, 34, 1.4) +
      C(n, 560, 88, 1) +
      C(b, 575, 54, 4) +
      C(n, 391, 166, 1.6) +
      C(b, 340, 145, 1) +
      C(n, 454, 192, 1) +
      P(a, 'M375 96C453 140 461 60 561 133Q509 104 472 121Q404 135 375 96') +
      L(u, 1, 'M364 73C457 139 459 54 557 131M407 102C452 119 480 74 548 129') +
      transform('translate(402 74) rotate(-25) scale(0.86)',
        P(u, 'M-81 1C-106-21 56-46 78-11C38-33-50-3-54 9L-49 14Q-70 13-81 1') +
        P(h, 'M-67 4C-62-13 34-32 65-10C83 3 19 25-42 17C19 13 61-1 35-6Q-10-12-67 4') +
        P(a, 'M-46 7C-30-13 31-10 33-1C32 9-30 20-74 10Q-3 11 7 0Z') +
        P(r, 'M-51 6Q-5-23 27-6Q-22-9-51 6M-19 9Q13 7 32-1Q20 11-19 9') +
        transform('translate(0 0) rotate(-6) scale(1)',
          E(v, 0, 0, 15, 4)
        ) +
        star('#FFFEF8', 0, 0, 6) +
        L(l, 0.7, 'M-80-9C-42-34 60-38 78-15')
      ) +
      transform('translate(529 137) rotate(-17) scale(0.78)',
        P(u, 'M-81 1C-106-21 56-46 78-11C38-33-50-3-54 9L-49 14Q-70 13-81 1') +
        P(h, 'M-67 4C-62-13 34-32 65-10C83 3 19 25-42 17C19 13 61-1 35-6Q-10-12-67 4') +
        P(a, 'M-46 7C-30-13 31-10 33-1C32 9-30 20-74 10Q-3 11 7 0Z') +
        P(r, 'M-51 6Q-5-23 27-6Q-22-9-51 6M-19 9Q13 7 32-1Q20 11-19 9') +
        transform('translate(0 0) rotate(-6) scale(1)',
          E(v, 0, 0, 15, 4)
        ) +
        star('#FFFEF8', 0, 0, 6) +
        L(l, 0.7, 'M-80-9C-42-34 60-38 78-15')
      ) +
      G('light',
        C(b, 448, 105, 2) +
        C(b, 460, 105, 1.2) +
        C(b, 470, 101, 4) +
        C(b, 479, 99, 1) +
        C(b, 488, 98, 1.8) +
        C(r, 431, 108, 1.6) +
        C(r, 475, 111, 1.8) +
        C(r, 460, 112, 1)
      ) +
      P(m, 'M0 220Q288 218 370 193Q417 201 467 202Q572 188 600 164V220Z') +
      P(d, 'M184 220Q466 211 600 180V220Z')
  }
}
