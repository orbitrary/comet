'use strict'

const {C, G, L, P, R, fleck, pine, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Cargo skiff on an ammonia lake',
  title_de: 'Frachtkahn auf dem Ammoniaksee',
  alt: 'A skiff carries two strapped crates across a still inlet.',
  alt_de: 'Ein Kahn trägt zwei festgezurrte Kisten über eine stille Bucht.',
  ink: 'fjord',
  tracks: [{layer: 'reflections', effect: 'transform:translateX(3px)', seconds: 14}],
  draw({a, b, coral, d, glass, h, ivory, m, n, oxide, r, u, w}) {
    return C(r, 395, 111, 46) +
      star(n, 306, 114, 3) +
      star(b, 495, 67, 4) +
      C(n, 545, 52, 1) +
      P(a, 'M0 185Q254 187 371 159L469 121 555 139 600 108V220H0Z') +
      P(m, 'M0 200Q288 194 415 165Q480 144 600 146V220H0Z') +
      P(d, 'M0 220l235-32 89-45 38 13 35 12-184 52Z') +
      P(h, 'M0 220l263-44 66-21 49 9 25 8 63-4 69-22 65-42v116Z') +
      P(m, 'M0 220l335-49h265v49Z') +
      P(w, 'M206 220l191-51 93 1-72 10 20 9-36-2-25 16 31 6-84 3 6 8Z') +
      G('reflections',
        fleck(r, 397, 172, 55) +
        fleck(coral, 381, 180, 43) +
        fleck(coral, 390, 190, 26) +
        fleck(d, 480, 183, 112) +
        fleck(u, 485, 197, 65) +
        fleck(w, 523, 203, 71)
      ) +
      pine(d, 334, 160, 31) +
      pine(d, 317, 164, 49) +
      pine(d, 575, 137, 37) +
      transform('translate(476 183)',
        P(d, 'M-82-19l167-7-29 26H-61Z') +
        P(r, 'M-77-16l153-5-7 8-141 3Z') +
        L(w, 1, 'M-80-18l160-6') +
        P('#11233D', 'M-16-21v-27H28l7 25Z') +
        P(b, 'M14-50v-16h24l10 15Z') +
        P('#071523', 'M10-19v-33h42l7 28Z') +
        P(glass, 'M14-48h18v14H14Zm21 0h12l7 14H35Z') +
        L(n, 1.5, 'M31-63v-22m-8 9h15') +
        P(coral, 'M31-84l17 4-17 3Z') +
        transform('translate(-54 -20)',
          R(oxide, 0, -29, 27, 29) +
          L('#FFF9EF', 1.2, 'M3-25l21 22M3-3l21-22')
        ) +
        transform('translate(-24 -21)',
          R(coral, 0, -29, 27, 29) +
          L('#FFF9EF', 1.2, 'M3-25l21 22M3-3l21-22')
        ) +
        C(ivory, 67, -16, 2)
      )
  }
}
