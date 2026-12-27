'use strict'

const {E, G, L, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'Breach in the dunes',
  title_de: 'Durchbruch in den Dünen',
  alt: 'Sunlight shines between two dunes and onto the strand.',
  alt_de: 'Zwischen zwei Dünen fällt Sonnenlicht auf den Strand.',
  ink: 'clay',
  tracks: [{layer: 'reflection', effect: 'transform:translateX(4px)', seconds: 14}],
  draw({a, b, d, h, m, n, r, v, w}) {
    return E(r, 460, 114, 65, 65) +
      star(b, 358, 83, 4) +
      E(n, 524, 45, 1.4, 1.4) +
      E(n, 534, 78, 1, 1) +
      P(a, 'M0 190Q312 173 387 141L600 148V220H0Z') +
      P(w, 'M50 220Q421 136 600 154V220Z') +
      G('reflection',
        ripple(r, 464, 155, 0.73) +
        ripple(r, 457, 161, 0.41) +
        ripple(r, 468, 166, 0.32) +
        ripple(v, 458, 175, 0.61) +
        ripple(v, 445, 180, 0.32)
      ) +
      P(m, 'M0 201C273 179 328 98 405 152L442 169 368 220H0ZM600 99Q545 130 508 159L462 177 600 211Z') +
      P(h, 'M0 220Q311 185 368 148L433 173 345 220ZM600 136Q536 163 495 169L427 220H600Z') +
      P(d, 'M92 220Q364 178 392 160L422 174 333 220ZM600 171L465 220H600Z') +
      P(w, 'M313 220L445 170 468 166 425 195 438 194 395 220Z') +
      P(b, 'M386 186L394 175 403 182Z') +
      L(n, 1, 'M383 174q-2-29-15-34M381 174q-7-19-24-21M386 173q1-25 7-31M527 186q-5-23-18-29M531 184q1-21 7-30')
  }
}
