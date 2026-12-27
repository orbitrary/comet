'use strict'

const {C, G, L, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Map of bent light',
  title_de: 'Karte gebogenen Lichts',
  alt: 'Curved rays pass through a round lens over a warped coordinate grid.',
  alt_de: 'Über einem verzerrten Koordinatengitter lenkt eine runde Linse Lichtstrahlen ab.',
  ink: 'cobalt',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({b, n, p, r}) {
    return transform('translate(458 108) rotate(0) scale(1)',
        transform('translate(0 0) rotate(-27) scale(1)',
          `<ellipse rx="122" ry="53" fill="none" stroke="${n}" stroke-width="0.8"/>`
        ) +
        transform('translate(0 0) rotate(23) scale(1)',
          `<ellipse rx="124" ry="39" fill="none" stroke="${n}" stroke-width="0.9" stroke-dasharray="1 3"/>`
        ) +
        C(r, 0, 0, 66) +
        transform('translate(0 0) rotate(-18) scale(1)',
          transform('translate(0 0) rotate(0) scale(1)',
            L(p, 1, 'M-57 -28Q-24 -52 0 -28T57 -28')
          ) +
          transform('translate(0 0) rotate(0) scale(1)',
            L(p, 1, 'M-57 -14Q-24 -38 0 -14T57 -14')
          ) +
          transform('translate(0 0) rotate(0) scale(1)',
            L(p, 1, 'M-57 0Q-24 -24 0 0T57 0')
          ) +
          transform('translate(0 0) rotate(0) scale(1)',
            L(p, 1, 'M-57 14Q-24 -10 0 14T57 14')
          ) +
          transform('translate(0 0) rotate(0) scale(1)',
            L(p, 1, 'M-57 28Q-24 4 0 28T57 28')
          ) +
          L(p, 1, 'M-28-58q-20 23 0 58t0 58') +
          L(p, 1, 'M-14-58q-20 23 0 58t0 58') +
          L(p, 1, 'M0-58q-20 23 0 58t0 58') +
          L(p, 1, 'M14-58q-20 23 0 58t0 58') +
          L(p, 1, 'M28-58q-20 23 0 58t0 58') +
          C(p, 0, 0, 36) +
          transform('translate(0 0) rotate(0) scale(1)',
            `<ellipse rx="32" ry="32" fill="none" stroke="${n}" stroke-width="1.3"/>`
          ) +
          L(n, 1.5, 'M-131 21Q-66-25 0 0T128-22') +
          L(b, 2.8, 'M-130 25Q-69-30 0-5T128-26') +
          C(n, -131, 21, 3) +
          C(b, 128, -26, 5)
        ) +
        G('light',
          star(r, 0, 0, 9) +
          star(n, 91, 36, 6) +
          C(n, -86, -42, 2.1)
        )
      )
  }
}
