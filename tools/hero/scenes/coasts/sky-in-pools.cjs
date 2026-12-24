'use strict'

const {E, G, L, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'The sky in a rock pool',
  title_de: 'Der Himmel im Gezeitentümpel',
  alt: 'A small red sun is reflected in a shallow rock pool.',
  alt_de: 'Eine kleine rote Sonne spiegelt sich in einem flachen Gezeitentümpel.',
  ink: 'steel',
  tracks: [{layer: 'light', effect: 'transform:translateX(4px)', seconds: 11}],
  draw({a, b, d, h, m, n, r, w}) {
    return E(r, 492, 97, 38, 38) +
      star(b, 383, 73, 4) +
      E(n, 440, 50, 1.3, 1.3) +
      E(n, 559, 66, 1.4, 1.4) +
      P(a, 'M0 191L235 174 359 144 528 137 600 118V220H0Z') +
      P(m, 'M0 220L381 157 454 147 521 151 600 129V220Z') +
      P(h, 'M120 220L350 177 417 169 506 148 600 156V220Z') +
      P(d, 'M203 220L391 183 429 185 532 151 600 170V220Z') +
      P(w, 'M368 202Q388 181 471 169L514 172 570 182Q514 204 416 209ZM256 217L330 202 363 214ZM518 212L560 197 600 208 555 214Z') +
      P(a, 'M401 195L476 169 514 172 554 179 465 178 443 188Z') +
      G('light',
        E(r, 487, 185, 27, 7) +
        ripple(w, 463, 183, 0.34) +
        ripple(w, 513, 189, 0.46) +
        ripple(r, 484, 195, 0.31)
      ) +
      P(b, 'M382 201L424 191 419 201 408 205Z') +
      L(n, 0.8, 'M338 194L433 175M385 212L477 214M537 161L579 169')
  }
}
