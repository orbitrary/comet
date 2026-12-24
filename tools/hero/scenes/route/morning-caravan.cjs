'use strict'

const {C, G, L, P, R, fleck, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Caravan at first light',
  title_de: 'Karawane im ersten Licht',
  alt: 'Two rovers travel nose to tail as the sun rises above a ridge.',
  alt_de: 'Zwei Rover fahren hintereinander her, während die Sonne über einem Grat aufgeht.',
  ink: 'steel',
  tracks: [{layer: 'dust', effect: 'transform:translate(3px,-1px)', seconds: 16}],
  draw({a, alloy, b, coral, d, glass, ivory, m, n, r, u, w}) {
    const rover =
      P('#071523', 'M0-10h67v-15l-17-10H23L0-27Z') +
      P(r, 'M-3-12v-13l18-7h34l18 10v10Z') +
      P('#11233D', 'M24-32l8-8h13l13 14H24Z') +
      P(glass, 'M27-29l7-9h10l10 9Z') +
      P(b, 'M26-28h29v4H26Z') +
      R(alloy, 0, -11, 64, 4) +
      C('#071523', 8, -9, 9) +
      C(alloy, 8, -9, 5) +
      C('#11233D', 8, -9, 2) +
      C('#071523', 24, -9, 9) +
      C(alloy, 24, -9, 5) +
      C('#11233D', 24, -9, 2) +
      C('#071523', 52, -9, 9) +
      C(alloy, 52, -9, 5) +
      C('#11233D', 52, -9, 2) +
      L(n, 1.5, 'M3-27v-19m8 2v15') +
      C(r, 3, -46, 2) +
      L(coral, 1.5, 'M5-23h13m-13 4h11') +
      star(ivory, 64, -19, 3)
    return transform('translate(-55 -9)',
        C(r, 548, 89, 47)
      ) +
      P(a, 'M0 183L248 183 359 153 468 137 536 146 600 120V220H0Z') +
      P(m, 'M0 204l284-15 115-19 66-19 61 10 74-25v84Z') +
      star(n, 387, 85, 3) +
      C(b, 576, 57, 1) +
      P(d, 'M156 220l283-37 161-55v92Z') +
      transform('translate(464 178) rotate(-13)',
        P(m, 'M-225-5H190v30H-225Z') +
        L(w, 2, 'M-180 1H192') +
        P(d, 'M-100 1H99l-61 7-65 4Z') +
        transform('translate(18 0)', rover) +
        transform('translate(-65 0) scale(0.85)', rover)
      ) +
      G('dust',
        P(u, 'M335 205l25-13 23 1 7-7 36 6-28 4Z') +
        fleck(w, 391, 193, 35) +
        C(w, 361, 185, 2)
      )
  }
}
