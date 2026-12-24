'use strict'

const {E, G, L, P, pine, star} = require('../../brush.cjs')

module.exports = {
  title: 'Ridge of changing albedo',
  title_de: 'Grat mit wechselnder Albedo',
  alt: 'A red tent marks a campsite below a long white ridge.',
  alt_de: 'Ein rotes Zelt markiert einen Lagerplatz unter einem langen weißen Grat.',
  ink: 'cobalt',
  tracks: [{layer: 'warmth', effect: 'opacity:.62', seconds: 12}],
  draw({a, b, d, h, m, n, r, v, w}) {
    return E(r, 408, 115, 56, 56) +
      star(b, 336, 62, 4) +
      E(n, 477, 53, 1.4, 1.4) +
      E(n, 553, 43, 1, 1) +
      P(a, 'M0 190L266 172 347 121 373 137 429 112 460 72 476 84 544 50 600 82V220H0Z') +
      P(m, 'M0 217L340 152 392 165 428 133 461 74 459 94 485 128 544 50 600 92V220Z') +
      P(w, 'M353 170L418 123 460 72 476 84 544 50 600 82 576 81 549 65 544 85 534 71 474 127 502 88 471 95 460 84Z') +
      P(h, 'M100 220L334 196 386 171 459 144 496 160 600 117V220Z') +
      P(d, 'M225 220L433 168 562 183 600 151V220Z') +
      pine(h, 395, 181, 30) +
      pine(h, 381, 186, 42) +
      pine(h, 362, 190, 26) +
      pine(d, 572, 175, 68) +
      pine(d, 550, 185, 40) +
      pine(d, 589, 183, 49) +
      L(n, 1, 'M383 201L447 124 491 201M445 124L501 115 551 185') +
      P(v, 'M404 192L447 124 501 115 545 172 477 188Z') +
      P(r, 'M445 125L501 115 545 172 477 188Z') +
      P('#111F37', 'M422 190L446 145 461 189Z') +
      P(b, 'M481 138L508 133 519 148 492 154Z') +
      G('warmth',
        P('#FFCE91', 'M430 189L446 152 445 183 449 188L487 220 442 220Z')
      )
  }
}
