'use strict'

const {E, G, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Basalt chimney',
  title_de: 'Basaltschlot',
  alt: 'A pale plume curls away from a glowing basalt chimney.',
  alt_de: 'Eine helle Rauchfahne kräuselt sich über einem glühenden Basaltschlot.',
  ink: 'iris',
  tracks: [{layer: 'steam', effect: 'transform:translate(-3px,1px)', seconds: 13}],
  draw({a, b, d, h, m, n, r, u, v, w}) {
    return E(a, 456, 107, 67, 67) +
      star(b, 354, 65, 4) +
      E(n, 398, 62, 1.4, 1.4) +
      E(n, 561, 41, 1.2, 1.2) +
      P(m, 'M0 197L286 171 349 114 399 142 462 124 513 178 600 99V220H0Z') +
      P(h, 'M0 220L337 147 406 172 551 143 600 119V220Z') +
      P(d, 'M183 220L371 169 426 157 451 115 459 85 491 79 516 154 558 169 600 140V220Z') +
      P(u, 'M335 196L423 165 451 119 458 86 471 94 458 130 446 138 445 154Z') +
      P(r, 'M457 86L472 77 492 79 483 89 470 94ZM477 89L488 112 480 126 494 142 486 126 493 111 484 86Z') +
      P('#FFCE91', 'M465 84L477 78 489 80 473 87Z') +
      P(b, 'M406 181L443 165 438 185 391 193Z') +
      G('steam',
        P(w, 'M476 83C472 59 506 67 493 47C481 30 439 48 418 34C390 14 375 47 342 37C367 49 398 23 424 46Q438 56 478 53C508 50 460 72 476 83Z') +
        P(v, 'M476 80Q476 73 489 64Q491 71 476 80Z')
      )
  }
}
