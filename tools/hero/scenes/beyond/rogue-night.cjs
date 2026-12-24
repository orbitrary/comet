'use strict'

const {C, G, L, P, star} = require('../../brush.cjs')

module.exports = {
  title: 'Rogue in the dark',
  title_de: 'Einzelgänger im Dunkel',
  alt: 'A wandering planet crosses a band of dust. Its thin red rim is mirrored in a high alpine lake.',
  alt_de: 'Ein einsamer Planet zieht vor einem Staubband vorbei. Sein schmaler roter Saum spiegelt sich in einem Bergsee.',
  ink: 'iris',
  tracks: [{layer: 'light', effect: 'opacity:.65', seconds: 14}],
  draw({a, b, d, h, m, n, r, u}) {
    return C(n, 340, 55, 1) +
      C(n, 372, 97, 2) +
      C(n, 509, 35, 1) +
      C(b, 551, 63, 4) +
      C(n, 563, 48, 1.6) +
      C(n, 405, 91, 1) +
      P(a, 'M320 148Q492 122 600 34V51Q489 125 320 148') +
      L(u, 1, 'M393 142Q534 98 600 44') +
      C(r, 460, 94, 64) +
      C('#1C1936', 470, 95, 61) +
      P('#3E345B', 'M412 75Q424 110 526 71L530 85Q449 120 412 85M421 125Q483 124 526 107Q510 122 478 126Z') +
      P(h, 'M457 67Q490 59 509 60Q476 69 457 67') +
      P(a, 'M0 220L273 186 340 142 359 159 369 157 416 175 516 161 561 137 600 164V220Z') +
      P(m, 'M85 220L368 170 470 181 531 166 600 166V220Z') +
      P(d, 'M0 220L316 168 396 181 428 192H391L472 220ZM474 182L557 145 600 126V195L515 188 546 183Z') +
      P(h, 'M600 204L467 220H600Z') +
      G('light',
        L(r, 2, 'M423 186h25m-13 4h27m-21 6h-19m23 8h6') +
        star(b, 367, 43, 5)
      )
  }
}
