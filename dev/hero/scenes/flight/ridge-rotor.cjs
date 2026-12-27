'use strict'

const {C, G, L, P, pine, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Rotor over the ridge',
  title_de: 'Rotor über dem Grat',
  alt: 'A compact coaxial rotorcraft with a shrouded tail fan clears a snow cornice high above the trees.',
  alt_de: 'Ein kleiner Hubschrauber mit zwei übereinanderliegenden Rotoren fliegt über einen verschneiten Grat.',
  ink: 'steel',
  tracks: [{layer: 'light', effect: 'opacity:.38', seconds: 9}],
  draw({a, b, d, dark, h, m, n, r, rim, w}) {
    return C(r, 385, 83, 66) +
      C(n, 310, 67, 1.4) +
      C(n, 546, 92, 1.2) +
      C(n, 577, 40, 1.1) +
      star(b, 325, 24, 3.6) +
      P(a, 'M0 195L279 180 357 123 387 144 412 124 466 154 528 120 546 132 600 105V220H0Z') +
      P(m, 'M143 220L319 164 357 123 352 151 363 142 381 173 412 124 439 160 477 176 543 128 582 139 600 114V220Z') +
      P(w, 'M301 170L357 123 344 145 332 150 324 161ZM366 180L412 124 388 163 381 161ZM414 132L412 124 452 147 428 140Z') +
      P(h, 'M210 220L370 183 422 151 440 164 464 145 514 103 557 135 600 108V220Z') +
      P(w, 'M414 177L439 160 446 166 480 126 513 101 545 120 576 121 555 130 513 112 497 129 483 134 474 148 470 144 445 171 437 166Z') +
      P(d, 'M296 220L455 174 491 137 514 111 493 164 526 137 548 144 600 118V220Z') +
      P(m, 'M437 220L489 172 475 198 528 161 511 189 584 141 535 201 485 220Z') +
      pine(d, 315, 218, 25) +
      pine(d, 326, 216, 34) +
      pine(d, 339, 214, 21) +
      pine(d, 358, 207, 36) +
      pine(d, 370, 207, 46) +
      pine(d, 380, 208, 29) +
      pine(d, 393, 198, 33) +
      pine(d, 582, 189, 37) +
      pine(d, 596, 183, 45) +
      P(d, 'M0 220L333 210 394 189 430 197 464 190 424 220ZM491 220L581 181 600 166V220Z') +
      transform('translate(485 68) rotate(4) scale(0.756)',
        L(rim, 3.3, 'M-7 -12V-33') +
        P(rim, 'M-60 -33L-10 -31 46 -33 50 -31 -7 -28 -58 -31ZM-55 -26L-11 -24 44 -26 48 -24 -8 -21 -55 -24Z') +
        P(rim, 'M-24 -12L-14 -20H1L15 -13Z') +
        P(rim, 'M-27 -5L-65 -14 -71 -24 -82 -24 -72 -17 -61 -1 -26 5 -19 12 28 16 41 10 38 -2 23 -16 -18 -17Z') +
        P(r, 'M-30 -4L-59 -10 -60 -4 -21 3 -17 10 27 14 39 9 37 2 25 -9 -12 -15Z') +
        C(rim, -68, -9, 12.5) +
        C(r, -68, -9, 10.4) +
        C('#11233D', -68, -9, 8.2) +
        C(r, -68, -9, 6.8) +
        transform('translate(-68 -9) rotate(0) scale(1)',
          transform('translate(0 0) rotate(0) scale(1)',
            P(rim, 'M0 0L-3 -5 -1 -7 2 -1Z')
          ) +
          transform('translate(0 0) rotate(90) scale(1)',
            P(rim, 'M0 0L-3 -5 -1 -7 2 -1Z')
          ) +
          transform('translate(0 0) rotate(180) scale(1)',
            P(rim, 'M0 0L-3 -5 -1 -7 2 -1Z')
          ) +
          transform('translate(0 0) rotate(270) scale(1)',
            P(rim, 'M0 0L-3 -5 -1 -7 2 -1Z')
          )
        ) +
        C('#11233D', -68, -9, 2.7) +
        C('#FFFEF8', -68, -9, 1.5) +
        P(r, 'M-18 -14L18 -14 30 -9 36 2 21 3 -5 1Z') +
        P('#11233D', 'M0 -14L22 -14 33 -5 39 5 5 5Z') +
        P(b, 'M5 -12H15L20 2H8ZM18 -12H22L31 -4 35 2H23Z') +
        P(dark ? '#80BBFF' : '#9ACFFF', 'M21 -11L24 -9 29 1 26 1ZM6 -11H11L11 -6 8 -6Z') +
        P('#11233D', 'M-18 -14H-6L-2 -4H-23Z') +
        L('#7995BD', 1.4, 'M-15 -11L-17 -7M-10 -11L-12 -7M-6 -11L-8 -7') +
        P(rim, 'M-9 3L-32 10 -36 14 -14 12 3 6Z') +
        P('#355379', 'M-7 3L-32 10 -16 9 2 4Z') +
        L(rim, 2.35, 'M-12 11L-15 20M17 14L21 20M-24 20H25L32 16') +
        P('#355379', 'M-6 10L32 9 26 15 5 16 -5 14Z') +
        P('#DFF2FF', 'M6 11L26 10 23 12 9 13Z') +
        C('#FFCF81', 36, 8, 1.8) +
        G('light',
          star('#FFFEF8', 36, 8, 4.2) +
          star('#FFFEF8', -79, -24, 3.1)
        )
      )
  }
}
