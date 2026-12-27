'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Atmospheric brake',
  title_de: 'Atmosphärenbremse',
  alt: 'An inflated red braking canopy tows a small blue capsule.',
  alt_de: 'Ein aufgeblähter roter Bremsschirm zieht eine kleine blaue Kapsel hinter sich her.',
  ink: 'clay',
  tracks: [{layer: 'lamp', effect: 'opacity:.61', seconds: 10}],
  draw({a, b, coral, d, glass, h, m, n, oxide, r}) {
    return star(b, 414, 39, 3) +
      C(n, 393, 81, 1.3) +
      C(n, 558, 132, 1) +
      '<g opacity="0.74">' +
        P(a, 'M647-11Q472 53 403 128Q380 157 370 220h32Q429 158 484 104Q545 53 633 25Z') +
      '</g>' +
      P(a, 'M0 220l331-17 57-43 113-7 99-26v93Z') +
      P(m, 'M234 220l140-21 106-26 80-7 40-20v74Z') +
      P(h, 'M357 220l74-21 47-5 65-19 57-3v48Z') +
      transform('translate(477 116) rotate(-33)',
        L(n, 1.2, 'M-42-5L62-45M-42 4L62 45M-42-5L78-29M-42 4L79 25M-42 0H90') +
        P(r, 'M55-55C126-55 126 55 55 55Q79 0 55-55Z') +
        P(coral, 'M55-55q48-1 52 46Q95-36 62-34Z') +
        P(oxide, 'M55 55q30 0 42-25Q76 40 61 36Z') +
        L(oxide, 2, 'M60-36q32 36 0 72m6-57q18 21 0 42') +
        L('#FFF9EF', 1.6, 'M62-51q29 1 39 23') +
        P(d, 'M-85-4l11-8h32v24h-32l-11-8Z') +
        L(n, 1.2, 'M-83-6h-5V6h5') +
        P(b, 'M-70-10h21v20h-21Z') +
        P(glass, 'M-70-10h21v5h-21Z') +
        L('#071523', 1, 'M-67-4v12m6-12v12m6-12v12') +
        G('lamp',
          star('#FFF9EF', -45, 0, 5) +
          C(r, -79, 0, 2)
        )
      )
  }
}
