'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Bow shock',
  title_de: 'Bugstoßwelle',
  alt: 'A red star ploughs a bright arc through a stream of dust above wind-sculpted cliffs.',
  alt_de: 'Ein roter Stern schiebt einen leuchtenden Staubbogen vor sich her. Darunter ragen windgeformte Klippen auf.',
  ink: 'clay',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, m, n, r, u, v}) {
    return C(n, 333, 76, 1.3) +
      C(n, 388, 34, 2) +
      C(n, 501, 48, 1) +
      C(b, 564, 116, 2) +
      C(n, 417, 133, 1) +
      C(n, 537, 71, 1) +
      transform('translate(469 89) rotate(-17) scale(1)',
        P(a, 'M105-56C-75-117-188 8 44 66C-110 8-97-70 105-56Z') +
        P(m, 'M-49-33Q-112 3-8 47Q-89 1-49-33') +
        P(v, 'M81-43C-33-90-157 11 80 53C-116 5-27-56 81-43') +
        L(r, 1.5, 'M52-47Q-98-55-23 23M-32-37Q9-62 77-51') +
        L(b, 1, 'M20-3L96-13M31 4L69 9') +
        C(r, 0, 0, 15) +
        C(v, -3, -3, 9) +
        G('light',
          star('#FFFEF8', 0, 0, 9) +
          C(n, -38, 26, 1) +
          C(n, -28, -24, 1.4) +
          C(n, 37, 32, 1.3) +
          C(n, 53, -31, 1)
        )
      ) +
      P(a, 'M0 220L260 199 356 155 381 154 406 172 472 183 554 146 600 131V220Z') +
      P(m, 'M0 220L240 198 365 184 384 177 466 187 552 147 600 144V220Z') +
      P(h, 'M173 220L376 195 420 198 585 147 600 152V220Z') +
      P(d, 'M0 220L331 204 419 212 600 160V220Z') +
      P(u, 'M459 204L484 192L573 174Z')
  }
}
