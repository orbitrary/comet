'use strict'

const {C, E, G, L, P, transform} = require('../../brush.cjs')

module.exports = {
  title: 'The moving terminator',
  title_de: 'Die wandernde Taggrenze',
  alt: 'A red cyclone touches the moving edge of daylight above a slender blue horizon.',
  alt_de: 'Ein roter Wirbelsturm berührt die Grenze zwischen Tag und Nacht über einem schmalen blauen Horizont.',
  ink: 'cobalt',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, m, n, r, v, w}) {
    return C(n, 340, 112, 1) +
      C(n, 380, 42, 1.8) +
      C(n, 545, 57, 1.4) +
      C(n, 573, 99, 1) +
      C(n, 561, 150, 1.4) +
      transform('translate(465 100) rotate(-22) scale(1)',
        C(m, 0, 0, 80) +
        P(a, 'M-79-11Q-41-22 41-11L46 8Q28 0 12 7Q-44 4-79 13M-65-46Q-33-59 31-37Q-21-46-72-34M-68 42Q-28 25 36 45L33 59Q-7 37-60 52') +
        L(w, 2.1, 'M-67-26Q-11-34 25-26M-61 15Q-9 5 14 15M-43 59L-21 56') +
        P(h, 'M0-80Q66-15 24 76A80 80 0 0 0 0-80') +
        P(d, 'M0-80Q79-16 24 76A80 80 0 0 0 0-80') +
        P(r, 'M-18 17C46-27 52 33 11 26Q3 25-1 29Q0 21 21 21C48 15 26 1-18 17') +
        G('light',
          transform('translate(19 14) rotate(-12) scale(1)',
            E(v, 0, 0, 10, 4)
          ) +
          C('#FFFEF8', 22, 14, 2)
        ) +
        L(b, 1.8, 'M35-76A84 84 0 0 0-62 57')
      ) +
      P(a, 'M0 220Q424 211 600 148V220Z') +
      P(h, 'M278 220Q546 196 600 154V220Z') +
      P(d, 'M318 220Q476 197 600 201V220Z')
  }
}
