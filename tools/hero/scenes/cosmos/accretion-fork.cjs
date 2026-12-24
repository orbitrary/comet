'use strict'

const {C, E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Accretion streams',
  title_de: 'Zwei Materieströme',
  alt: 'Two streams join a tilted accretion disc. A small blue companion travels just outside the fork.',
  alt_de: 'Zwei Materieströme münden in eine geneigte Akkretionsscheibe. An der Gabelung leuchtet ein kleiner blauer Begleiter.',
  ink: 'clay',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, m, n, r, u, v}) {
    return C(n, 346, 101, 2) +
      C(n, 419, 48, 1.3) +
      C(n, 552, 97, 1.3) +
      C(n, 502, 140, 1.6) +
      C(n, 379, 153, 1) +
      transform('translate(466 100) rotate(-15) scale(1)',
        P(a, 'M-140-63Q-117-13-28-15L-22-9C-93-8-134-16-140-63M-150 27Q-88-32 19 23Q-86-8-150 27') +
        L(r, 1.8, 'M-124-38Q-96-16-54-20M-135 22Q-83-8-9 12') +
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="96" ry="19" fill="none" stroke="${u}" stroke-width="0.8"/>`
        ) +
        transform('translate(0 0) rotate(0) scale(1)',
          E(r, 0, 0, 73, 14)
        ) +
        C(d, 0, 0, 40) +
        P(v, 'M-47-5A47 47 0 0 1 43-19Q-2-75-47-5M-26 34Q8 52 35 25Q5 61-26 34') +
        P(r, 'M-93 0Q-49-9-33-17C-85 0-81 4 0 4S97 0 44-10Q89-6 97 1C76 17-70 19-93 0') +
        L('#FFBF91', 1, 'M-75 7Q-8 19 52 11') +
        G('light',
          C(b, -101, 5, 9) +
          star('#FFFEF8', -102, 3, 4) +
          star(n, 64, -27, 4)
        )
      ) +
      P(a, 'M0 220Q222 173 417 190Q493 199 600 148V220Z') +
      P(m, 'M95 220Q289 192 425 199L600 166V220Z') +
      P(d, 'M285 220L449 210 558 185 600 181V220Z')
  }
}
