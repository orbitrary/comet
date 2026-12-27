'use strict'

const {C, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Ice core vault',
  title_de: 'Eiskernarchiv',
  alt: 'A stepped approach leads to a glowing crystal in a vaulted ice bank.',
  alt_de: 'Stufen führen zu einem leuchtenden Kristall in einem Gewölbe im Eis.',
  ink: 'cobalt',
  tracks: [
    {layer: 'crystal', effect: 'opacity:.61', seconds: 10},
    {layer: 'motion', effect: 'opacity:.61', seconds: 10}
  ],
  draw({a, b, coral, d, dark, frost, h, m, n, r, u, v, w}) {
    return C(r, 427, 103, 43) +
      star(n, 360, 73, 4) +
      C(n, 532, 49, 1) +
      P(a, 'M0 201l255-22 89-23 87-54 109-30 60 7v141H0Z') +
      P(m, 'M0 215l296-21 86-47 48-39 107-22 63 4v130Z') +
      P(d, 'M264 220l88-37 62-52 18-25 105-20 63 4v130Z') +
      P(h, 'M347 220l35-54 64-40 78-34 57-5 19 4v91l-102 38Z') +
      P(u, 'M389 176l55-48 78-34 59-4 19 5-55 14-44 24-69 17Z') +
      L(dark ? '#395988' : '#36577F', 1.5, 'M390 174l56-45 67-25m-87 54 68-33m-43 38 93-46m-15 66 64-59') +
      P(d, 'M425 197l35-57 34-16 37 7 11 19-31 39-67 18Z') +
      P(b, 'M438 194l25-46 31-15 35 4 5 14-23 33-63 18Z') +
      P(dark ? '#E5EFFD' : '#182B46', 'M453 191l16-32 27-17 24 4 4 7-20 28-44 16Z') +
      P(r, 'M467 178l17-30 15-4 22 3-13 19-28 18Z') +
      P(v, 'M484 148l15-4 22 3-7 10-17-3-15 11Z') +
      G('crystal',
        G('motion',
          P(frost, 'M487.8 153 Q493 153 493 147.8 Q493 153 498.2 153 Q493 153 493 158.2 Q493 153 487.8 153Z')
        ) +
        L(w, 1.35, 'M445 196l54-16m18-6 16-21') +
        P(coral, 'M469 177l27-23 8 6-24 23Z') +
        star(w, 493, 153, 5)
      ) +
      P(dark ? '#C8E6FC' : '#E9F1F8', 'M361 220l26-13h15l14-10h18l11-6 11 5-18 7h-18l-12 11h-15l-8 6Z') +
      P(dark ? '#789CBF' : '#BACDE7', 'M460 104l82-26 58 7-61 1Zm-99 54 46-22 35-30-13 22Z') +
      L(dark ? '#436285' : '#7294BB', 2, 'M523 190l32-42 45-18') +
      P(m, 'M384 167l32-39 16-12-11 30Zm22 13 5-24 16-14-8 27Z') +
      P(w, 'M391 157l25-29 8-2-14 20Zm18 10 5-13 9-9-5 15Z') +
      L(w, 1, 'M532 140l15-14 6 3m-32 58 22-33m-95 5 17-17') +
      L(n, 1.5, 'M376 213v-17l75-14v11m-34-4v9') +
      P(d, 'M0 220l261-21 76-5 29 26Zm462 0 74-18 64-43v61Z') +
      P(u, 'M525 210l33-32 12-5-8 25Z')
  }
}
