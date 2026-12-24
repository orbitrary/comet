'use strict'

const {C, E, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Heliostat well',
  title_de: 'Heliostatbrunnen',
  alt: 'Two beams of sunlight converge in a pit beneath blue mirrors.',
  alt_de: 'Zwei Sonnenstrahlen treffen sich in einer Grube unter blauen Spiegeln.',
  ink: 'clay',
  tracks: [{layer: 'focus', effect: 'opacity:.61', seconds: 10}],
  draw({a, amber, b, coral, d, h, ivory, m, n, r, w}) {
    return C(r, 464, 80, 46) +
      star(n, 365, 71, 3) +
      C(b, 576, 44, 2) +
      P(a, 'M0 196L277 174 367 152 472 144 600 123V220H0Z') +
      P(m, 'M0 211l299-23 116-21 98-3 87-28v84Z') +
      P(d, 'M341 220l83-30 28-34 84-10 64 19v55Z') +
      P(d, 'M356 197l114-53 93 9 37 32-89 35H390Z') +
      P(m, 'M371 197l97-44 97 6 25 24-89 34Z') +
      P(h, 'M417 195l55-30 76 1 24 17-64 28Z') +
      P(d, 'M452 195l23-18 54-6 15 15-33 19Z') +
      L(coral, 1.2, 'M434 116l-25 12m83-13 65 3') +
      L(n, 2, 'M386 187l8-50 16 43m127-15 18-46 17 42') +
      L(n, 1.2, 'M390 158l15 11m140-29 20 13m-10-34v44') +
      P(amber, 'M383 134l109 60 17 2-104-65Zm174-18-59 80 10-1 67-81Z') +
      P(b, 'M346 131l56-15 38 14-61 16Zm172-21 52-14 30 16-54 15Z') +
      L(w, 1.2, 'M363 126l35 14m-17-18 36 13m-56 2 58-15m115-16 29 16m-14-21 29 17m-46 0 52-15') +
      G('focus',
        star(ivory, 502, 193, 8) +
        E(coral, 502, 195, 20, 3)
      )
  }
}
