'use strict'

const {C, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  ink: 'fjord',
  tracks: [{layer: 'bubbles', effect: 'transform:translateY(-3px)', seconds: 14}],
  draw({a, b, coral, d, dark, h, m, n, r, u, w}) {
    return C(r, 345, 90, 36) +
      star(n, 485, 46, 3) +
      C(n, 380, 42, 1) +
      P(a, 'M0 196Q338 168 447 115T600 71V220H0Z') +
      P(m, 'M0 214q340-36 459-91l141-37v134Z') +
      P(h, 'M166 220l216-47 104-31 114-47v125Z') +
      P(d, 'M287 220q137-11 236-53l77-38v91Z') +
      P(b, 'M397 179q124 28 142-44 12-52-54-60 77-10 78 54 1 54-71 66-49 10-95-16Z') +
      P(u, 'M488 74q68-13 80 46-13-28-43-32Z') +
      L(w, 1.2, 'M485 70q42-13 66 8m-194 91 40-15m-38 25 53-18') +
      transform('translate(440 118)',
        P(r, 'M-19 7q-25-4-34-20l13 1-9-18 17 5 10-14 3 15 16 32Z') +
        P(n, 'M-19-16C-17-35-9-45-18-58L-6-54 1-66 7-54Q24-59 32-44L48-40 48-33Q42-30 24-34L5-24Q-2-10 12 0C48 27 15 86-25 76-61 66-48 24-24 34-8 40-17 62-29 54Q-20 54-24 45C-38 37-43 62-22 66Q7 68-3 44C-16 21-25 17-19-16Z') +
        P(m, 'M-8-20q-4 20 9 36 20 19 3 44 31-23 5-54-14-14-8-28Z') +
        P(r, 'M-3-45l11-12 5 8-7 7Zm-13 41q-2 9-14 15 10 5 21-3Z') +
        C(w, 21, -45, 4) +
        C('#11233D', 22, -45, 2) +
        L(m, 1.3, 'M42-38h4m-31 4 10-2') +
        P(coral, 'M-23-21l-10-11 13 3Zm1 11-11-6 10-1Zm-5 16 6-7 3 3Z') +
        P(u, 'M6 20q4-8 22-12l-6 9 2 4-13 4Z') +
        L(w, 1, 'M13 19l9-7') +
        L(u, 1.5, 'M-13 17l6-3m0 12 8-4m-1 13 9-3m-6 13 8 1m-12 11 8 2m-11 6 5 4')
      ) +
      G('bubbles',
        `<circle fill="none" stroke="${dark ? '#477DA6' : '#68B0CA'}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" cx="494" cy="74" r="3"/>` +
        `<circle fill="none" stroke="${dark ? '#477DA6' : '#68B0CA'}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" cx="503" cy="64" r="5"/>` +
        C(dark ? '#477DA6' : '#68B0CA', 501, 53, 1.5)
      )
  }
}
