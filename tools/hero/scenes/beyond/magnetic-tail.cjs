'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'The magnetic tail',
  title_de: 'Der Magnetschweif',
  alt: 'Solar wind divides around a planet and pinches its magnetic field into a long tail.',
  alt_de: 'Der Sonnenwind umströmt einen Planeten und zieht dessen Magnetfeld zu einem langen Schweif auseinander.',
  ink: 'lagoon',
  tracks: [{layer: 'light', effect: 'transform:translateX(4px)', seconds: 13}],
  draw({a, b, d, h, m, n, r, v}) {
    return C(n, 368, 53, 1.5) +
      C(n, 525, 159, 1.2) +
      C(n, 499, 172, 3) +
      C(n, 563, 124, 1.5) +
      C(n, 435, 189, 1.3) +
      transform('translate(435 108) rotate(-16) scale(1)',
        P(a, 'M165-71C69 1 5-120-67-49C-120 12-61 106 36 61Q101 33 165 49C81 12 4 91-50 47C-130-19-38-94 24-57Q98-6 165-71') +
        L(m, 1.8, 'M-127-10Q-86-9-67-40C-14-115 81-4 165-50M-120 2Q-77-4-62 29C-9 102 84-6 165 35M-102 21L-78 27M-125-30L-97-32') +
        L(b, 1.2, 'M-7-32C-65-84-83 70-6 33M-12-36C52-88 77 48 165 3M-14 40C43 84 78-36 165-3') +
        C(r, 0, 0, 43) +
        P(d, 'M0-43A43 43 0 0 1 0 43Q33 0 0-43') +
        P(v, 'M-41 2Q-38-30-10-32L-27-17L-23-15Z') +
        P(h, 'M11-28L27-17L20-10L29 3L22 23L14 12L18 3L14-9Z') +
        G('light',
          L(r, 1.7, 'M-118 6H-93M-98-17H-76M-114-5H-85') +
          star(b, 115, 0, 5)
        )
      )
  }
}
