'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Lines of stress',
  title_de: 'Spannungslinien',
  alt: 'A fractured blue crystal deflects fine contours across a red disc.',
  alt_de: 'Ein zerklüfteter blauer Kristall lenkt feine Linien vor einer roten Scheibe ab.',
  ink: 'cobalt',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({b, l, n, p, r}) {
    return transform('translate(458 108) rotate(0) scale(1)',
        transform('translate(0 0) rotate(-24) scale(1)',
          `<ellipse rx="125" ry="48" fill="none" stroke="${l}" stroke-width="0.9" stroke-dasharray="1 3"/>`
        ) +
        C(r, 0, 0, 65) +
        transform('translate(0 0) rotate(-12) scale(1)',
          transform('scale(1 -1)',
            L(n, 1, 'M-119 0Q-76 8-60 19C-2 55 52 34 68 22Q108 2 125 0') +
            L(n, 1, 'M-119 19Q-76 18-60 30C-2 71 52 49 68 32Q108 15 125 13') +
            L(n, 1, 'M-119 38Q-76 28-60 41C-2 87 52 64 68 42Q108 28 125 26')
          ) +
          transform('scale(1 1)',
            L(n, 1, 'M-119 0Q-76 8-60 19C-2 55 52 34 68 22Q108 2 125 0') +
            L(n, 1, 'M-119 19Q-76 18-60 30C-2 71 52 49 68 32Q108 15 125 13') +
            L(n, 1, 'M-119 38Q-76 28-60 41C-2 87 52 64 68 42Q108 28 125 26')
          ) +
          P(p, 'M-48-6L-20-36H22L48-5L0 42Z') +
          P(b, 'M-42-5L-19-30H-10L-17-5ZM-16-2H15L1 34ZM-11-6L-4-30H7L14-6ZM17-5L12-30H19L42-5Z') +
          P(n, 'M-40-2L-21-1L-4 32ZM40-2L20-1L5 31Z') +
          G('light',
            star(p, 14, -10, 8) +
            star(n, -86, -32, 7) +
            C(b, 111, 14, 6) +
            C(n, -119, 0, 3)
          )
        )
      )
  }
}
