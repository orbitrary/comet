'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Spin locked to the orbit',
  title_de: 'Gebundene Drehung',
  alt: 'A white mark on a red moon faces the blue planet at two opposite points in its orbit.',
  alt_de: 'Eine weiße Markierung auf einem roten Mond zeigt an zwei Stellen seiner Bahn zum blauen Planeten.',
  ink: 'cobalt',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, l, m, n, r, w}) {
    return C(n, 336, 119, 1) +
      C(n, 388, 38, 1.5) +
      C(n, 536, 163, 1.4) +
      C(n, 562, 27, 1) +
      C(n, 449, 33, 1.8) +
      transform('translate(460 100) rotate(-19) scale(1)',
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="112" ry="64" fill="none" stroke="${l}" stroke-width="0.8"/>`
        ) +
        L(l, 1, 'M-112 0H112', '3 4') +
        C(b, 0, 0, 42) +
        P(w, 'M-42 0Q-8-16 41-9L41-2Q-8-10-42 6M-29 17Q-1 10 33 11Q16 17-29 17') +
        P(h, 'M0-42Q62 0 0 42A42 42 0 0 0 0-42') +
        transform('translate(-112 0) rotate(0) scale(1)',
          C(r, 0, 0, 22) +
          P(d, 'M0-22Q21 0 0 22A22 22 0 0 0 0-22') +
          star('#FFFEF8', 12, 0, 6)
        ) +
        transform('translate(112 0) rotate(0) scale(1)',
          C(r, 0, 0, 22) +
          P(d, 'M0-22Q21 0 0 22A22 22 0 0 0 0-22') +
          star('#FFFEF8', -12, 0, 6)
        ) +
        G('light',
          P(r, 'M-14-68H6L-1-76L22-63L0-56L6-61H-14ZM12 67H-7L-2 74L-23 62L-2 55L-7 61H12Z')
        )
      ) +
      P(a, 'M0 220Q344 202 402 184L600 167V220Z') +
      P(m, 'M0 220L346 188 510 203 600 186V220Z') +
      P(d, 'M233 220Q369 181 600 217V220Z')
  }
}
