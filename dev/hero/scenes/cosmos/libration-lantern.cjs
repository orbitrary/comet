'use strict'

const {C, E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Lantern over a wobbling moon',
  title_de: 'Laterne über einem taumelnden Mond',
  alt: 'A blue relay beacon rounds a cratered moon above a field of circular impact basins.',
  alt_de: 'Eine blaue Funkbake umkreist einen von Kratern übersäten Mond über einer Landschaft aus Einschlagbecken.',
  ink: 'steel',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, l, m, n, p, r, v, w}) {
    return C(n, 341, 72, 1.7) +
      C(n, 519, 40, 1.5) +
      C(n, 553, 142, 1.3) +
      C(n, 405, 45, 1.5) +
      C(n, 463, 176, 1) +
      transform('translate(458 101) rotate(-23) scale(1)',
        `<ellipse rx="125" ry="40" fill="none" stroke="${l}" stroke-width="0.8"/>`
      ) +
      C(r, 458, 101, 62) +
      P(v, 'M402 128A62 62 0 0 1 502 57Q424 19 402 128') +
      transform('translate(438 66) rotate(-21) scale(1.3)',
        E('#C72F31', 0, 0, 9, 5) +
        P(v, 'M-8 2Q-4 9 8 2Q-1 6-8 2')
      ) +
      transform('translate(461 94) rotate(-21) scale(1.7)',
        E('#C32A35', 0, 0, 9, 5) +
        P(v, 'M-8 2Q-4 9 8 2Q-1 6-8 2')
      ) +
      transform('translate(433 92) rotate(-21) scale(0.53)',
        E(v, 0, 0, 9, 5) +
        P('#D62630', 'M-8 2Q-4 9 8 2Q-1 6-8 2')
      ) +
      P(d, 'M458 39Q544 101 458 163A62 62 0 0 0 458 39') +
      transform('translate(458 101) rotate(-23) scale(1)',
        L(n, 0.85, 'M-125 0A125 40 0 0 0 125 0')
      ) +
      transform('translate(564 67) rotate(0) scale(1)',
        C(b, 0, 0, 12) +
        star(p, 0, 0, 7) +
        G('light',
          transform('translate(0 0) rotate(0) scale(1)',
            `<ellipse rx="18" ry="18" fill="none" stroke="${b}" stroke-width="0.8"/>`
          ) +
          L(b, 1.5, 'M-11 21Q-26 14-24-3M20-12Q14-23 0-24')
        )
      ) +
      P(a, 'M0 220Q377 148 600 197V220Z') +
      P(m, 'M159 220Q332 166 600 214V220Z') +
      transform('translate(375 198) rotate(-3) scale(1)',
        E(w, 0, 0, 40, 6)
      ) +
      transform('translate(373 196) rotate(-3) scale(1)',
        E(h, 0, 0, 34, 4)
      ) +
      E(w, 500, 206, 18, 4) +
      E(h, 499, 205, 15, 3) +
      P(d, 'M162 220Q338 202 447 220Z')
  }
}
