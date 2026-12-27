'use strict'

const {E, G, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'Saddle on the day line',
  title_de: 'Sattel an der Taggrenze',
  alt: 'Sunlight touches a warm peak across a blue pool in the saddle.',
  alt_de: 'Warmes Sonnenlicht trifft einen Gipfel jenseits eines blauen Tümpels auf dem Bergsattel.',
  ink: 'clay',
  tracks: [{layer: 'sun', effect: 'transform:translateX(4px)', seconds: 13}],
  draw({a, b, d, h, m, n, r, u, v, w}) {
    return E(r, 523, 111, 61, 61) +
      star(b, 343, 71, 4) +
      E(n, 432, 47, 1.4, 1.4) +
      P(a, 'M0 197L283 171 339 124 394 108 434 64 482 125 526 151 600 94V220H0Z') +
      P(m, 'M0 220L306 178 403 111 434 64 476 126 492 133 551 153 600 117V220Z') +
      P(h, 'M192 220L340 158 394 129 434 64 457 119 502 151 547 159 600 126V220Z') +
      P(w, 'M343 160L391 104 434 64 486 132 450 106 445 120 436 96 419 112 423 92Z') +
      P(v, 'M408 166L431 101 422 137 435 127Z') +
      P(d, 'M218 220L404 155 478 164 518 159 600 143V220Z') +
      P(b, 'M300 220L419 175 529 163 584 172 508 187 534 190 420 220Z') +
      P(u, 'M408 188L438 179 477 189 455 191 462 197 438 211Z') +
      G('sun',
        ripple(v, 520, 169, 0.51) +
        ripple(v, 501, 176, 0.46) +
        ripple(v, 503, 180, 0.19) +
        ripple(w, 448, 198, 0.5) +
        ripple(w, 472, 190, 0.31)
      )
  }
}
