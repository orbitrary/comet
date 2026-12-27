'use strict'

const {C, E, G, L, P, R, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Sampling the aurora',
  title_de: 'Sonde im Polarlicht',
  alt: 'A twin-wing probe turns its optical instrument towards the folded curtain of a polar aurora.',
  alt_de: 'Eine Sonde mit zwei Solarflügeln richtet ihre Optik auf die wehenden Schleier des Polarlichts.',
  ink: 'fjord',
  tracks: [{layer: 'light', effect: 'opacity:.68', seconds: 14}],
  draw({a, b, d, dark, h, m, n, r, v, w}) {
    return C(n, 345, 71, 1.2) +
      C(n, 337, 30, 1.1) +
      C(n, 541, 122, 1) +
      C(n, 564, 93, 1.4) +
      C(n, 311, 72, 0.9) +
      star(b, 362, 105, 4.2) +
      transform('translate(22 -28) scale(.92 1)',
        P(dark ? '#253356' : '#CBC8EB', 'M395 0H529Q498 65 544 26L557 0H630V27C558 27 547 87 491 65Q484 48 458 52L452 48 431 38Z') +
        P(dark ? '#244D68' : '#B3DAE0', 'M305 147Q386 74 424 0H536Q471 42 495 59Q509 65 533 37L570 0H630V44C565 19 515 98 473 60Q458 44 465 31Q352 137 305 147Z') +
        P(dark ? '#357F8C' : '#7EC3BC', 'M346 125Q394 88 449 0H480Q422 80 346 125ZM493 0H531Q461 70 520 54Q486 77 468 54Q458 42 493 0Z') +
        P(dark ? '#B8F4DB' : '#C3EADB', 'M320 142Q418 92 483 9Q445 59 477 64C505 82 552 16 630 25V39C555 27 521 87 476 68Q447 60 461 35Q378 132 320 142Z') +
        G('light',
          P(dark ? '#5FDCC6' : '#50A69F', 'M297 151C370 121 427 65 485 12Q437 81 496 66C530 58 565 12 630 36V42C566 20 526 67 495 71Q452 79 460 38C421 88 333 145 297 151Z') +
          P(dark ? '#5FDCC6' : '#50A69F', 'M364 116Q430 61 455 0Q447 58 364 116ZM489 69Q515 50 565 0H587Q546 39 489 69Z') +
          L('#FFFEF8', 1.25, 'M389 103Q427 77 458 41M483 69Q501 74 527 57M553 42L560 38')
        )
      ) +
      C(r, 377, 163, 36) +
      P(a, 'M0 191L264 178 322 162 341 168 401 143 426 161 444 169 480 171 520 169 600 111V220H0Z') +
      P(m, 'M148 220L339 181 388 161 401 146 411 165 434 178 466 177 499 174 538 166 600 122V220Z') +
      P(h, 'M229 220L336 204 400 180 450 189 501 181 528 178 600 130V220Z') +
      P(d, 'M302 220L398 198 454 203 543 178 574 153 600 145V220Z') +
      P(w, 'M342 188L388 161 401 143 413 157 404 153 395 166 382 167ZM492 191L562 158 587 137 568 158 549 166 548 173Z') +
      transform('translate(465 106) rotate(-46) scale(0.776)',
        L(n, 2.2, 'M-4 -29V27M3 -29V27') +
        transform('translate(0 0) rotate(0) scale(1)',
          P('#11233D', 'M-13 22L15 25 15 79 -13 76Z') +
          P(b, 'M-11 24L13 27 13 77 -11 74Z') +
          L('#DFF2FF', 1, 'M1 26V75M-11 37L13 40M-11 50L13 53M-11 62L13 65') +
          L('#355379', 1.6, 'M-10 26V73M-12 75L14 78')
        ) +
        transform('translate(0 0) rotate(180) scale(1)',
          transform('translate(0 0) rotate(0) scale(1)',
            P('#11233D', 'M-13 22L15 25 15 79 -13 76Z') +
            P(b, 'M-11 24L13 27 13 77 -11 74Z') +
            L('#DFF2FF', 1, 'M1 26V75M-11 37L13 40M-11 50L13 53M-11 62L13 65') +
            L('#355379', 1.6, 'M-10 26V73M-12 75L14 78')
          )
        ) +
        P('#11233D', 'M-27 -12L-17 -18H11L20 -11V10L11 17H-18L-27 11Z') +
        P(v, 'M-26 -11L-16 -17H9L16 -11Z') +
        P(r, 'M-26 -10L-14 -11 9 -10V10H-26Z') +
        P('#B4323B', 'M-26 10H9L13 12 9 15H-17Z') +
        L('#11233D', 1.8, 'M-20 -15V12M4 -16V11') +
        R('#DFF2FF', -14, -7, 12, 10, 1) +
        L('#355379', 1.5, 'M-11 -5V1M-8 -5V1M-5 -5V1') +
        P('#355379', 'M11 -7L30 -11V10L11 6Z') +
        E('#11233D', 30, -0.5, 4.8, 11.3) +
        E(b, 30, 0, 3.2, 8) +
        E('#DFF2FF', 31, -1, 1.3, 4.2) +
        L('#FFFEF8', 1.1, 'M15 -7L28 -9M-21 -10H-12') +
        L(n, 1.75, 'M-27 0H-37M-37 -10V12M-44 0H-35') +
        P(w, 'M-36 -13Q-18 0-36 13Z') +
        P('#355379', 'M-36 -13Q-27 -4-28 0L-36 10Z') +
        C(r, -44, 0, 2.2) +
        star('#FFFEF8', 32, -5, 4.3)
      )
  }
}
