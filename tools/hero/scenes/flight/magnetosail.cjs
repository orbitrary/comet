'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Magnetic sail',
  title_de: 'Magnetsegel',
  alt: 'A small craft tows a red magnetic sail across a pale arc.',
  alt_de: 'Ein kleines Raumschiff zieht ein rotes Magnetsegel über einen blassen Bogen.',
  ink: 'iris',
  tracks: [{layer: 'flare', effect: 'opacity:.61', seconds: 10}],
  draw({a, b, coral, h, ivory, m, n, oxide, r, w}) {
    return '<g opacity="0.46">' +
        P(a, 'M303 189Q388 131 419 125Q507 105 600 62V82Q505 125 437 140Z') +
      '</g>' +
      star(n, 408, 47, 4) +
      C(n, 464, 72, 1) +
      C(b, 581, 26, 1.4) +
      C(n, 545, 167, 1.2) +
      P(a, 'M229 220Q488 192 600 128v92Z') +
      P(m, 'M321 220q144-11 279-84v84Z') +
      P(h, 'M401 220q133-22 199-69v69Z') +
      transform('translate(431 141) rotate(-24)',
        L(n, 1.3, 'M-75 1L0 0 64-66M0 0l64 66M0 0H120') +
        P(r, 'M64-66q43 12 56 66-11 47-56 66Q85 0 64-66Z') +
        P(coral, 'M64-66Q94-54 101 0H74Z') +
        P(oxide, 'M75 1h45q-9 43-56 65Q98 35 99 4Z') +
        L(n, 1, 'M65-66q67 47 0 132M65-66q-15 63 0 132M65-66Q85 1 64 66') +
        L(ivory, 1.3, 'M74 0h45m-11-23 6 11') +
        P(n, 'M-29-7h30l14 7-14 7h-30Z') +
        P(b, 'M-25-14h14v28h-14Z') +
        L(w, 1, 'M-18-14v28m-7-9h14m-14-10h14') +
        G('flare',
          star(b, 119, 0, 5) +
          C(r, -73, 1, 2)
        )
      )
  }
}
