'use strict'

const {C, G, L, P, pine, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Hanging greenhouses',
  title_de: 'Hängende Gewächshäuser',
  alt: 'Two suspended glass gardens grow red blooms along a steep cliff.',
  alt_de: 'Rote Blüten wachsen in zwei gläsernen Gewächshäusern, die an einer Steilwand hängen.',
  ink: 'lagoon',
  tracks: [{layer: 'glass', effect: 'opacity:.61', seconds: 10}],
  draw({a, b, d, dark, h, m, n, r, u, w}) {
    return C(r, 424, 103, 41) +
      C(n, 480, 36, 1) +
      star(b, 372, 53, 4) +
      P(a, 'M0 191l257-9 113-29 89-62 141-22v151H0Z') +
      P(m, 'M0 215l349-32 89-42 162-56v135Z') +
      P(d, 'M313 220l85-45 49-21 42-46 34-57 77-37v206Z') +
      P(h, 'M405 176l52-23 33-47 33-55 77-37v18l-66 36-27 67-46 39Z') +
      P(m, 'M517 75l17-26 66-32v12l-60 32-16 31Z') +
      L(d, 3, 'M304 220l39-61L600 23') +
      L(w, 1.3, 'M365 149l235-124') +
      transform('translate(403 185) scale(0.76)',
        L(n, 1.4, 'M-26-55v-7m52 7v-35') +
        L(n, 1.4, 'M-26-41v-16m52 0v16') +
        P(d, 'M-34-2v-32l16-16h36l16 16v32Z') +
        P(w, 'M-30-6v-27l14-13h32l14 13v27Z') +
        P(u, 'M-27-8v-22h54v22Z') +
        P(dark ? '#2D517A' : '#203959', 'M-22-8q-8-10 1-13l9 9 2-17 7 11 4-5 4 12q2-9 13-9l-4 12Z') +
        P(r, 'M-15-9q-13-15-2-12l5 4q6-9 12-6l-9 14Zm21-10q-11-8-6-12l5 3 6-4 3 6Z') +
        L(w, 1, 'M-11-25l10-17m9-1 16 11M-25-27l-3 6') +
        L(d, 1.4, 'M-33-34h67m-38 0v30m18-30v30') +
        P(h, 'M-38-6h76l-6 10h-64Z') +
        P(b, 'M-21-2h10v3h-10Z')
      ) +
      transform('translate(533 154)',
        L(w, 1.4, 'M-26-41v-41m52 41v-68') +
        L(n, 1.4, 'M-26-41v-16m52 0v16') +
        P(d, 'M-34-2v-32l16-16h36l16 16v32Z') +
        P(w, 'M-30-6v-27l14-13h32l14 13v27Z') +
        P(u, 'M-27-8v-22h54v22Z') +
        P(dark ? '#2D517A' : '#203959', 'M-22-8q-8-10 1-13l9 9 2-17 7 11 4-5 4 12q2-9 13-9l-4 12Z') +
        P(r, 'M-15-9q-13-15-2-12l5 4q6-9 12-6l-9 14Zm21-10q-11-8-6-12l5 3 6-4 3 6Z') +
        L(w, 1, 'M-11-25l10-17m9-1 16 11M-25-27l-3 6') +
        L(d, 1.4, 'M-33-34h67m-38 0v30m18-30v30') +
        P(h, 'M-38-6h76l-6 10h-64Z') +
        P(b, 'M-21-2h10v3h-10Z')
      ) +
      G('glass',
        star('#FFF9EF', 553, 118, 4) +
        star('#FFF9EF', 391, 164, 3)
      ) +
      pine(d, 592, 132, 66) +
      pine(d, 580, 120, 31)
  }
}
