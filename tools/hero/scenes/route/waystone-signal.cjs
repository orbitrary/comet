'use strict'

const {C, G, L, P, pine, star} = require('../../brush.cjs')

module.exports = {
  title: 'The waystone signal',
  title_de: 'Signal am Wegstein',
  alt: 'A pale trail leads to a blue signal on a stone with a red cap.',
  alt_de: 'Ein heller Pfad führt zu einem blauen Signal an einem Wegstein mit roter Spitze.',
  ink: 'iris',
  tracks: [
    {layer: 'motion', effect: 'opacity:.61', seconds: 10},
    {layer: 'detail1', effect: 'opacity:.61', seconds: 10}
  ],
  draw({a, b, d, dark, frost, h, m, n, r, w}) {
    return C(r, 411, 108, 49) +
      star(n, 336, 87, 4) +
      C(n, 355, 51, 1) +
      star(n, 539, 62, 3) +
      P(a, 'M0 200l254-15 145-23 65-37 56 13 80-21v103H0Z') +
      P(m, 'M0 215l296-18 123-23 46-33 72 16 63-26v89Z') +
      P(d, 'M291 220l137-31 64-31 57 19 51-13v56Z') +
      P(w, 'M275 220Q316 198 422 191l-12-5 80-21-58 21 21 5-85 29Z') +
      pine(h, 389, 180, 31) +
      pine(h, 372, 183, 49) +
      pine(h, 354, 192, 22) +
      P(d, 'M447 178l32-33 48 10 17 22-37 7Z') +
      P(dark ? '#484B84' : '#534069', 'M462 177l15-93 17-26 19 8 4 91-25 17Z') +
      P(r, 'M476 96l18-38 19 8-9 27-16 12Z') +
      P(b, 'M485 124l13-16 10 7-3 15-12 7Z') +
      G('motion',
        P(frost, 'M491 122 Q497 122 497 116 Q497 122 503 122 Q497 122 497 128 Q497 122 491 122Z')
      ) +
      P(m, 'M479 98l9 11-2 23-15 24Z') +
      L(w, 1.1, 'M476 105l-7 51m38-16-2 11m-21-60 12-27') +
      G('detail1',
        `<circle fill="none" stroke="${b}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" cx="496" cy="122" r="13"/>` +
        `<circle fill="none" stroke="${b}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" cx="496" cy="122" r="17"/>`
      ) +
      P(d, 'M429 206l26-17 8-3 21 1 11-14 54-5 51-32v84Z') +
      pine(d, 578, 188, 85) +
      pine(d, 553, 177, 59)
  }
}
