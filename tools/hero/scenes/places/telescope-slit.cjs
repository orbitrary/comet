'use strict'

const {C, G, L, P, R, pine, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'The telescope slit',
  title_de: 'Der Spalt der Sternwarte',
  alt: 'An open observatory dome frames a truss telescope trained on the blue star beside a red moon.',
  alt_de: 'Ein Gitterrohrteleskop in einer offenen Sternwartenkuppel zeigt auf den blauen Stern neben einem roten Mond.',
  ink: 'steel',
  tracks: [{layer: 'light', effect: 'opacity:.36', seconds: 10}],
  draw({a, b, d, dark, h, m, n, r, u, v, w}) {
    return C(r, 562, 79, 41) +
      P(v, 'M523 66A41 41 0 0 1 599 61Q571 55 523 66Z') +
      star(n, 320, 76, 5) +
      C(n, 333, 42, 1.1) +
      C(n, 381, 54, 1.3) +
      C(n, 468, 25, 1.3) +
      C(n, 496, 50, 1) +
      G('light',
        star(b, 515, 30, 7) +
        C('#FFFEF8', 515, 30, 1.2)
      ) +
      P(a, 'M0 194L285 168 365 95 435 131 516 110 545 127 600 83V220H0Z') +
      P(m, 'M0 207L286 175 337 126 358 128 394 155 540 132 574 118 600 126V220Z') +
      P(h, 'M150 220L286 190 371 150 431 148 514 152 590 131 600 110V220Z') +
      P(d, 'M215 220L370 168 419 161 488 171 533 165 569 176 600 145V220Z') +
      P(u, 'M281 220L405 180 448 179 427 194 453 195 437 220H391L421 199 391 198 418 183Z') +
      pine(d, 331, 190, 43) +
      pine(d, 347, 188, 28) +
      pine(d, 566, 180, 51) +
      pine(d, 584, 164, 34) +
      R('#070F22', 374, 130, 126, 49) +
      P(h, 'M374 137H493V170H383L374 174Z') +
      R(dark ? '#587BAA' : '#90A7C6', 365, 131, 144, 6, 1) +
      R('#070F22', 365, 137, 144, 4) +
      R(d, 392, 151, 27, 28) +
      R(dark ? '#587BAA' : '#90A7C6', 395, 154, 21, 24) +
      R('#070F22', 397, 155, 17, 24) +
      R(dark ? '#FFF2BE' : '#FFCC8F', 412, 157, 2, 20) +
      R(dark ? '#FFF2BE' : '#FFCC8F', 451, 149, 10, 5) +
      R(dark ? '#FFF2BE' : '#FFCC8F', 466, 149, 10, 5) +
      R(dark ? '#FFF2BE' : '#FFCC8F', 481, 149, 8, 5) +
      P('#070F22', 'M370 131A67 67 0 0 1 437 64L444 64 431 104 439 130ZM469 130L488 88Q504 102 504 131Z') +
      P(dark ? '#587BAA' : '#90A7C6', 'M370 131Q371 64 438 64L418 131ZM481 131L493 96Q504 111 504 131Z') +
      P(w, 'M371 128Q376 67 434 65Q401 74 387 128Z') +
      L(h, 1.25, 'M396 129Q409 72 436 65M377 104H425M372 121H420') +
      L('#070F22', 2, 'M370 131A67 67 0 0 1 437 64M492 93Q505 108 505 131') +
      P('#070F22', 'M438 130L442 106 452 104 466 130Z') +
      transform('translate(449 105) rotate(-48.7) scale(1)',
        P('#070F22', 'M-23 -10H6V10H-23ZM34 -12H43V12H34Z') +
        L(dark ? '#B8C8EB' : '#070F22', 2.4, 'M2 -9H34V9H2ZM5 9L18 -9 32 9M6 -9L19 9 33 -9') +
        R(dark ? '#587BAA' : '#070F22', 34, -12, 9, 24, 1) +
        R(b, 42, -10, 3, 20, 1) +
        C(dark ? '#587BAA' : '#90A7C6', 0, 0, 6) +
        C(d, 0, 0, 3)
      ) +
      L(dark ? '#587BAA' : '#90A7C6', 1.5, 'M450 106L459 128') +
      R('#070F22', 369, 128, 136, 4) +
      P(m, 'M373 179H444L433 184H361Z') +
      P(d, 'M472 199L529 177 563 181 600 158V220H510Z')
  }
}
