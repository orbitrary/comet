'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Mutual eclipse',
  title_de: 'Gegenseitige Bedeckung',
  alt: 'One world slides into the shadow of another above a pair of volcanic cones.',
  alt_de: 'Über zwei Vulkankegeln schiebt sich ein Planet in den Schatten eines anderen.',
  ink: 'iris',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, l, m, n, r, u, v}) {
    return C(n, 345, 61, 1.5) +
      C(n, 489, 29, 1.5) +
      C(n, 546, 45, 2) +
      C(n, 373, 131, 1.4) +
      C(n, 573, 123, 1.3) +
      C(b, 494, 85, 54) +
      P(u, 'M442 67Q511 100 547 78L547 91Q497 101 442 67') +
      P(d, 'M440 85Q449 48 491 58Q516 62 528 96Q533 116 518 133A54 54 0 0 1 440 85') +
      L(l, 0.8, 'M369 170L418 138M485 98L585 38', '2 5') +
      C(r, 436, 125, 45) +
      P(v, 'M394 120Q406 76 447 85Q414 89 394 120') +
      transform('translate(436 125) rotate(35) scale(1)',
        P('#601D38', 'M0-45Q61 0 0 45A45 45 0 0 0 0-45')
      ) +
      G('light',
        star('#FFFEF8', 469, 95, 6) +
        star(b, 392, 31, 4) +
        C(n, 355, 144, 1.6)
      ) +
      P(a, 'M0 220L253 199 391 156 455 200 539 179 600 204V220Z') +
      P(m, 'M149 220L338 194 414 211 542 164 600 194V220Z') +
      P(h, 'M0 220L360 210 553 188 600 200V220Z') +
      P(d, 'M259 220L318 201 366 204 381 180H398L414 196 489 220ZM435 220L492 202 509 184H516L536 206 600 211V220Z')
  }
}
