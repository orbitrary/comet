'use strict'

const {C, G, L, P, R, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Across the Cassini gap',
  title_de: 'Über die Cassini-Teilung',
  alt: 'A survey craft tilts its panels to pass between the two bright edges of a gap in the rings.',
  alt_de: 'Eine Raumsonde neigt ihre Solarmodule beim Flug durch eine helle Lücke im Ringsystem.',
  ink: 'clay',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, m, n, r, u, v, w}) {
    return C(n, 338, 97, 1.3) +
      C(n, 506, 180, 1.6) +
      C(n, 473, 197, 1) +
      C(n, 434, 42, 1.7) +
      C(n, 541, 127, 2) +
      P(a, 'M132 220Q478 136 600 4V36Q493 143 216 220ZM357 220Q527 147 600 88V137Q545 176 431 220Z') +
      P(m, 'M185 220Q416 154 600 20V37Q419 161 231 220ZM373 220Q507 170 600 101V114Q538 165 398 220Z') +
      P(h, 'M234 220Q493 130 600 39V48Q484 141 263 220ZM456 220Q545 182 600 139V175L526 220Z') +
      L(u, 2, 'M275 220Q505 133 600 54M360 220Q511 150 600 85M543 220L600 188') +
      transform('translate(462 151) rotate(-27) scale(1)',
        L(n, 2.2, 'M-47 0H44M-5-8V-22M-6 10V23') +
        P(b, 'M-36-8H-16V8H-36ZM16-8H37V8H16Z') +
        L(w, 0.9, 'M-26-8V8M26-8V8M-35 0H-16M17 0H36') +
        R(r, -12, -11, 24, 22, 3) +
        P(v, 'M-12-10H11L6-5H-8Z') +
        C(d, 0, 0, 6) +
        C(w, 0, 0, 3) +
        P(n, 'M-15-19Q-5-8 6-20Z') +
        G('light',
          star(r, 44, 0, 5) +
          C(r, -47, 0, 2.1)
        )
      )
  }
}
