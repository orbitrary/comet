'use strict'

const {E, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Reef lens',
  title_de: 'Rifflinse',
  alt: 'A blue fish swims through a shaft of light over branching coral.',
  alt_de: 'Ein blauer Fisch schwimmt über verzweigten Korallen durch einen Lichtkegel.',
  ink: 'fjord',
  tracks: [{layer: 'bubbles', effect: 'transform:translate(1px,-4px)', seconds: 10}],
  draw({a, b, d, h, m, n, r, v, w}) {
    return E(r, 454, 110, 64, 64) +
      star(b, 352, 72, 4) +
      E(n, 525, 45, 1.6, 1.6) +
      P(a, 'M0 193C324 191 364 50 469 78Q542 98 600 42V220H0Z') +
      P(m, 'M0 220C287 203 374 76 471 86Q525 101 600 61V220Z') +
      P(w, 'M305 183L421 84 455 84 365 204ZM481 88L502 90 401 202ZM535 88L567 76 508 157Z') +
      P(h, 'M63 220Q274 192 357 179L445 203Q539 208 600 118V220Z') +
      P(d, 'M276 220Q389 162 429 206Q578 204 600 155V220Z') +
      L(r, 7, 'M400 202L397 166 383 150 377 129M397 166L411 153 416 136M397 180L375 172 362 157M388 155L394 140') +
      L(v, 3, 'M364 160L363 148M406 160L421 153M379 139L364 130M412 146L429 137') +
      P('#111F37', 'M484 129Q510 107 540 105L548 118 583 91 565 126 575 150 542 137 512 157 503 149Z') +
      P(b, 'M438 145Q479 93 523 119L551 130Q502 162 438 145Z') +
      P('#FFF7E6', 'M445 145Q500 148 541 132Q503 159 445 145ZM482 124Q500 119 514 124L490 129Z') +
      L('#111F37', 1.3, 'M474 126Q485 132 477 145M439 144L450 142') +
      E('#111F37', 463, 137, 4, 4) +
      E('#FFF7E6', 462, 136, 1.6, 1.6) +
      G('bubbles',
        L('#FFF7E6', 1, 'M431 125a2.8 2.8 0 1 1 .1 0M424 113a1.8 1.8 0 1 1 .1 0') +
        E('#FFF7E6', 438, 118, 1.4, 1.4) +
        E('#FFF7E6', 435, 104, 1.4, 1.4)
      )
  }
}
