'use strict'

const {E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Seeds borne in low gravity',
  title_de: 'Samen in geringer Schwerkraft',
  alt: 'Seeds spill from a red pod and ride the air above a windswept hillside.',
  alt_de: 'Samen lösen sich aus einer roten Kapsel und gleiten im Wind über einen Hang.',
  ink: 'iris',
  tracks: [{layer: 'seeds', effect: 'transform:translate(3px,-1px)', seconds: 14}],
  draw({a, b, d, h, m, n, r, v}) {
    const seed =
      P(r, 'M-9 7Q-8 -2 0 0Q-1 6 -9 7Z') +
      L(n, 1.1, 'M0 0L17 -16M17 -16L13 -29M17 -16L22 -28M17 -16L30 -21M17 -16L29 -10') +
      P(b, 'M10 -30Q17 -33 29 -22L20 -23Z')
    return star(b, 335, 78, 4) +
      E(n, 403, 39, 1.5, 1.5) +
      E(n, 554, 126, 1.2, 1.2) +
      P(a, 'M0 194Q340 139 408 166Q528 197 600 127V220H0Z') +
      P(m, 'M70 220Q259 177 403 179Q535 182 600 149V220Z') +
      P(h, 'M250 220Q350 154 481 190Q564 214 600 180V220Z') +
      P(d, 'M314 220Q385 171 460 197Q519 212 600 208V220Z') +
      L(n, 2, 'M342 221Q375 139 433 110') +
      P(h, 'M376 161Q378 109 414 86Q397 134 376 161ZM385 151Q425 131 473 144L414 146Z') +
      P(r, 'M394 135Q403 65 466 73Q432 126 394 135ZM397 136Q427 107 477 117L440 135Z') +
      P(v, 'M402 123Q418 74 461 75L421 96ZM401 134L466 117 441 124Z') +
      G('seeds',
        transform('translate(459 94) rotate(-6) scale(0.52)', seed) +
        transform('translate(487 65) rotate(6) scale(0.9)', seed) +
        transform('translate(520 71) rotate(18)', seed) +
        transform('translate(548 85) rotate(27) scale(0.65)', seed) +
        transform('translate(559 40) rotate(3) scale(0.84)', seed)
      )
  }
}
