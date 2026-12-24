'use strict'

const {C, E, G, L, P, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Rain back into the sun',
  title_de: 'Regen in die Sonne',
  alt: 'Beads of hot plasma fall along curved field lines towards two dark sunspots.',
  alt_de: 'Heiße Plasmatropfen fallen entlang gebogener Feldlinien auf zwei dunkle Sonnenflecken zu.',
  ink: 'clay',
  tracks: [{layer: 'light', effect: 'transform:translateY(3px)', seconds: 17}],
  draw({b, d, h, n, r, v}) {
    return C(n, 341, 83, 1.7) +
      C(b, 399, 62, 1.1) +
      C(n, 568, 38, 2) +
      C(n, 383, 133, 1) +
      C(n, 513, 31, 1) +
      C(b, 357, 105, 4) +
      P(v, 'M192 220Q433 74 600 110V220Z') +
      P(r, 'M215 220Q440 86 600 114V220Z') +
      P(v, 'M326 183Q428 129 534 123Q487 130 467 142L447 142L459 136Q402 148 326 183') +
      P('#B22735', 'M300 220Q443 151 600 156V220Z') +
      P('#822438', 'M481 220Q544 191 600 188V220Z') +
      transform('translate(436 153) rotate(-14) scale(1)',
        E(h, 0, 0, 23, 9)
      ) +
      transform('translate(440 152) rotate(-14) scale(1)',
        E(d, 0, 0, 14, 6)
      ) +
      transform('translate(537 126) rotate(-5) scale(1)',
        E(h, 0, 0, 17, 5)
      ) +
      transform('translate(536 126) rotate(-5) scale(1)',
        E(d, 0, 0, 10, 3)
      ) +
      P(r, 'M428 147C372 33 481-14 528 120C471 6 395 31 428 147') +
      L(v, 2, 'M420 145C379 4 499-5 534 125M437 150C404 56 460 33 525 122') +
      L('#FFDBAE', 1.4, 'M451 148Q447 130 448 119M509 127L501 112') +
      G('light',
        C(v, 415, 97, 3) +
        C(v, 424, 73, 2) +
        C(v, 469, 69, 2.4) +
        C(v, 508, 86, 3.8) +
        C(v, 520, 108, 2) +
        C(v, 430, 121, 3) +
        L(v, 2, 'M413 107l1 7m100-16 3 6')
      )
  }
}
