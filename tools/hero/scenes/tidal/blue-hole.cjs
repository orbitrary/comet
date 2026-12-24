'use strict'

const {E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Blue hole',
  title_de: 'Im blauen Loch',
  alt: 'A swimmer dives along the current towards a deep blue sinkhole.',
  alt_de: 'Ein Taucher folgt der Strömung zu einem tiefblauen Loch im Meeresboden.',
  ink: 'fjord',
  tracks: [{layer: 'bubbles', effect: 'transform:translate(1px,-4px)', seconds: 11}],
  draw({a, b, d, dark, h, m, n, r, u, v, w}) {
    return E(r, 483, 86, 55, 55) +
      star(b, 338, 83, 4) +
      E(n, 364, 65, 1.4, 1.4) +
      P(a, 'M0 183Q276 182 360 112Q415 62 520 75Q575 83 600 42V220H0Z') +
      P(m, 'M0 199Q214 209 363 117Q423 70 499 80Q576 88 600 54V220H0Z') +
      P(u, 'M382 106L403 95 324 203 261 219ZM431 84L453 81 373 189ZM463 81L491 81 426 173Z') +
      P(v, 'M440 75L471 71 518 76 480 76 465 78Z') +
      P(h, 'M100 220C279 208 381 117 482 133Q553 142 600 94V220Z') +
      P(b, 'M324 220Q433 114 588 140L600 151 540 220Z') +
      P(d, 'M359 220C411 168 495 132 600 151V220Z') +
      L(w, 1, 'M383 185Q445 145 522 140M361 188Q409 152 465 140') +
      transform('translate(461 130) rotate(20) scale(0.7)',
        P(dark ? '#AACDEE' : '#111F37', 'M-99 -4L-74 -9 -47 -3 -20 -10 -3 -8 2 -1 -6 6 -33 7 -67 29 -94 27 -92 21 -70 20 -51 6 -74 -2 -94 1Z') +
        P(r, 'M-40 1Q-20 -17 -7 -8L-11 0 -33 7Z') +
        L(dark ? '#AACDEE' : '#111F37', 5, 'M-12 -4L14 -13 38 -7M-19 1L-29 17 -11 23') +
        E(dark ? '#AACDEE' : '#111F37', 2, -3, 8, 8) +
        P(b, 'M3 -10L13 -6 9 -2 0 -4ZM-92 -10L-90 1 -115 9 -111 1 -113 -8ZM-89 20L-90 29 -115 31 -109 23Z')
      ) +
      G('bubbles',
        L('#FFF7E6', 0.9, 'M464 101a2 2 0 1 1 .1 0M471 100a3 3 0 1 1 .1 0') +
        E('#FFF7E6', 464, 94, 1.5, 1.5) +
        E('#FFF7E6', 474, 87, 1, 1)
      )
  }
}
