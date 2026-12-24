'use strict'

const {E, G, L, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'The eclipse pier',
  title_de: 'Der Steg der Finsternis',
  alt: 'A jetty points towards a red crescent of sunlight.',
  alt_de: 'Ein Steg führt auf die schmale rote Sichel einer verfinsterten Sonne zu.',
  ink: 'steel',
  tracks: [
    {layer: 'echo', effect: 'transform:translateX(4px)', seconds: 16},
    {layer: 'lamp', effect: 'opacity:.62', seconds: 12}
  ],
  draw({a, b, d, h, m, n, r, u, v, w}) {
    return E(r, 454, 111, 68, 68) +
      E(d, 464, 104, 66, 66) +
      star(b, 356, 72, 4) +
      E(n, 536, 72, 1.5, 1.5) +
      E(n, 555, 94, 1.4, 1.4) +
      P(a, 'M0 193L308 167 376 139 418 158 527 155 600 115V220H0Z') +
      P(m, 'M0 212L355 166 600 157V220H0Z') +
      P(h, 'M0 220Q479 161 600 179V220Z') +
      G('echo',
        ripple(v, 443, 169, 0.66) +
        ripple(v, 458, 176, 0.49) +
        ripple(v, 420, 181, 0.47) +
        ripple(v, 472, 190, 0.31) +
        ripple(w, 532, 177, 0.31) +
        ripple(w, 345, 207, 0.89)
      ) +
      P(d, 'M264 220L438 157 470 157 392 220Z') +
      L(u, 1, 'M284 213L407 207M334 196L419 193M367 184L433 182M392 175L445 175M412 167H456') +
      L(n, 2, 'M279 215V185M333 195V171M382 177.5V158.5M413 166V150.5M438 157V144M469 158V144M447 175.5V151M419 198V160M392 220V169') +
      L(n, 1, 'M279 185L438 144M392 169L469 144') +
      P(b, 'M444 157V132H460V157Z') +
      G('lamp',
        E('#FFF7E6', 452, 134, 4, 4)
      )
  }
}
