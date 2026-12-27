'use strict'

const {E, G, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'After the quiet impact',
  title_de: 'Nach dem stillen Einschlag',
  alt: 'A single bright trail ends at a shallow crater with a blue fragment.',
  alt_de: 'Eine einzelne Leuchtspur endet in einem flachen Krater mit einem blauen Bruchstück.',
  ink: 'clay',
  tracks: [{layer: 'wake', effect: 'opacity:.62', seconds: 15}],
  draw({a, b, d, h, m, n, r, u, w}) {
    return star(b, 367, 71, 4) +
      E(n, 402, 60, 1.3, 1.3) +
      E(n, 576, 116, 1.7, 1.7) +
      P(a, 'M0 190L313 163 405 122 480 148 600 127V220H0Z') +
      P(m, 'M0 218Q431 140 600 162V220Z') +
      P(h, 'M0 220Q386 149 600 172V220Z') +
      E(u, 462, 175, 112, 26) +
      E(d, 462, 172, 95, 21) +
      G('wake',
        P(r, 'M575 22Q512 95 460 167L466 170Q507 105 575 22Z') +
        P(w, 'M536 68L461 165 468 164Z') +
        star('#FFF7E6', 493, 127, 4)
      ) +
      P(b, 'M447 157L473 147 491 174 448 183 433 177Z') +
      P(w, 'M433 177L448 157 473 147 455 168Z') +
      P(d, 'M236 220L414 190 464 198 496 193 600 176V220Z')
  }
}
