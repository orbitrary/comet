'use strict'

const {C, G, L, P, pine, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Ceramic listening array',
  title_de: 'Keramisches Horchfeld',
  alt: 'Three curved dishes face the sky from a purple ridge.',
  alt_de: 'Drei gewölbte Antennenschüsseln auf einem violetten Bergrücken weisen in den Himmel.',
  ink: 'iris',
  tracks: [{layer: 'feed', effect: 'opacity:.52', seconds: 8}],
  draw({a, b, coral, d, h, n, r, u}) {
    return C(r, 399, 96, 44) +
      star(b, 486, 52, 3) +
      C(n, 555, 55, 1) +
      star(n, 340, 66, 3) +
      P(a, 'M0 196l280-8 117-30 105-18 98 3v77H0Z') +
      P(h, 'M0 218l333-29 108-15 87-19 72 3v62Z') +
      P(d, 'M0 220l300-23 74-8 67-22 40 6 29-8 90-26v81Z') +
      transform('translate(368 195) scale(0.62)',
        L(n, 2, 'M-20 1L0-48 18 2m-30-13 18-21m-12 0 18 21M0-48V2') +
        transform('translate(0 -49) rotate(26)',
          P(n, 'M-39-21Q0 21 39-21Z') +
          P(r, 'M-39-21q39 9 78 0Q0 16-39-21Z') +
          L(n, 1.2, 'M-24-20L0-54l24 34M0-54v36') +
          G('feed',
            C(b, 0, -54, 4)
          ) +
          L(coral, 1.4, 'M-31-17q35 24 61 0')
        )
      ) +
      transform('translate(444 172) scale(0.85)',
        L(n, 2, 'M-20 1L0-48 18 2m-30-13 18-21m-12 0 18 21M0-48V2') +
        transform('translate(0 -49) rotate(26)',
          P(n, 'M-39-21Q0 21 39-21Z') +
          P(r, 'M-39-21q39 9 78 0Q0 16-39-21Z') +
          L(n, 1.2, 'M-24-20L0-54l24 34M0-54v36') +
          G('feed',
            C(b, 0, -54, 4)
          ) +
          L(coral, 1.4, 'M-31-17q35 24 61 0')
        )
      ) +
      transform('translate(544 158) scale(1.15)',
        L(n, 2, 'M-20 1L0-48 18 2m-30-13 18-21m-12 0 18 21M0-48V2') +
        transform('translate(0 -49) rotate(26)',
          P(n, 'M-39-21Q0 21 39-21Z') +
          P(r, 'M-39-21q39 9 78 0Q0 16-39-21Z') +
          L(n, 1.2, 'M-24-20L0-54l24 34M0-54v36') +
          G('feed',
            C(b, 0, -54, 4)
          ) +
          L(coral, 1.4, 'M-31-17q35 24 61 0')
        )
      ) +
      pine(d, 576, 163, 39) +
      pine(d, 597, 154, 66) +
      L(u, 1.3, 'M209 219q161-31 272-36t119-12')
  }
}
