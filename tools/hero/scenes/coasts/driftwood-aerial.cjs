'use strict'

const {E, G, L, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'Aerial of driftwood',
  title_de: 'Treibholzantenne',
  alt: 'A blue antenna fastened to a forked branch sends a signal across the shore.',
  alt_de: 'Eine blaue Antenne ist direkt an der Astgabel des Treibholzes befestigt und sendet ein Signal über das Ufer.',
  ink: 'clay',
  tracks: [{layer: 'pulse', effect: 'opacity:.62', seconds: 11}],
  draw({a, b, dark, h, m, n, r, v, w}) {
    return E(r, 413, 120, 64, 64) +
      star(b, 352, 49, 4) +
      E(n, 546, 111, 1.3, 1.3) +
      E(n, 368, 71, 1.1, 1.1) +
      P(a, 'M0 201L342 151 468 155 600 137V220H0Z') +
      P(w, 'M0 218L364 162H555L441 176 482 178 370 204Z') +
      P(m, 'M199 220L427 178 545 162 600 154V220Z') +
      P(h, 'M324 220L489 186 600 173V220Z') +
      P(dark ? '#864F61' : '#312438', 'M332 220L437 190 462 176Q492 139 478 115L439 91 436 72 450 89 478 99 491 62 516 38 501 77 497 113 532 101 556 74 548 101 510 131 492 168 529 158 568 171 531 168 472 195Z') +
      P(dark ? '#E8BBA4' : '#DE9977', 'M429 193L461 181 492 117 484 162 480 180ZM478 115L485 111 437 77 441 92ZM497 108L500 69 516 38 498 57Z') +
      P(b, 'M471 90L500 86 502 102 476 110Z') +
      E('#FFF7E6', 484, 98, 4, 4) +
      L(n, 1.4, 'M485 90L469 62M479 97Q477 114 490 117L500 139') +
      G('pulse',
        L(b, 1.6, 'M455 64Q464 48 482 54M445 59Q456 37 486 46M433 54Q448 25 490 35') +
        ripple(v, 413, 164, 0.59) +
        ripple(v, 396, 169, 0.37)
      )
  }
}
