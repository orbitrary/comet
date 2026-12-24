'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Infrared echo',
  title_de: 'Echo im Infrarot',
  alt: 'Concentric light echoes spread through a broken dust cloud above an infrared telescope.',
  alt_de: 'Über einem Infrarotteleskop breiten sich ringförmige Lichtechos in einer zerklüfteten Staubwolke aus.',
  ink: 'clay',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, m, n, r, v}) {
    return C(n, 324, 113, 1.3) +
      C(n, 373, 62, 2) +
      C(n, 420, 27, 1) +
      C(b, 549, 64, 3) +
      C(n, 575, 104, 1.4) +
      C(n, 346, 150, 1) +
      transform('translate(450 101) rotate(-24) scale(1)',
        P(a, 'M-94 28Q-54 84 23 58Q124 24 126-43C151 16 28 120-94 28') +
        P(m, 'M11 70Q107 44 122-19Q126 55 11 70') +
        P(v, 'M-82-9C-74 42-9 58 49 20Q-2 68-63 35ZM-48-23C-15-71 65-59 83-24Q32-69-48-23') +
        L(r, 1.4, 'M-38-2C-34 26 14 29 37 2S-2-31-26-16M-36 37Q50 60 68-3M-93 2Q-85 30-58 36') +
        C(r, 0, 0, 12) +
        G('light',
          star(r, 0, 0, 26) +
          star('#FFFEF8', 0, 0, 10)
        )
      ) +
      P(a, 'M0 220L287 191 352 180 487 198 549 179 600 161V220Z') +
      P(h, 'M189 220L342 198 406 201 540 175 600 180V220Z') +
      transform('translate(540 168) rotate(0) scale(1)',
        P(d, 'M-3-15L-11 13H10L3-15Z') +
        transform('translate(0 -12) rotate(-50) scale(1)',
          P(b, 'M-19 0Q0 21 19 0Z') +
          L(n, 1.2, 'M-19 0L0-16 19 0M0-16V1') +
          C(n, 0, -16, 3)
        )
      ) +
      P(d, 'M0 220L398 220 525 179 561 174 600 186V220Z')
  }
}
