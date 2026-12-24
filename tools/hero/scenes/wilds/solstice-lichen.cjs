'use strict'

const {E, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Solstice lichen',
  title_de: 'Sonnenwendflechte',
  alt: 'A narrow shaft of solstice light crosses the branching lichen on a rock face.',
  alt_de: 'Zur Sonnenwende fällt ein schmaler Lichtstrahl über verzweigte Flechten an einer Felswand.',
  ink: 'clay',
  tracks: [{layer: 'light', effect: 'opacity:.78', seconds: 15}],
  draw({a, b, d, h, n, r, u, v}) {
    return E(r, 522, 79, 58, 58) +
      star(b, 351, 67, 5) +
      E(n, 418, 91, 1, 1) +
      P(a, 'M0 212L246 167 321 172 383 130 432 154 600 86V220H0Z') +
      P(h, 'M0 220L342 181 390 121 451 96 483 130 506 103 567 79 600 99V220Z') +
      P(d, 'M245 220L381 166 432 122 458 131 456 168 516 120 574 90 600 102V220Z') +
      P(u, 'M387 130L426 107 412 148 392 172 389 160 342 181ZM500 144L555 107 523 175 526 145 482 181Z') +
      L(r, 5, 'M390 197Q418 176 431 141M412 175L386 166 372 149M422 162L406 139 410 117M428 150L453 147 461 136M397 192Q459 184 486 156M460 174L483 179 496 169') +
      L(v, 2.6, 'M378 156L388 146M390 168L366 171M408 138L394 123M411 145L422 131M443 149L445 134M462 167L469 149M476 178L485 194') +
      P(b, 'M481 198L507 173 500 190 527 168 509 195Z') +
      G('light',
        P('#FFCE91', 'M520 83L384 220H340Z') +
        P('#FFF7E6', 'M520 83L378 220H367Z')
      )
  }
}
