'use strict'

const {E, G, L, P, pine, star} = require('../../brush.cjs')

module.exports = {
  title: 'Hut in the caldera',
  title_de: 'Hütte in der Caldera',
  alt: 'A path follows the crater rim to a cabin with a blue window.',
  alt_de: 'Ein Weg führt am Kraterrand entlang zu einer Hütte mit blauem Fenster.',
  ink: 'clay',
  tracks: [{layer: 'smoke', effect: 'transform:translate(-3px,1px)', seconds: 14}],
  draw({a, b, d, h, m, n, r, u, v, w}) {
    return E(r, 388, 79, 53, 53) +
      star(b, 329, 87, 4) +
      E(n, 471, 43, 1.4, 1.4) +
      P(a, 'M0 196L270 174 385 97 415 121 489 118 565 87 600 131V220H0Z') +
      P(m, 'M0 220L364 137 420 154 526 129 571 103 600 136V220Z') +
      P(h, 'M150 220Q451 84 600 173L577 220Z') +
      P(d, 'M192 220Q381 145 468 151L556 181 600 150V220Z') +
      P(u, 'M253 220Q394 169 496 179Q388 181 321 220Z') +
      P(w, 'M304 220Q453 155 535 180Q579 192 511 220H482Q560 190 524 184L478 181Q410 186 327 220Z') +
      P('#76394B', 'M429 178V144L451 116 514 124 534 151V181Z') +
      P(r, 'M421 150L450 112 519 121 543 154 479 152 450 126Z') +
      P(v, 'M427 149L450 123 479 152V180L428 177Z') +
      P('#111F37', 'M443 177V151H459V178ZM505 127V96H517V129Z') +
      P(b, 'M487 157L520 158V172L487 171Z') +
      L('#FFF7E6', 1.4, 'M504 157V171M488 164H520') +
      G('smoke',
        P(w, 'M509 98C481 77 530 80 521 63Q513 51 469 64Q508 45 524 56Q534 69 514 81Q504 85 509 98Z')
      ) +
      pine(d, 575, 178, 67) +
      pine(d, 586, 169, 49) +
      pine(d, 561, 181, 32)
  }
}
