'use strict'

const {E, G, L, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'Lichen at the high-water mark',
  title_de: 'Flechten an der Flutmarke',
  alt: 'A scarlet colony of branching lichen reaches the high tide line.',
  alt_de: 'Scharlachrote Flechten verzweigen sich am Ufer bis zur Flutmarke.',
  ink: 'lagoon',
  tracks: [{layer: 'foam', effect: 'transform:translateX(4px)', seconds: 13}],
  draw({a, b, d, h, m, n, r, u, v, w}) {
    return E(r, 404, 138, 50, 50) +
      star(b, 338, 86, 4) +
      E(n, 424, 53, 1.2, 1.2) +
      E(n, 544, 77, 1.7, 1.7) +
      P(a, 'M0 204Q329 160 427 156L600 85V220H0Z') +
      P(w, 'M0 220L334 169 470 163 340 220Z') +
      G('foam',
        ripple(r, 409, 165, 0.49) +
        ripple(r, 413, 171, 0.29) +
        ripple(m, 324, 190, 0.44) +
        ripple(m, 383, 182, 0.38)
      ) +
      P(h, 'M180 220L441 165 484 120 518 131 540 94 600 81V220Z') +
      P(d, 'M337 220L455 184 483 157 530 155 565 123 600 129V220Z') +
      P(u, 'M426 179L487 119 532 129 473 136ZM539 106L578 101 557 116 507 127Z') +
      P(r, 'M427 188Q465 165 461 145C460 133 468 133 471 142L471 160Q487 153 485 128Q486 115 495 129L494 147Q510 142 516 120Q522 107 527 119L521 137 548 120Q566 118 554 128L519 148 538 147Q555 151 543 157L503 157 489 171 505 174Q518 185 492 181L478 178 452 195Z') +
      L(v, 2, 'M441 186L478 164 511 150 533 136M481 163L488 147M452 178L466 151') +
      E(b, 426, 189, 5, 5) +
      E(b, 441, 175, 4, 4) +
      E(b, 421, 180, 2.4, 2.4) +
      E(b, 433, 168, 2, 2)
  }
}
