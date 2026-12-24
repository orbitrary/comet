'use strict'

const {C, E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Inverted canopy',
  title_de: 'Schirm im Gegenlicht',
  alt: 'Parachute lines converge on a blue capsule above a dune.',
  alt_de: 'Über einer Düne laufen die Leinen eines breiten Fallschirms an einer blauen Kapsel zusammen.',
  ink: 'clay',
  tracks: [{layer: 'flash', effect: 'opacity:.52', seconds: 8}],
  draw({a, b, coral, d, ivory, m, n, oxide, r, u}) {
    return C(r, 372, 122, 39) +
      C(n, 348, 58, 1) +
      star(n, 425, 40, 4) +
      P(a, 'M0 195l298-5 122-37 84 9 96-20v78H0Z') +
      P(m, 'M189 220l245-50 166-17v67Z') +
      P(d, 'M393 220l74-37 60-8 73-22v67Z') +
      P(u, 'M346 208q76-32 119-32l52 1-29 5-28-1Z') +
      P(d, 'M431 220l66-28 33-4 70-18v50Z') +
      L(ivory, 1.2, 'M425 198l41-13m27 1 18-2') +
      E(u, 503, 186, 30, 3) +
      transform('translate(491 136) rotate(-9)',
        L(n, 1.1, 'M-9 0L-87-66M9 0L87-66M-8 0L-43-64M8 0L44-64M0 0V-76') +
        P(r, 'M-87-66C-69-150 69-150 87-66Q69-75 45-62Q25-76 0-65Q-25-76-45-62Q-69-75-87-66Z') +
        P(coral, 'M-87-66q33-66 87-63-44 13-45 67Q-69-75-87-66Z') +
        P(oxide, 'M87-66q-33-66-87-63 44 13 45 67Q69-75 87-66Z') +
        L(ivory, 1.4, 'M-45-63q3-54 45-66v62m0-62q42 12 45 66') +
        P(n, 'M-14-7h28v26h-28Z') +
        P(b, 'M-11-4h22v20h-22Z') +
        G('flash',
          star(ivory, 0, 5, 5)
        )
      )
  }
}
