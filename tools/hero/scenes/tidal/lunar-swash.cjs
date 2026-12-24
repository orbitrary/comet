'use strict'

const {E, G, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'A wave of dust',
  title_de: 'Staubbrandung',
  alt: 'A line of stone fragments rises in a wave of dust below a banded moon.',
  alt_de: 'Unter einem gestreiften Mond steigt eine Reihe von Gesteinsbrocken in einer Staubwelle auf.',
  ink: 'steel',
  tracks: [{layer: 'lifted', effect: 'transform:translate(1px,-4px)', seconds: 13}],
  draw({a, b, d, h, m, n, r, v, w}) {
    return star(b, 365, 77, 5) +
      E(n, 542, 56, 1.4, 1.4) +
      E(n, 558, 83, 1.3, 1.3) +
      E(r, 456, 83, 58, 58) +
      P(v, 'M400 66Q457 81 514 76L514 86Q461 93 398 76ZM406 96Q473 111 506 103L499 113Q446 120 406 96Z') +
      P('#76394B', 'M417 126Q449 142 497 124Q465 156 417 126Z') +
      P(a, 'M0 207Q375 200 444 162Q546 113 600 156V220H0Z') +
      P(m, 'M0 220Q383 214 479 159Q558 130 600 184V220Z') +
      P(h, 'M147 220Q417 202 496 170Q548 142 600 194V220Z') +
      P(d, 'M225 220Q438 208 509 180Q551 166 600 210V220Z') +
      P(w, 'M264 203Q415 180 485 149Q534 124 573 146Q542 140 518 146Q558 142 582 169Q536 139 494 156Q372 206 264 203Z') +
      G('lifted',
        P(h, 'M423 156L439 149 452 153 431 160ZM483 147L491 132 502 130 510 144ZM529 128L547 117 558 127 550 141 530 135Z') +
        P(b, 'M438 148L449 154 431 157ZM529 128L547 117 545 132 540 134Z') +
        E(m, 462, 144, 2.7, 2.7) +
        E(m, 516, 121, 3.2, 3.2) +
        E(m, 572, 127, 3.8, 3.8) +
        E(m, 559, 106, 2.6, 2.6) +
        E(m, 505, 121, 1.6, 1.6) +
        E(m, 483, 139, 1.5, 1.5)
      )
  }
}
