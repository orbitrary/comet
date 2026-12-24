'use strict'

const {E, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Swell over the reef',
  title_de: 'Dünung über dem Riff',
  alt: 'A breaking swell rises above a red reef.',
  alt_de: 'Eine Welle bricht über einem roten Riff.',
  ink: 'fjord',
  tracks: [{layer: 'spray', effect: 'transform:translate(1px,-4px)', seconds: 12}],
  draw({a, b, d, h, m, n, r, w}) {
    return E(r, 399, 126, 60, 60) +
      star(b, 352, 64, 4) +
      E(n, 510, 49, 1.6, 1.6) +
      E(n, 575, 76, 1.4, 1.4) +
      P(a, 'M0 203C373 183 413 57 543 88Q600 98 600 148V220H0Z') +
      P(m, 'M0 220Q383 182 468 124Q521 106 544 119Q512 73 455 98Q565 47 600 157V220Z') +
      P(h, 'M179 220Q396 182 473 101Q444 136 500 151Q569 169 600 131V220Z') +
      P(d, 'M270 220Q418 171 462 127Q511 203 600 152V220Z') +
      P(w, 'M365 156Q492 55 556 100Q529 57 454 91L495 72Q544 40 565 77Q581 81 578 102Q604 98 600 135Q549 102 527 111Q557 121 565 149Q546 129 507 123L543 119Q521 79 365 156Z') +
      G('spray',
        E(w, 568, 62, 4, 4) +
        E(w, 545, 50, 2, 2) +
        E(w, 586, 75, 4, 4) +
        E(w, 585, 58, 2.2, 2.2) +
        L(w, 1.2, 'M393 160Q460 116 497 111M425 178Q462 151 470 138')
      ) +
      P(r, 'M346 220L405 183 425 178 437 159 469 165 495 195 473 185 490 220Z') +
      P('#D83739', 'M379 220L430 188 454 167 469 165 495 195 473 185 490 220Z') +
      P(b, 'M414 220L453 207 475 191 523 190 484 202 493 207 448 220Z')
  }
}
