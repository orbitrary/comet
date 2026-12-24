'use strict'

const {E, G, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Two footprints',
  title_de: 'Zwei Fußspuren',
  alt: 'Two boot prints with ribbed soles lead across a snowbank at sunset.',
  alt_de: 'Zwei Stiefelabdrücke mit gerilltem Profil führen bei Sonnenuntergang über eine Schneebank.',
  ink: 'cobalt',
  tracks: [{layer: 'ice', effect: 'opacity:.62', seconds: 12}],
  draw({a, b, h, m, n, r, u, w}) {
    return E(r, 445, 97, 59, 59) +
      star(b, 368, 60, 4) +
      E(n, 511, 77, 1.4, 1.4) +
      P(a, 'M0 198Q350 146 487 136Q535 133 600 151V220H0Z') +
      P(m, 'M0 216L308 158 461 152 600 125V220Z') +
      P(w, 'M95 220Q438 151 600 131V220Z') +
      P(u, 'M391 220L600 184V220Z') +
      transform('translate(417 188) rotate(-15)',
        P(u, 'M-33 -5Q-16 -9 -6 -11Q15 -16 30 -9Q45 0 26 8Q1 13 -8 6L-34 7Q-40 1 -33 -5Z') +
        P(h, 'M-31 -5L-17 -6 -16 5 -33 5Q-36 0 -31 -5Z') +
        transform('translate(-10 0) scale(0.7)',
          P(b, 'M-2 -9L3 -10 1 1 4 8 -1 8 -4 1Z')
        ) +
        transform('translate(-2 0) scale(0.91)',
          P(b, 'M-2 -9L3 -10 1 1 4 8 -1 8 -4 1Z')
        ) +
        transform('translate(6 0) scale(1.03)',
          P(b, 'M-2 -9L3 -10 1 1 4 8 -1 8 -4 1Z')
        ) +
        transform('translate(14 0) scale(1.02)',
          P(b, 'M-2 -9L3 -10 1 1 4 8 -1 8 -4 1Z')
        ) +
        transform('translate(22 0) scale(0.88)',
          P(b, 'M-2 -9L3 -10 1 1 4 8 -1 8 -4 1Z')
        )
      ) +
      transform('translate(506 158) rotate(-6) scale(0.8)',
        P(u, 'M-33 -5Q-16 -9 -6 -11Q15 -16 30 -9Q45 0 26 8Q1 13 -8 6L-34 7Q-40 1 -33 -5Z') +
        P(h, 'M-31 -5L-17 -6 -16 5 -33 5Q-36 0 -31 -5Z') +
        transform('translate(-10 0) scale(0.7)',
          P(b, 'M-2 -9L3 -10 1 1 4 8 -1 8 -4 1Z')
        ) +
        transform('translate(-2 0) scale(0.91)',
          P(b, 'M-2 -9L3 -10 1 1 4 8 -1 8 -4 1Z')
        ) +
        transform('translate(6 0) scale(1.03)',
          P(b, 'M-2 -9L3 -10 1 1 4 8 -1 8 -4 1Z')
        ) +
        transform('translate(14 0) scale(1.02)',
          P(b, 'M-2 -9L3 -10 1 1 4 8 -1 8 -4 1Z')
        ) +
        transform('translate(22 0) scale(0.88)',
          P(b, 'M-2 -9L3 -10 1 1 4 8 -1 8 -4 1Z')
        )
      ) +
      G('ice',
        star(b, 551, 170, 3) +
        E(b, 369, 208, 1.6, 1.6) +
        E(b, 382, 197, 1.2, 1.2)
      )
  }
}
