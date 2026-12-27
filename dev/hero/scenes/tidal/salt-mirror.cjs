'use strict'

const {E, G, L, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'Salt mirror',
  title_de: 'Salzspiegel',
  alt: 'A long reflection of the low sun stretches across a level salt flat.',
  alt_de: 'Das Spiegelbild der tief stehenden Sonne zieht sich weit über eine ebene Salzfläche.',
  ink: 'clay',
  tracks: [{layer: 'glint', effect: 'transform:translateX(4px)', seconds: 14}],
  draw({a, b, h, m, n, r, v, w}) {
    return E(r, 465, 112, 56, 56) +
      star(b, 345, 74, 5) +
      E(n, 519, 42, 1.6, 1.6) +
      E(n, 359, 61, 1, 1) +
      P(a, 'M0 178L289 160 374 132 411 149 499 155 534 131 578 144 600 131V220H0Z') +
      P(h, 'M0 204L341 147 432 154 501 155 574 146 600 151V220Z') +
      P(w, 'M134 220L334 163 427 156H536L510 162 600 179V220Z') +
      G('glint',
        P(v, 'M415 157L520 157 497 167 507 168 464 182 424 172 429 167Z') +
        ripple(r, 467, 159, 1.13) +
        ripple(r, 460, 166, 0.75) +
        ripple(r, 471, 174, 0.38) +
        ripple(r, 467, 181, 0.34) +
        ripple(r, 477, 202, 0.49) +
        ripple(w, 493, 167, 0.8) +
        ripple(w, 433, 174, 0.49)
      ) +
      L(m, 1.1, 'M243 217L340 193 375 197 373 220M340 193L357 181 413 177 441 182 410 196 375 197M410 196L452 201 467 220M452 201L552 188 536 171M529 192L578 220M300 180L357 181M541 169L470 175 441 182') +
      P(b, 'M312 220L372 201 342 213Z')
  }
}
