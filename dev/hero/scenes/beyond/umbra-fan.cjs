'use strict'

const {C, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Shadow fan',
  title_de: 'Schattenfächer',
  alt: 'A narrow shadow crosses a moon. A fan of softer shadows falls on the opposite ridge.',
  alt_de: 'Ein schmaler Schatten zieht über einen Mond. Breitere Schatten fächern sich zum gegenüberliegenden Bergkamm hin auf.',
  ink: 'iris',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, m, n, r}) {
    return C(n, 354, 99, 1.4) +
      C(n, 502, 35, 1) +
      C(n, 524, 56, 1.6) +
      C(n, 574, 89, 2) +
      C(n, 417, 142, 1.2) +
      P(a, 'M391 95L600 69V213L383 154Z') +
      P(m, 'M395 109L600 119V183L387 147Z') +
      P(h, 'M392 115L591 160L392 143Z') +
      C(r, 390, 124, 39) +
      C('#1A1732', 400, 129, 37) +
      P('#4E4062', 'M382 156L392 143L403 146L424 122L436 128Q425 173 382 156') +
      L(b, 1.4, 'M424 113L581 139') +
      G('light',
        star(b, 500, 126, 5) +
        star(n, 450, 75, 5) +
        C(n, 533, 133, 2) +
        C(n, 552, 134, 1)
      ) +
      P(a, 'M0 220L280 180 400 193 473 178 560 155 600 116V220Z') +
      P(m, 'M114 220L364 182 424 202 538 169 600 144V220Z') +
      P(h, 'M339 220L530 191 584 155 600 140V220Z') +
      P(d, 'M0 220L395 210 468 220ZM458 220L562 190 600 153V220Z')
  }
}
