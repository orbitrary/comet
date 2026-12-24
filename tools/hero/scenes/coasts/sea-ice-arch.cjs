'use strict'

const {E, G, L, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'An arch of sea ice',
  title_de: 'Bogen aus Meereis',
  alt: 'A red boat passes beneath a fractured sea arch among drifting ice floes.',
  alt_de: 'Ein rotes Segelboot fährt zwischen Eisschollen unter einem rissigen Bogen aus Meereis hindurch.',
  ink: 'fjord',
  tracks: [{layer: 'wake', effect: 'transform:translateX(4px)', seconds: 11}],
  draw({a, b, d, h, m, n, r, u, v, w}) {
    return star(b, 338, 86, 4) +
      E(n, 382, 74, 1.2, 1.2) +
      P(a, 'M0 203L254 186 379 124 462 162 600 111V220H0Z') +
      P(m, 'M0 220L495 148 600 157V220Z') +
      P(h, 'M301 195L346 96 400 58 456 43 526 60 561 101 600 177 529 186 497 132 456 112 407 140 375 187Z') +
      P(d, 'M339 188L388 111 462 83 516 99 575 181 529 186 497 132 456 112 407 140 375 187Z') +
      P(w, 'M331 157L346 96 400 58 456 43 526 60 561 101 580 145 514 85 491 76 472 81 454 66 381 99Z') +
      P(u, 'M346 96L381 99 362 118 327 152ZM400 58L439 63 427 78 450 66 456 43Z') +
      L(d, 0.9, 'M443 46L460 62 455 72 480 90M480 90L477 103') +
      P(w, 'M202 211L321 187 372 207 288 217ZM480 206L547 191 600 207 504 214Z') +
      P(b, 'M450 161L450 130 470 161Z') +
      P(r, 'M417 166L478 161 467 172 433 174Z') +
      G('wake',
        ripple(w, 443, 176, 0.89) +
        ripple(w, 403, 183, 0.34) +
        ripple(w, 470, 186, 0.28) +
        ripple(v, 444, 181, 0.2)
      )
  }
}
