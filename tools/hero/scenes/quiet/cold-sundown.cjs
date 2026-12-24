'use strict'

const {E, G, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'Cold sundown',
  title_de: 'Kalter Sonnenuntergang',
  alt: 'Cold light glints below a blue promontory at sundown.',
  alt_de: 'Bei Sonnenuntergang glitzert kaltes Licht im Wasser unter einer blauen Landzunge.',
  ink: 'clay',
  tracks: [{layer: 'light', effect: 'transform:translateX(4px)', seconds: 14}],
  draw({a, b, d, h, m, n, r, v, w}) {
    return E(r, 469, 101, 69, 69) +
      star(b, 369, 73, 4) +
      E(n, 563, 56, 1.2, 1.2) +
      P(a, 'M0 184Q220 176 347 134L446 153 600 130V220H0Z') +
      P(w, 'M0 220L360 167 556 142 600 154V220Z') +
      P(m, 'M124 220L304 179 399 159 405 177 342 185 394 192 306 220Z') +
      P(h, 'M178 220L420 151 446 152 485 174 400 180 354 201 395 204 377 220Z') +
      P(b, 'M320 191L420 151 446 152 470 166 421 159Z') +
      P(d, 'M200 220L382 185 353 208 404 213 392 220ZM600 172L541 191 573 196 511 220H600Z') +
      G('light',
        ripple(r, 493, 159, 0.65) +
        ripple(r, 488, 163, 0.48) +
        ripple(r, 506, 169, 0.38) +
        ripple(r, 469, 186, 0.54) +
        ripple(v, 428, 199, 0.88) +
        ripple(v, 458, 191, 0.41)
      )
  }
}
