'use strict'

const {E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Harp on the cliff',
  title_de: 'Harfe an der Felswand',
  alt: 'The strings of a scarlet harp bridge an alpine cleft.',
  alt_de: 'Die Saiten einer scharlachroten Harfe überspannen eine Felsspalte im Gebirge.',
  ink: 'iris',
  tracks: [{layer: 'wind', effect: 'transform:translateX(4px)', seconds: 13}],
  draw({a, b, d, dark, h, m, n, r, v, w}) {
    return star(b, 408, 63, 4) +
      E(n, 536, 31, 1.2, 1.2) +
      E(n, 331, 91, 1, 1) +
      P(a, 'M0 188L280 173 392 109 428 155 533 116 600 84V220H0Z') +
      P(m, 'M0 214L353 155 449 172 553 142 600 108V220Z') +
      P(h, 'M0 220L381 136 400 150 420 203 451 220ZM473 220L520 137 563 75 600 82V220Z') +
      P(d, 'M230 220L388 140 400 183 381 179 404 220ZM481 220L563 75 581 69 600 56V220Z') +
      transform('translate(0 0)',
        L(b, 1.55, 'M382 127V130') +
        L(n, 1, 'M392.93 126.24V136.39') +
        L(n, 1, 'M403.87 125.01V141.3') +
        L(n, 1, 'M414.8 123.32V144.72') +
        L(b, 1.55, 'M425.73 121.17V146.66') +
        L(n, 1, 'M436.67 118.56V147.11') +
        L(n, 1, 'M447.6 115.48V146.08') +
        L(n, 1, 'M458.53 111.94V143.56') +
        L(b, 1.55, 'M469.47 107.94V139.56') +
        L(n, 1, 'M480.4 103.48V134.08') +
        L(n, 1, 'M491.33 98.56V127.11') +
        L(n, 1, 'M502.27 93.17V118.66') +
        L(b, 1.55, 'M513.2 87.32V108.72') +
        L(n, 1, 'M524.13 81.01V97.3') +
        L(n, 1, 'M535.07 74.24V84.39') +
        L(n, 1, 'M546 67V70')
      ) +
      L(r, 9, 'M363 147L382 127Q464 123 546 67L561 89') +
      L(v, 2, 'M380 124Q465 120 545 64') +
      L(dark ? '#FFF9EF' : '#262040', 5, 'M382 130Q464 184 546 70') +
      L(b, 2, 'M382 130Q464 184 546 70') +
      G('wind',
        L(w, 1.1, 'M388 105C443 148 477 84 518 118M377 114Q414 126 432 120')
      )
  }
}
