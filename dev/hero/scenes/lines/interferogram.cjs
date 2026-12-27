'use strict'

const {C, G, L, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Interference fringes',
  title_de: 'Interferenzstreifen',
  alt: 'Two oscillations reinforce and cancel across a red field between a pair of measuring points.',
  alt_de: 'Zwei Wellen auf einem roten Feld verstärken sich zwischen zwei Messpunkten oder löschen einander aus.',
  ink: 'cobalt',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({b, l, n, p, r}) {
    return transform('translate(458 108) rotate(0) scale(1)',
        transform('translate(0 0) rotate(0) scale(1)',
          transform('translate(0 0) rotate(-19) scale(1)',
            `<ellipse rx="120" ry="47" fill="none" stroke="${n}" stroke-width="0.8"/>`
          ) +
          transform('translate(0 0) rotate(23.75) scale(1)',
            `<ellipse rx="112" ry="64" fill="none" stroke="${l}" stroke-width="0.78" stroke-dasharray="1 3.2"/>`
          )
        ) +
        C(r, 0, 0, 61) +
        transform('translate(0 0) rotate(-12) scale(1)',
          L(p, 1.5, 'M-61 0H61M0-61V61') +
          L(n, 1, 'M-135 0H135', '3 4') +
          L(p, 10, 'M-121 0C-98-60-65-60-41 0S17 60 41 0S98-60 121 0') +
          L(b, 3.8, 'M-121 0C-98-60-65-60-41 0S17 60 41 0S98-60 121 0') +
          L(p, 6, 'M-121 0Q-81 56-41 0T41 0T121 0') +
          L(n, 1.5, 'M-121 0Q-81 56-41 0T41 0T121 0') +
          C(n, -121, 0, 5) +
          C(p, -121, 0, 3) +
          C(n, -41, 0, 5) +
          C(p, -41, 0, 3) +
          C(n, 41, 0, 5) +
          C(p, 41, 0, 3) +
          C(n, 121, 0, 5) +
          C(p, 121, 0, 3) +
          G('light',
            star(n, -85, 41, 6) +
            star(r, 74, -54, 5) +
            star(b, 93, 35, 6)
          )
        )
      )
  }
}
