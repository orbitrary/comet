'use strict'

const {E, G, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Silica trees',
  title_de: 'Kieselbäume',
  alt: 'Forked crystal trunks split blue and red light above a ridge.',
  alt_de: 'Verzweigte Kristallstämme brechen das Licht über einem Grat in blaue und rote Strahlen.',
  ink: 'steel',
  tracks: [{layer: 'stars', effect: 'opacity:.62', seconds: 13}],
  draw({a, b, d, h, m, n, r, u, w}) {
    const tree =
      P(d, 'M-14 3L-9 -46 -39 -64 -46 -97 -20 -84 -17 -70 -7 -63 -7 -115 2 -139 13 -121 9 -67 22 -83 23 -104 40 -117 40 -76 7 -47 10 -3Z') +
      P(u, 'M-13 3L0 -47 -3 -119 2 -139 -7 -115 -7 -63 -20 -80 -46 -97 -39 -64 -9 -46ZM7 -47L40 -76 40 -117 34 -81 9 -67Z') +
      P(w, 'M-45 -96L-20 -83 -16 -73 -34 -80ZM1 -138L13 -120 9 -72 4 -114ZM22 -83L24 -104 40 -117Z') +
      P(b, 'M-7 -61L0 -49 -2 -5ZM9 -67L27 -88 23 -79Z')
    return E(r, 487, 113, 64, 64) +
      G('stars',
        star(b, 348, 101, 4) +
        E(n, 389, 46, 1.6, 1.6) +
        E(n, 538, 57, 1.6, 1.6)
      ) +
      P(a, 'M0 207L340 144 399 163 512 108 600 136V220H0Z') +
      P(m, 'M0 220L324 181 472 160 600 138V220Z') +
      P(h, 'M209 220L383 183 490 158 600 171V220Z') +
      P(d, 'M268 220L485 168 566 154 600 154V220Z') +
      transform('translate(387 183) rotate(-5) scale(0.6)', tree) +
      transform('translate(571 162) rotate(7) scale(0.5)', tree) +
      transform('translate(444 179) rotate(-5) scale(1.05)', tree) +
      transform('translate(531 177) rotate(7) scale(0.79)', tree) +
      P(u, 'M286 220L429 181 459 178 348 220ZM477 220L526 175 540 175 499 220Z')
  }
}
