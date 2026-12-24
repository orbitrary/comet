'use strict'

const {E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Cloud of spores',
  title_de: 'Sporenwolke',
  alt: 'A cloud of tiny spores rises above three red-capped mushrooms on a lilac bank.',
  alt_de: 'Eine Wolke winziger Sporen steigt über drei Pilzen mit roten Hüten an einem fliederfarbenen Hang auf.',
  ink: 'iris',
  tracks: [{layer: 'spores', effect: 'transform:translate(3px,-1px)', seconds: 13}],
  draw({a, b, d, h, m, n, r, sand, u, v, w}) {
    const mushroom =
      P(u, 'M-78 -92Q-64 -67 0 -70Q60 -74 72 -93Q48 -113 0 -110Q-56 -111 -78 -92Z') +
      L(w, 1.25, 'M0 -78Q-48 -78 -66 -94') +
      L(w, 1.25, 'M0 -78Q-40 -78 -55 -94') +
      L(w, 1.25, 'M0 -78Q-32 -78 -44 -94') +
      L(w, 1.25, 'M0 -78Q-24 -78 -33 -94') +
      L(w, 1.25, 'M0 -78Q-16 -78 -22 -94') +
      L(w, 1.25, 'M0 -78Q-8 -78 -11 -94') +
      L(w, 1.25, 'M0 -78Q0 -78 0 -94') +
      L(w, 1.25, 'M0 -78Q8 -78 11 -94') +
      L(w, 1.25, 'M0 -78Q16 -78 22 -94') +
      L(w, 1.25, 'M0 -78Q24 -78 33 -94') +
      L(w, 1.25, 'M0 -78Q32 -78 44 -94') +
      L(w, 1.25, 'M0 -78Q40 -78 55 -94') +
      L(w, 1.25, 'M0 -78Q48 -78 66 -94') +
      P(w, 'M-6 -86Q-4 -26 -32 3L10 0Q-2 -40 8 -87Z') +
      P(a, 'M3 -80Q-8 -34 -22 2L8 0Q0 -53 8 -84Z') +
      P(r, 'M-78 -92Q-13 -193 72 -93Q20 -119 -78 -92Z') +
      P(v, 'M-66 -99Q-22 -145 25 -124Q-27 -133 -66 -99Z') +
      E(sand, 36, -112, 4, 2) +
      E(sand, 46, -107, 2.4, 1.4)
    return E(a, 490, 106, 70, 70) +
      P(m, 'M0 204Q329 195 433 137Q559 91 600 116V220H0Z') +
      P(h, 'M0 220L353 183 473 178 600 134V220Z') +
      P(d, 'M254 220Q453 181 600 150V220Z') +
      transform('translate(441 200) rotate(-10)', mushroom) +
      transform('translate(523 185) rotate(11) scale(0.58)', mushroom) +
      transform('translate(379 207) rotate(-24) scale(0.32)', mushroom) +
      P(d, 'M303 220Q433 183 483 197L547 174 600 159V220Z') +
      G('spores',
        E(n, 474, 91, 0.8, 0.8) +
        E(b, 481.37, 80.88, 1.1, 1.1) +
        E(b, 485.64, 98.18, 1.4, 1.4) +
        E(b, 486.56, 68.98, 1.7, 1.7) +
        E(n, 486.97, 91.24, 0.8, 0.8) +
        E(b, 490.16, 72.71, 1.1, 1.1) +
        E(b, 496.88, 71.9, 1.4, 1.4) +
        E(b, 504.63, 81.82, 1.7, 1.7) +
        E(n, 509.96, 55.82, 0.8, 0.8) +
        E(b, 511.65, 80.02, 1.1, 1.1) +
        E(b, 511.82, 54.99, 1.4, 1.4) +
        E(b, 514, 63.26, 1.7, 1.7) +
        E(n, 519.85, 64.28, 0.8, 0.8) +
        E(b, 527.68, 44.3, 1.1, 1.1) +
        E(b, 533.96, 67.19, 1.4, 1.4) +
        E(b, 536.6, 38.37, 1.7, 1.7) +
        E(n, 536.85, 54.39, 0.8, 0.8) +
        E(b, 538.15, 46.05, 1.1, 1.1) +
        E(b, 543, 34.19, 1.4, 1.4) +
        E(b, 550.6, 52.67, 1.7, 1.7) +
        E(n, 557.65, 23.21, 0.8, 0.8) +
        E(b, 561.35, 44.72, 1.1, 1.1) +
        E(b, 561.96, 27.71, 1.4, 1.4) +
        star(b, 561, 30, 4)
      )
  }
}
