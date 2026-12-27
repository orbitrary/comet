'use strict'

const {C, E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Ladder of shadows',
  title_de: 'Schattenleiter',
  alt: 'A line of moons passes from full light into the tapering shadow behind a red planet.',
  alt_de: 'Eine Reihe von Monden zieht aus dem Licht in den schmaler werdenden Schatten eines roten Planeten.',
  ink: 'iris',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, l, m, n, r, v}) {
    return C(n, 437, 38, 1.3) +
      C(n, 567, 164, 1.4) +
      C(n, 333, 115, 2) +
      C(n, 541, 128, 1) +
      transform('translate(394 119) rotate(-14) scale(1)',
        P(a, 'M0-52L253-73V79L0 52Z') +
        P(h, 'M0-52L241 0L0 52Z') +
        L(l, 0.9, 'M68-67L186 35', '2 4') +
        transform('translate(84 -53) rotate(0) scale(1)',
          C(b, 0, 0, 12) +
          P(d, 'M0-12Q20 0 0 12A12 12 0 0 0 0-12')
        ) +
        transform('translate(115 -26) rotate(0) scale(1)',
          C(b, 0, 0, 11) +
          P(d, 'M0-11Q9 0 0 11A11 11 0 0 0 0-11')
        ) +
        transform('translate(146 1) rotate(0) scale(1)',
          C(b, 0, 0, 10) +
          P(d, 'M0-10Q-13 0 0 10A10 10 0 0 0 0-10')
        ) +
        transform('translate(177 28) rotate(0) scale(1)',
          C(b, 0, 0, 9) +
          P(d, 'M0-9Q13 0 0 9A9 9 0 0 0 0-9')
        ) +
        C(r, 0, 0, 52) +
        P(d, 'M0-52Q-27 0 0 52A52 52 0 0 0 0-52') +
        transform('translate(-34 -6) rotate(-21) scale(0.85)',
          E('#A92A33', 0, 0, 9, 5) +
          P(v, 'M-8 2Q-4 9 8 2Q-1 6-8 2')
        ) +
        transform('translate(-24 17) rotate(-21) scale(0.48)',
          E('#A92A33', 0, 0, 9, 5) +
          P(v, 'M-8 2Q-4 9 8 2Q-1 6-8 2')
        ) +
        G('light',
          star(b, -6, -67, 6) +
          star(n, 167, -33, 4)
        )
      ) +
      P(m, 'M0 220Q399 192 473 198L600 139V220Z') +
      P(h, 'M227 220L396 188 442 215 600 168V220Z') +
      P(d, 'M0 220L281 203 425 220ZM470 220L600 177V220Z')
  }
}
