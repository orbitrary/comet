'use strict'

const {E, G, P, ripple, star} = require('../../brush.cjs')

module.exports = {
  title: 'Flight over brine pools',
  title_de: 'Flug über Salzbecken',
  alt: 'A long-winged bird banks over terraced salt pans.',
  alt_de: 'Ein Vogel mit langen Flügeln legt sich über terrassenförmig angelegten Salzbecken in die Kurve.',
  ink: 'clay',
  tracks: [{layer: 'glint', effect: 'transform:translateX(4px)', seconds: 14}],
  draw({a, b, dark, m, n, r, u, v, w}) {
    return E(r, 451, 107, 65, 65) +
      star(b, 335, 92, 4) +
      E(n, 544, 59, 1.3, 1.3) +
      E(n, 559, 78, 1, 1) +
      P(a, 'M0 183L255 172 357 138 415 149 492 133 529 109 600 133V220H0Z') +
      P(m, 'M0 199L335 161 485 145 600 156V220H0Z') +
      P(w, 'M91 220L295 179 473 151 600 162V220Z') +
      P(u, 'M176 220L278 193 378 190 290 220ZM292 189L367 174 424 175 389 187ZM324 220L405 190 528 197 490 220ZM430 187L461 175 581 182 542 193ZM485 171L522 160 600 165 581 177ZM511 220L585 187 600 189V220Z') +
      G('glint',
        ripple(r, 449, 160, 0.44) +
        ripple(r, 453, 165, 0.3) +
        ripple(r, 443, 170, 0.23) +
        ripple(v, 457, 180, 0.32)
      ) +
      P(dark ? '#364D71' : '#312438', 'M317 115Q354 87 399 98Q438 108 467 109Q528 67 587 69Q565 84 537 90L500 117 476 126Q453 137 443 133L422 146 401 143 425 126Q399 102 371 107Z') +
      P(dark ? '#AACDEE' : '#F9FCFF', 'M362 104Q391 91 434 109L459 121Q479 114 497 108L512 108Q490 126 470 127L432 127Q410 113 362 104Z') +
      P('#111F37', 'M471 117Q487 99 502 101L514 108 488 111Z') +
      P(v, 'M502 103L526 108 508 110Z') +
      E('#FFF7E6', 496, 105, 1.7, 1.7) +
      P(b, 'M407 144L435 126 456 125 441 133Z')
  }
}
