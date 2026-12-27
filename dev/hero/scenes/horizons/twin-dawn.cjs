'use strict'

const {C, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Light from two suns',
  title_de: 'Licht zweier Sonnen',
  alt: 'A pair of rising suns casts diverging shadows from the survey cairn.',
  alt_de: 'Zwei aufgehende Sonnen werfen die Schatten eines Steinhaufens mit Messflagge in verschiedene Richtungen.',
  ink: 'clay',
  tracks: [{layer: 'detail1', effect: 'opacity:.61', seconds: 10}],
  draw({a, amber, b, coral, d, dark, h, m, n, r, v, w}) {
    return C(r, 442, 103, 34) +
      C(v, 533, 86, 46) +
      star(b, 349, 87, 4) +
      C(n, 434, 34, 1) +
      star(n, 490, 60, 3) +
      C(n, 310, 132, 1) +
      P(a, 'M0 179Q213 181 322 169Q404 128 470 142Q538 128 600 117V220H0Z') +
      P(m, 'M0 195Q218 191 331 178Q396 152 472 162Q516 147 600 140V220H0Z') +
      P(h, 'M0 220l329-32 81-20 65 9 68-16 57 5v54Z') +
      P(h, 'M0 220l337-28 37-29 28-36 17 4 38 29 40-4 77-54 26 8v110Z') +
      P(w, 'M366 173l36-46 17 4 38 29-34-14-10 4-10-13Zm159-36 49-35-9 14-13 3Z') +
      P(d, 'M348 220l71-35 33 8 24-4 64 11 60-16v36Z') +
      P(dark ? '#773F4D' : '#BB8271', 'M321 220l82-37 117-6 80 32v11Z') +
      P(dark ? '#040D1B' : '#11233D', 'M480 185l-7-11-40 7-96 39h35Z') +
      P(dark ? '#43253A' : '#76495B', 'M467 184l20-4 70 40h-39Z') +
      P(d, 'M431 186l6-9 18-6 28 1 24 6 8 7-36 5Z') +
      P(m, 'M437 177l19-6 31 2-10 9-27 1Z') +
      P(d, 'M448 169l6-8 27-1 17 5 4 7-33 3-17-2Z') +
      P(coral, 'M448 169l6-8 20 1-5 8-16 2Z') +
      P(d, 'M452 160l7-9 22-3 11 9-3 4Z') +
      P(m, 'M459 151l21-3-7 9-20 1Z') +
      P(d, 'M461 149l3-7 9-3 10 5-1 4Z') +
      L(dark ? '#040D1B' : '#11233D', 2, 'M471 147V102') +
      P(b, 'M472 106l34 4-10 7 7 7-31-3Z') +
      G('detail1',
        P(amber, 'M498 108q0 4 4 4q-4 0 -4 4q0 -4 -4 -4q4 0 4 -4Z')
      ) +
      L(n, 1.3, 'M516 77h20m-10 5h20m-142 15h19') +
      L(w, 1.3, 'M461 166l4-1m20 6 10-1m-47 8h7') +
      L(w, 1.2, 'M483 144l-1 4m7 9-5 3m5 5 7 3m-17 13 4-2') +
      P(d, 'M411 198l11-8 16 5Zm89-34 13-9 9 10Zm19 17 6-4 11 5Z')
  }
}
