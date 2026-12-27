'use strict'

const {E, G, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Scarlet scree',
  title_de: 'Roter Geröllhang',
  alt: 'Red rubble tumbles between darker boulders on the steep slope.',
  alt_de: 'Rotes Geröll stürzt zwischen dunkleren Felsblöcken den steilen Hang hinab.',
  ink: 'clay',
  tracks: [{layer: 'fleck', effect: 'opacity:.62', seconds: 12}],
  draw({a, b, d, h, m, n, r, u, v}) {
    const shadedRock =
      P(r, 'M-12 0L-3 -9 11 -3 8 9 -5 7Z') +
      P('#76394B', 'M-12 0L-3 -9 10 -3 2 1Z')
    const litRock =
      P(r, 'M-12 0L-3 -9 11 -3 8 9 -5 7Z') +
      P(v, 'M-12 0L-3 -9 10 -3 2 1Z')
    return star(b, 379, 66, 4) +
      E(n, 340, 90, 1.4, 1.4) +
      E(n, 548, 38, 1.6, 1.6) +
      P(a, 'M0 192L283 175 378 146 417 103 470 54 512 63 548 103 600 78V220H0Z') +
      P(m, 'M58 220L334 162 391 147 470 54 508 77 553 134 600 109V220Z') +
      P(h, 'M200 220L391 147 471 71 512 90 537 135 600 114V220Z') +
      P(d, 'M317 220L468 91 493 98 483 134 541 165 600 124V220Z') +
      P(u, 'M341 220L467 89 490 99 448 143 488 130 459 162 381 220Z') +
      P(r, 'M365 220L404 192 430 177 451 155 477 139 459 165 413 201 384 220ZM436 138L461 112 473 110 450 140Z') +
      transform('translate(436 176)', shadedRock) +
      transform('translate(418 192) rotate(48) scale(0.65)', litRock) +
      transform('translate(411 166) rotate(96) scale(0.82)', shadedRock) +
      transform('translate(447 153) rotate(144) scale(0.35)', litRock) +
      transform('translate(467 142) rotate(192) scale(0.52)', shadedRock) +
      transform('translate(459 155) rotate(240) scale(0.53)', litRock) +
      transform('translate(440 169) rotate(288) scale(0.46)', shadedRock) +
      transform('translate(383 206) rotate(336) scale(0.81)', litRock) +
      transform('translate(398 210) rotate(384) scale(0.43)', shadedRock) +
      transform('translate(485 129) rotate(432) scale(0.45)', litRock) +
      P(h, 'M439 220L454 196 511 162 526 165 545 198 600 167V220Z') +
      P(b, 'M481 184L510 160 523 162 516 179Z') +
      G('fleck',
        star('#FFF7E6', 505, 170, 6) +
        E(v, 436, 144, 2, 2) +
        E(v, 443, 130, 1.7, 1.7) +
        E(v, 452, 128, 1.4, 1.4)
      )
  }
}
