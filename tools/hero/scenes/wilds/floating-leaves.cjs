'use strict'

const {E, G, L, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'Leaves on the floating garden',
  title_de: 'Blätter im schwimmenden Garten',
  alt: 'Red petals and two veined leaves drift among fine ripples on a mountain pool.',
  alt_de: 'Rote Blütenblätter und zwei geäderte Blätter treiben in den feinen Wellen eines Bergtümpels.',
  ink: 'fjord',
  tracks: [{layer: 'ripples', effect: 'transform:translateX(4px)', seconds: 13}],
  draw({a, b, d, h, kelp, m, n, r, v, w}) {
    return E(r, 458, 129, 47, 47) +
      star(b, 525, 64, 4) +
      E(n, 401, 82, 1.6, 1.6) +
      P(a, 'M0 196L289 177 356 120 434 161 528 120 600 87V220H0Z') +
      P(h, 'M0 219L262 196 389 148 434 161 484 159 600 118V220Z') +
      P(w, 'M83 220L390 161H512L483 165 600 161V220Z') +
      P(m, 'M192 220L386 208 360 204 398 194 365 187 421 173 316 184ZM600 189L567 200 522 220H600Z') +
      G('ripples',
        ripple(v, 457, 163, 0.43) +
        ripple(v, 448, 169, 0.26) +
        ripple(v, 475, 175, 0.32) +
        L(h, 0.8, 'M396 194Q340 204 449 204T470 190M491 183Q535 179 556 183T516 192')
      ) +
      P(d, 'M373 196Q408 181 454 188Q437 204 373 196ZM491 186Q518 177 546 185Q523 194 491 186Z') +
      P(kelp, 'M376 195Q417 170 454 187Q420 202 376 195ZM491 185Q522 170 548 183Q518 192 491 185Z') +
      L(w, 0.8, 'M380 194L450 186M401 191l11-8m3 7 11 4m68-10 48-3m-31 2 9-5') +
      P(r, 'M447 185Q469 169 482 181Q472 192 447 185ZM473 192Q502 201 491 189L481 187ZM508 200Q523 194 535 199Q528 204 508 200Z') +
      P(b, 'M438 200L468 197 451 201Z')
  }
}
