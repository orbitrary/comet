'use strict'

const {C, E, G, L, P, transform} = require('../../brush.cjs')

module.exports = {
  title: 'A moon feeds the torus',
  title_de: 'Ein Mond speist den Plasmatorus',
  alt: 'A volcanic moon feeds a broad band of charged particles around a striped giant.',
  alt_de: 'Ein Vulkanmond speist einen breiten Ring geladener Teilchen um einen gestreiften Riesenplaneten.',
  ink: 'fjord',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, m, n, p, r, u, v}) {
    return C(n, 354, 70, 2) +
      C(n, 558, 45, 1.3) +
      C(n, 550, 137, 1.5) +
      C(n, 432, 156, 1.2) +
      C(n, 401, 49, 1.4) +
      transform('translate(461 95) rotate(-18) scale(1)',
        transform('translate(0 0) rotate(0) scale(1)',
          E(a, 0, 0, 130, 36)
        ) +
        transform('translate(0 0) rotate(0) scale(1)',
          E(p, 0, 0, 115, 22)
        ) +
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="123" ry="29" fill="none" stroke="${r}" stroke-width="0.8"/>`
        ) +
        C(d, 0, 0, 66) +
        P(h, 'M-66 3Q-7-21 65 6L63 19Q-11 2-66 15M-50-42Q0-60 52-39Q11-50-50-42') +
        P(u, 'M-63-14Q-23-33 63-17Q-5-27-63-9M-54 38Q0 22 55 35Q-11 30-54 38') +
        P(m, 'M-130 0A130 36 0 0 0 130 0H115A115 22 0 0 1-115 0Z') +
        L(r, 2, 'M-123 0A123 29 0 0 0 123 0') +
        C(r, -88, 19, 15) +
        P(v, 'M-83 8Q-67-11-55 0Q-67-2-74 13L-67 12L-70 15L-88 12Z') +
        G('light',
          L(v, 1.9, 'M-79 2Q-72-9-59-5M-67 4l8 3') +
          C(b, 84, -20, 6)
        )
      ) +
      P(a, 'M0 220Q416 211 600 143V220Z') +
      P(h, 'M72 220Q415 213 600 160V220Z') +
      P(d, 'M282 220Q492 198 600 167V220Z')
  }
}
