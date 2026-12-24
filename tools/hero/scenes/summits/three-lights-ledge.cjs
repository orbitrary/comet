'use strict'

const {E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Three lights on the ledge',
  title_de: 'Drei Lichter auf dem Sims',
  alt: 'Three lanterns leave coloured reflections on a snowy ledge.',
  alt_de: 'Drei Laternen werfen farbige Lichtstreifen auf einen verschneiten Felsvorsprung.',
  ink: 'steel',
  tracks: [{layer: 'glow', effect: 'opacity:.62', seconds: 11}],
  draw({a, b, d, h, m, n, r, w}) {
    const lantern =
      L(n, 1.8, 'M-8 -43Q-6 -65 0 -66Q8 -62 9 -43') +
      P('#111F37', 'M-18 0L-14 -7 -12 -40 -18 -43 -5 -53 5 -53 18 -43 13 -40 15 -7 18 0Z') +
      P(r, 'M-10 -38H10V-9H-10Z') +
      P('#FFF7E6', 'M-5 -14Q-2 -18 1 -29L6 -16 3 -13Z') +
      L(d, 1, 'M-13 -21H14')
    return star(b, 361, 83, 5) +
      E(n, 483, 58, 1.6, 1.6) +
      E(n, 553, 43, 1.3, 1.3) +
      E(n, 396, 118, 1, 1) +
      P(a, 'M0 200L267 181 383 137 425 79 447 121 547 57 600 97V220H0Z') +
      P(m, 'M82 220L372 157 422 94 447 126 550 82 600 112V220Z') +
      P(h, 'M209 220L418 142 447 148 600 93V220Z') +
      P(d, 'M257 220L453 171 600 132V220Z') +
      P(w, 'M305 220L546 145 600 136V152L432 220Z') +
      transform('translate(417 193) scale(0.87)', lantern) +
      transform('translate(481 172) scale(1.18)',
        L(n, 1.8, 'M-8 -43Q-6 -65 0 -66Q8 -62 9 -43') +
        P('#111F37', 'M-18 0L-14 -7 -12 -40 -18 -43 -5 -53 5 -53 18 -43 13 -40 15 -7 18 0Z') +
        P(b, 'M-10 -38H10V-9H-10Z') +
        P('#FFF7E6', 'M-5 -14Q-2 -18 1 -29L6 -16 3 -13Z') +
        L(d, 1, 'M-13 -21H14')
      ) +
      transform('translate(542 156) scale(0.72)', lantern) +
      G('glow',
        P(r, 'M389 213L407 194 427 194ZM506 178L539 158 552 158Z') +
        P(b, 'M414 216L469 174 495 174Z')
      )
  }
}
