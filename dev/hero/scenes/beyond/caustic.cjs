'use strict'

const {C, G, L, P, R, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Gravitational lens',
  title_de: 'Gravitationslinse',
  alt: 'A blue beam splits into two arcs around a dark lens above twin observatory domes.',
  alt_de: 'Ein blauer Lichtstrahl teilt sich über zwei Sternwartenkuppeln in zwei Bögen um eine dunkle Linse.',
  ink: 'steel',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, m, n, r, v, w}) {
    const dome =
      P(d, 'M-10 4V-2A10 10 0 0 1 10-2V4Z') +
      P(w, 'M-5-11H-2L3-2H0Z') +
      R(h, -10, 0, 20, 7) +
      R(v, 4, 2, 3, 2)
    return C(n, 356, 49, 1.4) +
      C(n, 405, 116, 1.1) +
      C(n, 566, 65, 1.5) +
      C(n, 481, 157, 1) +
      C(b, 537, 122, 1.3) +
      C(n, 386, 84, 1) +
      transform('translate(473 86) rotate(-22) scale(1)',
        C('#0A1426', 0, 0, 49) +
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="52" ry="52" fill="none" stroke="${r}" stroke-width="1.25"/>`
        ) +
        P(r, 'M-64 4A64 64 0 0 1 43-47A62 62 0 0 0-64 4M-32 48A58 58 0 0 0 54-23A56 56 0 0 1-32 48') +
        P(v, 'M-61-8A62 62 0 0 1-28-55Q-53-33-61-8') +
        L(b, 1.35, 'M-151 0Q-96-1-52-28C-10-58 18-59 49-31Q84-2 111 0M-151 0Q-98 5-57 28C-8 58 18 59 49 32Q93 2 111 0') +
        G('light',
          star(b, -151, 0, 6) +
          star(b, 111, 0, 5) +
          star(b, 1, -51, 4) +
          star(b, 2, 51, 4)
        )
      ) +
      P(a, 'M0 220L269 191 364 162 421 181 471 158 534 176 600 161V220Z') +
      P(m, 'M129 220L354 169 391 193 559 172 600 180V220Z') +
      transform('translate(372 180) rotate(0) scale(1)', dome) +
      transform('translate(393 175) rotate(0) scale(1)', dome) +
      P(d, 'M0 220L283 205 345 185 405 177 478 200 600 180V220Z')
  }
}
