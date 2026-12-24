'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  ink: 'cobalt',
  tracks: [
    {layer: 'motion', effect: 'opacity:.61', seconds: 10},
    {layer: 'detail1', effect: 'opacity:.61', seconds: 10}
  ],
  draw({a, b, d, dark, frost, glass, h, m, n, oxide, r, u, w}) {
    return star(n, 349, 81, 4) +
      C(n, 411, 50, 1) +
      star(b, 474, 37, 3) +
      C(n, 391, 154, 1) +
      star(n, 466, 111, 2.8) +
      P(a, 'M197 220l126-23 96-3 74-23 37-4 70-32v85Z') +
      P(m, 'M281 220l138-20 52-20 56-3 73-36v79Z') +
      P(d, 'M325 220l161-25 55-2 59-33v60Z') +
      transform('translate(28 9) scale(.91)',
        P(dark ? '#789CBF' : '#BACDE7', 'M282 191Q337 110 469 53Q544 25 591 71L562 66Q524 48 471 67Q350 113 291 197Z') +
        L(dark ? '#395988' : '#36577F', 1.65, 'M288 191C320 131 419 62 495 52C567 39 620 64 590 114C548 186 424 215 354 211C309 208 279 209 288 191Z') +
        L(r, 2.3, 'M291 188q16-31 44-50m25-21 19-14') +
        L(b, 1.05, 'M348 196q128 20 230-74m-106-66 37-7 31 1') +
        C(d, 548, 111, 53) +
        C(b, 546, 108, 49) +
        P(u, 'M500 89q14-3 28-2 31-2 54-16l11 12q-23 20-94 21Z') +
        P(h, 'M497 110q58 9 98-18l1 11q-34 25-98 17Zm4 16q56 10 95-14l-4 13q-41 23-88 11Z') +
        P(u, 'M509 138q48 10 78-8l-9 13q-22 16-60 6Z') +
        P(oxide, 'M515 121q10-8 23-5 2 5-23 5Z') +
        P(glass, 'M521 119l8-2 4 1Z') +
        P(d, 'M509 143q29 1 54-15 15-10 31-30 11 35-23 56-35 17-62-11Z') +
        L(w, 1.8, 'M508 82q17-15 40-15m-39 36q35 1 57-10m-63 25 34 3') +
        G('motion',
          P(r, 'M284 187l7-7 10 2 3 6-6 7-12-2Z') +
          P(frost, 'M290.5 186 Q296 186 296 180.5 Q296 186 301.5 186 Q296 186 296 191.5 Q296 186 290.5 186Z')
        ) +
        G('detail1',
          `<circle fill="none" stroke="${r}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" cx="293" cy="187" r="12"/>`
        )
      )
  }
}
