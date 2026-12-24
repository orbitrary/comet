'use strict'

const {C, G, L, P, R, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Transit and spectrum',
  title_de: 'Transit und Spektrum',
  alt: 'A tiny silhouette passes in front of a striped star while a spectrograph separates the incoming light.',
  alt_de: 'Eine kleine dunkle Scheibe zieht vor einem gestreiften Stern vorbei. Ein Spektrograf zerlegt sein Licht in Farben.',
  ink: 'clay',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, m, n, r, u, v}) {
    return C(n, 370, 42, 1.5) +
      C(n, 500, 48, 1.3) +
      C(n, 577, 66, 2) +
      C(n, 351, 135, 1.3) +
      C(b, 478, 154, 2) +
      transform('translate(413 98) rotate(-14) scale(1)',
        C(r, 0, 0, 61) +
        P(v, 'M-56-24Q-33-67 34-48Q-12-49-56-24M-60-8Q-29-30 60-10Q-25-18-60 3M-57 18Q12 4 56 24L52 31Q10 10-57 18') +
        P('#BD2935', 'M-45 41Q-5 22 42 44A61 61 0 0 1-45 41')
      ) +
      L(m, 0.8, 'M338 122L484 74', '2 4') +
      G('light',
        C('#0A1426', 425, 93, 9) +
        star('#FFFEF8', 404, 120, 4)
      ) +
      L(n, 1.5, 'M416 111L525 127') +
      transform('translate(531 128) rotate(0) scale(1)',
        P(h, 'M0-27L30 20H-31Z') +
        P(u, 'M0-27L7 9L30 20Z') +
        P(a, 'M0-27L7 9L-31 20Z') +
        P('#FFFEF8', 'M-12-9L14 3L-18 1Z')
      ) +
      P(r, 'M541 126L600 120V129Z') +
      P(v, 'M541 128L600 137V144Z') +
      P(b, 'M540 129L600 152V164Z') +
      P(a, 'M0 220L306 184 455 194 600 181V220Z') +
      P(h, 'M256 220L411 204 475 212 600 187V220Z') +
      P(d, 'M404 220L505 183 516 150H546L556 182L600 194V220Z') +
      R(n, 496, 146, 69, 6, 2) +
      R(v, 524, 159, 12, 4)
  }
}
