'use strict'

const {C, G, L, P, pine, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Flying below the relay',
  title_de: 'Unter dem Relais hinweg',
  alt: 'A climbing probe passes a hilltop relay that sends a pair of signals.',
  alt_de: 'Eine Sonde steigt an einer Funkstation vorbei, die von einer Anhöhe aus zwei Signale sendet.',
  ink: 'iris',
  tracks: [{layer: 'pulse', effect: 'opacity:.61', seconds: 10}],
  draw({a, b, coral, d, h, ivory, m, n, r}) {
    return C(r, 391, 114, 42) +
      star(n, 332, 65, 4) +
      C(n, 462, 48, 1) +
      P(a, 'M0 187l260-6 133-25 40-3 100-53 67-22v142H0Z') +
      P(m, 'M0 210q189-5 305-25l128-20 167-73v128Z') +
      P(d, 'M234 220l125-22 77-18 83-26 81-54v120Z') +
      P(h, 'M438 220l84-54 78-64v22l-69 54-50 42Z') +
      pine(d, 482, 206, 30) +
      pine(d, 493, 202, 43) +
      L(d, 3, 'M506 184l24-77 27 60m-43-10 35-7-28-15 18-9') +
      L(n, 1.2, 'M530 106l48 46m-50-47-58 81m42-27 38-6') +
      transform('translate(531 106) rotate(-29)',
        P('#11233D', 'M-41-13q42 46 83 0Z') +
        P(r, 'M-42-14q42-19 84 0-42 19-84 0Z') +
        P(coral, 'M-38-14q29-13 64-3l-43 4Z') +
        L(n, 1.5, 'M-1-47l-25 31m25-31 31 30m-31-30v38') +
        G('pulse',
          C(b, -1, -48, 3) +
          L(b, 1.3, 'M-10-58q11-10 20 0m-26-6q16-14 32 0')
        )
      ) +
      transform('translate(408 74) rotate(-33)',
        P(n, 'M-41-8h42l24 7-23 8h-43l9-7Z') +
        P(b, 'M-21-9l-13-24h7L1-7Zm0 15-17 26h8L1 7Z') +
        P(coral, 'M-86 0l44-4v8Z') +
        L(ivory, 1.2, 'M-24-4h22m-18 5h30')
      )
  }
}
