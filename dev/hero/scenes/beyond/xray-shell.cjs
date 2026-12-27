'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Shell in X-rays',
  title_de: 'Hülle im Röntgenlicht',
  alt: 'A blue stellar remnant lights torn filaments inside a broken supernova shell.',
  alt_de: 'Ein blauer Sternenrest beleuchtet zerrissene Gasfäden in der aufgebrochenen Hülle einer Supernova.',
  ink: 'clay',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, m, n, r, w}) {
    return C(n, 332, 128, 1) +
      C(n, 374, 40, 2) +
      C(n, 418, 192, 1) +
      C(n, 533, 211, 1.2) +
      C(n, 574, 48, 1.4) +
      transform('translate(463 108) rotate(-20) scale(1)',
        P(a, 'M120-37Q71-59 43-82L-24-78Q-65-71-75-44Q-95-28-102 16Q-88 47-29 66L-7 76Q43 95 92 46L115 45L42 18Z') +
        P(m, 'M87-37L49-65L20-73L-41-62Q-64-41-84-3L-69 27L-14 63L42 62L90 39L38 4Z') +
        P(h, 'M71-32Q0-85-60-19L-65 13Q-31 60 41 45L64 26L26 8Z') +
        P(d, 'M118-9L-4-31Q-54-22-41 7Q-3 27 89 17L9 4Z') +
        L(r, 1.8, 'M-88 21Q-91-51-23-64M-69 44L-46 48L-30 61L4 63M15-68Q46-62 68-43M45 55L59 42L88 38') +
        P(b, 'M-14-9L112-7L11 1L96 16L-6 7Z') +
        G('light',
          star('#FFFEF8', 0, 0, 12) +
          star(b, 62, -41, 5) +
          star(r, -40, 40, 4) +
          C(w, -66, -5, 2) +
          C(w, -50, -29, 1) +
          C(w, 34, 29, 1.5)
        )
      )
  }
}
