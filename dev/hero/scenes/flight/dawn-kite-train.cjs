'use strict'

const {C, G, L, P, pine, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Kites pulling dawn',
  title_de: 'Drachen ziehen den Morgen',
  alt: 'Two linked kites carry a line high above a sunlit slope.',
  alt_de: 'Zwei miteinander verbundene Drachen steigen an einer Leine über einem sonnigen Hang auf.',
  ink: 'steel',
  tracks: [
    {layer: 'tips', effect: 'transform:translate(3px,-1px)', seconds: 16},
    {layer: 'motion', effect: 'opacity:.61', seconds: 10}
  ],
  draw({a, b, d, h, ivory, m, n, r, secondary, u, v, w}) {
    return C(r, 365, 123, 36) +
      star(n, 486, 51, 3) +
      C(b, 395, 54, 1) +
      P(a, 'M0 192q186-13 303-16l97-25 78 7 122-32v94Z') +
      P(m, 'M0 208l269-15 109-21 84 1 138-33v80Z') +
      P(d, 'M234 220l144-28 88-10 85-22 49-4v64Z') +
      P(w, 'M275 220l101-25 61-4 109-23 54-3v7l-69 7-129 25-35 16Z') +
      pine(h, 572, 193, 40) +
      pine(h, 589, 186, 64) +
      pine(h, 551, 198, 30) +
      transform('translate(-37 2) scale(0.99)',
        L(n, 1.1, 'M408 171.7Q450 158 464 111L563 53') +
        P(r, 'M425 139q28-28 32-65 32 26 51 24-19 27-32 44-27-13-51-3Z') +
        P(v, 'M425 139q28-28 32-65 2 27 19 68-23-13-51-3Z') +
        L(h, 1.7, 'M457 74l18 68m-43-9 66-31') +
        P(b, 'M531 74q23-19 30-52 15 22 39 32-27 14-32 34-19-16-37-14Z') +
        P(u, 'M531 74q21-19 30-52 5 31 7 66-19-16-37-14Z') +
        G('motion',
          L(v, 2, 'M426 139q-15 15-12 28m118-93q-13 10-14 19')
        ) +
        L(secondary, 1.4, 'M561 22l7 66m-36-14 66-20') +
        L(ivory, 1.5, 'M448 122l16-9 9 10m80-73 12 4 7-6') +
        G('tips',
          P(n, 'M417 150q-13-5-13 2l18 11-2-9Z') +
          P(b, 'M518 89l-7-7 16 6-15 9Z')
        )
      ) +
      transform('translate(361 195)',
        L(d, 3, 'M-9 5l7-10 4 10m-5-23v14m-5-13 6 1 8-7') +
        C(n, -3, -22, 5) +
        P(r, 'M-8-17l7-1 3 12-10 1Z')
      ) +
      P(d, 'M295 220l55-21 39-2 48 10 58 13Z')
  }
}
