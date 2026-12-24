'use strict'

const {C, G, L, P, R, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Arrival on the nightside',
  title_de: 'Ankunft auf der Nachtseite',
  alt: 'A shuttle banks above the lights of a runway and control tower.',
  alt_de: 'Eine Raumfähre neigt sich über den Lichtern einer Landebahn und dem Kontrollturm zur Seite.',
  ink: 'cobalt',
  tracks: [
    {layer: 'lamp', effect: 'opacity:.52', seconds: 8},
    {layer: 'approach', effect: 'opacity:.61', seconds: 10},
    {layer: 'jet', effect: 'transform:translate(3px,-1px)', seconds: 16}
  ],
  draw({a, amber, b, d, h, n, r, u, w}) {
    return C(r, 420, 110, 46) +
      star(b, 312, 77, 3) +
      C(n, 369, 37, 1) +
      C(n, 517, 28, 1) +
      star(n, 567, 91, 2) +
      L(n, 1.4, 'M386 94h32m-16-5h11') +
      P(a, 'M0 213Q310 206 417 164Q489 140 600 128V220H0Z') +
      P(h, 'M162 220Q385 208 470 177Q535 156 600 159V220Z') +
      P(d, 'M310 220Q456 205 509 192Q562 177 600 181V220Z') +
      P(h, 'M241 220l155-63h204v63Z') +
      transform('translate(423 161)',
        R(d, 0, -24, 16, 24) +
        R(u, 2, -19, 5, 2) +
        R(b, 10, -19, 3, 2) +
        R(u, 2, -11, 5, 2) +
        R(b, 10, -11, 3, 2) +
        R(u, 2, -3, 5, 2) +
        R(b, 10, -3, 3, 2)
      ) +
      transform('translate(442 161)',
        R(d, 0, -17, 16, 17) +
        R(u, 2, -12, 5, 2) +
        R(b, 10, -12, 3, 2) +
        R(u, 2, -4, 5, 2) +
        R(b, 10, -4, 3, 2)
      ) +
      transform('translate(461 161)',
        R(d, 0, -12, 16, 12) +
        R(u, 2, -7, 5, 2) +
        R(b, 10, -7, 3, 2)
      ) +
      transform('translate(480 161)',
        R(d, 0, -35, 16, 35) +
        R(u, 2, -30, 5, 2) +
        R(b, 10, -30, 3, 2) +
        R(u, 2, -22, 5, 2) +
        R(b, 10, -22, 3, 2) +
        R(u, 2, -14, 5, 2) +
        R(b, 10, -14, 3, 2) +
        R(u, 2, -6, 5, 2) +
        R(b, 10, -6, 3, 2)
      ) +
      transform('translate(499 161)',
        R(d, 0, -16, 16, 16) +
        R(u, 2, -11, 5, 2) +
        R(b, 10, -11, 3, 2) +
        R(u, 2, -3, 5, 2) +
        R(b, 10, -3, 3, 2)
      ) +
      transform('translate(518 161)',
        R(d, 0, -20, 16, 20) +
        R(u, 2, -15, 5, 2) +
        R(b, 10, -15, 3, 2) +
        R(u, 2, -7, 5, 2) +
        R(b, 10, -7, 3, 2)
      ) +
      transform('translate(537 161)',
        R(d, 0, -63, 16, 63) +
        R(u, 2, -58, 5, 2) +
        R(b, 10, -58, 3, 2) +
        R(u, 2, -50, 5, 2) +
        R(b, 10, -50, 3, 2) +
        R(u, 2, -42, 5, 2) +
        R(b, 10, -42, 3, 2) +
        R(u, 2, -34, 5, 2) +
        R(b, 10, -34, 3, 2) +
        R(u, 2, -26, 5, 2) +
        R(b, 10, -26, 3, 2) +
        R(u, 2, -18, 5, 2) +
        R(b, 10, -18, 3, 2) +
        R(u, 2, -10, 5, 2) +
        R(b, 10, -10, 3, 2)
      ) +
      transform('translate(556 161)',
        R(d, 0, -38, 16, 38) +
        R(u, 2, -33, 5, 2) +
        R(b, 10, -33, 3, 2) +
        R(u, 2, -25, 5, 2) +
        R(b, 10, -25, 3, 2) +
        R(u, 2, -17, 5, 2) +
        R(b, 10, -17, 3, 2) +
        R(u, 2, -9, 5, 2) +
        R(b, 10, -9, 3, 2)
      ) +
      transform('translate(575 161)',
        R(d, 0, -25, 16, 25) +
        R(u, 2, -20, 5, 2) +
        R(b, 10, -20, 3, 2) +
        R(u, 2, -12, 5, 2) +
        R(b, 10, -12, 3, 2) +
        R(u, 2, -4, 5, 2) +
        R(b, 10, -4, 3, 2)
      ) +
      P(d, 'M364 169V129l-8-4-7-18h48l-8 18-8 4v40Z') +
      L(d, 2, 'M373 109V82m-9 24V95m29 11V90') +
      G('lamp',
        C(r, 373, 81, 3)
      ) +
      P('#11233D', 'M345 106l13-5h29l14 5Z') +
      P(amber, 'M354 111h38l-4 9h-30Z') +
      L('#071523', 2, 'M367 111v10m12 0v-10') +
      P(d, 'M288 220l145-57h33l134 57Z') +
      L(w, 1.5, 'M288 220l145-57h33l134 57M451 191v19m0-31v5m-1-18v4') +
      G('approach',
        C(amber, 433, 163, 1) +
        C(amber, 466, 163, 1) +
        C(amber, 427.94, 165, 1.7) +
        C(amber, 470.7, 165, 1.7) +
        C(amber, 417.82, 169, 2.4) +
        C(amber, 480.1, 169, 2.4) +
        C(amber, 397.58, 177, 3.1) +
        C(amber, 498.9, 177, 3.1) +
        C(amber, 367.22, 189, 3.8) +
        C(amber, 527.1, 189, 3.8) +
        C(amber, 324.21, 206, 4.5) +
        C(amber, 567.05, 206, 4.5)
      ) +
      transform('translate(514 72) rotate(-24)',
        G('jet',
          P(r, 'M-92-12h63v3Zm23 8h41v3Z') +
          P(n, 'M-34-1l-14-14 11 1 11 7h15l-19-40h9L9-8l37 1q30 6 2 9H8l-39 25h-11L-11 2h-19l-15 6Z') +
          P(b, 'M-21 19l17-18h11Zm9-27-12-34 25 34Z') +
          P(r, 'M-34-2l-5-8 11 6Zm8 0h54l-14 2Z') +
          P(h, 'M39-5l11 1 4 2h-17Z')
        )
      )
  }
}
