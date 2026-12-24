'use strict'

const {C, G, L, P, pine, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Courtyard of mirrors',
  title_de: 'Spiegelhof',
  alt: 'A beam bounces between two tilted mirrors in a sunken courtyard.',
  alt_de: 'Ein Lichtstrahl springt zwischen zwei geneigten Spiegeln in einem abgesenkten Hof hin und her.',
  ink: 'clay',
  tracks: [{layer: 'detail1', effect: 'opacity:.61', seconds: 10}],
  draw({a, amber, b, d, dark, h, m, n, r, u, v, w}) {
    return C(r, 406, 102, 48) +
      star(b, 342, 53, 3) +
      C(n, 516, 44, 1) +
      P(a, 'M0 194Q238 190 342 159L456 122 600 89V220H0Z') +
      P(m, 'M0 208l312-18 113-40 80-28 95-18v116Z') +
      P(h, 'M244 220l201-52 155-37v89Z') +
      P(h, 'M351 220l57-40 144-33 48 11v62Z') +
      P(d, 'M356 220l93-42 151-11v53Z') +
      L(m, 1.4, 'M389 220l84-54m-17 54 74-56m5 56 48-56m-118 42 122-22') +
      transform('translate(-11 0)',
        P(d, 'M372 192l40-36 25-60 66-30 44 13-6 19-48 31-17 65-48 8Z') +
        P(h, 'M412 157l25-61 65-30 1 12-48 30-25 52Z') +
        P(dark ? '#E5EFFD' : '#182B46', 'M442 169l15-65 49-32 23 13-15 67-46 27Z') +
        P(r, 'M452 168l14-59 42-30 14 6-14 59-37 29Z') +
        P(v, 'M466 109l42-30 14 6-40 29-13 57-17-3Z') +
        P(w, 'M478 118l33-24-11 47-31 22Z') +
        P(u, 'M507 184l14-42 45-36 34 8v55l-66 24Z') +
        P(d, 'M515 182l15-39 38-33 32 12v34l-63 29Z') +
        P(b, 'M529 176l12-30 30-26 29 12v22l-58 24Z') +
        P(a, 'M540 175l10-26 25-21 24 11v13l-48 19Z') +
        P(amber, 'M477 120l94 22 9 9-101-19Z') +
        G('detail1',
          L('#FFFCF5', 3, 'M427 218 492 124 571 147 526 208') +
          P('#FFFCF5', 'M492 117q0 7 7 7q-7 0 -7 7q0 -7 -7 -7q7 0 7 -7Z') +
          P('#FFFCF5', 'M571 141q0 6 6 6q-6 0 -6 6q0 -6 -6 -6q6 0 6 -6Z')
        )
      ) +
      L(w, 1.6, 'M483 194l55-18m-55 23 57-17m-164 18 42-9') +
      pine(d, 368, 195, 31) +
      pine(d, 357, 201, 25) +
      pine(d, 345, 204, 17)
  }
}
