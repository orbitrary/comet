'use strict'

const {E, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Poppies under eclipse',
  title_de: 'Mohn unter der Finsternis',
  alt: 'Three red poppies rise above a dry hillside under a crescent of sunlight.',
  alt_de: 'Unter einer schmalen Sonnensichel blühen drei rote Mohnblumen an einem trockenen Hang.',
  ink: 'clay',
  tracks: [{layer: 'corona', effect: 'opacity:.62', seconds: 15}],
  draw({a, b, d, h, m, n, r, u, v}) {
    return E(r, 417, 93, 61, 61) +
      E('#111F37', 427, 85, 60, 60) +
      star(b, 344, 102, 4) +
      G('corona',
        star('#FFCE91', 464, 133, 5)
      ) +
      P(a, 'M0 196Q294 186 410 173Q534 168 600 134V220H0Z') +
      P(m, 'M0 213Q405 200 600 145V220H0Z') +
      P(h, 'M70 220Q297 200 501 182Q566 171 600 159V220Z') +
      P(d, 'M317 220Q412 211 522 177L600 177V220Z') +
      L(n, 2, 'M451 221Q500 173 506 103M431 221Q435 198 422 178M492 221Q552 184 556 142M483 175Q495 140 473 135') +
      P(u, 'M481 175Q443 176 452 157Q467 166 468 155ZM488 178Q508 154 540 156Q530 166 514 172Z') +
      E(n, 474, 135, 5.3, 7) +
      P(r, 'M470 87C476 69 498 88 501 100C501 77 517 67 523 81C532 66 550 82 534 101Q516 128 484 108Z M406 164Q419 159 424 172Q430 161 441 164Q428 191 412 176Z M532 120Q551 114 553 134Q567 110 586 127Q562 164 532 120Z') +
      P(v, 'M488 91L501 102Q512 79 520 83L508 108ZM535 124L553 137 558 127 554 142Z') +
      P('#111F37', 'M494 108Q501 100 511 105L516 109 501 114Z')
  }
}
