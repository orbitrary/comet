'use strict'

const {C, G, L, P, pine, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Freight at the lunar rim',
  title_de: 'Fracht am Mondrand',
  alt: 'A freight train hauls two containers along a raised track at moonrise.',
  alt_de: 'Bei Mondaufgang zieht ein Güterzug zwei Container über ein Viadukt.',
  ink: 'steel',
  tracks: [{layer: 'detail1', effect: 'opacity:.61', seconds: 10}],
  draw({a, alloy, amber, b, coral, d, dark, h, m, n, r, u, w}) {
    return C(r, 424, 87, 65) +
      C(coral, 422, 65, 15) +
      C(coral, 465, 84, 8) +
      star(n, 310, 94, 2) +
      C(n, 384, 24, 1) +
      star(n, 522, 55, 3) +
      C(b, 555, 49, 1.5) +
      star(n, 551, 77, 3) +
      P(coral, 'M369 96l92 2-10 3-81-1Z') +
      L(n, 1.2, 'M407 44h36m-21 6h30m-78 14h5') +
      P(a, 'M0 190L105 187 225 190 326 171 376 175 445 158 510 140 566 119 600 122V220H0Z') +
      P(m, 'M0 207q214-8 325-19l56 2 139-45 80-20v95Z') +
      P(m, 'M0 220l273-31 42-19 31 16 79-19 58-38 49-18 25-35 43-12v156Z') +
      P(w, 'M513 120l43-43 44-13-24 18-21 2-1 16-10-6Z') +
      P(h, 'M119 220l173-22 26-18 31 18 174-36 77-41v99Z') +
      transform('translate(352 200) rotate(-16)',
        P(d, 'M-74 0H323V14H-74Z') +
        L(u, 3, 'M-66 6H303') +
        L(w, 1.4, 'M-68 1h371') +
        transform('translate(12 12) rotate(16)',
          P(d, 'M-16 0l32-9v10l-7 12v112h-18V17Z') +
          P(h, 'M-10 3l8-2v110h-4V14Z')
        ) +
        transform('translate(67 12) rotate(16)',
          P(d, 'M-16 0l32-9v10l-7 12v112h-18V17Z') +
          P(h, 'M-10 3l8-2v110h-4V14Z')
        ) +
        transform('translate(122 12) rotate(16)',
          P(d, 'M-16 0l32-9v10l-7 12v112h-18V17Z') +
          P(h, 'M-10 3l8-2v110h-4V14Z')
        ) +
        transform('translate(177 12) rotate(16)',
          P(d, 'M-16 0l32-9v10l-7 12v112h-18V17Z') +
          P(h, 'M-10 3l8-2v110h-4V14Z')
        ) +
        transform('translate(232 12) rotate(16)',
          P(d, 'M-16 0l32-9v10l-7 12v112h-18V17Z') +
          P(h, 'M-10 3l8-2v110h-4V14Z')
        ) +
        L(dark ? '#040D1B' : '#11233D', 6, 'M0 -7h239') +
        P(r, 'M0 -10v-36h64v36Zm70 0v-36h67v36Z') +
        P(coral, 'M0 -46l8-5h64l-8 5Zm70 0 8-5h65l-6 5Z') +
        L(dark ? '#B83343' : '#D43331', 3, 'M9-40v24m12 0v-24m14 0v24m13 0v-24m34 0v24m14 0v-24m13 0v24m14 0v-24') +
        P(dark ? '#C8E6FC' : '#E9F1F8', 'M143-10v-40h40l50 26v14Z') +
        P(b, 'M143-19h90v9h-90Z') +
        P(dark ? '#040D1B' : '#11233D', 'M162-43h22l31 16h-53Z') +
        L('#FFFCF5', 2, 'M187-41v14') +
        P('#11233D', 'M145-51h35l8 5h-43Z') +
        L(d, 1.5, 'M124-48l-7-8h14l-7 8m24 7v25m-3 0h10v-24h-10m-137 5h48m20 0h52') +
        L('#FFF9EF', 1.2, 'M7-43h47m23 0h51m32 20h59m-200-6v8m76-8v8') +
        P(b, 'M159-17h69l9 5h-78Z') +
        C('#071523', 14, -6, 6) +
        C(alloy, 14, -6, 3) +
        C('#11233D', 14, -6, 1.5) +
        C('#071523', 51, -6, 6) +
        C(alloy, 51, -6, 3) +
        C('#11233D', 51, -6, 1.5) +
        C('#071523', 84, -6, 6) +
        C(alloy, 84, -6, 3) +
        C('#11233D', 84, -6, 1.5) +
        C('#071523', 120, -6, 6) +
        C(alloy, 120, -6, 3) +
        C('#11233D', 120, -6, 1.5) +
        C('#071523', 164, -6, 6) +
        C(alloy, 164, -6, 3) +
        C('#11233D', 164, -6, 1.5) +
        C('#071523', 215, -6, 6) +
        C(alloy, 215, -6, 3) +
        C('#11233D', 215, -6, 1.5) +
        G('detail1',
          P(amber, 'M228 -26q0 6 6 6q-6 0 -6 6q0 -6 -6 -6q6 0 6 -6Z')
        )
      ) +
      P(b, 'M351 51q0 4 4 4q-4 0 -4 4q0 -4 -4 -4q4 0 4 -4Z') +
      pine(d, 304, 220, 34) +
      pine(d, 322, 220, 53) +
      pine(d, 290, 220, 20)
  }
}
