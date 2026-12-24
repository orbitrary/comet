'use strict'

const {E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Moss under the polar light',
  title_de: 'Moos unter Polarlicht',
  alt: 'Tufts of blue moss reflect the green folds of a polar sky.',
  alt_de: 'Blaue Moospolster spiegeln die grünen Schleier des Polarlichts wider.',
  ink: 'cobalt',
  tracks: [{layer: 'aurora', effect: 'opacity:.78', seconds: 16}],
  draw({a, b, d, dark, foam, h, kelp, m, n, r}) {
    const moss =
      P(dark ? '#364D71' : '#6E95BC', 'M-43 0Q-39 -18 -31 -15Q-22 -35 5 -34Q24 -35 29 -23Q44 -19 47 0Q2 -9 -43 0Z') +
      P(b, 'M-41 -1Q-30 -16 -12 -17L-19 -9Q8 -21 38 -10L31 -9L42 -2Z') +
      P(foam, 'M-28 -18Q-16 -32 4 -32L11 -29 -14 -26Z')
    return E(r, 494, 115, 30, 30) +
      star(b, 377, 96, 5) +
      E(n, 424, 52, 1.8, 1.8) +
      E(n, 508, 64, 1.6, 1.6) +
      E(n, 466, 81, 1.1, 1.1) +
      G('aurora',
        P(kelp, 'M306 137C368 119 436 8 511 50Q562 82 600 16V50C558 106 523 44 485 53Q416 44 306 137Z') +
        P(dark ? '#6EA197' : '#D1F3E0', 'M344 140C416 52 469 37 517 63Q558 94 600 41V68C569 111 537 86 508 75Q441 42 344 140Z')
      ) +
      P(a, 'M0 189L260 175 346 131 419 157 488 145 576 93 600 86V220H0Z') +
      P(m, 'M0 210L256 187 371 150 461 177 557 127 600 113V220Z') +
      P(h, 'M142 220Q421 174 600 158V220Z') +
      P(d, 'M251 220Q425 197 600 165V220Z') +
      transform('translate(425 190) rotate(-10)', moss) +
      transform('translate(506 175) rotate(-10) scale(0.76)', moss) +
      transform('translate(550 160) rotate(-10) scale(0.46)', moss) +
      transform('translate(362 207) rotate(-10) scale(0.35)', moss) +
      L(n, 1.6, 'M413 162Q410 127 400 124M420 167Q423 139 435 137M523 155Q516 126 532 121') +
      E(r, 399, 123, 4.2, 4.2) +
      E(r, 436, 136, 3.8, 3.8) +
      E(r, 532, 121, 3, 3)
  }
}
