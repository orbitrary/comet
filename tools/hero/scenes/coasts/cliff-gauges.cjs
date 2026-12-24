'use strict'

const {E, G, L, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'Cliff gauges',
  title_de: 'Messlatten an der Steilküste',
  alt: 'A tiny blue craft passes red tide marks on a sheer cliff.',
  alt_de: 'Ein kleines blaues Boot passiert rote Pegelmarken an einer Steilklippe.',
  ink: 'cobalt',
  tracks: [{layer: 'trail', effect: 'transform:translateX(4px)', seconds: 12}],
  draw({a, b, d, h, n, r, u, w}) {
    return E(r, 412, 121, 51, 51) +
      star(b, 336, 111, 4) +
      E(n, 395, 48, 1.5, 1.5) +
      E(n, 454, 58, 1.2, 1.2) +
      P(a, 'M0 190L266 175 346 134 385 161 469 148 553 80 600 92V220H0Z') +
      P(h, 'M0 220L334 163 392 155 500 153 600 153V220Z') +
      P(w, 'M77 220L394 159H467L428 177 475 182 342 220Z') +
      P(d, 'M360 220L455 186 471 124 488 59 516 31 547 61 575 46 600 39V220Z') +
      P(h, 'M456 186L478 105 505 57 480 156ZM525 45L559 66 600 39 548 102 529 126 535 87ZM493 212L526 149 575 124 592 99 560 155Z') +
      P(r, 'M471 167L483 115 495 92 481 157Z') +
      L('#FFF7E6', 1.6, 'M486 116l5-3m-9 13 3-2m-5 11 7-5m-9 14 4-2m-8 12 7-4') +
      G('trail',
        ripple(r, 409, 162, 0.25) +
        ripple(r, 415, 166, 0.32) +
        ripple(r, 400, 170, 0.36) +
        ripple(u, 347, 203, 0.93) +
        ripple(u, 368, 198, 0.65)
      ) +
      P('#111F37', 'M354 191L417 184 405 194 365 196Z') +
      P(b, 'M368 190L375 183 397 179 404 186Z') +
      E(w, 389, 184, 1.5, 1.5) +
      E(w, 383, 185, 1.5, 1.5)
  }
}
