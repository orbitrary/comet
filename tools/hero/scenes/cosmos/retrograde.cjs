'use strict'

const {C, G, L, P, R, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Against the orbit',
  title_de: 'Gegen die Umlaufrichtung',
  alt: 'A planet loops westward against a reference grid above a small tracking telescope.',
  alt_de: 'Über einem kleinen Teleskop beschreibt die Bahn eines Planeten eine Schleife vor gestrichelten Bezugslinien.',
  ink: 'iris',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, m, n, p, r, u}) {
    return C(n, 353, 72, 1.3) +
      C(n, 438, 45, 2) +
      C(n, 556, 69, 1.3) +
      C(n, 478, 135, 1.6) +
      C(b, 413, 39, 1) +
      transform('translate(457 95) rotate(-19) scale(1)',
        L(u, 0.7, 'M-114 -22Q0 0 118 -22', '2 4') +
        L(u, 0.7, 'M-114 3Q0 25 118 3', '2 4') +
        L(u, 0.7, 'M-114 28Q0 50 118 28', '2 4') +
        L(r, 2.6, 'M-125 33C54 44 53-27 3-27C-59-27-61 8-7 8Q62 8 129-42') +
        P(r, 'M-22-31L-33-19L-17-19ZM82-27L96-23L85-13Z') +
        G('light',
          C(b, 14, 12, 9) +
          C(p, 11, 9, 2.4) +
          C(n, -79, 33, 3) +
          C(n, 106, -28, 3)
        )
      ) +
      P(a, 'M0 220L280 182 352 199 443 154 558 183 600 184V220Z') +
      P(m, 'M0 220L366 189 459 200 600 160V220Z') +
      P(h, 'M173 220L383 201 480 217 600 172V220Z') +
      transform('translate(523 181) rotate(0) scale(1)',
        L(d, 2.8, 'M0-15L-11 5M0-15V6M0-15L10 6') +
        transform('translate(0 -17) rotate(31) scale(1)',
          R(d, -19, -5, 32, 10, 1) +
          R(b, -21, -6, 5, 12) +
          R(d, 13, -2, 7, 4)
        )
      ) +
      P(d, 'M300 220L484 198 523 181 548 183 600 169V220Z')
  }
}
