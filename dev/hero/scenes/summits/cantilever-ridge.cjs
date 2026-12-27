'use strict'

const {E, G, L, P, pine, star} = require('../../brush.cjs')

module.exports = {
  title: 'Cantilever ridge',
  title_de: 'Auskragender Grat',
  alt: 'A beacon stands on the tip of a rock shelf above an open ravine.',
  alt_de: 'Eine Signalbake steht auf der äußersten Spitze eines Felsvorsprungs über einer Schlucht.',
  ink: 'fjord',
  tracks: [{layer: 'lamp', effect: 'opacity:.62', seconds: 11}],
  draw({a, b, d, h, m, n, r, u}) {
    return E(r, 367, 107, 52, 52) +
      star(b, 525, 55, 4) +
      E(n, 320, 45, 1.3, 1.3) +
      E(n, 462, 46, 1.1, 1.1) +
      P(a, 'M0 197L243 171 338 126 392 144 445 129 500 153 600 123V220H0Z') +
      P(m, 'M0 220L326 166 383 177 499 138 600 147V220Z') +
      P(h, 'M200 220L364 182 437 213 600 116V220Z') +
      P(d, 'M332 220L485 175 514 148 394 130 379 107 442 101 527 112 600 75V220Z') +
      P(u, 'M379 107L444 100 520 107 548 98 473 123 411 117Z') +
      P(h, 'M395 124L411 117 473 123 518 119 495 143 477 129Z') +
      pine(d, 559, 112, 56) +
      pine(d, 575, 108, 72) +
      pine(d, 544, 120, 31) +
      L(n, 2, 'M417 112L430 76 447 112M421 99H441M420 105L438 87M441 106L424 86') +
      P('#111F37', 'M416 82V64H445V82Z') +
      P(r, 'M411 64L430 52 450 64Z') +
      P(b, 'M421 67H440V77H421Z') +
      G('lamp',
        star('#FFF7E6', 431, 72, 5) +
        P('#FFCE91', 'M423 70L355 62 421 74Z')
      )
  }
}
