'use strict'

const {C, G, L, P, R, pine, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'A chain of weather stations',
  title_de: 'Kette aus Wetterstationen',
  alt: 'Cables link three red weather stations on a broken ridge.',
  alt_de: 'Kabel verbinden drei rote Wetterstationen auf einem zerklüfteten Grat.',
  ink: 'steel',
  tracks: [{layer: 'gauge', effect: 'opacity:.61', seconds: 10}],
  draw({a, amber, b, d, h, n, oxide, r, u}) {
    const mast =
      L(n, 2, 'M-17 0L0-85 17 0m-28-24 20-12-17-11 14-11-9-7') +
      P(r, 'M-19-61v-20l19-9 19 9v20Z') +
      P(oxide, 'M-19-80l19 8v11h-19Z') +
      L(n, 1.4, 'M0-89v-19m-11 5h22') +
      C(b, -11, -103, 3) +
      C(b, 11, -103, 3) +
      G('gauge',
        R(amber, 5, -72, 9, 5)
      )
    return C(r, 426, 114, 44) +
      star(n, 354, 58, 3) +
      C(b, 515, 49, 1) +
      P(a, 'M0 192l288-12 91-49 90 23 101-60 30 18v108H0Z') +
      P(h, 'M0 212l304-20 77-46 92 25 97-60 30 20v89Z') +
      P(d, 'M0 220l258-22 92-27 90 18 42-9 64-47 54-3v90Z') +
      L(b, 1.4, 'M365 139Q418 167 453 128Q512 145 560 74') +
      transform('translate(365 178) scale(0.53)', mast) +
      transform('translate(453 195) scale(0.84)', mast) +
      transform('translate(560 148)', mast) +
      P(u, 'M326 207l53-21 26 6-29-1Zm126 12 35-26 83-42-40 25 57-10Z') +
      pine(d, 331, 191, 26) +
      pine(d, 304, 196, 37) +
      pine(d, 590, 160, 52)
  }
}
