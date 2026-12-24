'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  ink: 'steel',
  tracks: [{layer: 'light', effect: 'opacity:.24', seconds: 7}],
  draw({a, b, d, dark, h, m, n, p, r, u, v, w}) {
    return star(n, 345, 66, 5) +
      C(n, 374, 104, 1) +
      C(n, 547, 31, 1.3) +
      C(n, 467, 178, 1) +
      C(n, 531, 169, 1.15) +
      C(n, 412, 40, 1.3) +
      transform('translate(477 100) rotate(-18) scale(1)',
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="155" ry="28" fill="none" stroke="${h}" stroke-width="0.8"/>`
        ) +
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="133" ry="23" fill="none" stroke="${u}" stroke-width="0.8"/>`
        ) +
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="115" ry="19" fill="none" stroke="${h}" stroke-width="4"/>`
        ) +
        transform('translate(0 0) rotate(0) scale(1)',
          `<ellipse rx="104" ry="16" fill="none" stroke="${m}" stroke-width="10"/>`
        ) +
        C(r, 0, 0, 61) +
        P(v, 'M-49 -36A61 61 0 0 1 49 -36Q19 -29 -49 -36Z') +
        P(dark ? '#8D2F44' : '#B92E35', 'M-59 -15Q-10 -7 59 -15L60 -8Q12 -1 -60 -8ZM-50 35Q-5 43 50 35A61 61 0 0 1 -50 35Z') +
        L(dark ? '#FFAE88' : '#FF9B70', 1.8, 'M-57 -21Q11 -15 57 -21M-55 27Q4 35 55 27') +
        P(dark ? '#6C2338' : '#942E43', 'M25 -55A61 61 0 0 1 6 60C49 46 62 -20 25 -55Z') +
        P(d, 'M-61 7Q0 24 61 7L59 17Q0 37 -59 17Z') +
        P(w, 'M-121 0A121 21 0 0 0 121 0H94A94 12 0 0 1 -94 0Z') +
        P(u, 'M-121 0A121 21 0 0 0 121 0H113A113 18 0 0 1 -113 0Z') +
        P(h, 'M-109 0A109 16 0 0 0 109 0H103A103 15 0 0 1 -103 0Z') +
        L(h, 1.2, 'M-123 0A123 22 0 0 0 123 0') +
        L(m, 0.6, 'M-128 0A128 24 0 0 0 128 0') +
        L(dark ? '#B8C8EB' : '#546282', 0.75, 'M-155 0A155 28 0 0 0 155 0') +
        L(v, 1.4, 'M-100 21Q-190 6 -139 -12') +
        L(b, 1.8, 'M-118 18Q-167 8 -151 -5') +
        C(dark ? '#BEDAFF' : '#20304F', -134, 16, 1.1) +
        C(dark ? '#BEDAFF' : '#20304F', -142, 11, 1.5) +
        C(dark ? '#BEDAFF' : '#20304F', -157, 1, 1.4) +
        C(dark ? '#BEDAFF' : '#20304F', -154, -8, 1) +
        C(dark ? '#BEDAFF' : '#20304F', -127, 14, 1) +
        C(dark ? '#BEDAFF' : '#20304F', -97, 22, 1.2) +
        transform('translate(-151 6) rotate(0) scale(1)',
          C(p, 0, 0, 10) +
          P(b, 'M-7 -4L-1 -8 6 -5 8 1 4 7 -3 8 -8 2Z') +
          P(d, 'M-8 -1L-2 4 6 4 3 8 -4 7 -8 3Z') +
          G('light',
            star('#FFFEF8', 2, -3, 3.8)
          )
        )
      ) +
      P(a, 'M0 220L295 212 409 202 492 206 600 183V220Z') +
      P(m, 'M271 220L394 211 461 215 600 203V220Z') +
      P(d, 'M386 220L550 212 600 192V220Z')
  }
}
