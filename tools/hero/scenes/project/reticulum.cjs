'use strict'

const {C, G, L, P, pine, star, transform} = require('../../brush.cjs')

module.exports = {
  ink: 'cobalt',
  tracks: [
    {layer: 'stars', effect: 'opacity:.61', seconds: 10},
    {layer: 'motion', effect: 'opacity:.61', seconds: 10}
  ],
  draw({a, b, d, dark, frost, glass, h, m, n, r, u, w}) {
    return C(r, 383, 113, 42) +
      star(n, 365, 45, 3) +
      C(n, 411, 61, 1) +
      star(b, 314, 93, 3) +
      P(a, 'M0 202l245-14 119-36 62-49 174-37v154H0Z') +
      P(m, 'M0 217l314-27 81-42 85-39 120-26v137Z') +
      transform('translate(-11 0)',
        P(h, 'M236 220l109-36 100-53 32 16 87-33 36-3v109Z') +
        P(d, 'M316 220l41-45 60-67 58-42 39 15 32 51-62 60 33 28Z') +
        P(h, 'M366 195l55-82 57-40 36 15 15 27-83 68-32 29Z') +
        P(u, 'M381 183l39-62 54-42 16 2-67 49-36 60Z') +
        `<ellipse fill="${d}" cx="511" cy="108" rx="88" ry="78" transform="rotate(-15 511 108)"/>` +
        `<ellipse fill="${h}" cx="512" cy="106" rx="79" ry="70" transform="rotate(-15 512 106)"/>` +
        `<ellipse fill="none" stroke="${u}" stroke-width="2.1" cx="512" cy="106" rx="75" ry="66" transform="rotate(-15 512 106)"/>` +
        `<ellipse fill="${w}" cx="518" cy="100" rx="66" ry="59" transform="rotate(-15 518 100)"/>` +
        `<ellipse fill="${a}" cx="521" cy="104" rx="59" ry="51" transform="rotate(-15 521 104)"/>` +
        L(dark ? '#395988' : '#36577F', 1.45, 'M484 53l-17 83m35-89-17 102m36-105-15 112m34-106-11 109m28-98-9 86m22-65-5 50m-109-46 118-10m-118 26 124-11m-120 29 121-10m-111 25 102-8m-81 24 61-7') +
        P(h, 'M456 99q2-36 31-47-10 25-8 47l-11 24Z') +
        '<g opacity="0.65">' +
          P(u, 'M464 92q43-38 86-35l7 8-61 46-29 8Z') +
        '</g>' +
        L(r, 2.5, 'M487 148l17-102m-42 76 114-12') +
        C(b, 491, 120, 8.6) +
        G('motion',
          P(frost, 'M485 120 Q491 120 491 114 Q491 120 497 120 Q491 120 491 126 Q491 120 485 120Z')
        ) +
        `<ellipse fill="none" stroke="${w}" stroke-width="1.6" cx="517" cy="101" rx="66" ry="59" transform="rotate(-15 517 101)"/>` +
        L(u, 2, 'M392 199l11 4m-7-10 13 5m-8-12 15 6m-10-13 17 7') +
        L(glass, 1.6, 'M490 60l17-10m21-5 17 4') +
        G('stars',
          star('#FFF9EF', 538, 92, 3) +
          star('#FFF9EF', 506, 130, 4) +
          C('#FFF9EF', 528, 116, 1.5)
        )
      ) +
      pine(d, 347, 209, 39) +
      pine(d, 333, 215, 27)
  }
}
