'use strict'

const {C, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'The shadow plinth',
  title_de: 'Schatten auf dem Sockel',
  alt: 'The red tip of a tall stone pillar catches the light above a long shadow.',
  alt_de: 'Licht fällt auf die rote Spitze einer hohen Steinsäule, die einen langen Schatten wirft.',
  ink: 'iris',
  tracks: [
    {layer: 'glint', effect: 'opacity:.61', seconds: 10},
    {layer: 'motion', effect: 'opacity:.61', seconds: 10}
  ],
  draw({a, b, d, dark, h, m, n, r, u, v, w}) {
    return C(r, 543, 97, 55) +
      P(a, 'M0 201l283-15 121-47 112-19 84 2v98H0Z') +
      P(m, 'M0 215l294-15 117-43 105-18 84-3v84Z') +
      P(h, 'M199 220l123-14 117-34 97-8 64 6v50Z') +
      P(w, 'M332 220l63-24 110-37 56-4 39 15v50Z') +
      P(u, 'M373 220l31-19 104-34 44-3 48 12v44Z') +
      L(dark ? '#484B84' : '#534069', 1.6, 'M371 217l136-40 51-6 42 12m-196 35 109-38 87 29m-124-40 34 51m-92-31 39 31m114-51 20 51') +
      P(d, 'M468 198l-58 13-72-6 118-24 67-14 13 11Z') +
      P(h, 'M475 197l9-114 21-35 20 8 10 120-30 19Z') +
      P(d, 'M484 83l21-35 7 102-11 44-26 3Z') +
      P(r, 'M484 83l21-35 20 8-13 29-14 16Z') +
      P(v, 'M505 48l20 8-12 11-12 4Z') +
      P(h, 'M280 220l115-34 40-4-17 5 41 2-51 9-51 22Z') +
      P(u, 'M493 193l8-40 5 11 2 28Z') +
      P(b, 'M502 195l32-20 45-9-22 14-40 19Z') +
      G('motion',
        L(v, 2, 'M389 214q78-18 122-30')
      ) +
      L(dark ? '#9080A1' : '#CBC0D9', 1.4, 'M483 135l4-21m31-29 5 65') +
      star(n, 397, 66, 3) +
      C(n, 430, 44, 1) +
      G('glint',
        star('#FFF9EF', 511, 64, 4)
      ) +
      L(u, 1.3, 'M498 113v8m0 7v3m17-35 3 46') +
      P(d, 'M525 220l53-41 22-4v45Z')
  }
}
