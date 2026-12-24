'use strict'

const {C, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Rest under a young moon',
  title_de: 'Rast unter einem jungen Mond',
  alt: 'A slender red crescent hangs above a solitary blue stone. A faint rim reveals the moon in shadow.',
  alt_de: 'Eine rote Mondsichel steht über einem einsamen blauen Stein. Ein feiner Saum umreißt die Schattenseite des Mondes.',
  ink: 'iris',
  tracks: [{layer: 'light', effect: 'opacity:.38', seconds: 12}],
  draw({a, b, d, dark, h, m, n, r, u, w}) {
    return C(n, 343, 103, 1.1) +
      star(n, 381, 68, 5) +
      C(n, 529, 38, 1.2) +
      C(n, 554, 94, 1.3) +
      C(n, 568, 82, 1) +
      C(dark ? '#0B1429' : '#F3EAEB', 465, 90, 64) +
      P(r, 'M433 34.57A64 64 0 1 0 514.03 131.14A64 64 0 0 1 433 34.57Z') +
      L(dark ? '#6D536F' : '#E6CACC', 0.9, 'M439 31.52A64 64 0 0 1 518 125.87') +
      G('light',
        star(b, 537, 67, 5.3) +
        star(n, 545, 61, 2.1)
      ) +
      P(a, 'M0 189Q250 181 345 166Q436 152 513 169L600 148V220H0Z') +
      P(m, 'M0 207Q241 183 373 182T600 169V220H0Z') +
      P(h, 'M69 220L370 190 439 180 473 178 525 183 600 166V220Z') +
      P(d, 'M187 220L393 195 452 180 489 186 546 181 600 189V220Z') +
      P(u, 'M314 220L437 190 458 185 473 185 416 206Z') +
      P(d, 'M426 189L447 171 474 163 485 169 493 182 477 191Z') +
      P(b, 'M429 187L447 171 474 163 456 180Z') +
      P(w, 'M433 184L447 171 474 163 454 173Z') +
      P(m, 'M474 163L488 171 493 183 486 180Z') +
      P(d, 'M460 191L493 181 537 188Z')
  }
}
