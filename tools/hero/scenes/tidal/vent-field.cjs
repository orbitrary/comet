'use strict'

const {E, G, L, P, star, transform} = require('../../brush.cjs')

module.exports = {
  title: 'Garden of vents',
  title_de: 'Garten der Schlote',
  alt: 'Bubbles rise from three vents towards an undulating surface.',
  alt_de: 'Aus drei Schloten steigen Blasen zur welligen Wasseroberfläche auf.',
  ink: 'iris',
  tracks: [{layer: 'bubbles', effect: 'transform:translate(1px,-4px)', seconds: 12}],
  draw({a, b, d, h, m, r, u, v, w}) {
    const vent =
      P(d, 'M-44 0L-24 -17 -16 -59 -20 -74 -1 -77 17 -74 15 -58 23 -27 52 0Z') +
      P(h, 'M-24 -9L-8 -55 -13 -68 0 -70 -3 -48Z') +
      E(r, -2, -74, 17, 3.8) +
      E(v, -3, -75, 10, 2)
    const speck = E(w, 0, 0, 1.3, 1.3)
    const bubble = L('#FFF7E6', 0.9, 'M-2.5 0a2.5 2.5 0 1 1 .1 0')
    return E(r, 446, 92, 56, 56) +
      star(b, 528, 67, 4) +
      P(a, 'M0 187Q276 189 377 104Q442 73 500 85Q554 99 600 61V220H0Z') +
      P(m, 'M0 213Q280 188 385 112Q436 84 511 94Q569 99 600 75V220Z') +
      P(u, 'M389 110L419 96 358 203 290 220ZM439 94L472 91 401 217ZM491 94L513 94 462 151Z') +
      P(h, 'M197 220Q364 164 448 187Q533 211 600 152V220Z') +
      P(d, 'M309 220L367 186 444 196 500 186 548 198 600 163V220Z') +
      transform('translate(402 196) scale(0.72)', vent) +
      transform('translate(478 205)', vent) +
      transform('translate(544 201) scale(0.59)', vent) +
      G('bubbles',
        transform('translate(401 140)', bubble) +
        transform('translate(406.05 134)', speck) +
        transform('translate(406.46 128)', speck) +
        transform('translate(401.85 122)', bubble) +
        transform('translate(396.46 116)', speck) +
        transform('translate(395.25 110)', speck) +
        transform('translate(399.32 104)', bubble) +
        transform('translate(404.94 98)', speck) +
        transform('translate(478 125)', bubble) +
        transform('translate(483.05 119)', speck) +
        transform('translate(483.46 113)', speck) +
        transform('translate(478.85 107)', bubble) +
        transform('translate(473.46 101)', speck) +
        transform('translate(472.25 95)', speck) +
        transform('translate(476.32 89)', bubble) +
        transform('translate(481.94 83)', speck) +
        transform('translate(544 154)', bubble) +
        transform('translate(549.05 148)', speck) +
        transform('translate(549.46 142)', speck) +
        transform('translate(544.85 136)', bubble) +
        transform('translate(539.46 130)', speck) +
        transform('translate(538.25 124)', speck) +
        transform('translate(542.32 118)', bubble) +
        transform('translate(547.94 112)', speck)
      ) +
      P(b, 'M438 175L449 178 459 172 453 180 461 184 448 183Z')
  }
}
