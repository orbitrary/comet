'use strict'

const {C, G, L, P, R, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Road along the rings',
  title_de: 'Straße am Ring',
  alt: 'A road winds round the volcanic rim, echoing the bright rings of the planet overhead.',
  alt_de: 'Eine Straße folgt einem Vulkankrater. Ihre Kurven greifen die Form der hellen Planetenringe am Himmel auf.',
  ink: 'iris',
  tracks: [{layer: 'light', effect: 'opacity:.3', seconds: 8}],
  draw({a, b, d, dark, h, m, n, r, v, w}) {
    return star(b, 322, 90, 4.4) +
      C(n, 365, 45, 1.3) +
      C(n, 552, 32, 1) +
      C(n, 531, 117, 1.5) +
      transform('translate(470 78) rotate(-17) scale(1)',
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="113" ry="18" fill="none" stroke="${m}" stroke-width="3"/>`
        ) +
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="103" ry="14" fill="none" stroke="${h}" stroke-width="1.3"/>`
        ) +
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="118" ry="22" fill="none" stroke="${r}" stroke-width="0.8"/>`
        ) +
        C(r, 0, 0, 59) +
        P(dark ? '#A83045' : '#C53539', 'M-41-42A59 59 0 0 1 43 40Q61-29-41-42Z') +
        P(v, 'M-54-22Q-16-13 22-18Q-22-9-56-17ZM-39-43Q-16-35 20-37Q-8-32-43-39Z') +
        P(dark ? '#A83045' : '#C53539', 'M-57 15Q-24 27 58 11Q12 39-48 32Z') +
        P(a, 'M-115-2C-115 26 111 27 115 0C111 31-115 30-115-2Z') +
        L(w, 1.8, 'M-109 3C-98 23 91 24 108 3') +
        L(h, 0.9, 'M-102 1C-88 20 100 19 103-1') +
        L(m, 1.3, 'M-115 1C-100 26 90 23 114 2')
      ) +
      P(a, 'M0 193L280 164 341 134 373 145 401 130 436 149 480 123 500 125 522 110 537 116 600 78V220H0Z') +
      P(m, 'M224 220L334 139 320 158 389 148 411 154 464 135 433 151 494 142 527 128 547 131 600 99V220Z') +
      P(h, 'M351 220L351 183 383 155 422 165 496 134 483 165 552 120 567 118 592 87 600 82V220Z') +
      P(d, 'M220 220L289 177 326 172 339 159 374 176 431 160 490 157 555 129 600 137V220Z') +
      P(m, 'M135 220Q248 176 342 175Q533 181 522 159Q518 146 463 147L441 145Q576 138 582 165Q592 186 516 220Z') +
      P(w, 'M132 220Q231 168 370 176Q541 186 520 156Q514 148 452 145Q552 145 539 165Q535 181 372 184Q252 186 208 220Z') +
      P(h, 'M163 220C297 151 508 204 529 164Q538 147 457 145Q561 144 561 162Q570 186 456 205L407 220Z') +
      P(d, 'M188 220C289 157 515 204 534 165Q546 146 465 145C578 148 577 173 467 189Q393 199 366 220Z') +
      L(w, 1.8, 'M273 220C332 181 543 202 545 162Q545 151 490 147', '14 7') +
      P(a, 'M376 220C427 193 551 192 559 166Q558 187 449 205L421 220Z') +
      P(d, 'M465 220L524 189 546 185 600 148V220Z') +
      P(h, 'M499 220L553 185 572 184 600 163V220Z') +
      P(m, 'M518 220L576 184 551 211 582 199 561 220Z') +
      transform('translate(442 205) rotate(0) scale(1)',
        P('#0A1426', 'M-5 0L-3-31H4L5 0Z') +
        P(b, 'M-3-31H4V-21H-4Z') +
        G('light',
          R(dark ? '#A7BFE6' : '#E3E9F9', -2, -29, 5, 4, 1) +
          star('#FFFEF8', 0.3, -27, 4)
        )
      ) +
      transform('translate(507 189) rotate(0) scale(1)',
        R(d, -2, -14, 5, 14) +
        R(b, -2, -15, 5, 6)
      ) +
      transform('translate(553 177) rotate(0) scale(1)',
        R(d, -1, -10, 3, 10) +
        R(b, -1, -11, 3, 4)
      ) +
      transform('translate(562 161) rotate(0) scale(1)',
        R(d, -1, -7, 2.4, 7) +
        R(b, -1, -8, 2.4, 3)
      ) +
      transform('translate(525 147) rotate(0) scale(1)',
        R(d, -1, -5, 1.9, 5) +
        R(b, -1, -6, 1.9, 2.6)
      )
  }
}
