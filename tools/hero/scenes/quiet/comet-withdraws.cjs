'use strict'

const {E, G, P, pine, star} = require('../../brush.cjs')

module.exports = {
  title: 'A comet withdrawing',
  title_de: 'Ein Komet zieht fort',
  alt: 'A bright blue comet leaves twin trails over rolling purple hills.',
  alt_de: 'Ein leuchtend blauer Komet zieht zwei Schweife über sanfte violette Hügel.',
  ink: 'iris',
  tracks: [{layer: 'tail', effect: 'transform:translate(3px,-1px)', seconds: 17}],
  draw({a, b, d, h, m, n, r, v}) {
    return E(n, 381, 46, 1.4, 1.4) +
      E(n, 352, 119, 1.3, 1.3) +
      E(n, 574, 105, 1.5, 1.5) +
      star(b, 451, 66, 4) +
      star(n, 483, 118, 3.4) +
      P(a, 'M0 192Q220 193 361 150Q490 122 600 164V220H0Z') +
      P(m, 'M0 214Q353 203 600 132V220H0Z') +
      P(h, 'M164 220Q501 141 600 161V220Z') +
      P(d, 'M256 220Q427 214 600 180V220Z') +
      pine(d, 512, 198, 32) +
      pine(d, 528, 194, 51) +
      pine(d, 556, 200, 42) +
      pine(d, 539, 192, 24) +
      G('tail',
        P(r, 'M321 166Q414 91 538 51L525 68Q430 85 321 166Z') +
        P(v, 'M370 166Q422 116 542 48L537 60Q487 75 370 166Z') +
        P(b, 'M392 112Q448 73 539 42Q549 40 548 50Q538 59 509 63Q433 86 392 112Z') +
        star('#FFF7E6', 539, 50, 6)
      )
  }
}
