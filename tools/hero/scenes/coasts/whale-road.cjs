'use strict'

const {E, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Road of whales',
  title_de: 'Walstraße',
  alt: 'A whale surfaces and blows a plume of spray beneath a red sun.',
  alt_de: 'Ein Wal taucht vor der roten Sonne auf und stößt eine Wasserfontäne aus.',
  ink: 'fjord',
  tracks: [{layer: 'spray', effect: 'transform:translateY(-2px)', seconds: 11}],
  draw({a, b, d, h, m, n, r, u, w}) {
    return E(r, 482, 105, 66, 66) +
      star(b, 349, 87, 4) +
      E(n, 543, 46, 1.4, 1.4) +
      E(n, 361, 63, 1.2, 1.2) +
      P(a, 'M0 204Q306 180 429 138Q487 122 600 145V220H0Z') +
      P(m, 'M0 211Q280 200 400 153Q467 133 600 156V220H0Z') +
      P(h, 'M136 220Q317 199 429 164Q514 133 600 166V220Z') +
      P(d, 'M329 188Q337 157 370 148C422 129 440 121 476 133Q521 147 540 145L568 125 569 149Q576 153 590 151Q576 168 551 170L481 179 390 199Z') +
      P(b, 'M384 144Q427 123 462 133Q427 128 407 146Z') +
      P(u, 'M330 182Q383 196 417 153L384 184Z') +
      P(w, 'M339 164Q375 168 391 157Q371 172 339 164Z') +
      E('#FFF7E6', 374, 154, 1.8, 1.8) +
      G('spray',
        P(w, 'M420 135Q412 89 371 80Q401 78 418 112Q405 83 389 65Q416 79 422 110Q428 70 470 57Q440 78 423 135Z') +
        E(w, 390, 70, 2.1, 2.1) +
        E(w, 408, 73, 1.2, 1.2) +
        E(w, 432, 79, 2.2, 2.2) +
        E(w, 459, 71, 1.4, 1.4)
      ) +
      P(h, 'M300 220Q346 183 433 175Q531 174 600 146V220Z') +
      P(d, 'M302 220Q405 182 466 186Q532 185 600 167V220Z') +
      L(w, 1.6, 'M336 186Q375 186 431 168M463 174Q516 174 556 159')
  }
}
