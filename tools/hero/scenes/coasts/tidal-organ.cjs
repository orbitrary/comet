'use strict'

const {E, G, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Organ in the sea caves',
  title_de: 'Orgel in den Meereshöhlen',
  alt: 'Foam surges into the pipes at the foot of a cliff.',
  alt_de: 'Gischt dringt am Fuß einer Klippe in Felsspalten ein, die an Orgelpfeifen erinnern.',
  ink: 'iris',
  tracks: [{layer: 'foam', effect: 'transform:translateY(-2px)', seconds: 11}],
  draw({a, b, d, h, m, n, r, u, w}) {
    return E(r, 402, 136, 50, 50) +
      star(b, 360, 70, 4) +
      E(n, 408, 61, 1.3, 1.3) +
      P(a, 'M0 199Q323 175 478 150L600 141V220H0Z') +
      P(m, 'M0 220Q347 188 433 157L600 153V220Z') +
      P(d, 'M357 186L387 114 436 92 485 101 513 66 600 35V220H499L452 189 445 143 404 130 386 173Z') +
      P(h, 'M367 161L386 117 414 105 389 157ZM421 105L463 81 498 87 538 54 600 35 575 64 511 105 500 95 460 107Z') +
      transform('translate(459 177)',
        P(u, 'M-12 5V-62L4 -68 11 -62V0Z') +
        P(h, 'M4 -68L11 -62V0L4 -3Z') +
        P(r, 'M-8 -11L-6 -54 -1 -26Z')
      ) +
      transform('translate(485 165)',
        P(u, 'M-12 5V-47L4 -53 11 -47V0Z') +
        P(h, 'M4 -53L11 -47V0L4 -3Z') +
        P(r, 'M-8 -11L-6 -39 -1 -26Z')
      ) +
      transform('translate(512 157)',
        P(u, 'M-12 5V-72L4 -78 11 -72V0Z') +
        P(h, 'M4 -78L11 -72V0L4 -3Z') +
        P(r, 'M-8 -11L-6 -64 -1 -26Z')
      ) +
      transform('translate(539 144)',
        P(u, 'M-12 5V-63L4 -69 11 -63V0Z') +
        P(h, 'M4 -69L11 -63V0L4 -3Z') +
        P(r, 'M-8 -11L-6 -55 -1 -26Z')
      ) +
      transform('translate(566 141)',
        P(u, 'M-12 5V-79L4 -85 11 -79V0Z') +
        P(h, 'M4 -85L11 -79V0L4 -3Z') +
        P(r, 'M-8 -11L-6 -71 -1 -26Z')
      ) +
      transform('translate(593 125)',
        P(u, 'M-12 5V-75L4 -81 11 -75V0Z') +
        P(h, 'M4 -81L11 -75V0L4 -3Z') +
        P(r, 'M-8 -11L-6 -67 -1 -26Z')
      ) +
      P(h, 'M333 220Q442 185 514 152Q567 127 600 126V220Z') +
      G('foam',
        P(w, 'M338 220Q402 186 448 176Q463 167 457 143Q472 158 463 167Q488 165 484 127Q502 143 490 157C515 156 517 116 506 108Q533 123 522 146Q581 128 600 124V134Q527 144 446 184Z') +
        E(w, 451, 140, 2.3, 2.3) +
        E(w, 477, 130, 1.7, 1.7) +
        E(w, 492, 120, 1.6, 1.6) +
        E(w, 519, 105, 3, 3) +
        E(w, 528, 114, 1.9, 1.9)
      ) +
      P(b, 'M418 220L506 181 466 210 451 204Z')
  }
}
