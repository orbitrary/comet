'use strict'

const {E, G, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Avalanche in shadow',
  title_de: 'Lawine im Schatten',
  alt: 'A plume of snow rolls into the shadow of a mountain pass.',
  alt_de: 'Eine Schneewolke rollt in den Schatten eines Gebirgspasses.',
  ink: 'steel',
  tracks: [{layer: 'drift', effect: 'transform:translate(-3px,1px)', seconds: 14}],
  draw({a, b, d, h, m, n, r, u, w}) {
    return E(r, 392, 111, 52, 52) +
      star(b, 349, 58, 4) +
      E(n, 489, 38, 1.2, 1.2) +
      P(a, 'M0 200L271 181 366 119 408 146 445 80 466 97 527 39 600 89V220H0Z') +
      P(m, 'M174 220L381 166 432 121 530 46 600 113V220Z') +
      P(h, 'M146 220L400 170 439 143 528 44 578 108 600 117V220Z') +
      P(w, 'M389 170L451 106 529 39 589 83 557 76 536 56 541 84 516 68 467 126 470 114Z') +
      P(b, 'M514 87L547 101 520 101 498 138 489 130Z') +
      P(w, 'M503 83Q497 122 473 138Q421 160 425 188Q476 187 489 166Q512 145 503 83Z') +
      G('drift',
        E(w, 451, 157, 20, 20) +
        E(w, 467, 169, 24, 24) +
        E(w, 482, 147, 16, 16) +
        E(w, 489, 124, 10, 10) +
        E(w, 492, 110, 6, 6) +
        E(w, 433, 168, 17, 17) +
        E(w, 427, 147, 3, 3) +
        E(w, 454, 134, 4, 4) +
        E(w, 461, 122, 1.8, 1.8) +
        E(w, 505, 144, 2.4, 2.4)
      ) +
      P(a, 'M398 209Q420 201 466 167Q491 147 489 141Q490 174 470 181Q507 192 559 187V220H375Z') +
      P(u, 'M472 113Q485 127 462 146Q482 123 460 135ZM424 172Q434 159 454 160Q440 169 438 185Z') +
      P(d, 'M0 220L340 155 404 193 464 220ZM484 220L522 176 575 139 600 134V220Z')
  }
}
