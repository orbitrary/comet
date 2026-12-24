'use strict'

const {E, G, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'The calving front',
  title_de: 'An der Abbruchkante',
  alt: 'A slanting block of ice breaks away beneath the setting sun.',
  alt_de: 'Unter der sinkenden Sonne bricht ein schräger Eisblock von der Gletscherfront ab.',
  ink: 'steel',
  tracks: [{layer: 'spray', effect: 'transform:translateY(-2px)', seconds: 11}],
  draw({a, b, d, h, m, n, r, u, w}) {
    return E(r, 479, 98, 63, 63) +
      star(b, 362, 68, 4) +
      E(n, 335, 120, 1.3, 1.3) +
      E(n, 402, 56, 1.2, 1.2) +
      P(a, 'M0 187L262 180 329 161 367 122 404 146 474 127 516 110 600 65V220H0Z') +
      P(h, 'M0 197L351 162 521 143 600 173V220H0Z') +
      P(m, 'M0 220L407 166 457 163 380 175 492 168 364 199 411 198 317 220Z') +
      P(a, 'M483 155L514 80 546 86 571 57 600 50V168L559 177Z') +
      P(w, 'M483 155L514 80 546 86 509 100 495 147ZM557 168L571 57 600 50 583 69Z') +
      P(d, 'M509 100L546 86 526 162 537 131 541 165 494 155ZM568 174L583 69 600 88V143Z') +
      P(u, 'M402 167L394 95 426 80 467 95 483 166Z') +
      P(w, 'M399 161L394 95 426 80 447 118 417 116 425 168Z') +
      P(b, 'M450 110L467 95 482 166 473 148Z') +
      G('spray',
        P(w, 'M377 169Q404 163 386 149Q405 151 410 164L456 168Q483 151 476 138Q498 148 487 160L521 170 471 167 419 172Z') +
        E(w, 377, 151, 2.4, 2.4) +
        E(w, 384, 143, 1.5, 1.5) +
        E(w, 487, 133, 2.2, 2.2) +
        E(w, 498, 142, 1.8, 1.8) +
        ripple(w, 448, 177, 0.91) +
        ripple(w, 419, 184, 0.45) +
        ripple(w, 520, 189, 0.42)
      ) +
      P(d, 'M424 220L529 190 553 191 510 210 556 209 600 195V220Z')
  }
}
