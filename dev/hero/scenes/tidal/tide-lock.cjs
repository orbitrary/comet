'use strict'

const {E, G, L, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'The tide lock',
  title_de: 'Die Gezeitenschleuse',
  alt: 'A blue launch waits at a red lock gate below the raised canal.',
  alt_de: 'Ein blaues Motorboot wartet unterhalb des Kanals vor einem roten Schleusentor.',
  ink: 'cobalt',
  tracks: [{layer: 'leak', effect: 'transform:translateY(-2px)', seconds: 9}],
  draw({a, b, d, h, m, n, r, u, w}) {
    return E(r, 451, 90, 47, 47) +
      star(b, 353, 95, 4) +
      E(n, 374, 74, 1.4, 1.4) +
      P(a, 'M0 194L264 174 378 113 447 124 548 103 600 80V220H0Z') +
      P(m, 'M0 218L355 153 445 124 600 111V220Z') +
      P(h, 'M0 220L385 135 459 121 448 166 361 220ZM518 131L600 98V220H470Z') +
      P(d, 'M0 220L398 138V169L325 220ZM525 185V132L600 107V220H560Z') +
      P(w, 'M307 220L398 169 525 179 560 220Z') +
      P('#76394B', 'M398 128L462 137 526 122V176L462 185 398 170Z') +
      P(r, 'M398 128L462 137 526 122V134L462 149 398 140ZM398 162L461 176 526 165V174L462 185 398 171Z') +
      P('#111F37', 'M399 119L406 119 405 170 398 170ZM458 127H465V183H458ZM519 114L526 114V175L519 176Z') +
      L(n, 1.5, 'M398 119L461 127 526 114M414 121V139M431 123V142M446 125V145M479 124V143M497 120V139M513 117V136') +
      G('leak',
        P('#FFF7E6', 'M460 164L456 185 439 188 474 190 465 186Z') +
        ripple(u, 464, 195, 0.37) +
        ripple(u, 524, 196, 0.27)
      ) +
      L('#111F37', 1.3, 'M407 194V171') +
      P('#111F37', 'M356 196H444L426 208H379Z') +
      P(b, 'M350 194L449 193 442 200 364 200ZM383 192L389 182H414L422 194Z') +
      P('#FFF7E6', 'M390 191L392 185 411 185 415 191Z')
  }
}
