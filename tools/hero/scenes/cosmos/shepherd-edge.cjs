'use strict'

const {C, G, L, P, transform} = require('../../brush.cjs')

module.exports = {
  title: 'The shepherd and the edge',
  title_de: 'Der Hirtenmond an der Ringkante',
  alt: 'A shepherd moon pulls a wave out of a ring of dust. Larger fragments follow the trough.',
  alt_de: 'Ein Hirtenmond zieht eine Welle in einen Staubring. Größere Bruchstücke folgen dem Wellental.',
  ink: 'steel',
  tracks: [{layer: 'light', effect: 'transform:translate(3px,-3px)', seconds: 19}],
  draw({a, b, d, h, m, n, r, v}) {
    return C(n, 332, 98, 1.5) +
      C(n, 395, 54, 1.4) +
      C(n, 510, 24, 1) +
      C(n, 564, 186, 1.5) +
      C(b, 427, 69, 2) +
      P(a, 'M96 220Q388 201 423 116Q468 37 600 36V68Q490 59 469 121Q403 212 235 220Z') +
      P(m, 'M125 220Q378 208 437 117Q478 57 600 54V69Q479 62 459 126Q406 206 244 220Z') +
      P(h, 'M265 220Q387 216 460 124Q493 60 600 80V98Q525 85 486 158Q445 207 384 220Z') +
      P(d, 'M440 220Q499 196 513 145Q533 100 600 113V134Q546 139 536 185L511 220Z') +
      L(b, 1.8, 'M308 204C438 184 436 68 545 82M475 196Q506 174 522 121') +
      C(r, 457, 117, 28) +
      P(v, 'M434 114Q438 94 465 94Q446 99 434 114') +
      transform('translate(457 117) rotate(42) scale(1)',
        P('#87233A', 'M0-28Q38 0 0 28A28 28 0 0 0 0-28')
      ) +
      G('light',
        P(n, 'M390 152l7-1 5 5-7 4-5-3ZM405 138l5-3 3 4-3 4-6-2ZM417 121l5 3-1 4-5-2Z') +
        C(n, 375, 160, 1.7) +
        C(n, 399, 145, 1.2) +
        C(n, 415, 134, 1.2) +
        C(n, 534, 63, 2) +
        C(n, 528, 70, 1.5)
      )
  }
}
