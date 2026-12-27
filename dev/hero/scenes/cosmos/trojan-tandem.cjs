'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Trojan companions',
  title_de: 'Trojanische Begleiter',
  alt: 'Two groups of rocky companions travel sixty degrees ahead of and behind a blue planet.',
  alt_de: 'Zwei Gruppen von Gesteinsbrocken folgen der Bahn eines blauen Planeten, eine vor ihm und eine hinter ihm.',
  ink: 'steel',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, l, m, n, r, u, v, w}) {
    return C(n, 349, 71, 1.7) +
      C(n, 415, 38, 1) +
      C(n, 536, 163, 2) +
      C(n, 570, 43, 1.4) +
      transform('translate(450 97) rotate(-22) scale(1)',
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="121" ry="73" fill="none" stroke="${m}" stroke-width="0.8"/>`
        ) +
        L(l, 0.9, 'M60.5-63L121 0L60.5 63L0 0ZM0 0H121', '3 4') +
        C(r, 0, 0, 31) +
        P(v, 'M-28 2Q-25-24-2-26Q-18-22-28 2') +
        G('light',
          star('#FFFEF8', 0, 0, 9) +
          star(n, -75, -18, 4)
        ) +
        C(b, 121, 0, 19) +
        P(w, 'M103-6Q121 0 139-6L139-1Q128 4 103-2Z') +
        transform('translate(61 -63) rotate(18) scale(1)',
          P(h, 'M-10-3L-2-8L6-4L7 3L-2 7L-9 5Z') +
          P(u, 'M-10-3L-2-8L6-4L0-1Z') +
          C(n, 13, 3, 2) +
          C(n, -16, -2, 1.7) +
          C(m, 19, -3, 3.8) +
          C(n, -22, 4, 2.5)
        ) +
        transform('translate(61 63) rotate(-18) scale(1)',
          P(h, 'M-10-3L-2-8L6-4L7 3L-2 7L-9 5Z') +
          P(u, 'M-10-3L-2-8L6-4L0-1Z') +
          C(n, 13, 3, 2) +
          C(n, -16, -2, 1.7) +
          C(m, 19, -3, 3.8) +
          C(n, -22, 4, 2.5)
        )
      ) +
      P(a, 'M0 220L283 187 444 196 548 169 600 180V220Z') +
      P(m, 'M134 220L327 200 437 211 600 177V220Z') +
      P(d, 'M200 220L478 211 565 196 600 205V220Z')
  }
}
