'use strict'

const {E, G, P, ripple, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Orchard in the tide',
  title_de: 'Obstgarten in den Gezeiten',
  alt: 'Three fruit trees stand in shallow water above broken reflections.',
  alt_de: 'Drei Obstbäume stehen im flachen Wasser über ihren gebrochenen Spiegelbildern.',
  ink: 'lagoon',
  tracks: [{layer: 'ripples', effect: 'transform:translateX(4px)', seconds: 15}],
  draw({a, b, d, h, kelp, m, n, r, v, w}) {
    const tree =
      P(d, 'M-12 0Q-1 -16 -4 -52L-36 -76 -7 -62 -15 -92 1 -69 27 -92 5 -51 6 -39 31 -54 6 -30Q7 -8 12 0Z') +
      P(h, 'M-51 -77Q-63 -89 -39 -101Q-45 -126 -11 -122Q3 -135 21 -118Q41 -120 39 -103Q68 -98 50 -75Q33 -59 17 -70L3 -80 -21 -72Q-44 -61 -51 -77Z') +
      P(kelp, 'M-49 -91Q-38 -99 -32 -99Q-29 -121 -7 -116Q13 -133 25 -109Q-3 -113 -12 -98Z') +
      E(r, -35, -80, 6, 6) +
      E(r, 11, -93, 8, 8) +
      E(r, 37, -78, 5.6, 5.6) +
      E(v, 9, -95, 2.4, 2.4)
    const reflection =
      P(m, 'M-11 0L7 0 -7 7 16 10 -12 16 28 20 -36 24 54 28 21 41 -56 32 -17 23 -34 21 -12 13Z') +
      ripple(v, 8, 33, 0.16) +
      ripple(d, 3, 6, 0.4) +
      ripple(b, 22, 19, 0.21)
    return E(a, 479, 99, 66, 66) +
      star(b, 376, 58, 4) +
      E(n, 562, 80, 1.4, 1.4) +
      E(n, 362, 95, 1, 1) +
      P(a, 'M0 197Q357 142 465 127L600 95V220H0Z') +
      P(m, 'M0 217Q454 156 600 128V220Z') +
      P(w, 'M174 220L416 168 478 158 600 147V220Z') +
      transform('translate(380 178) scale(0.68)', tree) +
      transform('translate(464 165)', tree) +
      transform('translate(550 155) scale(0.78)', tree) +
      G('ripples',
        transform('translate(380 178) scale(0.68)', reflection) +
        transform('translate(464 165)', reflection) +
        transform('translate(550 155) scale(0.78)', reflection)
      )
  }
}
