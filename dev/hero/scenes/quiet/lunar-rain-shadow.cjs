'use strict'

const {E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'The rain shadow',
  title_de: 'Im Regenschatten',
  alt: 'Slanting rain falls behind the ridge below an arc in the sky.',
  alt_de: 'Unter einem Bogen am Himmel ziehen schräge Regenschleier hinter einem Bergkamm vorüber.',
  ink: 'steel',
  tracks: [{layer: 'rain', effect: 'transform:translate(-3px,1px)', seconds: 11}],
  draw({a, b, d, h, m, r, u}) {
    const litDrop = L(u, 1.1, 'M0 0l-28 79')
    const drop = L(b, 1.1, 'M0 0l-28 79')
    return E(r, 395, 93, 47, 47) +
      star(b, 339, 51, 4) +
      P(a, 'M323 181Q430 3 600 39V59Q456 28 323 181Z') +
      P(m, 'M365 154Q477 31 600 66V87Q468 66 365 154Z') +
      P(a, 'M0 201L277 177 389 145 441 158 600 121V220H0Z') +
      P(h, 'M67 220L381 159 465 163 600 117V220Z') +
      G('rain',
        transform('translate(484 77)', drop) +
        transform('translate(492 76.37)', litDrop) +
        transform('translate(500 74.57)', litDrop) +
        transform('translate(508 71.9)', drop) +
        transform('translate(516 68.77)', litDrop) +
        transform('translate(524 65.67)', litDrop) +
        transform('translate(532 63.1)', drop) +
        transform('translate(540 61.46)', litDrop) +
        transform('translate(548 61.01)', litDrop) +
        transform('translate(556 61.83)', drop) +
        transform('translate(564 63.77)', litDrop) +
        transform('translate(572 66.54)', litDrop) +
        transform('translate(580 69.7)', drop) +
        transform('translate(588 72.75)', litDrop) +
        transform('translate(596 75.2)', litDrop)
      ) +
      P(d, 'M100 220L342 156 401 102 475 171 532 170 600 149V220Z') +
      P(u, 'M206 220L371 140 401 102 437 137 402 118 348 185Z') +
      P(b, 'M441 167L460 160 484 178 452 176Z')
  }
}
