'use strict'

const {E, G, L, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'Lake of meltwater',
  title_de: 'Schmelzwassersee',
  alt: 'A red sail catches the breeze on a meltwater lake below snowy peaks.',
  alt_de: 'Ein rotes Segel fängt auf einem Schmelzwassersee unter schneebedeckten Gipfeln den Wind ein.',
  ink: 'fjord',
  tracks: [{layer: 'reflection', effect: 'transform:translateX(4px)', seconds: 11}],
  draw({a, b, d, h, m, n, r, v, w}) {
    return E(r, 409, 89, 36, 36) +
      star(b, 532, 56, 5) +
      E(n, 377, 59, 1.3, 1.3) +
      E(n, 547, 37, 1, 1) +
      P(a, 'M0 197L287 160 350 83 393 127 429 148 457 130 478 137 524 85 551 100 600 70V220H0Z') +
      P(m, 'M0 217L377 143 457 158 512 129 600 96V220Z') +
      P(w, 'M287 160L350 83 391 126 355 106 348 119 338 110ZM467 151L524 85 551 100 600 70 572 111 544 110 529 126 518 104Z') +
      P(h, 'M180 220L359 156 427 160 600 143V220Z') +
      P(w, 'M198 220L373 167 600 156 506 174 550 179 457 220Z') +
      P(m, 'M435 220L490 185 572 177 520 220Z') +
      G('reflection',
        ripple(v, 444, 169, 0.47) +
        ripple(v, 433, 174, 0.23) +
        ripple(r, 461, 189, 0.59) +
        ripple(r, 448, 194, 0.43) +
        ripple(r, 433, 202, 0.25) +
        ripple(b, 493, 186, 0.28) +
        ripple(b, 484, 190, 0.16)
      ) +
      P(d, 'M407 175Q451 179 513 169L500 181 429 184Z') +
      L(n, 1.5, 'M469 175V90') +
      P(r, 'M464 98Q440 151 411 169L464 172Z') +
      P(b, 'M474 113L505 163 474 169Z') +
      P(v, 'M461 121L460 166 447 166Z')
  }
}
