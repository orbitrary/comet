'use strict'

const {E, G, L, P, pine, star} = require('../../brush.cjs')

module.exports = {
  title: 'Wind through the notch',
  title_de: 'Wind durch die Scharte',
  alt: 'Two gusts pass through a snowy notch and curl past a red shelter.',
  alt_de: 'Zwei Windböen fahren durch eine verschneite Scharte und wirbeln an einem roten Unterstand vorbei.',
  ink: 'cobalt',
  tracks: [{layer: 'gusts', effect: 'transform:translateX(4px)', seconds: 15}],
  draw({a, b, d, h, m, n, r, w}) {
    return star(b, 366, 77, 4) +
      E(n, 481, 53, 1.4, 1.4) +
      E(n, 556, 37, 1, 1) +
      P(a, 'M0 197L287 161 394 73 468 144 517 112 600 45V220H0Z') +
      P(h, 'M79 220L330 157 396 72 436 116 482 162 548 118 600 78V220Z') +
      P(w, 'M288 178L396 72 454 147 414 114 410 127 394 99 376 139 376 114ZM493 176L551 95 600 45 579 88 551 121 549 111Z') +
      P(d, 'M31 220L372 147 398 124 454 185 600 111V220Z') +
      P(m, 'M257 220L468 170 525 165 600 143V220Z') +
      P(w, 'M305 220Q426 174 600 163Q563 185 514 187L450 220Z') +
      pine(d, 558, 168, 48) +
      pine(d, 579, 166, 76) +
      pine(d, 542, 169, 23) +
      P(r, 'M432 194Q435 148 462 148L494 153Q511 160 511 184Z') +
      P('#76394B', 'M434 194Q434 153 460 148Q483 148 483 189Z') +
      P(b, 'M445 192V169L462 167V190Z') +
      E('#FFCE91', 495, 170, 5, 5) +
      G('gusts',
        L('#FFF7E6', 1.3, 'M586 76Q492 185 419 128C394 105 371 150 401 140M572 111Q503 166 463 146C422 130 369 176 375 191Q378 198 390 187')
      )
  }
}
