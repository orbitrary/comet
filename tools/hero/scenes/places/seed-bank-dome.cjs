'use strict'

const {C, G, L, P, R, pine, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Seed-bank dome',
  title_de: 'Kuppel der Saatgutbank',
  alt: 'Amber grain and young shoots grow in terraced beds beneath the curved glass of a hillside seed bank.',
  alt_de: 'Unter der gewölbten Glaskuppel einer Saatgutbank am Hang wachsen goldene Ähren und junge Triebe auf Terrassen.',
  ink: 'lagoon',
  tracks: [{layer: 'light', effect: 'opacity:.42', seconds: 11}],
  draw({a, b, d, dark, h, jade, m, n, p, r, u, w}) {
    const shoot =
      L(d, 2, 'M0 0Q-3 -23 -1 -48') +
      P(jade, 'M0 -21Q-17 -41 -23 -35Q-18 -19 0 -21ZM-2 -34Q10 -58 19 -56Q18 -44 -2 -34Z') +
      P(h, 'M0 -10Q7 -30 26 -31Q19 -12 0 -10ZM0 -42Q-14 -53 -10 -67Q3 -57 0 -42Z')
    const ear =
      L(d, 1.8, 'M0 0Q4 -41 0 -64') +
      P(jade, 'M2 -17Q-5 -39 -16 -39Q-12 -22 2 -17ZM2 -10Q6 -29 17 -29Q16 -18 2 -10Z') +
      P(dark ? '#FFBC7B' : '#FE9F45', 'M0 -44Q-9 -46 -10 -57Q-1 -54 0 -44ZM2 -47Q2 -58 11 -60Q10 -49 2 -47ZM0 -56Q-9 -59 -8 -68Q-1 -66 0 -56ZM2 -59Q1 -68 9 -71Q9 -61 2 -59ZM1 -67Q-5 -74 0 -81Q6 -74 1 -67Z')
    return C(n, 308, 68, 1.3) +
      C(n, 460, 22, 1) +
      C(n, 525, 44, 1.4) +
      star(b, 570, 74, 5) +
      C(r, 382, 89, 61) +
      P(p, 'M314 73H368L339 76H312ZM306 79H349L339 81H298Z') +
      P(a, 'M0 194Q255 184 304 152L347 125 367 136 402 109 483 118 553 130 600 92V220H0Z') +
      P(m, 'M20 220L282 179 330 154 377 144 432 148 486 122 552 147 600 118V220Z') +
      P(h, 'M174 220L360 168 441 133 579 156 600 135V220Z') +
      P(d, 'M274 220L424 164 552 163 600 143V220Z') +
      P(u, 'M253 220L418 181 541 180 396 220Z') +
      P(w, 'M331 220L442 180H478L394 220Z') +
      P(dark ? '#173D4B' : '#9ADDD3', 'M373 153A90 90 0 0 1 553 153Z') +
      P(dark ? '#387A83' : '#CAF2DE', 'M373 153A90 90 0 0 1 463 63Q420 80 411 153Z') +
      P(m, 'M495 69Q531 98 520 153H553A90 90 0 0 0 495 69Z') +
      P(h, 'M392 149L399 136H437V126H493V136H528L535 149Z') +
      transform('translate(423 141) rotate(-11) scale(0.73)', shoot) +
      transform('translate(448 131) rotate(8) scale(0.73)', shoot) +
      transform('translate(485 134) rotate(9) scale(0.8)', shoot) +
      transform('translate(509 146) rotate(12) scale(0.59)', shoot) +
      transform('translate(439 142) rotate(-9) scale(0.91)', ear) +
      transform('translate(473 138) rotate(6) scale(0.92)', ear) +
      transform('translate(519 147) rotate(-6) scale(0.6)', ear) +
      P(d, 'M379 143H438V150H480V138H540V155H379Z') +
      transform('translate(398 147) rotate(14) scale(0.4)', shoot) +
      transform('translate(467 151) rotate(15) scale(0.47)', shoot) +
      transform('translate(497 150) rotate(-10) scale(0.49)', shoot) +
      L(dark ? '#89C6BF' : '#143A4C', 1.6, 'M375 130H551M389 103H538M408 82H518M463 63V153M414 153C414 103 437 63 463 63C490 63 512 103 512 153') +
      L(dark ? '#4A9094' : '#103B43', 4, 'M373 153A90 90 0 0 1 553 153') +
      G('light',
        P('#FFFEF8', 'M390 113Q403 84 429 78Q402 97 400 113ZM386 122L394 118 392 128 383 132Z') +
        star('#FFFEF8', 407, 97, 5)
      ) +
      R(d, 368, 150, 190, 20, 2) +
      R(a, 375, 154, 176, 9) +
      R(d, 439, 144, 42, 26) +
      R(r, 434, 144, 51, 5) +
      R(dark ? '#173D4B' : '#9ADDD3', 450, 152, 20, 18) +
      R(d, 459, 152, 2, 18) +
      L(a, 2, 'M451 172H469M447 175H473M442 179H478') +
      R(d, 397, 154, 3, 9) +
      R(d, 419, 154, 3, 9) +
      R(d, 499, 154, 3, 9) +
      R(d, 524, 154, 3, 9) +
      L(d, 2, 'M463 63V51') +
      C(r, 463, 49, 3) +
      P(m, 'M316 220L389 201 439 186 465 186 384 220Z') +
      P(b, 'M320 220L406 201 376 213 356 220Z') +
      P(h, 'M417 220L493 194 568 176 600 173V220Z') +
      pine(d, 349, 174, 31) +
      pine(d, 337, 178, 21) +
      pine(d, 578, 187, 51) +
      pine(d, 593, 177, 73) +
      P(d, 'M439 220L524 191 539 198 562 183 600 169V220Z')
  }
}
