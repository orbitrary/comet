'use strict'

const {E, G, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Rings in the lichen',
  title_de: 'Ringe in den Flechten',
  alt: 'Loose circles of scarlet and blue lichen trace a sloping ledge.',
  alt_de: 'Lockere Ringe aus scharlachroten und blauen Flechten ziehen sich über einen schrägen Felsvorsprung.',
  ink: 'steel',
  tracks: [{layer: 'glints', effect: 'opacity:.62', seconds: 10}],
  draw({a, b, d, h, m, n, r, u, v}) {
    return star(b, 454, 71, 4) +
      E(n, 502, 40, 1.5, 1.5) +
      E(n, 351, 79, 1.2, 1.2) +
      `<path fill-rule="evenodd" fill="${a}" d="M0 198L241 183 348 128 414 164 543 106 600 145V220H0Z"/>` +
      `<path fill-rule="evenodd" fill="${m}" d="M36 220L310 181 415 165 461 91 509 70 568 95 600 150V220Z"/>` +
      `<path fill-rule="evenodd" fill="${h}" d="M243 220L365 167 457 122 436 170 515 110 555 125 600 97V220Z"/>` +
      `<path fill-rule="evenodd" fill="${d}" d="M348 220L426 169 422 196 492 165 585 147 600 131V220Z"/>` +
      `<path fill-rule="evenodd" fill="${u}" d="M317 213L364 180 401 160 383 181ZM518 87L550 97 531 111 502 96ZM459 121L477 97 510 81 477 119Z"/>` +
      transform('translate(457 147) rotate(-24)',
        `<path fill-rule="evenodd" fill="${r}" d="M-40 7Q-51 5 -40 -3Q-48 -16 -27 -14Q-23 -29 -11 -23C1 -33 15 -18 19 -23Q32 -24 31 -15C47 -19 50 -11 43 -6Q52 -2 44 3Q44 13 27 10Q19 27 9 21C-6 28 -12 13 -24 21Q-45 21 -40 7ZM-18 7Q-12 0 -19 -4Q-9 -16 3 -9Q15 -13 21 -4Q13 3 26 4Q15 12 3 7Q-12 16 -18 7Z"/>` +
        `<path fill-rule="evenodd" fill="${v}" d="M-39 -7Q-37 -14 -22 -12Q-21 -23 -12 -18L-5 -14Q-15 -12 -28 -6L-25 0ZM6 -19Q22 -18 23 -11L35 -11 28 -4Q22 -14 6 -19ZM-39 9Q-25 16 -22 11Q-29 23 -39 9Z"/>` +
        `<path fill-rule="evenodd" fill="${'#D83739'}" d="M-3 -17Q1 -29 14 -19L4 -15ZM29 7Q41 6 40 0Q49 6 36 8ZM-33 6Q-25 3 -30 -4Q-15 -5 -24 6Z"/>` +
        `<path fill-rule="evenodd" fill="${r}" d="M45 -9Q42 -19 56 -18Q57 -28 67 -22Q71 -31 87 -25Q101 -19 91 -14Q99 -4 88 -4Q83 3 71 -3Q54 3 50 -6ZM60 -12Q63 -2 76 -9Q83 -7 85 -16Q64 -20 60 -12ZM-58 6Q-51 5 -48 14Q-29 18 -40 24C-32 31 -60 36 -56 27Q-74 26 -68 18Q-71 12 -58 6Z"/>` +
        `<path fill-rule="evenodd" fill="${v}" d="M54 -16Q65 -24 63 -16L52 -9ZM72 -22Q81 -27 91 -18L83 -19ZM-58 16Q-51 11 -45 22L-52 27Z"/>` +
        `<path fill-rule="evenodd" fill="${b}" d="M30 19Q28 11 43 12Q51 5 59 16Q66 27 51 24Q35 31 30 19ZM41 17Q44 21 51 17Q47 11 41 17ZM-21 27Q-16 20 -8 26Q-1 35 -17 33Z"/>` +
        E(v, 63, 10, 2.3, 2.3) +
        E(v, 57, 6, 1.5, 1.5) +
        E(v, -15, 16, 1.8, 1.8) +
        E(v, 14, 4, 2, 2) +
        E(v, 7, 1, 1.6, 1.6) +
        G('glints',
          E('#FFF7E6', 1, -12, 1.5, 1.5) +
          E('#FFF7E6', 31, -8, 1.5, 1.5) +
          E('#FFF7E6', -25, 15, 2, 2) +
          E('#FFF7E6', 51, -9, 1.6, 1.6)
        )
      )
  }
}
