'use strict'

const {E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Observation below the waves',
  title_de: 'Fenster unter den Wellen',
  alt: 'A red fish passes a long illuminated window below the surface.',
  alt_de: 'Ein roter Fisch schwimmt unter Wasser an einem langen beleuchteten Fenster vorbei.',
  ink: 'steel',
  tracks: [{layer: 'air', effect: 'transform:translate(1px,-4px)', seconds: 12}],
  draw({a, b, d, h, m, r, u, w}) {
    return E(r, 457, 105, 57, 57) +
      star(b, 556, 39, 5) +
      P(a, 'M0 194C407 152 382 34 600 59V220H0Z') +
      P(m, 'M0 213Q217 194 415 99Q497 47 600 73V220Z') +
      P(u, 'M390 111L440 85 308 220 234 220ZM459 79L492 69 368 206ZM516 68L547 65 437 194Z') +
      P(h, 'M95 220L347 159 413 123 600 82V220Z') +
      P(d, 'M168 220L368 156 600 89V220Z') +
      transform('translate(469 151) rotate(-14)',
        E(h, 0, 0, 109, 37) +
        P(w, 'M-87 -20H72Q100 0 72 20H-86Q-105 0 -87 -20Z') +
        P(a, 'M-12 19L6 -19H29L8 19ZM49 19L65 -20H74L63 19Z') +
        L(d, 5, 'M-53 -22V21M-8 -24V23M39 -22V23') +
        P(r, 'M-57 -2Q-4 -46 39 2Q-13 39 -57 -2ZM30 2L58 -21 54 21Z') +
        P(b, 'M-24 0Q-9 -12 9 -3L-2 5ZM-16 17L10 15 -2 23Z') +
        L('#111F37', 1.4, 'M-29 -15Q-22 -8 -29 14') +
        E('#111F37', -40, -4, 3.5, 3.5) +
        E('#FFF7E6', -41, -5, 1, 1) +
        G('air',
          E(w, -65, -13, 2.5, 2.5) +
          E(w, -76, -21, 1.8, 1.8) +
          E(w, -73, -32, 2.7, 2.7) +
          E(w, -80, -39, 1.3, 1.3)
        )
      )
  }
}
