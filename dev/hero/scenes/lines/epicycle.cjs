'use strict'

const {C, G, L, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'A path around a path',
  title_de: 'Bahn in der Bahn',
  alt: 'A double loop traces the path of a blue traveller across a rotating red disc.',
  alt_de: 'Eine doppelte Schleife zeichnet die Bahn eines blauen Punktes über einer rotierenden roten Scheibe nach.',
  ink: 'cobalt',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({b, l, n, p, r}) {
    return transform('translate(458 108) rotate(0) scale(1)',
        transform('translate(0 0) rotate(0) scale(1)',
          transform('translate(0 0) rotate(-23) scale(1)',
            `<ellipse rx="120" ry="47" fill="none" stroke="${n}" stroke-width="0.8"/>`
          ) +
          transform('translate(0 0) rotate(28.75) scale(1)',
            `<ellipse rx="112" ry="64" fill="none" stroke="${l}" stroke-width="0.78" stroke-dasharray="1 3.2"/>`
          )
        ) +
        C(r, 0, 0, 64) +
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="52" ry="52" fill="none" stroke="${p}" stroke-width="1.1"/>`
        ) +
        L(p, 1.2, 'M-63-11L63 11M-14 63L14-63') +
        transform('translate(0 0) rotate(-24) scale(1)',
          L(p, 8, 'M-129 17C-59 46-17-47-58-29C-96-10-15 35 33 16C76-1 67-48 38-27C6-6 69 36 127 4') +
          L(n, 1.2, 'M-129 17C-59 46-17-47-58-29C-96-10-15 35 33 16C76-1 67-48 38-27C6-6 69 36 127 4') +
          C(n, -129, 17, 3) +
          C(b, 127, 4, 9) +
          C(b, 35, -24, 5) +
          C(b, -62, -6, 5)
        ) +
        G('light',
          star(n, 0, -13, 7) +
          star(r, -95, -53, 7) +
          star(b, 98, 57, 4) +
          C(n, -99, 47, 2)
        )
      )
  }
}
