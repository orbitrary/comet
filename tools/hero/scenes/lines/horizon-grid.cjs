'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Coordinates over the horizon',
  title_de: 'Koordinaten am Horizont',
  alt: 'A blue craft rises above the vanishing point of a red horizon grid.',
  alt_de: 'Ein blaues Fluggerät steigt über dem Fluchtpunkt eines roten Gitters am Horizont auf.',
  ink: 'cobalt',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({b, l, n, p, r}) {
    return transform('translate(458 108) rotate(0) scale(1)',
        transform('translate(0 0) rotate(0) scale(1)',
          transform('translate(0 0) rotate(24) scale(1)',
            `<ellipse rx="120" ry="47" fill="none" stroke="${n}" stroke-width="0.8"/>`
          ) +
          transform('translate(0 0) rotate(-30) scale(1)',
            `<ellipse rx="112" ry="64" fill="none" stroke="${l}" stroke-width="0.78" stroke-dasharray="1 3.2"/>`
          )
        ) +
        P(r, 'M-69 14A69 69 0 0 1 69 14Z') +
        P(r, 'M-68 19H68L65 32H-65ZM-62 37H62L55 47H-55ZM-51 52H51L43 59H-43ZM-36 64H36L26 69H-26Z') +
        L(p, 2, 'M-54 57L0 14L54 57M-23 74L0 14L23 74') +
        L(n, 0.95, 'M-113 14H113M-40 79L0 14L40 79M-100 64L0 14L100 64') +
        P(p, 'M-23 17Q4-8 80-51L4 13Z') +
        P(b, 'M32-27L97-60L61-10L60-30Z') +
        L(n, 0.8, 'M-48 39L95-59') +
        G('light',
          star(b, -86, -41, 7) +
          star(n, 53, 61, 5) +
          C(r, -112, 14, 4) +
          C(n, 113, 14, 2)
        )
      )
  }
}
