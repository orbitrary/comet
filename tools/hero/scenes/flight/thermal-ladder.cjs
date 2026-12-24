'use strict'

const {C, G, L, P, pine, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'The thermal ladder',
  title_de: 'Thermikleiter',
  alt: 'A small red glider rides a spiralling updraft above a rocky shelf.',
  alt_de: 'Ein kleiner roter Hängegleiter kreist im Aufwind über einem Felsvorsprung.',
  ink: 'clay',
  tracks: [{layer: 'glider', effect: 'transform:translate(3px,-1px)', seconds: 16}],
  draw({a, b, d, h, n, r, u}) {
    return C(r, 533, 111, 47) +
      C(n, 337, 84, 1) +
      star(b, 368, 57, 3) +
      C(n, 563, 35, 1) +
      P(a, 'M0 203l272-9 152-27 42-51 64 14 70-35v125H0Z') +
      P(h, 'M216 220l178-31 42-47 37-4 54 9 73-37v110Z') +
      P(d, 'M401 220l61-75 72 21 66-34v88Z') +
      P(u, 'M337 220l104-39 26-35 45 12-37-4-23 35Zm129-100 35 9-25-3-22 14Z') +
      L(n, 1.1, 'M353 189Q330 146 433 151Q505 139 451 124Q367 132 363 107Q361 88 437 93Q480 99 462 74L472 65', '3 4') +
      transform('translate(469 53) rotate(-15)',
        G('glider',
          P(n, 'M-74 0l55-11 38 1L83 9 45 5 4 1-18 4Z') +
          P(r, 'M-74 0l58-17 36 6L84 9 9-4Z') +
          P(b, 'M-20-6l17-4 31 8-25 1Z') +
          L(n, 1.6, 'M-21 0l18 19L13 1') +
          P(n, 'M-19 20l22-3 8 4-30 3Z') +
          C(n, 2, 15, 3)
        )
      ) +
      pine(d, 569, 192, 40) +
      pine(d, 589, 197, 79)
  }
}
