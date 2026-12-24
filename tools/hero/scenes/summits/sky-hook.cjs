'use strict'

const {E, G, L, P, pine, star} = require('../../brush.cjs')

module.exports = {
  title: 'The sky hook',
  title_de: 'Der Himmelshaken',
  alt: 'A cable hoist lowers a red crate into a mountain valley.',
  alt_de: 'Ein Seilzug lässt eine rote Kiste in ein Bergtal hinab.',
  ink: 'cobalt',
  tracks: [{layer: 'lamp', effect: 'opacity:.62', seconds: 13}],
  draw({a, b, d, h, m, n, r, v, w}) {
    return E(r, 414, 130, 44, 44) +
      star(b, 339, 51, 4) +
      E(n, 528, 53, 1.4, 1.4) +
      P(a, 'M0 181L236 170 346 111 432 167 507 127 528 142 600 99V220H0Z') +
      P(m, 'M0 220L358 146 416 187 551 136 600 111V220Z') +
      P(h, 'M143 220L308 156 363 101 403 185 455 220ZM456 220L600 102V220Z') +
      P(d, 'M255 220L370 153 405 199 422 220ZM498 220L600 138V220Z') +
      pine(d, 381, 172, 37) +
      pine(d, 390, 187, 26) +
      pine(d, 551, 185, 26) +
      pine(d, 572, 171, 43) +
      L(n, 1.6, 'M353 116L365 65 375 128M356 107L371 96 361 86 368 81M354 67H380M365 59V66M365 66Q483 64 600 13M365 60Q483 58 600 7') +
      P(b, 'M448 47L486 41 481 58 456 61Z') +
      L(n, 2, 'M461 60V92Q466 101 473 94V60M467 96v5q9 7 0 11q-5 0-5-5M469 111L440 135M469 111L499 131') +
      P(r, 'M440 135L485 129 499 133V168L450 175 440 171Z') +
      P('#76394B', 'M440 135L451 139V175L440 171Z') +
      P(v, 'M440 135L485 129 499 133 451 139Z') +
      L(w, 1.5, 'M452 141L497 167M453 171L497 136M468 138V171') +
      G('lamp',
        E('#FFF7E6', 465, 52, 2.8, 2.8)
      )
  }
}
