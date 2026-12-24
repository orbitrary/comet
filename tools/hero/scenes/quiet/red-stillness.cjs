'use strict'

const {E, G, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'Red stillness',
  title_de: 'Rote Stille',
  alt: 'A low red sun echoes in the narrow bands of the still water.',
  alt_de: 'Die tief stehende rote Sonne spiegelt sich in schmalen Streifen auf dem stillen Wasser.',
  ink: 'iris',
  tracks: [
    {layer: 'mist', effect: 'transform:translate(-3px,1px)', seconds: 15},
    {layer: 'water', effect: 'transform:translateX(4px)', seconds: 14}
  ],
  draw({a, b, h, m, n, p, r, w}) {
    return E(r, 458, 103, 67, 67) +
      G('mist',
        ripple(p, 496, 76, 0.63) +
        ripple(p, 528, 80, 0.46) +
        star(b, 349, 87, 4) +
        E(n, 533, 57, 1.4, 1.4)
      ) +
      P(a, 'M0 193Q293 165 371 143L443 160 552 144 600 137V220H0Z') +
      P(w, 'M0 220L372 158 600 151V220Z') +
      P(m, 'M98 220L402 184 372 177 457 183 290 220ZM600 162L518 173 544 178 469 198 600 186Z') +
      P(h, 'M0 220L380 201 339 209 450 206 398 220ZM490 220L600 194V220Z') +
      G('water',
        ripple(r, 459, 160, 0.91) +
        ripple(r, 468, 165, 0.62) +
        ripple(r, 453, 173, 0.54) +
        ripple(r, 467, 181, 0.23) +
        ripple(r, 461, 197, 0.31)
      )
  }
}
