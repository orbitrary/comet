'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Aerobrake track',
  title_de: 'Bremsbahn in der Atmosphäre',
  alt: 'A blue capsule traces a red arc above the atmosphere.',
  alt_de: 'Eine blaue Raumkapsel zieht einen roten Bogen über der Atmosphäre.',
  ink: 'iris',
  tracks: [{layer: 'embers', effect: 'opacity:.61', seconds: 10}],
  draw({a, b, coral, d, h, m, n, r, u, w}) {
    return C(r, 399, 91, 46) +
      P(coral, 'M354 84q48 10 87-10l3 8q-40 24-89 16Z') +
      star(n, 332, 111, 3) +
      C(n, 348, 49, 1.3) +
      star(b, 543, 36, 4) +
      P(a, 'M160 220Q421 174 600 95v125Z') +
      P(m, 'M234 220Q470 152 600 111v109Z') +
      P(h, 'M331 220Q451 169 600 121v99Z') +
      P(d, 'M382 220Q507 159 600 142v78Z') +
      P(u, 'M444 209l74-37-22 18 98-30-84 39-5-6Z') +
      L(w, 1.3, 'M374 181q112-42 190-67m-52 49 88-38') +
      P(r, 'M312 174Q456 134 514 59l-12 30Q420 154 312 174Z') +
      G('embers',
        L(coral, 2, 'M419 135l42-24m8 1 43-34m-86 51 24-19')
      ) +
      transform('translate(507 79) rotate(-38)',
        P(n, 'M-18-17l38 4q21 13 0 26l-38 4Z') +
        P(b, 'M-16-13l30 2 6 8h-36Z') +
        P(u, 'M-16 3h37l-6 7-31 2Z') +
        P('#11233D', 'M-18-20q-10 20 0 40h4v-40Z') +
        P(coral, 'M-19-19q-14 19 0 38l-4 3q-16-22 0-44Z') +
        C(w, 4, -6, 3) +
        L('#11233D', 1.5, 'M14-9l2 4m-21 0v-6') +
        L('#FFF9EF', 1.2, 'M-8 6h13')
      )
  }
}
