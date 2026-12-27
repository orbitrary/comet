'use strict'

const {E, G, L, P, ripple, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Clock at low water',
  title_de: 'Uhr bei Ebbe',
  alt: 'A red sundial casts a blue shadow across a marked ring on the shore.',
  alt_de: 'Eine rote Sonnenuhr wirft am Ufer einen blauen Schatten über einen Ring mit Skalenstrichen.',
  ink: 'cobalt',
  tracks: [{layer: 'reflection', effect: 'transform:translateX(4px)', seconds: 13}],
  draw({a, b, d, h, m, n, r, u, v, w}) {
    return E(r, 531, 79, 48, 48) +
      star(b, 364, 84, 4) +
      E(n, 461, 48, 1.4, 1.4) +
      P(a, 'M0 197L356 150 412 116 486 127 570 109 600 118V220H0Z') +
      P(m, 'M0 220L382 157 479 131 600 129V220Z') +
      G('reflection',
        ripple(v, 484, 131, 0.51) +
        ripple(v, 501, 135, 0.26) +
        ripple(v, 481, 139, 0.4)
      ) +
      P(h, 'M185 220L367 155 600 129V220Z') +
      transform('translate(467 176) rotate(-7)',
        E(d, 0, 7, 110, 28) +
        E(w, 0, 0, 110, 28) +
        E(u, 0, 0, 105, 26) +
        E(a, 0, 0, 78, 19) +
        L(d, 2, 'M104 0L81 0') +
        L(d, 1.2, 'M101.39 5.56L88.72 5.06') +
        L(d, 1.2, 'M93.7 10.85L81.99 9.87') +
        L(d, 1.2, 'M81.31 15.59L71.15 14.18') +
        L(d, 1.2, 'M64.84 19.55L56.74 17.79') +
        L(d, 1.2, 'M45.12 22.52L39.48 20.5') +
        L(d, 1.2, 'M23.14 24.37L20.25 22.18') +
        L(d, 2, 'M0 25L0 20.25') +
        L(d, 1.2, 'M-23.14 24.37L-20.25 22.18') +
        L(d, 1.2, 'M-45.12 22.52L-39.48 20.5') +
        L(d, 1.2, 'M-64.84 19.55L-56.74 17.79') +
        L(d, 1.2, 'M-81.31 15.59L-71.15 14.18') +
        L(d, 1.2, 'M-93.7 10.85L-81.99 9.87') +
        L(d, 1.2, 'M-101.39 5.56L-88.72 5.06') +
        L(d, 2, 'M-104 0L-81 0') +
        L(d, 1.2, 'M-101.39 -5.56L-88.72 -5.06') +
        L(d, 1.2, 'M-93.7 -10.85L-81.99 -9.87') +
        L(d, 1.2, 'M-81.31 -15.59L-71.15 -14.18') +
        L(d, 1.2, 'M-64.84 -19.55L-56.74 -17.79') +
        L(d, 1.2, 'M-45.12 -22.52L-39.48 -20.5') +
        L(d, 1.2, 'M-23.14 -24.37L-20.25 -22.18') +
        L(d, 2, 'M0 -25L0 -20.25') +
        L(d, 1.2, 'M23.14 -24.37L20.25 -22.18') +
        L(d, 1.2, 'M45.12 -22.52L39.48 -20.5') +
        L(d, 1.2, 'M64.84 -19.55L56.74 -17.79') +
        L(d, 1.2, 'M81.31 -15.59L71.15 -14.18') +
        L(d, 1.2, 'M93.7 -10.85L81.99 -9.87') +
        L(d, 1.2, 'M101.39 -5.56L88.72 -5.06') +
        P(b, 'M-7 0L-74 17 10 3Z') +
        P('#D83739', 'M-8 0L19 -80 18 2Z') +
        P(r, 'M-8 0L-37 -57 19 -80 2 0Z') +
        P(v, 'M-33 -52L16 -76 3 -60Z')
      )
  }
}
